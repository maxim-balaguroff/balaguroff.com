import { h as jsx } from "../react.js"
import {useEffect, useRef, useState, } from "../react.js"
import { RenderTarget, Link } from "../sreda.js"
const PHONE_CARD = "linear-gradient(180deg, rgb(32, 33, 41) 0%, rgb(21, 22, 28) 62%)"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const TEXT = '"Geist", "Geist Placeholder", sans-serif'
const MUTED = "rgba(245, 245, 245, 0.56)"
const FAINT = "rgba(245, 245, 245, 0.34)"
const CARD = "rgb(15, 15, 15)"
const ICE = "rgb(176, 223, 230)"
const GOLD = "rgb(232, 190, 104)"
const GOLD_SOFT = "rgb(232, 190, 104)"
const EASE = "cubic-bezier(.2, .7, .2, 1)"
function useSeen() {const ref = useRef (null)
const [seen, setSeen] = useState(false)
useEffect(() => {const el = ref.current
const target = RenderTarget.current()
const frozen = target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export
const calm = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
if (!el || frozen || calm || typeof IntersectionObserver === "undefined") {setSeen(true)
return
}
const io = new IntersectionObserver((entries) => {if (entries.some((e) => e.isIntersecting)) {setSeen(true)
io.disconnect()
}
},
{threshold: 0.2 }
)
io.observe(el)
return () => io.disconnect()
}, [])
return {ref, seen }
}
const small = {fontFamily: FONT, fontSize: 13, letterSpacing: "0.01em" }
function Stage({children } ) {return (jsx("svg", {viewBox: "0 0 280 132", width: "100%", style: {display: "block", overflow: "visible" }, "aria-hidden": "true" }, children)
)
}
function Ranked({on, airy } ) {const rows = [{id: "T3", a: 0.46, m: 0.68, b: 0.98, call: "Ready to drill", tone: 1 },
{id: "T1", a: 0.34, m: 0.56, b: 0.84, call: "Ready to drill", tone: 0.82 },
{id: "T5", a: 0.2, m: 0.42, b: 0.72, call: "Needs more data", tone: 0.5 },
{id: "T2", a: 0.12, m: 0.28, b: 0.54, call: "Needs more data", tone: 0.4 },
{id: "T4", a: 0.04, m: 0.12, b: 0.3, call: "Set aside", tone: 0.2 },
]
const left = 34
const span = 150
return (jsx(Stage, null, jsx("text", {x: 0, y: 8, fill: airy ? MUTED : FAINT, style: small }, "Drilling targets · P90 · P50 · P10"), rows.map((r, i) => {const y = 28 + i * 23
const x = left + r.a * span
const w = (r.b - r.a) * span
const delay = 0.15 + i * 0.11
return (jsx("g", {key: r.id }, jsx("text", {x: 0, y: y + 4, fill: MUTED, style: small }, r.id), jsx("line", {x1: left, x2: left + span, y1: y, y2: y, stroke: "white", strokeOpacity: 0.08 }), jsx("rect", {x: x, y: y - 3, width: w, height: 6, rx: 3, fill: ICE, fillOpacity: r.tone, style: {transformBox: "fill-box", transformOrigin: "left center", transform: on ? "scaleX(1)" : "scaleX(0)", transition: "transform 1s " + EASE + " " + delay + "s" } }), jsx("rect", {x: left + r.m * span - 1, y: y - 6, width: 2, height: 12, rx: 1, fill: "white", style: {opacity: on ? 1 : 0, transition: "opacity .5s ease " + (delay + 0.6) + "s" } }), jsx("text", {x: 280, y: y + 4, textAnchor: "end", fill: r.call === "Ready to drill" ? GOLD : r.tone > 0.6 ? "rgba(245, 245, 245, 0.9)" : MUTED, style: {...small, opacity: on ? 1 : 0, transition: "opacity .5s ease " + (delay + 0.7) + "s" } }, r.call))
)
}))
)
}
function Reliability({on } ) {const cols = 25
const rows = 9
const pitch = 280 / cols
const size = pitch - 1.8
const cells = []
for (let c = 0; c < cols; c++) {for (let r = 0; r < rows; r++) {const wave = 0.68 + 0.26 * Math.sin(c * 0.37 + 1.1) * Math.cos(r * 0.62 + 0.4)
const body = 1.15 * Math.exp(-((c - 14.5) * (c - 14.5)) / 26 - ((r - 4.6) * (r - 4.6)) / 7)
const side = 0.5 * Math.exp(-((c - 4) * (c - 4)) / 8 - ((r - 1) * (r - 1)) / 4)
const s = wave - body - side
const o = s > 0.55 ? 0.78 : s > 0.2 ? 0.3 : 0.08
cells.push({x: c * pitch, y: r * pitch - 4, o, weak: o < 0.1, d: 0.1 + c * 0.05 + r * 0.012 })
}
}
const key = (x , name , o ) => (jsx("g", null, jsx("rect", {x: x, y: 118, width: 10, height: 10, rx: 2, fill: ICE, fillOpacity: o }), jsx("text", {x: x + 15, y: 128, fill: MUTED, style: small }, name))
)
return (jsx(Stage, null, cells.map((c, i) => (jsx("rect", {key: i, x: c.x, y: c.y, width: size, height: size, rx: 2, fill: c.weak ? "white" : ICE, fillOpacity: on ? c.o : 0, style: {transition: "fill-opacity .6s ease " + c.d + "s" } })
)), key(0, "Reliable", 0.78), key(74, "Partly reliable", 0.3), key(186, "Not reliable", 0.08))
)
}
function Survey({on } ) {const left = 74
const right = 272
const top = 16
const lines = 8
const gap = 13
let d = "M" + left + " " + top
for (let i = 0; i < lines; i++) {const y = top + i * gap
const toRight = i % 2 === 0
d += " L" + (toRight ? right - 6 : left + 6) + " " + y
if (i < lines - 1) d += " Q" + (toRight ? right + 3 : left - 3) + " " + (y + gap / 2) + " " + (toRight ? right - 6 : left + 6) + " " + (y + gap)
}
const ties = [left + 44, left + 104, left + 164]
return (jsx(Stage, null, jsx("text", {x: 0, y: 84, fill: MUTED, style: small }, jsx("tspan", {x: 0, dy: -8 }, "Continue"), jsx("tspan", {x: 0, dy: 15 }, "or stop")), jsx("path", {d: "M10 " + (top + 44) + " C 30 " + (top + 44) + " 44 " + top + " " + left + " " + top, fill: "none", stroke: ICE, strokeOpacity: 0.55, pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: on ? 0 : 1, style: {transition: "stroke-dashoffset .8s ease .1s" } }), jsx("circle", {cx: 10, cy: top + 44, r: 4.5, fill: CARD, stroke: ICE, strokeOpacity: 0.9, style: {opacity: on ? 1 : 0, transition: "opacity .4s ease" } }), jsx("rect", {x: left - 8, y: top - 8, width: right - left + 16, height: (lines - 1) * gap + 16, rx: 3, fill: "none", stroke: "white", strokeOpacity: 0.14 }), ties.map((x, i) => (jsx("line", {key: i, x1: x, x2: x, y1: top - 8, y2: top + (lines - 1) * gap + 8, stroke: "white", strokeOpacity: on ? 0.22 : 0, strokeDasharray: "2 3", style: {transition: "stroke-opacity .6s ease " + (1.8 + i * 0.15) + "s" } })
)), jsx("path", {d: d, fill: "none", stroke: ICE, strokeWidth: 1.2, strokeLinecap: "round", pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: on ? 0 : 1, style: {transition: "stroke-dashoffset 2.2s ease-in-out .5s" } }))
)
}
function Archive({on } ) {const rows = [0, 1, 2, 3, 4]
return (jsx(Stage, null, [2, 1, 0].map((p) => (jsx("g", {key: p, transform: "rotate(" + (p - 1) * 2.4 + " 38 62)" }, jsx("rect", {x: 8 + p * 5, y: 10 + p * 4, width: 58, height: 92, rx: 2.5, fill: CARD, stroke: "white", strokeOpacity: 0.2 + (2 - p) * 0.12 }), p === 0
? [24, 34, 44, 54, 64, 74, 84].map((y, i) => jsx("line", {key: y, x1: 16, x2: i % 3 === 2 ? 42 : 58, y1: y, y2: y, stroke: "white", strokeOpacity: 0.2 }))
: null)
)), rows.map((r) => {const y = 18 + r * 21
const delay = 0.3 + r * 0.17
return (jsx("g", {key: r }, jsx("path", {d: "M68 " + (28 + r * 12) + " C 92 " + (28 + r * 12) + " 96 " + y + " 122 " + y, fill: "none", stroke: ICE, strokeOpacity: 0.55, pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: on ? 0 : 1, style: {transition: "stroke-dashoffset .8s ease " + delay + "s" } }), jsx("rect", {x: 126, y: y - 7, width: 132, height: 14, rx: 3, fill: "white", fillOpacity: on ? 0.06 : 0, style: {transition: "fill-opacity .5s ease " + (delay + 0.4) + "s" } }), jsx("rect", {x: 132, y: y - 1.5, width: 30 + ((r * 13) % 24), height: 3, rx: 1.5, fill: "white", fillOpacity: on ? 0.42 : 0, style: {transition: "fill-opacity .5s ease " + (delay + 0.5) + "s" } }), jsx("rect", {x: 190, y: y - 1.5, width: 22 + ((r * 7) % 16), height: 3, rx: 1.5, fill: "white", fillOpacity: on ? 0.22 : 0, style: {transition: "fill-opacity .5s ease " + (delay + 0.5) + "s" } }), jsx("path", {d: "M270 " + y + " l3 3 l6 -6", fill: "none", stroke: ICE, strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: on ? 0 : 1, style: {transition: "stroke-dashoffset .4s ease " + (delay + 0.9) + "s" } }))
)
}))
)
}
const CARDS = [{href: "/cases/target-ranking", ask: "Which drilling target comes first?", gets: "A single ranked list of drilling targets, with the data that would change the order", result: "Team result · North Kara Sea · 7 new prospects for exploration drilling", Visual: Ranked, side: "A" },
{href: "/cases/seismic-reliability", ask: "Can this seismic data be trusted?", gets: "A reliability map: where the seismic image is reliable, where it is not and why", result: "Applied research · related paper", Visual: Reliability, side: "B" },
{href: "/cases/surface-to-depth", ask: "What should the next geophysical survey be?", gets: "A staged exploration programme. UAV data is one of the methods", result: "Two exploration programmes, one at proposal\u00a0stage", Visual: Survey, side: "C" },
{href: "/cases/digital-geology", ask: "What is already in the archive?", gets: "Scripts cross-check documents from old wells. A geologist resolves the conflicts", result: "Pilot project at a producing oil and gas\u00a0field", Visual: Archive, side: "D" },
]
const TOOLS = true
const CSS = [".dcr{--s2:40px;--s3:24px}",
"@media (max-width:1199.98px){.dcr{--s2:36px;--s3:22px}}",
"@media (max-width:809.98px){.dcr{--s2:30px;--s3:20px}}",
".dcx-go::after{content:'';position:absolute;inset:0}",
".dcx-go:focus-visible{outline:none}",
".dcx:has(.dcx-go:focus-visible){box-shadow:inset 0 0 0 1.5px rgb(232, 190, 104)!important}",
".dcx-proof{position:relative;z-index:1;color:rgba(245, 245, 245, 0.92);text-decoration:none}",
".dcx-proof:hover,.dcx-proof:focus-visible{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;outline:none}",
".dcx{--mx:50%;--my:40%;isolation:isolate}",
".dcx::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;background:radial-gradient(240px circle at var(--mx) var(--my),rgba(232,190,104,.15),transparent 70%);opacity:0;transition:opacity .4s ease}",
".dcx::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:radial-gradient(200px circle at var(--mx) var(--my),rgb(232,190,104),transparent 72%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0;transition:opacity .4s ease}",
"@media (hover:hover){.dcx:hover::before{opacity:1}.dcx:hover::after{opacity:.9}}",
"@media (prefers-reduced-motion:reduce){.dcx{--mx:50%!important;--my:40%!important}}",
].join("\n")
export default function DecisionCards({label, columns, airy, roomy, phoneHead, stack, style } ) {const {ref, seen } = useSeen()
const [hover, setHover] = useState (null)
const A = !!airy
const PH = A && !!phoneHead
const R = A && !!roomy && !PH
const ST = A && !!stack && columns === 1
const [act, setAct] = useState(-1)
useEffect(() => {const root = ref.current
if (!PH || !root || typeof window === "undefined") return
let raf = 0
const pick = () => {raf = 0
const h = window.innerHeight
let a = -1
Array.from(root.querySelectorAll(".dcx")).forEach((k, i) => {const r = (k ).getBoundingClientRect()
if (r.top < h * 0.5 && r.bottom > h * 0.3) a = i
})
setAct(a)
}
const go = () => {if (!raf) raf = requestAnimationFrame(pick)
}
window.addEventListener("scroll", go, {passive: true })
window.addEventListener("resize", go)
go()
return () => {window.removeEventListener("scroll", go)
window.removeEventListener("resize", go)
if (raf) cancelAnimationFrame(raf)
}
}, [PH])
const body = A ? "rgba(245, 245, 245, 0.68)" : MUTED
const glow = (e ) => {if (e.pointerType !== "mouse") return
const k = e.currentTarget
const r = k.getBoundingClientRect()
k.style.setProperty("--mx", Math.round(e.clientX - r.left) + "px")
k.style.setProperty("--my", Math.round(e.clientY - r.top) + "px")
}
const toTools = (e , side ) => {const all = Array.from(document.querySelectorAll('[id="tools"]'))
const root = all.find((n) => n.getBoundingClientRect().height > 0)
if (!root) return
e.preventDefault()
window.dispatchEvent(new CustomEvent("worklineopen", {detail: side }))
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
setTimeout(() => {const part = Array.from(document.querySelectorAll('[id="side-' + side + '"]'))
const open = part.map((n) => n.closest(".side") ).find((n) => n && n.getBoundingClientRect().height > 0)
const list = Array.from(document.querySelectorAll(".kq"))
const row = list.find((n) => n.getBoundingClientRect().height > 0 && ((n.querySelector(".klet") || {}) ).textContent?.trim() === side)
const el = open || row || root
window.scrollTo({top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 24), behavior: calm ? "auto" : "smooth" })
}, 60)
}
return (jsx("div", {ref: ref, className: "dcr", style: {...style, width: "100%", fontFamily: TEXT, color: "#fff" } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), label ? jsx("h2", {style: {margin: PH ? "0 0 44px" : "0 0 36px", fontFamily: FONT, fontSize: "var(--s2)", lineHeight: 1.12, fontWeight: 400, letterSpacing: "-0.03em", color: "#fff" } }, label) : null, jsx("div", {style: {display: "grid", gridTemplateColumns: "repeat(" + columns + ", minmax(0, 1fr))", gridAutoRows: ST ? "1fr" : undefined, gap: A ? (R ? 24 : 16) : 20 } }, CARDS.map(({href, ask, gets, result, Visual, side }, i) => {const on = hover === i || act === i
const tint = ", inset 0 0 0 999px rgba(232, 190, 104, " + (on ? 0.035 : 0) + ")"
const edge = (on ? "inset 0 0 0 1px rgba(232, 190, 104, 0.5)" : PH ? "inset 0 0 0 1px rgba(255, 255, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.1)" : A ? "inset 0 0 0 1px rgba(255, 255, 255, 0.09)" : "inset 0 0 0 1px rgba(255, 255, 255, 0.05)") + tint + (PH ? ", 0 -14px 34px rgba(0, 0, 0, 0.55)" : "")
if (TOOLS)
return (jsx("div", {key: href, className: "dcx", onMouseEnter: () => setHover(i), onMouseLeave: () => setHover(null), onPointerMove: glow, style: {...(ST ? {position: "sticky" , top: 84 + i * 16, zIndex: i + 1 } : {position: "relative" }), display: "flex", flexDirection: "column", padding: A ? "28px 24px 24px" : 24, borderRadius: 8, background: PH ? PHONE_CARD : A ? "rgb(20, 21, 26)" : CARD, color: "inherit", boxShadow: edge, opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(14px)", transition: "box-shadow .3s ease, opacity .8s ease " + i * 0.09 + "s, transform .8s " + EASE + " " + i * 0.09 + "s" } }, jsx(Visual, {on: seen, airy: PH }), jsx("h3", {style: {margin: A ? (R ? "18px 0 0" : "30px 0 0") : "26px 0 0", fontFamily: FONT, fontSize: "var(--s3)", lineHeight: 1.22, fontWeight: 500, letterSpacing: "-0.02em" } }, ask), jsx("p", {style: {margin: A ? (R ? "12px 0 12px" : "12px 0 20px") : "10px 0 18px", fontSize: columns > 2 ? 14 : 16, lineHeight: 1.5, color: body } }, gets), jsx("p", {style: {margin: R ? "auto 0 10px" : "auto 0 16px", paddingTop: R ? 10 : 14, borderTop: "1px solid rgba(255, 255, 255, 0.1)", fontSize: 14, lineHeight: 1.45 } }, jsx(Link, {href: href }, jsx("a", {className: "dcx-proof" }, result + "\u00a0→"))), jsx("a", {className: "dcx-go", href: "#tools-" + side.toLowerCase(), onClick: (e) => toTools(e, side), style: {fontSize: 14, color: GOLD, textDecoration: "none" } }, "Try the tools for this question ", jsx("span", {style: {display: "inline-block", transform: on ? "translateY(3px)" : "none", transition: "transform .3s ease" } }, "↓")))
)
return (jsx(Link, {key: href, href: href }, jsx("a", {onMouseEnter: () => setHover(i), onMouseLeave: () => setHover(null), style: {...(ST ? {position: "sticky" , top: 84 + i * 16, zIndex: i + 1 } : null), display: "flex", flexDirection: "column", padding: A ? "28px 24px 24px" : 24, borderRadius: 8, background: PH ? PHONE_CARD : A ? "rgb(20, 21, 26)" : CARD, color: "inherit", textDecoration: "none", boxShadow: edge, opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(14px)", transition: "box-shadow .3s ease, opacity .8s ease " + i * 0.09 + "s, transform .8s " + EASE + " " + i * 0.09 + "s" } }, jsx(Visual, {on: seen, airy: PH }), jsx("h3", {style: {margin: A ? (R ? "18px 0 0" : "30px 0 0") : "26px 0 0", fontFamily: FONT, fontSize: "var(--s3)", lineHeight: 1.22, fontWeight: 500, letterSpacing: "-0.02em" } }, ask), jsx("p", {style: {margin: A ? (R ? "12px 0 12px" : "12px 0 20px") : "10px 0 18px", fontSize: columns > 2 ? 14 : 16, lineHeight: 1.5, color: body } }, gets), jsx("p", {style: {margin: R ? "auto 0 10px" : "auto 0 16px", paddingTop: R ? 10 : 14, borderTop: "1px solid rgba(255, 255, 255, 0.1)", fontSize: 14, lineHeight: 1.45, color: "rgba(245, 245, 245, 0.92)" } }, result), jsx("span", {style: {fontSize: 14, color: on ? GOLD : GOLD_SOFT, transition: "color .3s ease" } }, "See the project ", jsx("span", {style: {display: "inline-block", transform: on ? "translateX(4px)" : "none", transition: "transform .3s ease" } }, "→"))))
)
})))
)
}
DecisionCards.defaultProps = {label: "Questions this work answers", columns: 4, airy: false, roomy: false, phoneHead: false, stack: false }
