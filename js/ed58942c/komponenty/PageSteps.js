import { h as jsx } from "../react.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const CSS = `
.pgst{display:flex;flex-wrap:wrap;align-items:center;margin:0;padding:0;list-style:none;font:500 clamp(10.5px,3.06vw,12px)/1 ${FONT};letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.pgst li{display:flex;align-items:center;margin:0;padding:0}
.pgst li + li:before{content:"";display:block;width:12px;height:1px;background:rgba(255,255,255,.24);margin:0 9px}
.pgst a,.pgst .cur{display:inline-flex;align-items:center;gap:7px;padding:15px 0;text-decoration:none;color:rgba(200,203,216,.72);-webkit-tap-highlight-color:transparent;outline:none}
.pgst .n{font-variant-numeric:tabular-nums;opacity:.72}
.pgst .cur{color:${GOLD}}
.pgst a:focus-visible{outline:1px solid ${GOLD};outline-offset:3px;border-radius:2px}
@media (hover:hover){.pgst a:hover{color:#fff}}
`
export default function PageSteps({steps, current, style } ) {const list = String(steps || "")
.split(";")
.map((s) => s.trim())
.filter(Boolean)
const cur = Math.max(1, Math.min(list.length || 1, Math.round(current || 1)))
const go = (e , n ) => {const all = document.querySelectorAll('[data-page-step="' + n + '"]')
let t = null
all.forEach((el) => {if (!t && el.getBoundingClientRect().width > 0) t = el
})
if (!t) return
e.preventDefault()
const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
;(t ).scrollIntoView({behavior: calm ? "auto" : "smooth", block: "start" })
}
if (!list.length) return null
return (jsx("nav", {"aria-label": "Parts of this page", "data-page-step": cur, style: {...style, scrollMarginTop: 84 } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("ol", {className: "pgst" }, list.map((s, i) => {const n = i + 1
const body = (jsx(jsx.F, null, jsx("span", {className: "n", translate: "no" }, "0" + n), jsx("span", null, s))
)
return (jsx("li", {key: i }, n === cur ? (jsx("span", {className: "cur", "aria-current": "step" }, body)
) : (jsx("a", {href: "#part-" + n, onClick: (e) => go(e, n) }, body)
))
)
})))
)
}
PageSteps.defaultProps = {steps: "Questions; Work; Tools", current: 1 }
