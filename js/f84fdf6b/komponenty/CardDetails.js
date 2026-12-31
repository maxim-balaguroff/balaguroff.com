import { h as jsx } from "../react.js"
import {useId, useState } from "../react.js"
const CSS =
".cdtl{margin:0;font-family:Geist,\"Geist Placeholder\",sans-serif}" +
".cdtl-row{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;min-height:28px}" +
".cdtl-btn{display:inline-flex;align-items:center;gap:8px;min-height:28px;margin:0;padding:0;border:0;background:none;cursor:pointer;font:500 14px/1.25 Geist,\"Geist Placeholder\",sans-serif;color:#9a9b96;-webkit-tap-highlight-color:transparent}" +
".cdtl-btn:after{content:'';flex:none;width:6px;height:6px;margin-top:-3px;border-right:1.4px solid currentColor;border-bottom:1.4px solid currentColor;transform:rotate(45deg)}" +
".cdtl-btn[aria-expanded=true]:after{margin-top:3px;transform:rotate(-135deg)}" +
".cdtl-btn:hover{color:#f3f1ed}" +
".cdtl-btn:focus-visible,.cdtl-lk:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:3px;border-radius:2px}" +
".cdtl-lk{font:400 16px/1.5 Geist,\"Geist Placeholder\",sans-serif;color:rgb(232,190,104);text-decoration:none;white-space:nowrap}" +
".cdtl-lk:hover{text-decoration:underline;text-underline-offset:3px}" +
".cdtl p{margin:6px 0 4px;font-size:16px;line-height:1.5;font-weight:400;color:rgba(255,255,255,.72)}" +
".cdtl-in{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:rgba(255,255,255,.4)}" +
".cdtl-in:hover{color:#fff}"
const rich = (t ) => {const out = []
const re = /\[([^\]]+)\]\(([^)\s]+)\)/g
let last = 0
let m
while ((m = re.exec(t))) {if (m.index > last) out.push(t.slice(last, m.index))
out.push(jsx("a", {key: m.index, className: "cdtl-in", href: m[2] }, m[1])
)
last = m.index + m[0].length
}
if (!out.length) return t
if (last < t.length) out.push(t.slice(last))
return out
}
export default function CardDetails(props ) {const {summary, text, linkText, href, style } = props
const [open, setOpen] = useState(false)
const id = "cdtl-" + useId().replace(/[^a-zA-Z0-9]/g, "")
const parts = String(text || "").split(/\n+/).map((t) => t.trim()).filter(Boolean)
return (jsx("div", {style: {...style }, className: "cdtl" }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("div", {className: "cdtl-row" }, jsx("button", {type: "button", className: "cdtl-btn", "aria-expanded": open, "aria-controls": id, onClick: () => setOpen(!open) }, summary || "Details"), linkText ? (jsx("a", {className: "cdtl-lk", href: href || "/contact" }, linkText)
) : null), jsx("div", {id: id, hidden: !open }, parts.map((t, i) => (jsx("p", {key: i }, rich(t))
))))
)
}
CardDetails.displayName = "Card details"
