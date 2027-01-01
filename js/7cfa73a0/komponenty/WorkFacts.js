import { h as jsx } from "../react.js"
import {useEffect, useRef, useState } from "../react.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
export default function WorkFacts(props) {const style = props.style
const facts = typeof props.facts === "string" ? props.facts : ""
const target = props.target || "Work full text"
const more = props.more || "Read more"
const less = props.less || "Show less"
const accent = props.accent || "rgb(232, 190, 104)"
const items = facts.split("\n").map((s) => s.trim()).filter(Boolean)
const [open, setOpen] = useState(false)
const [links, setLinks] = useState([])
const ref = useRef(null)
const sel = '[data-sloj="' + target + '"]'
useEffect(() => {const host = ref.current
const scope = (host && host.parentElement && host.parentElement.parentElement) || document
const t = scope.querySelector(sel) || document.querySelector(sel)
if (!t) return
const seen = new Set()
const found = []
t.querySelectorAll("a[href]").forEach((a) => {const href = a.getAttribute("href")
if (!href || seen.has(href)) return
seen.add(href)
found.push({href, text: (a.textContent || "").trim(), ext: a.getAttribute("target") === "_blank" })
})
setLinks(found)
}, [sel, facts])
useEffect(() => {document.querySelectorAll(sel).forEach((el) => {if (open) el.setAttribute("data-open", "")
else el.removeAttribute("data-open")
})
}, [open, sel])
if (!items.length) return null
return (jsx("div", {ref: ref, className: "wfacts", style: {...style, width: "100%", fontFamily: FONT, color: "#fff" } }, jsx("style", {dangerouslySetInnerHTML: {__html: `
@media (max-width: 809.98px){ ${sel}:not([data-open]){display:none !important} }
.wfacts ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.wfacts li{position:relative;padding-left:18px;font-size:16px;line-height:1.5;color:rgba(240,241,247,.94)}
.wfacts li:before{content:"";position:absolute;left:0;top:.62em;width:7px;height:7px;border-radius:50%;background:${accent}}
.wfacts .lk{margin:16px 0 0;font-size:14px;line-height:1.45;color:rgba(200,203,216,.8)}
.wfacts .lk a{color:#fff;text-decoration:underline;text-decoration-color:rgba(255,255,255,.35);text-underline-offset:3px}
.wfacts .lk a:hover{color:${accent}}
.wfacts .lk .sep{margin:0 6px;color:rgba(255,255,255,.35)}
.wfacts button{margin-top:18px;background:none;border:1px solid rgba(255,255,255,.22);border-radius:999px;color:#fff;font:inherit;font-size:14px;line-height:1;padding:10px 16px;cursor:pointer}
.wfacts button .ar{color:${accent};margin-left:8px;display:inline-block;transition:transform .2s}
.wfacts button[aria-expanded="true"] .ar{transform:rotate(180deg)}
` } }), jsx("ul", null, items.map((s, i) => (jsx("li", {key: i }, s)
))), links.length ? (jsx("p", {className: "lk" }, links.map((l, i) => (jsx("span", {key: i }, i > 0 && jsx("span", {className: "sep", "aria-hidden": "true" }, "·"), jsx("a", {href: l.href, ...(l.ext ? {target: "_blank", rel: "noopener" } : {}) }, l.text))
)))
) : null, jsx("button", {type: "button", "aria-expanded": open, onClick: () => setOpen((o) => !o) }, open ? less : more, jsx("span", {className: "ar", "aria-hidden": "true" }, "↓")))
)
}
WorkFacts.displayName = "WorkFacts"
