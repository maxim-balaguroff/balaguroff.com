import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const TEXT = "var(--token-0db4cee0-ede2-4555-beac-72031fa90552, rgb(255, 255, 255))"
const LABEL = "rgba(245, 245, 245, 0.62)"
const CSS =
".X{font-family:FONT;color:TEXT;--s5:17px}@media (max-width: 1199.98px){.X{--s5:16px}}" +
".X .p+.p{margin-top:22px}" +
".X .l{margin:0 0 4px;font-size:14px;line-height:1.45;color:LABEL}" +
".X .t{margin:0;font-size:var(--s5);line-height:1.5;color:TEXT}" +
".X a{color:LINK;text-decoration:none;transition:color .2s}" +
".X a:hover{color:HOVER}" +
".X a:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:3px;border-radius:2px}" +
".X details{margin-top:26px}" +
".X summary{display:inline-flex;align-items:center;gap:8px;min-height:28px;cursor:pointer;list-style:none;font-size:LSZpx;letter-spacing:.01em;color:LCOL;transition:color .2s}" +
".X summary::-webkit-details-marker{display:none}" +
".X summary::marker{content:''}" +
".X summary:after{content:'';width:6px;height:6px;margin-top:-3px;border-right:1.4px solid currentColor;border-bottom:1.4px solid currentColor;transform:rotate(45deg);transition:transform .25s ease}" +
".X details[open] summary:after{margin-top:3px;transform:rotate(-135deg)}" +
".X summary:hover{color:#fff}" +
".X summary:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:4px;border-radius:2px}" +
".X .b{padding-top:16px}" +
"@media (max-width: 809.98px){.X .p+.p{margin-top:20px}.X .t{color:rgba(240,241,247,.94)}.X details{margin-top:22px}}" +
"@media (prefers-reduced-motion: reduce){.X summary:after,.X summary,.X a{transition:none}}"
function hash(s ) {let x = 0
for (let i = 0; i < s.length; i++) x = (Math.imul(x, 31) + s.charCodeAt(i)) >>> 0
return x.toString(36)
}
function inline(text , key ) {const out = []
const re = /\[([^\]]+)\]\(([^)\s]+)\)/g
let last = 0
let i = 0
let m
while ((m = re.exec(text))) {if (m.index > last) out.push(text.slice(last, m.index))
const href = m[2]
const ext = vneshnij(href)
out.push(jsx("a", {key: key + "-" + i++, href: href, ...(ext ? {target: "_blank", rel: "noopener" } : {}) }, m[1])
)
last = re.lastIndex
}
if (last < text.length) out.push(text.slice(last))
return out
}
function parse(src ) {const shown = []
const hidden = []
let cur = shown
for (const raw of String(src || "").split("\n")) {const line = raw.trim()
if (!line) continue
if (/^-{3,}$/.test(line)) {cur = hidden
continue
}
const k = line.indexOf(" | ")
if (k > 0) cur.push({label: line.slice(0, k).trim(), text: line.slice(k + 3).trim() })
else cur.push({label: "", text: line })
}
return {shown, hidden }
}
function Part({p, k }) {return (jsx("div", {className: "p" }, p.label ? jsx("p", {className: "l" }, p.label) : null, jsx("p", {className: "t" }, inline(p.text, k)))
)
}
export default function CaseWork(props) {const style = props.style
const {shown, hidden } = parse(props.parts)
const link = props.linkColor || "rgb(232, 190, 104)"
const hover = props.linkHover || "rgb(246, 212, 138)"
const lsz = props.labelSize || 13
const lcol = props.labelColor || "rgba(200, 203, 216, 0.62)"
const id = "cw" + hash([link, hover, lsz, lcol].join("|"))
const css = CSS.split(".X")
.join("." + id)
.split("FONT").join(FONT)
.split("TEXT").join(TEXT)
.split("LABEL").join(LABEL)
.split("LINK").join(link)
.split("HOVER").join(hover)
.split("LSZ").join(String(lsz))
.split("LCOL").join(lcol)
if (!shown.length && !hidden.length) return jsx("div", {style: {...style } })
return (jsx("div", {className: id, style: {...style, width: "100%", maxWidth: props.maxWidth ? props.maxWidth : undefined } }, jsx("style", {dangerouslySetInnerHTML: {__html: css } }), shown.map((p, i) => (jsx(Part, {key: "s" + i, p: p, k: "s" + i })
)), hidden.length ? (jsx("details", null, jsx("summary", null, props.details || "Details"), jsx("div", {className: "b" }, hidden.map((p, i) => (jsx(Part, {key: "h" + i, p: p, k: "h" + i })
))))
) : null)
)
}
CaseWork.displayName = "CaseWork"
