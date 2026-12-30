import { h as jsx } from "../react.js"
import {useEffect, useRef, useState } from "../react.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const CSS = ".tp{width:100%;container-type:inline-size;font-family:" + FONT + "}" +
".tp .lb{margin:0 0 10px;font-size:14px;line-height:1.45;font-weight:400;color:rgba(245,245,245,.72)}" +
".tp .ps{display:flex;flex-wrap:wrap;gap:8px 6px}" +
".tp .pl{position:relative;display:inline-flex;align-items:center;flex:none;min-height:36px;padding:0 11px;box-sizing:border-box;border-radius:999px;border:1px solid rgba(255,255,255,.28);font-size:14px;font-weight:500;line-height:1.2;color:#fff;white-space:nowrap;cursor:pointer;user-select:none;transition:border-color .2s,color .2s}" +
".tp .pl:hover{border-color:rgba(255,255,255,.55)}" +
".tp .pl.on{border-color:" + GOLD + ";color:" + GOLD + "}" +
".tp .pl input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}" +
".tp .pl:has(input:focus-visible){outline:1px solid rgba(255,255,255,.6);outline-offset:3px}" +
".tp .hn{margin:12px 0 0;font-size:14px;line-height:1.45;color:rgb(141,144,150)}" +
"@container (max-width:662px){.tp .ps{gap:8px 5px}.tp .pl{padding:0 10px;font-size:12px}}" +
"@container (max-width:575px){.tp .pl{padding:0 7px}}" +
"@container (max-width:538px){.tp .ps{flex-wrap:nowrap;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;margin:-4px 0 -4px 0;padding:4px 24px 4px 0;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent)}.tp .ps::-webkit-scrollbar{display:none}.tp .pl{padding:0 13px;font-size:14px}}"
function parse(s) {return String(s || "").split("\n").map((x) => x.trim()).filter(Boolean).map((x) => {const [k, l, h] = x.split("|")
return {key: (k || "").trim(), label: (l || "").trim(), hint: (h || "").trim() }
}).filter((o) => o.key && o.label)
}
function sourceOf() {try {const q = new URLSearchParams(window.location.search).get("from")
if (q) return q.slice(0, 80)
const prev = window.sessionStorage.getItem("bg_prev_path")
if (prev && prev !== window.location.pathname) return prev
const r = document.referrer
if (r) {const u = new URL(r)
return u.host === window.location.host ? u.pathname : u.host
}
} catch (e) {}
return "direct"
}
export default function TopicPicker(props) {const opts = parse(props.options)
const [sel, setSel] = useState("")
const [src, setSrc] = useState("")
useEffect(() => {if (typeof window === "undefined") return
try {const t = new URLSearchParams(window.location.search).get("topic")
if (t && opts.some((o) => o.key === t)) setSel(t)
} catch (e) {}
setSrc(sourceOf())
}, [])
const shown = sel || ((RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export) ? props.preview || "" : "")
const cur = opts.find((o) => o.key === shown)
const name = props.name || "Topic"
const box = useRef(null)
const line = useRef(null)
useEffect(() => {const l = line.current
const on = l && l.querySelector(".on")
if (!on) return
const show = () => {if (l.scrollWidth <= l.clientWidth + 1) return
const a = l.getBoundingClientRect()
const b = on.getBoundingClientRect()
if (b.left >= a.left && b.right <= a.right - 32) return
l.scrollLeft += (b.left - a.left - (a.width - b.width) / 2) / (l.currentCSSZoom || 1)
}
show()
if (typeof ResizeObserver === "undefined") return
const ro = new ResizeObserver(show)
ro.observe(on)
return () => ro.disconnect()
}, [sel])
useEffect(() => {if (!props.quiet || !cur || !cur.hint || !box.current) return
const f = box.current.closest("form")
const ta = f && (f.querySelector('textarea[name="Message"]') || f.querySelector("textarea"))
if (ta) ta.setAttribute("placeholder", __t(cur.hint))
}, [props.quiet, shown])
if (props.quiet) {return (jsx("div", {ref: box, className: "tp-q", "aria-hidden": "true", style: {...props.style, height: 0, overflow: "hidden" } }, cur ? jsx("input", {type: "hidden", name: name, value: cur.label }) : null, jsx("input", {type: "hidden", name: "Source", value: src }))
)
}
return (jsx("div", {className: "tp", style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("p", {className: "lb", id: "tp-label" }, props.label || name), jsx("div", {ref: line, className: "ps", role: "radiogroup", "aria-labelledby": "tp-label" }, opts.map((o) => (jsx("label", {key: o.key, className: "pl" + (shown === o.key ? " on" : "") }, jsx("input", {type: "radio", name: name, value: o.label, checked: shown === o.key, onChange: () => setSel(o.key) }), jsx("span", null, o.label))
))), cur && cur.hint ? jsx("p", {className: "hn", "aria-live": "polite" }, cur.hint) : null, jsx("input", {type: "hidden", name: "Source", value: src }))
)
}
TopicPicker.displayName = "Topic picker"
