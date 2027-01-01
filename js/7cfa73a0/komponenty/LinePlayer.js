import { h as jsx } from "../react.js"
import {useEffect, useRef, useState, } from "../react.js"
import { RenderTarget } from "../sreda.js"
const KEY = "__balaguroffLinePlayer"
function sharedAudio(src , start ) {if (typeof window === "undefined" || typeof Audio === "undefined" || !src) return null
const w = window
let s = w[KEY]
if (!s || s.src !== src) {if (s) {try {s.a.pause()
} catch (e) {}
}
const a = new Audio()
a.preload = "none"
a.src = start > 0 ? src + "#t=" + start : src
const made = {a, src, start }
a.addEventListener("loadedmetadata", () => {if (a.currentTime < made.start - 0.5 && made.start < a.duration) a.currentTime = made.start
})
a.addEventListener("ended", () => {try {a.currentTime = 0
} catch (e) {}
})
w[KEY] = made
s = made
}
s.start = start
return s.a
}
function warm(a ) {if (!a || a.preload !== "none" || a.readyState > 0 || !a.paused) return
a.preload = "metadata"
try {a.load()
} catch (e) {}
}
const MINI = "__balaguroffLineMini"
const RING = 119.38
function miniPlayer(accent ) {if (typeof window === "undefined" || typeof document === "undefined") return null
const w = window
if (w[MINI]) return w[MINI]
const touch = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches
const size = touch ? 50 : 44
const lift = touch ? 76 : 20
const el = document.createElement("div")
el.setAttribute("data-line-mini", "")
el.style.cssText =
"position:fixed;right:" + (touch ? 16 : 20) + "px;bottom:calc(" + lift + "px + env(safe-area-inset-bottom, 0px));z-index:60;opacity:0;transform:translateY(10px);pointer-events:none;transition:opacity .35s ease, transform .35s ease"
el.innerHTML =
'<button type="button" style="all:unset;box-sizing:border-box;cursor:pointer;width:' + size + 'px;height:' + size + 'px;border-radius:50%;-webkit-tap-highlight-color:transparent;display:flex;align-items:center;justify-content:center;position:relative;background:rgba(20,21,26,0.72);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.12), 0 8px 24px rgba(0,0,0,0.4)">' +
'<svg width="' + size + '" height="' + size + '" viewBox="0 0 44 44" aria-hidden="true" style="position:absolute;left:0;top:0;transform:rotate(-90deg)">' +
'<circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>' +
'<circle data-ring cx="22" cy="22" r="19" fill="none" stroke="' + accent + '" stroke-width="2" stroke-linecap="round" stroke-dasharray="' + RING + '" stroke-dashoffset="' + RING + '" style="transition:stroke-dashoffset .3s linear"/></svg>' +
'<svg data-pause width="12" height="14" viewBox="0 0 10 12" aria-hidden="true" style="position:relative"><rect x="1" y="1" width="2.4" height="10" rx="0.8" fill="rgba(255,255,255,0.92)"/><rect x="6.6" y="1" width="2.4" height="10" rx="0.8" fill="rgba(255,255,255,0.92)"/></svg>' +
'<svg data-play width="12" height="14" viewBox="0 0 10 12" aria-hidden="true" style="position:relative;display:none;margin-left:2px"><path d="M1.6 1.3 L9 6 L1.6 10.7 Z" fill="rgba(255,255,255,0.92)"/></svg>' +
"</button>"
document.body.appendChild(el)
const btn = el.querySelector("button")
const ring = el.querySelector("[data-ring]")
const iPause = el.querySelector("[data-pause]")
const iPlay = el.querySelector("[data-play]")
const seen = new Set ()
let audio = null
let startAt = 0
let name = "music"
let hold = 0
let timer = 0
const update = () => {const a = audio
const playing = !!a && !a.paused
const show = !!a && (playing || Date.now() < hold) && seen.size === 0
el.style.opacity = show ? "1" : "0"
el.style.transform = show ? "translateY(0)" : "translateY(10px)"
el.style.pointerEvents = show ? "auto" : "none"
iPause.style.display = playing ? "block" : "none"
iPlay.style.display = playing ? "none" : "block"
btn.setAttribute("aria-label", __t((playing ? "Pause " : "Play the track ") + name))
btn.title = __t((playing ? "Pause " : "Play the track ") + name)
if (a && a.duration > 0) ring.setAttribute("stroke-dashoffset", String(RING * (1 - a.currentTime / a.duration)))
}
const onPlay = () => {hold = 0
clearTimeout(timer)
update()
}
const onPause = () => {hold = Date.now() + 8000
clearTimeout(timer)
timer = setTimeout(update, 8100)
update()
}
const onEnd = () => {hold = 0
update()
}
btn.addEventListener("click", () => {const a = audio
if (!a) return
if (!a.paused) {a.pause()
return
}
if (a.currentTime < startAt) {try {a.currentTime = startAt
} catch (e) {}
}
a.play().catch(() => {})
})
const io =
typeof IntersectionObserver !== "undefined"
? new IntersectionObserver((list) => {for (const e of list) {if (e.isIntersecting && e.boundingClientRect.width > 0) seen.add(e.target)
else seen.delete(e.target)
}
update()
})
: null
const m = {observe: (node) => {if (io) io.observe(node)
},
unobserve: (node) => {if (io) io.unobserve(node)
seen.delete(node)
update()
},
bind: (a, start, label) => {startAt = start
name = label || "music"
if (audio === a) return
if (audio) {audio.removeEventListener("play", onPlay)
audio.removeEventListener("pause", onPause)
audio.removeEventListener("ended", onEnd)
audio.removeEventListener("timeupdate", update)
}
audio = a
a.addEventListener("play", onPlay)
a.addEventListener("pause", onPause)
a.addEventListener("ended", onEnd)
a.addEventListener("timeupdate", update)
update()
},
}
w[MINI] = m
return m
}
const SIG = "__balaguroffSignal"
const SIG_CSS = [".sgp{position:fixed;left:16px;right:16px;top:0;z-index:70;max-width:440px;margin:0 auto;transform:translateY(-80px);opacity:0;pointer-events:none;transition:opacity .26s ease,transform .36s cubic-bezier(.4,0,.2,1);font-family:Geist,'Geist Placeholder',system-ui,-apple-system,sans-serif;color:rgba(255,255,255,.92);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}",
".sgp.on{opacity:1;pointer-events:auto}",
".sgp.on.away{opacity:0;pointer-events:none}",
".sgp *{box-sizing:border-box}",
".sgp-in{position:relative;display:flex;align-items:center;gap:10px;height:60px;padding:0 8px 0 10px;border-radius:8px;background:rgba(10,10,14,.8);-webkit-backdrop-filter:blur(28px);backdrop-filter:blur(28px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),0 14px 34px rgba(0,0,0,.45);overflow:hidden}",
".sgp-art{flex:0 0 auto;width:40px;height:40px;border-radius:6px;overflow:hidden;background:#15161b;display:block;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);isolation:isolate;-webkit-mask-image:-webkit-radial-gradient(white,black)}",
".sgp-art img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.7);transform-origin:50% 10%;opacity:0;filter:brightness(.9);transition:opacity .45s ease}",
".sgp-art img.ok{opacity:1}",
".sgp-t{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:3px}",
".sgp-k{font-size:10px;line-height:12px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.48);text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .2s ease;align-self:flex-start;max-width:100%}",
".sgp-k:hover,.sgp-k:focus-visible{color:ACCENT;outline:none}",
".sgp-n{display:flex;align-items:center;gap:8px;font-size:14px;line-height:18px;font-weight:500;letter-spacing:-.005em;min-width:0}",
".sgp-n [data-title]{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}",
".sgp-eq{flex:0 0 auto;display:none;align-items:flex-end;gap:2px;height:10px}",
".sgp.play .sgp-eq{display:inline-flex}",
".sgp-eq i{display:block;width:2px;height:100%;background:ACCENT;border-radius:1px;transform-origin:bottom;animation:sgp-eq 1s ease-in-out infinite alternate}",
".sgp-eq i:nth-child(2){animation-duration:.8s;animation-delay:-.4s}",
".sgp-eq i:nth-child(3){animation-duration:1.15s;animation-delay:-.7s}",
"@keyframes sgp-eq{0%{transform:scaleY(.25)}100%{transform:scaleY(1)}}",
".sgp-c{flex:0 0 auto;display:flex;align-items:center;gap:2px}",
".sgp-b{all:unset;box-sizing:border-box;cursor:pointer;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.62);transition:color .2s ease,background .2s ease,border-color .2s ease;touch-action:manipulation}",
".sgp-b:hover{color:#fff;background:rgba(255,255,255,.06)}",
".sgp-b:focus-visible{outline:1px solid ACCENT;outline-offset:0}",
".sgp-p{width:38px;height:38px;border:1px solid rgba(255,255,255,.28);color:rgba(255,255,255,.92);margin:0 2px}",
".sgp-p:hover,.sgp.play .sgp-p{border-color:ACCENT;color:ACCENT;background:transparent}",
".sgp-x{width:28px;height:28px;color:rgba(255,255,255,.4)}",
".sgp.play .sgp-p{animation:sgp-glow 3.6s ease-in-out infinite}",
"@keyframes sgp-glow{0%,100%{box-shadow:0 0 12px rgba(232,190,104,.12)}50%{box-shadow:0 0 22px rgba(232,190,104,.28)}}",
".sgp-bar{position:absolute;left:18px;right:18px;bottom:0;height:12px;cursor:pointer;touch-action:manipulation;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 26px,#000 calc(100% - 26px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 26px,#000 calc(100% - 26px),transparent 100%)}",
".sgp-glow{position:absolute;left:0;bottom:0;height:100%;width:0;pointer-events:none;background:linear-gradient(0deg,rgba(232,190,104,.62) 0,rgba(232,190,104,.62) 1px,rgba(232,190,104,.12) 1px,rgba(232,190,104,.03) 60%,rgba(232,190,104,0) 100%);transition:width .3s linear,opacity .5s ease}",
".sgp-head{position:absolute;left:0;bottom:0;width:64px;height:100%;margin-left:-32px;pointer-events:none;background:radial-gradient(ellipse 30px 100% at 50% 100%,rgba(244,214,150,.42) 0,rgba(232,190,104,.12) 50%,rgba(232,190,104,0) 100%);transition:left .3s linear,opacity .5s ease}",
".sgp-head::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,rgba(250,226,170,0) 0,rgba(250,226,170,.95) 50%,rgba(250,226,170,0) 100%)}",
".sgp:not(.play) .sgp-glow,.sgp:not(.play) .sgp-head{opacity:.5}",
".sgp-hint{display:none;margin:8px auto 0;width:max-content;max-width:100%;padding:7px 14px;border-radius:14px;background:rgba(10,10,14,.8);-webkit-backdrop-filter:blur(28px);backdrop-filter:blur(28px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);font-size:12px;line-height:16px;color:rgba(255,255,255,.7)}",
".sgp.blocked .sgp-hint{display:block}",
".sgp-hint a{color:ACCENT;text-decoration:none}",
"@media (pointer:coarse){.sgp-b{width:38px;height:38px}.sgp-p{width:42px;height:42px}.sgp-x{width:32px;height:32px}.sgp-in{height:62px}}",
"@media (max-width:420px){.sgp-sc{display:none}.sgp-in{gap:8px;padding:0 6px 0 9px}.sgp-art{width:38px;height:38px}.sgp-c{gap:0}}",
".sgp.dock{position:absolute;left:auto;right:0;top:0;bottom:0;margin:0;max-width:none!important;transform:none!important;z-index:1;opacity:0;pointer-events:none;transition:opacity .26s ease}",
".sgp.dock.on{opacity:1;pointer-events:auto;transition-delay:.14s}",
'[style*="opacity: 0"]>.sgp.dock{pointer-events:none}',
".sgp.dock .sgp-in{height:100%;gap:9px;padding:0 14px 0 0;background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;border-radius:0;overflow:visible}",
".sgp.dock .sgp-in::before{content:'';flex:0 0 auto;align-self:center;width:1px;height:var(--sgp-dh,17px);background:var(--sgp-dc,rgba(245,245,245,.1));margin-right:var(--sgp-dm,11px)}",
".sgp.dock .sgp-art{width:30px;height:30px;border-radius:6px}",
".sgp.dock .sgp-t{gap:2px}",
".sgp.dock .sgp-k{font-size:9px;line-height:11px}",
".sgp.dock .sgp-n{font-size:13px;line-height:16px;gap:7px}",
".sgp.dock .sgp-sc{display:none}",
".sgp.dock .sgp-c{gap:1px}",
".sgp.dock .sgp-b{width:28px;height:28px}",
".sgp.dock .sgp-p{width:28px;height:28px;margin:0 1px}",
".sgp.dock .sgp-x{width:24px;height:24px}",
".sgp.dock .sgp-bar{left:var(--sgp-bl,30px);right:24px;bottom:0;height:10px}",
".sgp.dock .sgp-hint{position:absolute;top:calc(100% + 10px);right:0;margin:0}",
".sgp.dock.row{width:max-content}",
".sgp.dock.row .sgp-t{flex:0 0 auto;width:132px}",
".sgp.dock.stack{left:0;top:auto;height:var(--sgp-sh,56px)}",
".sgp.dock.stack .sgp-in{padding:0 8px 0 13px}",
".sgp.dock.stack .sgp-in::before{position:absolute;top:0;left:13px;right:13px;width:auto;height:1px;margin:0}",
".sgp.dock.stack .sgp-art{width:34px;height:34px;border-radius:6px}",
".sgp.dock.stack .sgp-bar{left:18px;right:18px;bottom:0}",
"@media (pointer:coarse){.sgp.dock .sgp-b{width:30px;height:30px}.sgp.dock .sgp-p{width:30px;height:30px}.sgp.dock.stack .sgp-p{width:34px;height:34px}.sgp.dock .sgp-x{width:26px;height:26px}}",
"@media (prefers-reduced-motion:reduce){.sgp-eq i{animation:none}.sgp{transition:opacity .2s linear}.sgp.play .sgp-p{animation:none;box-shadow:0 0 16px rgba(232,190,104,.18)}}",
].join("\n")
const SIG_ICONS = {prev: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="2.5" width="1.8" height="9" rx=".7" fill="currentColor"/><path d="M12 2.8 L5.2 7 L12 11.2 Z" fill="currentColor"/></svg>',
next: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="10.2" y="2.5" width="1.8" height="9" rx=".7" fill="currentColor"/><path d="M2 2.8 L8.8 7 L2 11.2 Z" fill="currentColor"/></svg>',
play: '<svg width="11" height="13" viewBox="0 0 10 12" aria-hidden="true" style="margin-left:2px"><path d="M1.6 1.3 L9 6 L1.6 10.7 Z" fill="currentColor"/></svg>',
pause: '<svg width="11" height="13" viewBox="0 0 10 12" aria-hidden="true"><rect x="1" y="1" width="2.4" height="10" rx="0.8" fill="currentColor"/><rect x="6.6" y="1" width="2.4" height="10" rx="0.8" fill="currentColor"/></svg>',
close: '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5 L8.5 8.5 M8.5 1.5 L1.5 8.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
}
function signalPlayer(cfg ) {if (typeof window === "undefined" || typeof document === "undefined") return null
const w = window
if (w[SIG]) return w[SIG]
cfg = cfg || {}
const accent = cfg.accent || "rgb(232, 190, 104)"
const album = cfg.album || "https://soundcloud.com/balaguroff/sets/the-signal"
const name = cfg.name || "THE SIGNΛL"
const firsts = String(cfg.first || "").split(";").map((x ) => x.trim().toLowerCase()).filter(Boolean)
const navLayer = cfg.nav || "Nav pill"
const volume = typeof cfg.volume === "number" ? cfg.volume : 50
const startAt = typeof cfg.startAt === "number" && cfg.startAt > 0 ? cfg.startAt : 0
let started = false
const st = {open: false, ready: false, playing: false, pos: 0, title: "", art: "", link: album, index: -1, count: 0, blocked: false }
const subs = []
let root = null
let frame = null
let widget = null
let loading = false
let waiting = []
let order = []
let pos = 0
let want = -1
const STOP = -2
let guard = 0
let placing = 0
let peekY = -1
let docked = null
let dockBox = null
let dockBase = null
let dockVW = 0
let undocking = 0
const STACK = 56
let switching = false
let sounds = []
let shown = 0
let wave = []
let waveFor = -1
let waveUrl = ""
let heardAt = 0
let heardMs = 0
let duration = 0
let coarse = false
try {coarse = window.matchMedia("(pointer: coarse)").matches
} catch (e) {}
const SCX = 29.5
const SCY = 32.5
const HIDE = "position:fixed;left:0;bottom:0;width:320px;height:166px;border:0;opacity:0;pointer-events:none;z-index:-1"
let aimCss = ""
let aimed = null
let cmdAt = 0
let aimRaf = 0
let aimOn = false
let asked = 0
function aimAt() {const list = Array.from(document.querySelectorAll(".sgp .sgp-p, button.lnq, button.lnt"))
const was = frame.style.pointerEvents
frame.style.pointerEvents = "none"
let found = null
for (const b of list) {const r = b.getBoundingClientRect()
if (r.width < 20 || r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth) continue
const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
if (hit && b.contains(hit)) {found = b
break
}
}
frame.style.pointerEvents = was
return found
}
function aim() {aimRaf = 0
if (!frame) return
const b = coarse && st.ready && !st.playing ? aimAt() : null
aimed = b
let css = HIDE
if (b) {const r = b.getBoundingClientRect()
const z = Math.min(42, r.width, r.height)
const l = SCX - z / 2
const t = SCY - z / 2
css = "position:fixed;left:" + (r.left + r.width / 2 - SCX).toFixed(1) + "px;top:" + (r.top + r.height / 2 - SCY).toFixed(1) +
"px;width:320px;height:166px;border:0;opacity:0.001;pointer-events:auto;z-index:2147483000;clip-path:inset(" +
t + "px " + (320 - l - z) + "px " + (166 - t - z) + "px " + l + "px)"
}
if (css !== aimCss) {aimCss = css
frame.style.cssText = css
}
}
function aimSoon() {if (coarse && !aimRaf) aimRaf = requestAnimationFrame(aim)
}
function aimStart() {if (!coarse || aimOn) return
aimOn = true
window.addEventListener("scroll", aimSoon, {passive: true })
window.addEventListener("resize", aimSoon)
setInterval(aimSoon, 500)
aimSoon()
}
const q = (s ) => (root ? root.querySelector(s) : null)
const emit = () => {paint()
aimSoon()
subs.slice().forEach((f) => {try {f(st)
} catch (e) {}
})
}
function build() {if (root) return
if (!document.getElementById("sgp-css")) {const css = document.createElement("style")
css.id = "sgp-css"
css.textContent = SIG_CSS.split("ACCENT").join(accent)
document.head.appendChild(css)
}
root = document.createElement("div")
root.className = "sgp"
root.setAttribute("role", "region")
root.setAttribute("aria-label", __t("Music: " + name))
root.innerHTML = __th(
'<div class="sgp-in">' +
'<a class="sgp-art" data-art-link target="_blank" rel="noopener" aria-label="Open the track on SoundCloud"><img data-art alt="" decoding="async"></a>' +
'<div class="sgp-t"><a class="sgp-k" data-album target="_blank" rel="noopener"></a>' +
'<div class="sgp-n"><span class="sgp-eq" aria-hidden="true"><i></i><i></i><i></i></span><span data-title></span></div></div>' +
'<div class="sgp-c">' +
'<button type="button" class="sgp-b" data-prev aria-label="Previous track">' + SIG_ICONS.prev + "</button>" +
'<button type="button" class="sgp-b sgp-p" data-tog aria-label="Play"></button>' +
'<button type="button" class="sgp-b" data-next aria-label="Next track">' + SIG_ICONS.next + "</button>" +
'<button type="button" class="sgp-b sgp-x" data-x aria-label="Stop and close the player">' + SIG_ICONS.close + "</button>" +
"</div>" +
'<div class="sgp-bar" data-bar aria-hidden="true"><i class="sgp-glow" data-glow></i><i class="sgp-head" data-head></i></div>' +
"</div>" +
'<div class="sgp-hint">Not starting? Tap play again or <a data-hint target="_blank" rel="noopener">open SoundCloud ↗</a></div>')
const albumLink = q("[data-album]")
albumLink.href = album
albumLink.innerHTML = name + '<span class="sgp-sc"> · SoundCloud</span> ↗'
albumLink.setAttribute("aria-label", __t(name + ", the album on SoundCloud"))
q("[data-hint]").href = album
q("[data-tog]").addEventListener("click", () => toggle())
q("[data-prev]").addEventListener("click", () => prev())
q("[data-next]").addEventListener("click", () => next())
q("[data-x]").addEventListener("click", () => close())
q("[data-bar]").addEventListener("click", (e ) => {const r = e.currentTarget.getBoundingClientRect()
seek(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)))
})
const artImg = root.querySelector("[data-art]")
artImg.addEventListener("load", () => artImg.classList.add("ok"))
document.body.appendChild(root)
const kick = () => {if (!placing) placing = requestAnimationFrame(place)
}
w.addEventListener("scroll", kick, {passive: true })
w.addEventListener("resize", kick)
w.addEventListener("mousemove", kick, {passive: true })
w.addEventListener("keydown", kick)
setInterval(kick, 800)
}
function visiblePill() {const list = document.querySelectorAll('[data-sloj="' + navLayer + '"]')
for (let i = 0; i < list.length; i++) {const el = list[i]
if (el.offsetWidth > 0) return el
}
return null
}
let pushed = 0
function push(n ) {if (n === pushed) return
const d = n - pushed
pushed = n
const b = document.body
const top = w.scrollY < 4
b.style.transition = top ? "padding-top .36s cubic-bezier(.4, 0, .2, 1)" : "none"
if (n) b.style.paddingTop = n + "px"
else b.style.removeProperty("padding-top")
if (!top) {w.scrollBy(0, d)
const back = () => {if (!docked || !st.open) return
docked.style.translate = "0 0"
docked.style.opacity = "1"
docked.style.pointerEvents = ""
}
requestAnimationFrame(() => requestAnimationFrame(back))
setTimeout(back, 120)
}
}
function easePad(pill ) {if (!/padding/.test(pill.style.transition))
pill.style.transition = (pill.style.transition ? pill.style.transition + ", " : "") + "padding .36s cubic-bezier(.4, 0, .2, 1)"
}
function undock() {const p = docked
if (!p) return
easePad(p)
p.style.removeProperty("padding-right")
p.style.removeProperty("padding-bottom")
if (dockBox) dockBox.style.removeProperty("width")
root.classList.remove("dock", "row", "stack")
document.body.appendChild(root)
docked = null
push(0)
dockBox = null
}
function dock() {const pill = visiblePill()
if (!pill) {undock()
return false
}
if (docked && docked !== pill) undock()
let fresh = false
if (!docked) {fresh = true
const pcs = getComputedStyle(pill)
dockBase = {pr: parseFloat(pcs.paddingRight) || 0, pb: parseFloat(pcs.paddingBottom) || 0, g: parseFloat(pcs.columnGap) || 12 }
let line = null
for (let i = 0; i < pill.children.length; i++) {const k = pill.children[i]
if (k.offsetWidth > 0 && k.offsetWidth <= 2) {line = k
break
}
}
const dm = Math.max(0, dockBase.g - 9)
root.style.setProperty("--sgp-dc", line ? getComputedStyle(line).backgroundColor : "rgba(245,245,245,.1)")
root.style.setProperty("--sgp-dh", (line ? line.offsetHeight : 16) + "px")
root.style.setProperty("--sgp-dm", dm + "px")
root.style.setProperty("--sgp-bl", 10 + dm + "px")
root.style.setProperty("--sgp-sh", STACK + "px")
let box = pill.parentElement
while (box && getComputedStyle(box).position !== "fixed") box = box.parentElement
dockBox = box
easePad(pill)
root.style.removeProperty("transform")
root.style.removeProperty("max-width")
root.classList.remove("on", "away")
root.classList.add("dock", "row")
pill.appendChild(root)
void root.offsetWidth
root.classList.toggle("on", st.open)
docked = pill
}
if (fresh || w.innerWidth !== dockVW) {dockVW = w.innerWidth
const b = dockBase
root.classList.add("row")
root.classList.remove("stack")
const width = root.offsetWidth
const own = pill.offsetWidth - (parseFloat(getComputedStyle(pill).paddingRight) || 0) + b.pr
if ((own - b.pr + b.g + width + 32) * (pill.currentCSSZoom || 1) <= w.innerWidth) {pill.style.paddingRight = b.g + width + "px"
pill.style.removeProperty("padding-bottom")
if (dockBox) dockBox.style.width = "max-content"
push(0)
} else {root.classList.remove("row")
root.classList.add("stack")
pill.style.removeProperty("padding-right")
pill.style.paddingBottom = b.pb + STACK + "px"
if (dockBox) dockBox.style.removeProperty("width")
push(STACK)
}
}
return true
}
function place() {placing = 0
if (!root) return
if (st.open) {clearTimeout(undocking)
undocking = 0
if (dock()) return
} else if (docked) {if (!undocking)
undocking = setTimeout(() => {undocking = 0
if (!st.open) {undock()
place()
}
}, 300)
return
}
let top = 14
let away = false
if (peekY >= 0 && Math.abs(w.scrollY - peekY) > 60) peekY = -1
const pill = document.querySelector('[data-sloj="' + navLayer + '"]')
if (pill) {const hidden = pill.style.opacity === "0"
const parent = pill.offsetParent
const base = parent ? parent.getBoundingClientRect().top / (pill.currentCSSZoom || 1) : 0
const bottom = base + pill.offsetTop + pill.offsetHeight
const under = pill.offsetHeight > 0 && bottom > 0 && bottom < 240 ? Math.round(bottom + 10) : 14
if (!hidden) top = under
else if (peekY < 0) {away = true
top = under - 130
}
if (pill.offsetWidth > 0) root.style.maxWidth = Math.max(340, Math.min(520, Math.round(pill.offsetWidth))) + "px"
}
root.classList.toggle("away", away)
root.style.transform = "translateY(" + (away || st.open ? top : top - 14) + "px)"
}
function paint() {if (!root) return
root.classList.toggle("on", st.open)
root.classList.toggle("play", st.playing)
root.classList.toggle("blocked", st.blocked && !st.playing)
const t = q("[data-title]")
const title = st.title || (st.ready ? name : __t("Connecting to SoundCloud…"))
if (t.textContent !== title) t.textContent = title
const tog = q("[data-tog]")
const want = st.playing ? "pause" : "play"
if (tog.getAttribute("data-icon") !== want) {tog.innerHTML = SIG_ICONS[want]
tog.setAttribute("data-icon", want)
tog.setAttribute("aria-label", __t(st.playing ? "Pause" : "Play"))
}
const img = q("[data-art]")
if (st.art && img.getAttribute("src") !== st.art) {img.classList.remove("ok")
img.setAttribute("src", st.art)
}
q("[data-art-link]").href = st.link || album
const f = Math.max(0, Math.min(1, st.pos))
const glow = q("[data-glow]")
const head = q("[data-head]")
const jump = f < shown || f - shown > 0.04
if (jump) {glow.style.transition = "none"
head.style.transition = "none"
}
glow.style.width = (f * 100).toFixed(2) + "%"
head.style.left = (f * 100).toFixed(2) + "%"
if (jump) {void glow.offsetWidth
glow.style.transition = ""
head.style.transition = ""
}
shown = f
}
function loadApi(cb ) {if (w.SC && w.SC.Widget) return cb()
let s = document.querySelector("script[data-sc-api]")
if (!s) {s = document.createElement("script")
s.src = "https://w.soundcloud.com/player/api.js"
s.async = true
s.setAttribute("data-sc-api", "")
document.head.appendChild(s)
}
s.addEventListener("load", () => cb())
}
const art = (s ) => {const u = (s && s.artwork_url) || ""
return u ? u.replace("-large.", "-t300x300.") : ""
}
function onPlay() {if (!st.open) {st.open = true
peekY = w.scrollY
build()
place()
if (docked && docked.style.opacity === "0") {docked.style.translate = "0 0"
docked.style.opacity = "1"
docked.style.pointerEvents = ""
}
}
const own = coarse && aimCss !== "" && aimCss !== HIDE && Date.now() - asked > 1500
const pressed = own && Date.now() - cmdAt > 2500
const tt = pressed && aimed && aimed.getAttribute ? String(aimed.getAttribute("data-track") || "").trim().toLowerCase() : ""
const ti = tt ? titleIndex(tt) : -1
if (ti >= 0) {late = ""
early = -1
if (st.index !== ti || want === STOP) {const tp = order.indexOf(ti)
if (tp >= 0) pos = tp
show(ti)
}
} else if (tt) {late = tt
setTimeout(() => chase(0, false), 400)
}
if (ti < 0 && order.length && ((st.index < 0 && want < 0) || (own && want === STOP))) {pos = 0
want = order[0]
if (!resolved) early = want
}
heardAt = Date.now()
st.playing = true
st.blocked = false
clearTimeout(guard)
emit()
widget.getCurrentSoundIndex((i ) => {if (want === STOP) {widget.pause()
return
}
if (want >= 0 && i !== want) {cmdAt = Date.now()
widget.skip(want)
return
}
st.index = i
switching = false
loadWave(i)
const p = order.indexOf(i)
if (p >= 0) pos = p
if (!started) {started = true
if (startAt > 0 && i === order[0]) widget.seekTo(startAt * 1000)
}
widget.getCurrentSound((s ) => {if (!s) return
sounds[i] = s
loadWave(i, s.waveform_url)
st.title = s.title || st.title
st.art = art(s) || st.art
st.link = s.permalink_url || album
duration = s.duration || duration
emit()
})
})
}
let resolved = false
let early = -1
function fixFirst() {if (!resolved || early < 0) return
const e = early
early = -1
if ((st.index === e || want === e) && order[0] !== e && want !== STOP) {pos = 0
go(order[0])
}
}
function resolve(cb ) {widget.getSounds((list ) => {list = list || []
sounds = list
st.count = list.length
const used = {}
const seq = []
let found = 0
firsts.forEach((f ) => {for (let i = 0; i < list.length; i++) {const it = list[i] || {}
const t = String(it.title || "").toLowerCase()
if (!used[i] && ((t && t.indexOf(f) >= 0) || String(it.id) === f)) {used[i] = true
seq.push(i)
found++
break
}
}
})
for (let i = 0; i < list.length; i++) if (!used[i]) seq.push(i)
order = seq.length ? seq : [0]
resolved = found === firsts.length
if (st.index >= 0) {const p = order.indexOf(st.index)
if (p >= 0) pos = p
}
cb()
})
}
const sure = (f ) => (resolved ? f() : resolve(f))
function ensure(cb ) {if (widget && st.ready) return cb && cb()
if (cb) waiting.push(cb)
if (loading) return
loading = true
build()
frame = document.createElement("iframe")
frame.title = __t(name + " on SoundCloud")
frame.setAttribute("allow", "autoplay; encrypted-media")
frame.setAttribute("aria-hidden", "true")
frame.tabIndex = -1
frame.style.cssText = HIDE
frame.src =
"https://w.soundcloud.com/player/?url=" + encodeURIComponent(album) +
"&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false&buying=false&sharing=false&download=false&color=" + encodeURIComponent("#e8be68")
document.body.appendChild(frame)
loadApi(() => {widget = w.SC.Widget(frame)
const E = w.SC.Widget.Events
widget.bind(E.READY, () => {widget.setVolume(volume)
aimStart()
resolve(() => {st.ready = true
const go = waiting
waiting = []
go.forEach((f) => f())
emit()
let tries = 0
const more = () => {if (resolved || ++tries > 40) return
setTimeout(() => resolve(() => {fixFirst()
more()
}), 750)
}
more()
})
})
widget.bind(E.PLAY, onPlay)
widget.bind(E.PAUSE, () => {st.playing = false
emit()
})
widget.bind(E.FINISH, () =>
sure(() => {if (pos < order.length - 1) {pos += 1
go(order[pos])
} else {want = STOP
st.playing = false
st.pos = 0
emit()
}
})
)
widget.bind(E.PLAY_PROGRESS, (e ) => {if (!e || switching) return
st.pos = e.relativePosition || 0
heardMs = typeof e.currentPosition === "number" ? e.currentPosition : st.pos * duration
heardAt = Date.now()
emit()
})
})
}
function arm(ms ) {clearTimeout(guard)
guard = setTimeout(() => {if (!st.playing) {st.blocked = true
emit()
}
}, ms || 6000)
}
function play() {asked = Date.now()
cmdAt = asked
const now = !!(widget && st.ready)
st.open = true
peekY = w.scrollY
build()
emit()
place()
if (docked && docked.style.opacity === "0") {docked.style.translate = "0 0"
docked.style.opacity = "1"
docked.style.pointerEvents = ""
}
ensure(() => {if (st.index < 0 || want === STOP) {pos = 0
if (!resolved) early = order[0]
go(order[0])
} else widget.play()
arm(now ? 6000 : 1800)
})
}
function pause() {if (widget) widget.pause()
}
function toggle() {if (st.playing) pause()
else play()
}
function loadWave(i , url ) {const it = sounds[i]
const u = String(url || (it && it.waveform_url) || "")
if (waveFor === i && (!u || u === waveUrl)) return
if (waveFor !== i) wave = []
waveFor = i
waveUrl = u
if (!u || typeof fetch === "undefined") return
fetch(u.replace(/\.png(\?.*)?$/, ".json"))
.then((r) => r.json())
.then((j ) => {const raw = j && j.samples
if (waveFor !== i || waveUrl !== u || !raw || !raw.length) return
const n = raw.length
const k = Math.max(3, Math.round(n * 0.008))
const sum = [0]
for (let x = 0; x < n; x++) sum.push(sum[x] + (+raw[x] || 0))
const sm = []
for (let x = 0; x < n; x++) {const a = Math.max(0, x - k)
const b = Math.min(n, x + k + 1)
sm.push((sum[b] - sum[a]) / (b - a))
}
const sorted = sm.slice().sort((p, q) => p - q)
const lo = sorted[Math.floor(n * 0.1)]
const span = sorted[n - 1] - lo || 1
wave = sm.map((v) => Math.max(0, Math.min(1, (v - lo) / span)))
})
.catch(() => {})
}
function energy() {if (!st.playing || switching || !wave.length || !(duration > 0)) return 0
const ms = heardMs + (Date.now() - heardAt)
const x = Math.max(0, Math.min(1, ms / duration)) * (wave.length - 1)
const a = Math.floor(x)
const f = x - a
return wave[a] * (1 - f) + wave[Math.min(wave.length - 1, a + 1)] * f
}
function show(i ) {want = i
switching = true
st.pos = 0
heardMs = 0
heardAt = Date.now()
const it = sounds[i]
if (it && it.duration) duration = it.duration
loadWave(i)
if (it && it.title) {st.title = it.title
st.art = art(it) || st.art
st.link = it.permalink_url || st.link
}
emit()
}
function go(i ) {show(i)
cmdAt = Date.now()
widget.skip(i)
}
let late = ""
function titleIndex(t ) {for (let i = 0; i < sounds.length; i++) if (String((sounds[i] || {}).title || "").toLowerCase().indexOf(t) >= 0) return i
return -1
}
function chase(n , force ) {if (!late || !widget) return
resolve(() => {if (!late) return
const i = titleIndex(late)
if (i >= 0) {late = ""
early = -1
if ((force || want !== STOP) && (st.index !== i || !st.playing)) {const p = order.indexOf(i)
if (p >= 0) pos = p
go(i)
}
} else if (n < 24) setTimeout(() => chase(n + 1, force), 500)
else {late = ""
if (force && !st.playing) play()
}
})
}
function playTrack(title ) {const t = String(title || "").trim().toLowerCase()
if (!t) return play()
asked = Date.now()
cmdAt = asked
const now = !!(widget && st.ready)
st.open = true
peekY = w.scrollY
build()
emit()
place()
if (docked && docked.style.opacity === "0") {docked.style.translate = "0 0"
docked.style.opacity = "1"
docked.style.pointerEvents = ""
}
ensure(() => {const i = titleIndex(t)
early = -1
if (i >= 0) {late = ""
if (st.index === i && want !== STOP) {cmdAt = Date.now()
widget.play()
} else {const p = order.indexOf(i)
if (p >= 0) pos = p
go(i)
}
} else {late = t
setTimeout(() => chase(0, true), 300)
}
arm(now ? 6000 : 1800)
})
}
function jump(p ) {early = -1
late = ""
pos = (p + order.length) % order.length
go(order[pos])
arm()
}
function next() {if (!widget || !st.ready) return
sure(() => jump(pos + 1))
}
function prev() {if (!widget || !st.ready) return
if (st.pos * duration > 4000) {cmdAt = Date.now()
widget.seekTo(0)
return
}
sure(() => jump(pos - 1))
}
function seek(f ) {if (!widget) return
cmdAt = Date.now()
widget.getDuration((d ) => {if (d > 0) widget.seekTo(f * d)
if (!st.playing) widget.play()
})
}
function close() {clearTimeout(guard)
pause()
st.open = false
st.blocked = false
emit()
place()
}
function prepare() {if (!widget && !loading) ensure(null)
}
const api = {state: st,
prepare,
toggle,
play,
playTrack,
pause,
next,
prev,
seek,
close,
energy,
subscribe: (f ) => {subs.push(f)
try {f(st)
} catch (e) {}
return () => {const i = subs.indexOf(f)
if (i >= 0) subs.splice(i, 1)
}
},
}
w[SIG] = api
return api
}
export default function LinePlayer(props ) {const {src, start, volume, color, trackColor, pauseOnExit, label, style } = props
const startMark = props.startMark !== false
const accent = props.accent || "rgb(232, 190, 104)"
const audio = useRef (null)
const root = useRef (null)
const [playing, setPlaying] = useState(false)
const [pos, setPos] = useState(0)
const [title, setTitle] = useState("")
const [rest, setRest] = useState(start > 0 ? 0.03 : 0)
const onCanvas = RenderTarget.current() === RenderTarget.canvas
const sc = props.source === "SoundCloud"
const album = props.album || "https://soundcloud.com/balaguroff/sets/the-signal"
const albumName = props.albumName || "THE SIGNΛL"
const first = props.first || ""
const sig = useRef (null)
useEffect(() => {if (onCanvas || !src || sc) return
const a = sharedAudio(src, start)
if (!a) return
a.volume = Math.max(0, Math.min(1, volume / 100))
audio.current = a
let raf = 0
const sync = () => {if (a.duration > 0) {setPos(a.currentTime / a.duration)
setRest(Math.max(0, Math.min(1, start / a.duration)))
}
}
const onMeta = () => sync()
const tick = () => {sync()
raf = requestAnimationFrame(tick)
}
const onPlay = () => {setPlaying(true)
cancelAnimationFrame(raf)
raf = requestAnimationFrame(tick)
}
const onPause = () => {setPlaying(false)
cancelAnimationFrame(raf)
sync()
}
const onEnd = () => {setPlaying(false)
cancelAnimationFrame(raf)
setPos(0)
}
a.addEventListener("play", onPlay)
a.addEventListener("pause", onPause)
a.addEventListener("ended", onEnd)
a.addEventListener("loadedmetadata", onMeta)
if (!a.paused) onPlay()
else sync()
const mini = miniPlayer(accent)
const node = root.current
if (mini && node) {mini.bind(a, start, label)
mini.observe(node)
}
let io = null
if (pauseOnExit && root.current && typeof IntersectionObserver !== "undefined") {io = new IntersectionObserver((e) => {if (!e[e.length - 1].isIntersecting && !a.paused) a.pause()
})
io.observe(root.current)
}
return () => {cancelAnimationFrame(raf)
a.removeEventListener("play", onPlay)
a.removeEventListener("pause", onPause)
a.removeEventListener("ended", onEnd)
a.removeEventListener("loadedmetadata", onMeta)
if (io) io.disconnect()
if (mini && node) mini.unobserve(node)
audio.current = null
}
}, [src, volume, pauseOnExit, start, onCanvas, accent, label, sc])
useEffect(() => {if (onCanvas || !sc) return
const s = signalPlayer({album, name: albumName, first, accent, volume, startAt: 0, nav: "Nav pill" })
if (!s) return
sig.current = s
const off = s.subscribe((st ) => {setPlaying(!!st.playing)
setPos(st.pos || 0)
setTitle(st.open && st.title ? String(st.title) : "")
})
return () => {off()
sig.current = null
}
}, [sc, onCanvas, album, albumName, first, accent, volume, start])
useEffect(() => {if (onCanvas || !sc) return
const node = root.current
const s = sig.current
if (!node || !s || !s.prepare || typeof IntersectionObserver === "undefined") return
let ua = ""
let touch = false
try {ua = navigator.userAgent || ""
touch = window.matchMedia("(pointer: coarse)").matches
} catch (e) {}
const safari = /Safari\//.test(ua) && !/Chrome\/|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua)
if (!touch && !safari) return
const io = new IntersectionObserver((e) => {if (e.some((x) => x.isIntersecting)) {io.disconnect()
s.prepare()
}
},
{rootMargin: "2500px 0px" }
)
io.observe(node)
return () => io.disconnect()
}, [sc, onCanvas])
const warmSig = () => {if (sig.current && sig.current.prepare) sig.current.prepare()
}
const toggle = () => {if (sc) {if (sig.current) sig.current.toggle()
return
}
const a = audio.current
if (!a) return
if (!a.paused) {a.pause()
return
}
if (a.currentTime < start) {try {a.currentTime = start
} catch (e) {}
}
a.play().catch(() => {})
}
const seek = (e ) => {if (sc) {const s = sig.current
if (!s) return
const box = e.currentTarget.getBoundingClientRect()
const f = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width))
if (!s.state.open || !s.state.ready) s.play()
else {s.seek(f)
setPos(f)
}
return
}
const a = audio.current
if (!a || !(a.duration > 0)) return
const r = e.currentTarget.getBoundingClientRect()
const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))
a.currentTime = f * a.duration
setPos(f)
if (a.paused) a.play().catch(() => {})
}
const live = playing || pos > rest
const at = live ? pos : rest
if (sc) {const firstTitle = (first.split(";")[0] || "").trim() || label
const name = title || firstTitle
return (jsx("div", {ref: root, className: "lnq-w", style: {...style, width: "100%" }, onPointerEnter: warmSig, onTouchStart: warmSig, onFocusCapture: warmSig }, jsx("style", {dangerouslySetInnerHTML: {__html: `
.lnq-w{display:flex;align-items:center;min-width:0}
.lnq{all:unset;box-sizing:border-box;flex:0 0 auto;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:${accent};box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);transition:box-shadow .25s ease,background-color .25s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.lnq svg{display:block}
.lnq:hover{box-shadow:inset 0 0 0 1px rgba(232,190,104,.85),0 0 22px rgba(232,190,104,.2);background-color:rgba(232,190,104,.08)}
.lnq.on{animation:lnq-glow 3.6s ease-in-out infinite}
@keyframes lnq-glow{0%,100%{box-shadow:inset 0 0 0 1px ${accent},0 0 12px rgba(232,190,104,.12)}50%{box-shadow:inset 0 0 0 1px ${accent},0 0 22px rgba(232,190,104,.28)}}
.lnq:focus{outline:none}
html.kbd-nav .lnq:focus-visible{outline:1px solid ${accent};outline-offset:3px}
@media (pointer:coarse){.lnq{width:44px;height:44px}}
@media (max-width:809.98px){[data-sloj="Footer"] .lnq-w,footer .lnq-w{width:100%;height:76px}}
@media (hover:none){.lnq:hover{box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);background-color:transparent}}
@media (prefers-reduced-motion:reduce){.lnq.on{animation:none;box-shadow:inset 0 0 0 1px ${accent},0 0 16px rgba(232,190,104,.18)}}
` } }), jsx("button", {type: "button", className: "lnq" + (playing ? " on" : ""), "aria-pressed": playing, "aria-label": (playing ? "Pause " : "Play ") + name, onClick: toggle }, playing ? (jsx("svg", {width: "12", height: "13", viewBox: "0 0 10 12", "aria-hidden": "true" }, jsx("rect", {x: "1.5", y: "1", width: "2.2", height: "10", rx: "0.8", fill: "currentColor" }), jsx("rect", {x: "6.3", y: "1", width: "2.2", height: "10", rx: "0.8", fill: "currentColor" }))
) : (jsx("svg", {width: "12", height: "13", viewBox: "0 0 10 12", "aria-hidden": "true", style: {marginLeft: 2 } }, jsx("path", {d: "M1.6 1.3 L9 6 L1.6 10.7 Z", fill: "currentColor" }))
)))
)
}
return (jsx("div", {ref: root, className: "lnp", style: {...style, width: "100%" }, onPointerEnter: () => warm(audio.current), onTouchStart: () => warm(audio.current), onFocusCapture: () => warm(audio.current) }, jsx("style", {dangerouslySetInnerHTML: {__html: `
.lnp{display:flex;align-items:center;gap:12px;user-select:none;-webkit-user-select:none}
.lnp-b{all:unset;box-sizing:border-box;cursor:pointer;flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.28);color:${color};transition:border-color .2s ease,color .2s ease,background .2s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.lnp-b:hover,.lnp-b.on{border-color:${accent};color:${accent}}
.lnp-b.on{animation:lnp-glow 3.6s ease-in-out infinite}
@keyframes lnp-glow{0%,100%{box-shadow:0 0 12px rgba(232,190,104,.12)}50%{box-shadow:0 0 22px rgba(232,190,104,.28)}}
@media (prefers-reduced-motion:reduce){.lnp-b.on{animation:none;box-shadow:0 0 16px rgba(232,190,104,.18)}}
.lnp-b:active{background:rgba(255,255,255,.07)}
.lnp-b:focus-visible{outline:1px solid ${accent};outline-offset:0;border-color:${accent}}
.lnp-s{position:relative;flex:0 1 96px;min-width:36px;height:24px;cursor:pointer;touch-action:manipulation}
@media (pointer:coarse){.lnp-b{width:48px;height:48px}.lnp-s{height:44px;min-width:28px}}
` } }), jsx("button", {type: "button", className: "lnp-b" + (playing ? " on" : ""), "aria-label": (playing ? "Pause " : "Play the track ") + label, title: (playing ? "Pause " : "Play the track ") + label, onClick: toggle }, playing ? (jsx("svg", {width: "11", height: "13", viewBox: "0 0 10 12", "aria-hidden": "true" }, jsx("rect", {x: "1", y: "1", width: "2.4", height: "10", rx: "0.8", fill: "currentColor" }), jsx("rect", {x: "6.6", y: "1", width: "2.4", height: "10", rx: "0.8", fill: "currentColor" }))
) : (jsx("svg", {width: "11", height: "13", viewBox: "0 0 10 12", "aria-hidden": "true", style: {marginLeft: 2 } }, jsx("path", {d: "M1.6 1.3 L9 6 L1.6 10.7 Z", fill: "currentColor" }))
)), jsx("div", {className: "lnp-s", onClick: seek }, jsx("div", {style: {position: "absolute", left: 0, right: 0, top: "calc(50% - 1.5px)", height: 3, borderRadius: 2, background: trackColor, overflow: "hidden" } }, startMark && jsx("div", {style: {position: "absolute", left: 0, top: 0, width: 16, height: "100%", background: "linear-gradient(90deg, " + accent + " 0%, " + accent + " 55%, rgba(0, 0, 0, 0) 100%)", opacity: 0.9 } }), jsx("div", {style: {position: "absolute", left: 0, top: 0, width: (live ? pos : 0) * 100 + "%", height: "100%", background: accent } })), jsx("div", {style: {position: "absolute", left: "calc(" + at * 100 + "% - 4.5px)", top: "calc(50% - 4.5px)", width: 9, height: 9, borderRadius: 5, background: accent } })))
)
}
LinePlayer.defaultProps = {src: "",
start: 5,
volume: 40,
color: "rgba(255, 255, 255, 0.9)",
trackColor: "rgb(42, 47, 54)",
accent: "rgb(232, 190, 104)",
pauseOnExit: false,
startMark: true,
label: "music",
source: "File",
album: "https://soundcloud.com/balaguroff/sets/the-signal",
albumName: "THE SIGNΛL",
first: "We Fly Instead; Shadow of Wings",
}
