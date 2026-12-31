import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import {useEffect, useRef, useState } from "../react.js"
import {SoundVideo } from "./SoundVideo.js"
import { Link, RenderTarget } from "../sreda.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const TEXT = '"Geist", "Geist Placeholder", sans-serif'
const DEFAULT_ITEMS = [{no: "01", title: "Prediction vs. result", note: "How close were the forecasts to what the wells found?", stage: "Open tool · DOI", live: true, link: "https://github.com/maxim-balaguroff/how-sure" },
{no: "02", title: "What must the magnetic survey detect?", note: "A check of a planned magnetic survey before any field spending", stage: "Open tool · DOI", live: true, link: "https://maxim-balaguroff.github.io/how-sure/02-magnetic-survey-check/magnetic-survey-check.html" },
{no: "03", title: "Legacy well data, read and cross-checked", note: "AI agents read the archive; conflicts are flagged for a geologist", stage: "Completed pilot", live: false, link: "./cases/digital-geology" },
{no: "04", title: "UAV geophysics as the next data layer", note: "A staged programme with a stop point before field spending", stage: "Proposed programme", live: false, link: "./cases/surface-to-depth" },
]
const DEFAULT_LABEL = "Tools and projects"
const DEFAULT_LEAD = "One question runs through all of them: what the subsurface holds and how sure the answer is. Each item shows its stage"
export default function WorkLine(props) {const style = props.style
const label = props.label || DEFAULT_LABEL
const lead = props.lead || DEFAULT_LEAD
const items = props.items && props.items.length ? props.items : DEFAULT_ITEMS
const accent = props.accent || "rgb(232, 190, 104)"
const id = "wl" + Math.abs(lead.length * 13 + items.length * 5)
const ext = (u ) => vneshnij(u)
const album = props.mode === "album" && props.sides && props.sides.length > 0
const cards = !album && props.cards !== false && props.sides && props.sides.length > 0
const root = useRef (null)
const [near, setNear] = useState(() => {const t = RenderTarget.current()
return t === RenderTarget.canvas || t === RenderTarget.thumbnail || t === RenderTarget.export
})
useEffect(() => {const el = root.current
if (near || !el) return
if (typeof IntersectionObserver === "undefined") {setNear(true)
return
}
const io = new IntersectionObserver((entries) => {if (!entries.some((e) => e.isIntersecting)) return
io.disconnect()
setNear(true)
},
{rootMargin: "1600px 0px" }
)
io.observe(el)
return () => io.disconnect()
}, [near])
return (jsx("div", {ref: root, className: id + (near ? " wl-near" : ""), style: {...style, width: "100%", containerType: "inline-size", fontFamily: TEXT, color: "#fff" } }, jsx("style", {dangerouslySetInnerHTML: {__html: `
.${id}{--s2:40px;--s3:24px;--s5:17px}
@media (max-width:1199.98px){.${id}{--s2:36px;--s3:22px;--s5:16px}}
@media (max-width:809.98px){.${id}{--s2:30px;--s3:20px}}
.${id} p{margin:0}
.${id}:not(.wl-near) .clt,.${id}:not(.wl-near) .kpic{background-image:none!important}
.${id} .lab{font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(200,203,216,.7)}
.${id} .lead{font-family:${FONT};font-size:var(--s2);line-height:1.12;letter-spacing:-.03em;max-width:1040px;margin-top:16px}
.${id} .list{margin-top:40px;border-bottom:1px solid rgba(255,255,255,.14)}
.${id} .row{display:grid;grid-template-columns:72px minmax(0,1fr) 264px;gap:16px;align-items:baseline;padding:22px 0;border-top:1px solid rgba(255,255,255,.14);text-decoration:none;color:inherit}
.${id} a.row:hover .t{color:${accent}}
.${id} .no{font-size:var(--s5);color:rgba(200,203,216,.6);font-variant-numeric:tabular-nums}
.${id} .t{font-family:${FONT};font-size:var(--s3);font-weight:500;letter-spacing:-.02em;line-height:1.22;transition:color .2s}
.${id} .n{font-size:14px;line-height:1.45;color:rgba(200,203,216,.75);margin-top:6px}
.${id} .st{font-size:14px;text-align:right;color:rgba(200,203,216,.75)}
.${id} .st.on{color:${accent}}
.${id} a.t{display:block;color:inherit;text-decoration:none}
.${id} a.t:hover{color:${accent}}
.${id} .sp{font-family:${FONT};display:inline-block;box-sizing:border-box;height:28px;line-height:26px;padding:0 11px;border-radius:999px;border:1px solid rgb(232, 190, 104);box-shadow:0 0 0 4px rgba(232,190,104,0.09);color:#fff;font-size:13px;font-weight:500;letter-spacing:-0.01em;text-transform:none;margin:0 0 10px}
.${id} .fr{display:inline-block;margin-top:8px;font-size:14px;text-wrap:balance;color:${accent};text-decoration:none}
.${id} .fr:hover{opacity:1}
.${id} .nx{margin-top:8px;font-size:14px;line-height:1.45;color:rgba(200,203,216,.66);max-width:640px}
.${id} .nx .nl{margin-left:0;color:rgba(200,203,216,.85);text-decoration:none;white-space:nowrap}
.${id} .nx .nl:hover{color:#fff}
.${id} .grp{font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:rgba(200,203,216,.6);padding:28px 0 10px}
.${id} .sum{font-size:var(--s5);line-height:1.5;color:rgba(200,203,216,.8);margin-top:10px}
.${id} .cl{margin-top:14px}
.${id} .clb{display:flex;align-items:center;gap:14px;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;text-align:left;appearance:none}
.${id} .clt{position:relative;flex:none;display:block;width:152px;aspect-ratio:16/9;border-radius:8px;background-color:rgb(20,21,26);background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);transition:box-shadow .2s}
.${id} .clb:hover .clt,.${id} .clb:focus-visible .clt{box-shadow:inset 0 0 0 1px ${accent}}
.${id} .cli{flex:none}
.${id} .clw{display:flex;align-items:center;gap:8px;font-size:14px;color:${accent}}
.${id} .cln{display:block;margin-top:4px;font-size:14px;color:rgba(200,203,216,.7)}
.${id} .clv{max-width:560px}
.${id} .clv video{display:block;width:100%;aspect-ratio:16/9;border-radius:6px;background:#000;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.${id} .clc{margin:8px 0 0;padding:0;border:0;background:none;font:inherit;font-size:14px;color:rgba(200,203,216,.75);cursor:pointer;appearance:none}
.${id} .clc:hover{color:#fff}
.${id} .doi{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:rgba(232,190,104,.7)}
.${id} .doi:hover{color:${accent}}
@container (max-width: 639px){
 .${id} .list{margin-top:26px}
 .${id} .row{grid-template-columns:40px minmax(0,1fr);gap:4px 10px;padding:16px 0}
 .${id} .no{font-size:14px}
 .${id} .st{grid-column:2;text-align:left;margin-top:6px}
}${album ? albumCss(id, accent) : ""}${cards ? cardsCss(id, accent) : ""}` } }), jsx("p", {className: "lab" }, label), jsx("p", {className: "lead" }, withDoi(cards ? props.cardsLead || CARDS_LEAD : lead)), (album || cards) && props.sub ? jsx("p", {className: "asub" }, withDoi(props.sub)) : null, props.summary ? jsx("p", {className: "sum" }, props.summary.replace(/(\d+) (?=\S)/g, "$1\u00a0")) : null, album ? (jsx(Album, {sides: props.sides, items: items, accent: accent, ext: ext, preview: props.preview || "" })
) : cards ? (jsx(Cards, {sides: props.sides, items: items })
) : (jsx("div", {className: "list" }, items.map((it, i) => {const head = it.group && (i === 0 || items[i - 1].group !== it.group) ? jsx("p", {className: "grp" }, it.group) : null
const title = it.link ? (jsx("a", {className: "t", translate: it.live ? "no" : undefined, href: it.link, ...(ext(it.link) ? {target: "_blank", rel: "noopener" } : {}) }, it.title)
) : (jsx("p", {className: "t" }, it.title)
)
return (jsx("div", {key: i }, head, jsx("div", {className: "row" }, jsx("span", {className: "no" }, it.no), jsx("span", null, it.step ? jsx("p", {className: "sp" }, it.step) : null, title, it.note ? jsx("p", {className: "n" }, it.note) : null, it.origin && it.originLink ? jsx("a", {className: "fr", href: it.originLink }, it.origin, " \u2060→") : null, it.origin2 && it.originLink2 ? jsx(jsx.F, null, jsx("br"), jsx("a", {className: "fr", href: it.originLink2 }, it.origin2, " \u2060→")) : null, it.nextStep ? jsx("p", {className: "nx" }, it.nextStep + (it.nextLink ? ". " : ""), it.nextLink ? jsx("a", {className: "nl", href: it.nextLink }, it.nextLabel || "Pilot proposal \u2060→") : null, it.nextLink2 ? jsx(jsx.F, null, "\u00a0 ", jsx("a", {className: "nl", href: it.nextLink2 }, it.nextLabel2 || "Pilot proposal \u2060→")) : null, it.nextLink3 ? jsx(jsx.F, null, "\u00a0 ", jsx("a", {className: "nl", href: it.nextLink3, ...(ext(it.nextLink3) ? {target: "_blank", rel: "noopener" } : {}) }, it.nextLabel3 || "Brief (PDF) \u2060→")) : null) : null, it.tool && it.toolLink ? jsx("p", {className: "tl" }, jsx("a", {className: "fr", href: it.toolLink, ...(ext(it.toolLink) ? {target: "_blank", rel: "noopener" } : {}) }, "Open-access tool: ", jsx("span", {translate: "no" }, it.tool), " \u2060→")) : null, jsx(Clip, {it: it })), jsx("span", {className: "st" + (it.live ? " on" : "") }, it.stage)))
)
}))
))
)
}
function keep(text ) {const parts = (text || "").split(/(open-access)/i)
if (parts.length < 2) return text
return parts.map((p, i) => (i % 2 ? jsx("span", {key: i, style: {whiteSpace: "nowrap" } }, p) : p))
}
function withDoi(text ) {const m = /10\.\d{4,9}\/[A-Za-z0-9._-]*[A-Za-z0-9]/.exec(text || "")
if (!m) return keep(text)
return (jsx(jsx.F, null, keep(text.slice(0, m.index)), jsx("a", {className: "doi", translate: "no", href: "https://doi.org/" + m[0], target: "_blank", rel: "noopener" }, m[0]), keep(text.slice(m.index + m[0].length)))
)
}
function albumCss(id , accent ) {const ICE = "rgb(176, 223, 230)"
return `
.${id} .asub{font-size:var(--s5);line-height:1.5;color:rgba(200,203,216,.8);margin-top:12px;max-width:860px}
.${id} .sum{color:rgba(245,245,245,.66)}
.${id} .alb{margin-top:40px;border-bottom:1px solid rgba(255,255,255,.14)}
.${id} .side{border-top:1px solid rgba(255,255,255,.14)}
.${id} .sh{display:grid;grid-template-columns:72px minmax(0,1fr) auto;gap:16px;align-items:start;padding:26px 0;cursor:pointer;outline:none}
.${id} .sh:focus-visible .q{text-decoration:underline;text-decoration-color:${accent};text-underline-offset:6px}
.${id} .let{font-family:${FONT};font-size:var(--s2);line-height:1;font-weight:500;color:rgba(200,203,216,.38);transition:color .3s}
.${id} .side.open .let{color:${ICE}}
.${id} .q{font-family:${FONT};font-size:var(--s3);font-weight:500;line-height:1.22;letter-spacing:-.02em;transition:color .2s}
.${id} .sh:hover .q{color:${accent}}
.${id} .tr{margin-top:10px;font-size:14px;line-height:1.5;color:rgba(230,232,240,.82)}
.${id} .tr span{white-space:nowrap}
.${id} .tr i{font-style:normal;color:rgba(200,203,216,.4);padding:0 3px 0 12px}
.${id} .tr b{font-weight:400;color:rgba(200,203,216,.6);font-variant-numeric:tabular-nums;margin-right:6px}
.${id} .rt{display:flex;flex-direction:column;align-items:flex-end;gap:10px;text-align:right;padding-top:6px}
.${id} .ta{font-size:14px;color:rgba(245,245,245,.86);display:flex;align-items:center;gap:10px}
.${id} .ta svg{transition:transform .3s;opacity:.7}
.${id} .side.open .ta svg{transform:rotate(180deg)}
.${id} .act{font-size:14px;color:${accent};text-decoration:none;white-space:nowrap}
.${id} .act:hover{text-decoration:underline;text-underline-offset:4px}
.${id} .body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.7,.2,1)}
.${id} .side.open .body{grid-template-rows:1fr}
.${id} .body > div{overflow:hidden;min-height:0;visibility:hidden;transition:visibility 0s .45s}
.${id} .side.open .body > div{visibility:visible;transition-delay:0s}
.${id} .rt{padding-right:2px}
@media (prefers-reduced-motion: reduce){.${id} .body,.${id} .ta svg,.${id} .let{transition:none}}
.${id} .inner{margin-left:88px;padding-bottom:12px}
.${id} .inner .row{grid-template-columns:56px minmax(0,1fr) 240px}
.${id} .inner .rc{display:flex;flex-direction:column;align-items:flex-end;gap:8px;text-align:right}
.${id} .inner .st,.${id} .inner .st.on{color:rgba(200,203,216,.75)}
.${id} .inner .sp{color:#fff}
.${id} .inner .fr{color:rgba(200,203,216,.75)}
.${id} .inner .fr:hover{color:#fff}
.${id} .inner .go{font-size:14px;color:${accent};text-decoration:none;white-space:nowrap}
.${id} .inner .go:hover{text-decoration:underline;text-underline-offset:4px}
.${id} .inner .clw{color:rgba(255,255,255,.94)}
.${id} .inner .pp{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 24px;padding:16px 0 8px;border-top:1px solid rgba(255,255,255,.14)}
.${id} .inner .mq{font-size:14px;color:rgba(200,203,216,.75);text-decoration:none}
.${id} .inner .mq:hover{color:#fff}
@container (max-width: 899px){
 .${id} .sh{grid-template-columns:56px minmax(0,1fr);gap:4px 12px}
 .${id} .rt{grid-column:2;flex-direction:row;align-items:center;justify-content:flex-start;gap:20px;text-align:left;padding-top:12px}
 .${id} .inner{margin-left:68px}
 .${id} .inner .row{grid-template-columns:44px minmax(0,1fr) 220px}
}
@container (max-width: 639px){
 .${id} .sh{grid-template-columns:36px minmax(0,1fr);gap:4px 10px;padding:20px 0}
 .${id} .tr span{white-space:normal}
 .${id} .rt{flex-wrap:wrap;gap:10px 20px;padding-top:10px}
 .${id} .ta{flex:none;max-width:100%}
 .${id} .inner{margin-left:0}
 .${id} .inner .row{grid-template-columns:40px minmax(0,1fr);gap:4px 10px}
 .${id} .inner .rc{grid-column:2;align-items:flex-start;text-align:left;margin-top:6px}
}`
}
function Go({href, className, children }) {if (!href) return null
if (vneshnij(href)) return jsx("a", {className: className, href: href, target: "_blank", rel: "noopener", onClick: (e) => e.stopPropagation() }, children)
if (href.charAt(0) === "#") return jsx("a", {className: className, href: href, onClick: (e) => e.stopPropagation() }, children)
if (href.includes("?")) return jsx("a", {className: className, href: href.replace(/^\.\//, "/"), onClick: (e) => e.stopPropagation() }, children)
return (jsx("span", {onClick: (e) => e.stopPropagation() }, jsx(Link, {href: href.replace(/^\.\//, "/") }, jsx("a", {className: className }, children)))
)
}
function Clip({it }) {const [on, setOn] = useState(false)
if (!it.clip) return null
const ready = it.clip.charAt(0) !== "#"
if (on)
return (jsx("div", {className: "cl" }, jsx("div", {className: "clv" }, jsx(SoundVideo, {key: it.clip, src: it.clip, poster: it.clipPoster }), jsx("button", {type: "button", className: "clc", onClick: () => setOn(false) }, "Close the video")))
)
return (jsx("div", {className: "cl" }, jsx("button", {type: "button", className: "clb", "aria-label": "Watch the video: " + it.title, onClick: () => ready && setOn(true) }, jsx("span", {className: "clt", style: it.clipPoster ? {backgroundImage: "url(" + it.clipPoster + ")" } : undefined }), jsx("span", {className: "clx" }, jsx("span", {className: "clw" }, jsx("svg", {className: "cli", width: "18", height: "18", viewBox: "0 0 34 34", "aria-hidden": "true" }, jsx("circle", {cx: "17", cy: "17", r: "15.5", fill: "none", stroke: "currentColor", strokeWidth: "2" }), jsx("path", {d: "M13.5 10.5l10 6.5-10 6.5z", fill: "currentColor" })), it.clipLabel || "Watch 40 seconds"), jsx("span", {className: "cln" }, "With sound"))))
)
}
const toolOf = (it) => (it.live && vneshnij(it.link || "") ? it.link : it.toolLink || "")
const sideOfHash = () => {const m = /^#tools-([a-d])$/i.exec(window.location.hash)
return m ? m[1].toUpperCase() : ""
}
const goToSide = (k ) => {setTimeout(() => {const side = (Array.from(document.querySelectorAll('[id="side-' + k + '"]')) ).map((n) => n.closest(".side") ).find((n) => n && n.getBoundingClientRect().height > 0)
const row = (Array.from(document.querySelectorAll(".kq")) ).find((n) => n.getBoundingClientRect().height > 0 && ((n.querySelector(".klet") || {}) ).textContent?.trim() === k)
const el = side || row
if (el) window.scrollTo({top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 24 * (el.currentCSSZoom || 1)), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
}, 120)
}
function Album({sides, items, accent, ext, preview }) {const canvas = RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export
const first = canvas ? String(preview || "").split(",").map((s) => s.trim()).filter(Boolean) : []
const [open, setOpen] = useState (first)
const byNo = {}
items.forEach((it) => (byNo[it.no] = it))
const flip = (k ) => setOpen((o) => (o.indexOf(k) >= 0 ? o.filter((x) => x !== k) : o.concat(k)))
useEffect(() => {const on = (e ) => {const k = e && e.detail
if (k) setOpen((o) => (o.indexOf(k) >= 0 ? o : o.concat(k)))
}
window.addEventListener("worklineopen", on)
const fromHash = () => {const k = canvas ? "" : sideOfHash()
if (!k) return
setOpen((o) => (o.indexOf(k) >= 0 ? o : o.concat(k)))
goToSide(k)
}
fromHash()
window.addEventListener("hashchange", fromHash)
return () => {window.removeEventListener("worklineopen", on)
window.removeEventListener("hashchange", fromHash)
}
}, [])
return (jsx("div", {className: "alb" }, sides.map((s, si) => {const key = s.letter || String(si)
const tracks = String(s.tracks || "")
.split(",")
.map((n) => byNo[n.trim()])
.filter(Boolean)
const on = open.indexOf(key) >= 0
const bodyId = "side-" + key
return (jsx("div", {key: key, className: "side" + (on ? " open" : "") }, jsx("div", {className: "sh", role: "button", tabIndex: 0, "aria-expanded": on, "aria-controls": bodyId, onClick: () => flip(key), onKeyDown: (e) => {if (e.key === "Enter" || e.key === " ") {e.preventDefault()
flip(key)
}
} }, jsx("span", {className: "let", translate: "no" }, s.letter), jsx("span", null, jsx("p", {className: "q" }, s.ask), jsx("p", {className: "tr" }, tracks.map((it, i) => (jsx("span", {key: it.no }, jsx("b", null, it.no), it.short || it.title, i < tracks.length - 1 ? jsx("i", null, "\u2060·") : null)
)).reduce((a, el, i) => (i ? [...a, " ", el] : [el]), [] ))), jsx("span", {className: "rt" }, jsx("span", {className: "ta" }, s.tally, jsx("svg", {width: "10", height: "6", viewBox: "0 0 10 6", "aria-hidden": "true" }, jsx("path", {d: "M1 1l4 4 4-4", fill: "none", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" }))), s.action && s.actionLink ? jsx(Go, {className: "act", href: s.actionLink }, s.action, " \u2060→") : null)), jsx("div", {className: "body", id: bodyId }, jsx("div", null, jsx("div", {className: "inner" }, tracks.map((it) => (jsx("div", {key: it.no, className: "row" }, jsx("span", {className: "no" }, it.no), jsx("span", null, it.step ? jsx("p", {className: "sp" }, it.step) : null, it.link ? (jsx(Go, {className: "t", href: it.link }, jsx("span", {translate: it.live ? "no" : undefined }, it.title))
) : (jsx("p", {className: "t" }, it.title)
), it.note ? jsx("p", {className: "n" }, it.note) : null, it.origin && it.originLink ? jsx(Go, {className: "fr", href: it.originLink }, it.origin, " \u2060→") : null, it.origin2 && it.originLink2 ? jsx(jsx.F, null, jsx("br"), jsx(Go, {className: "fr", href: it.originLink2 }, it.origin2, " \u2060→")) : null, it.nextStep ? jsx("p", {className: "nx" }, it.nextStep + (it.nextLink ? ". " : ""), it.nextLink ? jsx(Go, {className: "nl", href: it.nextLink }, it.nextLabel || "Pilot proposal \u2060→") : null, it.nextLink2 ? jsx(jsx.F, null, "\u00a0 ", jsx(Go, {className: "nl", href: it.nextLink2 }, it.nextLabel2 || "Pilot proposal \u2060→")) : null, it.nextLink3 ? jsx(jsx.F, null, "\u00a0 ", jsx(Go, {className: "nl", href: it.nextLink3 }, it.nextLabel3 || "Brief (PDF) \u2060→")) : null) : null, it.tool && it.toolLink ? (jsx("p", {className: "tl" }, jsx(Go, {className: "fr", href: it.toolLink }, "Open-access tool: ", jsx("span", {translate: "no" }, it.tool), " \u2060→"))
) : null, jsx(Clip, {it: it })), jsx("span", {className: "rc" }, jsx("span", {className: "st" + (it.live ? " on" : "") }, it.stage), toolOf(it) ? jsx(Go, {className: "go", href: toolOf(it) }, "Open the tool", " \u2060→") : null))
)), s.proposal && s.proposalLink ? (jsx("p", {className: "pp" }, jsx(Go, {className: "go", href: s.proposalLink }, s.proposal, " \u2060→"), String(s.more || "").split(";").map((m) => m.split("|")).filter((m) => m.length === 2 && m[0].trim() && m[1].trim()).map((m, i) => (jsx(Go, {key: i, className: "mq", href: m[1].trim() }, m[0].trim(), " \u2060→")
)))
) : null))))
)
}))
)
}
const CARDS_LEAD = "Twelve tools and projects. Four questions"
const WJ = String.fromCharCode(8288)
const NBSP = String.fromCharCode(160)
const ARROW = NBSP + WJ + "→"
const glue = (t ) => keep(String(t || "").split(" · ").join(NBSP + "· "))
const isLong = (t ) => String(t || "").length > 40 && String(t).indexOf(" · ") > 0
const parts = (t ) => t.split(" · ").map((x, i, a) => [i ? " " : null, jsx("span", {key: i, className: "kp" }, keep(i < a.length - 1 ? x + NBSP + "·" : x))])
function cardsCss(id , accent ) {const r = (sel , body ) => sel.split(",").map((x) => "." + id + " " + x.trim()).join(",") + "{" + body + "}"
const glass = "background:rgba(10,10,12,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)"
return ["",
r(".asub", "font-size:var(--s5);line-height:1.5;color:rgba(200,203,216,.8);margin-top:12px;max-width:860px"),
r(".asub .doi", "text-decoration-color:rgba(200,203,216,.6)"),
r(".kd", "margin-top:38px"),
r(".kd *", "box-sizing:border-box"),
r(".kq", "padding:24px 0 26px;border-top:1px solid rgba(255,255,255,.12)"),
r(".kqh", "display:grid;grid-template-columns:28px minmax(0,1fr);gap:0 10px;align-items:baseline"),
r(".klet", "font-family:" + FONT + ";font-size:20px;line-height:1;font-weight:500;color:rgba(200,203,216,.38)"),
r(".kask", "margin:0;font-family:" + FONT + ";font-size:20px;line-height:1.22;letter-spacing:-.02em;font-weight:500;color:#f3f1ed"),
r(".ktal", "grid-column:2;margin-top:6px;font-size:14px;line-height:1.45;color:rgba(200,203,216,.66)"),
r(".krow", "display:flex;gap:12px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding-left:var(--kpad);margin:16px calc(-1 * var(--kpad)) 0;padding:0 var(--kpad) 2px;scrollbar-width:none;align-items:stretch;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch"),
r(".krow::-webkit-scrollbar", "display:none"),
r(".krow.kopen", "align-items:flex-start"),
r(".krow::after", "content:'';flex:0 0 1px"),
r(".kc", "flex:0 0 80%;min-width:0;scroll-snap-align:start;display:flex;flex-direction:column;border-radius:8px;background:#0f0f11;border:1px solid rgba(255,255,255,.1);overflow:hidden"),
r(".kpic", "position:relative;display:block;width:100%;aspect-ratio:16/9;margin:0;padding:0;border:0;border-radius:0;background:#121214 center/cover no-repeat;color:inherit;font:inherit;text-align:left;appearance:none"),
r("button.kpic", "cursor:pointer"),
r(".ktile", "display:flex;align-items:center;justify-content:center;padding:20px 22px;text-align:center;background:radial-gradient(120% 95% at 50% 15%,#2b2720 0%,#141416 58%,#0b0b0c 100%)"),
r(".ktile b", "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:23px;line-height:1.12;color:" + accent + ";text-shadow:0 2px 14px rgba(0,0,0,.7)"),
r(".kchip", "position:absolute;left:10px;top:10px;max-width:calc(100% - 20px);padding:4px 9px;border-radius:14px;font-size:12px;line-height:1.3;text-align:left;text-wrap:balance;color:rgba(243,241,237,.9);" + glass),
r(".kplay", "position:absolute;left:10px;bottom:10px;display:inline-flex;align-items:center;gap:7px;padding:5px 11px 5px 8px;border-radius:999px;font-size:12px;line-height:1.3;color:#fff;" + glass),
r(".kplay i", "width:0;height:0;border-left:8px solid #fff;border-top:5px solid transparent;border-bottom:5px solid transparent"),
r(".kv", "width:100%;aspect-ratio:16/9;background:#000"),
r(".kv video", "display:block;width:100%;height:100%;object-fit:contain;background:#000"),
r(".kcl", "align-self:flex-start;margin:0 0 2px;padding:0;border:0;background:none;font:inherit;font-size:14px;color:rgba(200,203,216,.75);cursor:pointer;appearance:none"),
r(".kb", "display:flex;flex-direction:column;gap:6px;padding:14px 14px 16px;flex:1"),
r(".kst", "font-size:12px;font-weight:500;line-height:1.4;letter-spacing:.08em;text-transform:uppercase;color:rgba(200,214,228,.62)"), r(".kst .ksp", "font-family:" + FONT + ";display:inline-block;vertical-align:middle;box-sizing:border-box;height:26px;line-height:24px;margin-left:10px;padding:0 10px;border-radius:999px;border:1px solid rgb(232, 190, 104);box-shadow:0 0 0 4px rgba(232,190,104,0.09);color:#fff;font-size:12.5px;font-weight:500;letter-spacing:-0.01em;text-transform:none"),
r(".kt", "font-family:" + FONT + ";font-size:20px;line-height:1.22;letter-spacing:-.02em;font-weight:500;color:#f3f1ed"),
r(".kt a", "color:inherit;text-decoration:none"),
r(".kn", "font-size:14px;line-height:1.45;color:rgba(200,203,216,.75)"),
r(".kx", "display:none;flex-direction:column;align-items:flex-start;gap:8px;margin-top:4px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);font-size:14px;line-height:1.45;color:rgba(200,203,216,.66)"),
r(".kc.kopen .kx", "display:flex"),
r(".kx a", "color:rgba(243,241,237,.85);text-decoration:none"),
r(".kf", "margin-top:auto;padding-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px"),
r(".kgo", "font-size:14px;color:" + accent + ";text-decoration:none;white-space:nowrap"),
r(".kmr", "margin-left:auto;display:inline-flex;align-items:center;gap:6px;padding:0;border:0;background:none;font:inherit;font-size:14px;color:rgba(200,203,216,.7);cursor:pointer;appearance:none"),
r(".kmr svg", "transition:transform .25s"),
r(".kc.kopen .kmr svg", "transform:rotate(180deg)"),
r(".kdots", "display:flex;gap:6px;margin-top:12px"),
r(".kdots i", "width:6px;height:6px;border-radius:50%;background:rgba(200,203,216,.25);transition:background .2s"),
r(".kdots i.on", "background:rgba(243,241,237,.85)"),
r(".kpp", "margin-top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:7px"),
r(".kpp a", "font-size:14px;color:#f3f1ed;text-decoration:none"),
r(".kpp a.km", "font-size:14px;color:rgba(200,203,216,.7)"),
"@container (max-width: 379px){." + id + " .kchip.k2{max-width:172px}.is-translated ." + id + " .kchip.k2{max-width:calc(100% - 20px)}}." + id + " .kp{white-space:nowrap}.is-translated ." + id + " .kp{white-space:normal}",
"@media (prefers-reduced-motion: reduce){." + id + " .kmr svg,." + id + " .kdots i{transition:none}}",
].join("\n")
}
function Cards({sides, items }) {const byNo = {}
items.forEach((it) => (byNo[it.no] = it))
const el = useRef (null)
useEffect(() => {const n = el.current
if (!n || RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export) return
const fit = () => {const b = n.getBoundingClientRect()
const w = document.documentElement.clientWidth
n.style.setProperty("--kpad", Math.max(0, Math.floor(Math.min(b.left, w - b.right) / (n.currentCSSZoom || 1))) + "px")
}
fit()
window.addEventListener("resize", fit)
return () => window.removeEventListener("resize", fit)
}, [])
useEffect(() => {if (RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export) return
const fromHash = () => {const k = sideOfHash()
if (k) goToSide(k)
}
fromHash()
window.addEventListener("hashchange", fromHash)
return () => window.removeEventListener("hashchange", fromHash)
}, [])
return (jsx("div", {className: "kd", ref: el, style: {["--kpad" ]: "0px" } }, sides.map((s, si) => {const tracks = String(s.tracks || "")
.split(",")
.map((n) => byNo[n.trim()])
.filter(Boolean)
return jsx(Ribbon, {key: s.letter || String(si), s: s, tracks: tracks })
}))
)
}
function Ribbon({s, tracks }) {const [at, setAt] = useState(0)
const [open, setOpen] = useState("")
const onScroll = (e ) => {const r = e.currentTarget
const cs = r.children
if (cs.length < 2) return
const step = cs[1].offsetLeft - cs[0].offsetLeft || 1
let k = Math.round(r.scrollLeft / step)
if (r.scrollLeft >= r.scrollWidth - r.clientWidth - 4) k = tracks.length - 1
setAt(Math.max(0, Math.min(tracks.length - 1, k)))
}
const more = String(s.more || "")
.split(";")
.map((m) => m.split("|"))
.filter((m) => m.length === 2 && m[0].trim() && m[1].trim())
return (jsx("section", {className: "kq" }, jsx("div", {className: "kqh" }, jsx("span", {className: "klet", translate: "no" }, s.letter), jsx("h3", {className: "kask" }, s.ask), s.tally ? jsx("p", {className: "ktal" }, glue(s.tally)) : null), jsx("div", {className: "krow" + (open ? " kopen" : ""), onScroll: onScroll }, tracks.map((it) => (jsx(Card, {key: it.no, it: it, open: open === it.no, onDetails: () => setOpen((o) => (o === it.no ? "" : it.no)) })
))), tracks.length > 1 ? (jsx("div", {className: "kdots", "aria-hidden": "true" }, tracks.map((it, i) => (jsx("i", {key: it.no, className: i === at ? "on" : undefined })
)))
) : null, s.proposal && s.proposalLink ? (jsx("p", {className: "kpp" }, jsx(Go, {className: "kpl", href: s.proposalLink }, s.proposal, ARROW), more.map((m, i) => (jsx(Go, {key: i, className: "km", href: m[1].trim() }, m[0].trim(), ARROW)
)))
) : null)
)
}
function Card({it, open, onDetails }) {const [play, setPlay] = useState(false)
const ready = !!it.clip && it.clip.charAt(0) !== "#"
const go = toolOf(it)
const cover = it.clipPoster ? {backgroundImage: "url(" + it.clipPoster + ")" } : undefined
const inside = (jsx(jsx.F, null, cover ? null : jsx("b", {translate: "no", "aria-hidden": "true" }, it.title), jsx("span", {className: "kchip" + (isLong(it.stage) ? " k2" : "") }, isLong(it.stage) ? parts(it.stage) : glue(it.stage)), it.clip ? (jsx("span", {className: "kplay" }, jsx("i"), it.clipLabel || "Watch 40 seconds")
) : null)
)
let pic
if (play && ready)
pic = (jsx("div", {className: "kv" }, jsx(SoundVideo, {key: it.clip, src: it.clip, poster: it.clipPoster }))
)
else if (it.clip)
pic = (jsx("button", {type: "button", className: "kpic" + (cover ? "" : " ktile"), style: cover, "aria-label": "Watch the video: " + it.title, onClick: () => ready && setPlay(true) }, inside)
)
else pic = jsx("div", {className: "kpic" + (cover ? "" : " ktile"), style: cover }, inside)
return (jsx("article", {className: "kc" + (open ? " kopen" : "") }, pic, jsx("div", {className: "kb" }, play && ready ? jsx("button", {type: "button", className: "kcl", onClick: () => setPlay(false) }, "Close the video") : null, jsx("p", {className: "kst" }, it.no, it.step ? jsx("span", {className: "ksp" }, it.step) : null), jsx("p", {className: "kt", translate: it.live ? "no" : undefined }, it.link ? jsx(Go, {className: "ktl", href: it.link }, it.title) : it.title), it.note ? jsx("p", {className: "kn" }, glue(it.note)) : null, jsx("div", {className: "kx", id: "kx-" + it.no }, it.origin && it.originLink ? jsx(Go, {className: "kxl", href: it.originLink }, glue(it.origin), ARROW) : null, it.origin2 && it.originLink2 ? jsx(Go, {className: "kxl", href: it.originLink2 }, glue(it.origin2), ARROW) : null, it.nextStep ? jsx("p", null, glue(it.nextStep + (it.nextLink ? ". " : "")), it.nextLink ? jsx(Go, {className: "kxl", href: it.nextLink }, it.nextLabel || "Pilot proposal" + ARROW) : null, it.nextLink2 ? jsx(jsx.F, null, NBSP + " ", jsx(Go, {className: "kxl", href: it.nextLink2 }, it.nextLabel2 || "Pilot proposal" + ARROW)) : null, it.nextLink3 ? jsx(jsx.F, null, NBSP + " ", jsx(Go, {className: "kxl", href: it.nextLink3 }, it.nextLabel3 || "Brief (PDF)" + ARROW)) : null) : null, it.tool && it.toolLink ? (jsx("p", null, jsx(Go, {className: "kxl", href: it.toolLink }, "Open-access tool: ", jsx("span", {translate: "no" }, it.tool), ARROW))
) : null), jsx("div", {className: "kf" }, go ? jsx(Go, {className: "kgo", href: go }, "Open the tool", ARROW) : null, jsx("button", {type: "button", className: "kmr", "aria-expanded": open, "aria-controls": "kx-" + it.no, onClick: onDetails }, "Details", jsx("svg", {width: "10", height: "6", viewBox: "0 0 10 6", "aria-hidden": "true" }, jsx("path", {d: "M1 1l4 4 4-4", fill: "none", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" }))))))
)
}
WorkLine.displayName = "WorkLine"
