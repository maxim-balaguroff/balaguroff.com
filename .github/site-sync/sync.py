# -*- coding: utf-8 -*-
"""Brings the repository tree to the state described in manifest.tsv. Runs inside GitHub Actions (python3, git).

A site update is a few files uploaded to the repository root:
  manifest.tsv    the full list of site files: sha256, size, path (tab-separated); lines starting with # are directives
  bundle.zip      new and changed files (or bundle.zip.001, .002 ... joined in order)
  sync.py         this script (optional; otherwise the copy in .github/site-sync/ runs)

Every file is checked by SHA-256 before it enters the tree. A file already in the tree with the right hash is kept;
otherwise it is taken from bundle.zip; otherwise it is downloaded from the address in the SOURCE variable, if one is set.
Files of the previous list that are absent from the new one are removed, except paths under "# keep <prefix>" directives.
Then every other file of the tree that is neither in the new list nor under a "# keep" prefix is removed as well: a folder
kept by an earlier delivery is not part of the previous list any more and would otherwise stay in the tree forever.
.git, .github and the delivery files in the root are never touched by this sweep.
Then the delivery files move to .github/site-sync/ (not published) and the result is committed and pushed.
With no manifest.tsv in the root the script does nothing and the workflow publishes the tree as it is.
"""
import glob
import hashlib
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
import urllib.request
import zipfile

HOME = os.path.join(".github", "site-sync")
MANIFEST, BUNDLE, SELF = "manifest.tsv", "bundle.zip", "sync.py"
TMP = os.path.join(os.environ.get("RUNNER_TEMP") or "/tmp", "site-sync")
NAME = re.compile(r"[A-Za-z0-9._()+,=@~-]+")


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def read_manifest(path):
    files, keep = {}, []
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f, 1):
            line = line.rstrip("\r\n")
            if not line.strip():
                continue
            if line.startswith("#"):
                word = line[1:].split()
                if len(word) == 2 and word[0] == "keep":
                    keep.append(word[1])
                continue
            part = line.split("\t")
            if len(part) != 3:
                sys.exit("manifest line %d: expected three tab-separated fields" % n)
            digest, size, name = part
            piece = name.split("/")
            if (not re.fullmatch(r"[0-9a-f]{64}", digest) or not size.isdigit() or name in files
                    or any(not NAME.fullmatch(x) or x in (".", "..") for x in piece) or piece[0] in (".git", ".github")):
                sys.exit("manifest line %d: bad entry" % n)
            files[name] = (digest, int(size))
    return files, keep


def fetch(url, target):
    last = ""
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "site-sync", "Accept-Encoding": "identity"})
            with urllib.request.urlopen(req, timeout=120) as r, open(target, "wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            return ""
        except Exception as e:
            last = str(e)
            time.sleep(2 + 3 * attempt)
    return last


def git(*a, check=True):
    return subprocess.run(("git",) + a, check=check)


def main():
    if not os.path.isfile(MANIFEST):
        print("No manifest.tsv in the root: nothing to sync.")
        return 0
    source = (os.environ.get("SOURCE") or "").strip().rstrip("/")
    if source:
        print("::add-mask::" + source)
    new, keep = read_manifest(MANIFEST)
    old_path = os.path.join(HOME, MANIFEST)
    old = read_manifest(old_path)[0] if os.path.isfile(old_path) else {}
    os.makedirs(TMP, exist_ok=True)

    bundle, parts = None, sorted(glob.glob(BUNDLE + ".[0-9][0-9][0-9]"))
    if parts:
        bundle = os.path.join(TMP, BUNDLE)
        with open(bundle, "wb") as out:
            for p in parts:
                with open(p, "rb") as f:
                    shutil.copyfileobj(f, out, 1 << 20)
    elif os.path.isfile(BUNDLE):
        bundle = BUNDLE
    archive = zipfile.ZipFile(bundle) if bundle else None
    packed = {i.filename: i for i in archive.infolist() if not i.is_dir()} if archive else {}

    kept = from_bundle = from_source = 0
    failed, part = [], os.path.join(TMP, "part")
    for name, (digest, size) in sorted(new.items()):
        if os.path.isfile(name) and os.path.getsize(name) == size and sha256(name) == digest:
            kept += 1
            continue
        got = ""
        if name in packed:
            with archive.open(packed[name]) as r, open(part, "wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            got = "bundle" if sha256(part) == digest else ""
        if not got and source:
            problem = fetch(source + "/" + urllib.parse.quote(name), part)
            got = "source" if not problem and sha256(part) == digest else ""
        if not got:
            failed.append(name)
            continue
        if os.path.dirname(name):
            os.makedirs(os.path.dirname(name), exist_ok=True)
        shutil.move(part, name)
        from_bundle += got == "bundle"
        from_source += got == "source"
    if archive:
        archive.close()
    print("Files in the list: %d. Already in place: %d, from the bundle: %d, downloaded: %d, missing: %d."
          % (len(new), kept, from_bundle, from_source, len(failed)))
    if failed:
        print("Not available with the expected hash:")
        for name in failed[:60]:
            print("  " + name)
        print("Nothing was committed.")
        return 1

    removed = 0
    for name in sorted(old):
        if name not in new and not any(name.startswith(k) for k in keep) and os.path.isfile(name):
            os.remove(name)
            removed += 1
            folder = os.path.dirname(name)
            while folder and not os.listdir(folder):
                os.rmdir(folder)
                folder = os.path.dirname(folder)

    # the sweep: leftovers that no list remembers (for example a folder kept by an earlier delivery)
    delivery = {MANIFEST, BUNDLE, SELF} | set(parts)
    stale = []
    for folder, subs, names in os.walk("."):
        if folder == ".":
            subs[:] = [x for x in subs if x not in (".git", ".github")]
        for f in names:
            name = os.path.relpath(os.path.join(folder, f), ".").replace(os.sep, "/")
            if name not in new and name not in delivery and not any(name.startswith(k) for k in keep):
                stale.append(name)
    for name in sorted(stale):
        os.remove(name)
        removed += 1
        folder = os.path.dirname(name)
        while folder and not os.listdir(folder):
            os.rmdir(folder)
            folder = os.path.dirname(folder)
    if stale:
        print("Leftovers outside the list removed: %d (%s%s)." % (len(stale), ", ".join(sorted(stale)[:3]), " ..." if len(stale) > 3 else ""))

    os.makedirs(HOME, exist_ok=True)
    os.replace(MANIFEST, old_path)
    if os.path.isfile(SELF):
        os.replace(SELF, os.path.join(HOME, SELF))
    for p in parts + ([BUNDLE] if os.path.isfile(BUNDLE) else []):
        os.remove(p)

    git("config", "user.name", "github-actions[bot]")
    git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    git("add", "-A")
    if git("diff", "--cached", "--quiet", check=False).returncode == 0:
        print("The tree already matches the list: nothing to commit.")
    else:
        git("commit", "-q", "-m", "Site update: %d files added or changed, %d removed" % (from_bundle + from_source, removed))
        git("push", "-q", "origin", "HEAD:" + (os.environ.get("GITHUB_REF_NAME") or "main"))
        print("Committed and pushed. Removed: %d." % removed)
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as f:
            f.write("Site files: %d. Kept %d, from the bundle %d, downloaded %d, removed %d.\n" % (len(new), kept, from_bundle, from_source, removed))
    return 0


if __name__ == "__main__":
    sys.exit(main())
