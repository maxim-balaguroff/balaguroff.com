import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import { Link } from "../sreda.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const TEXT = '"Geist", "Geist Placeholder", sans-serif'
const DEFAULT_PROOFS = [{value: "30+ wells",
label: "recommended across 15+ exploration areas",
link: "./about",
},
{value: "+57%",
label: "prospect resource base, North Kara Sea",
link: "./cases/target-ranking",
},
{value: "01 · 02",
label: "open tools with a DOI",
link: "https://github.com/maxim-balaguroff/how-sure",
},
]
const DEFAULT_STEPS = ["Question", "Data", "Model", "Decision", "Proof"]
const DEFAULT_LEAD =
"I bring data of every scale into one model. Algorithms do the routine checks. The decision and the signature stay with the geologist."
export default function HeroPath(props) {const style = props.style
const lead = props.lead || DEFAULT_LEAD
const steps =
props.steps && props.steps.length ? props.steps : DEFAULT_STEPS
const line = props.line || ""
const lineLink = props.lineLink || ""
const dot = line.indexOf(". ")
const lineFirst = dot > 0 ? line.slice(0, dot + 1) : ""
const lineRest = dot > 0 ? line.slice(dot + 2) : line
const cut = lineRest.lastIndexOf(" ")
const lineHead = cut > 0 ? lineRest.slice(0, cut + 1) : ""
const lineTail = cut > 0 ? lineRest.slice(cut + 1) : lineRest
const proofs = line
? []
: props.proofs && props.proofs.length
? props.proofs
: DEFAULT_PROOFS
const name = props.personName || "Maxim Balagurov"
const role = props.role || "Senior Geologist"
const nameLink = props.nameLink || "./about"
const accent = props.accent || "rgb(232, 190, 104)"
const linkedin =
props.linkedin === undefined
? "https://www.linkedin.com/in/balagurov/"
: props.linkedin
const id = "hp" + Math.abs(lead.length * 31 + steps.length * 7)
const ext = (u ) => vneshnij(u)
const fact = props.fact || ""
const tail = role.lastIndexOf(" · ")
const inMark = linkedin ? (jsx("a", {className: "in", href: linkedin, target: "_blank", rel: "noopener", "aria-label": "LinkedIn profile", title: "LinkedIn" }, jsx("svg", {width: "15", height: "15", viewBox: "0 0 24 24", "aria-hidden": "true" }, jsx("path", {fill: "currentColor", d: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" })))
) : null
const doors = (props.doors || []).filter((d) => d && d.title && d.link)
const toPlace = (e, link ) => {const hash = link.slice(link.indexOf("#") + 1)
const side = /^tools-[a-d]$/.test(hash) ? hash.slice(6).toUpperCase() : ""
const all = Array.from(document.querySelectorAll('[id="' + (side ? "tools" : hash) + '"]'))
const el = all.find((n) => n.getBoundingClientRect().height > 0)
if (!el) return
e.preventDefault()
if (side) window.dispatchEvent(new CustomEvent("worklineopen", {detail: side }))
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 24 * (el.currentCSSZoom || 1))
window.scrollTo({top, behavior: calm ? "auto" : "smooth" })
}
return (jsx("div", {className: id, style: {...style,
width: "100%",
containerType: "inline-size",
fontFamily: TEXT,
color: "#fff",
} }, jsx("style", {dangerouslySetInnerHTML: {__html: `
.${id}{--s4:20px;--s5:17px}
@media (max-width:1199.98px){.${id}{--s4:19px;--s5:16px}}
@media (max-width:809.98px){.${id}{--s4:18px}}
.${id} p{margin:0}
.${id} .lead{font-size:var(--s4);line-height:1.45;color:rgba(246,247,251,.96);text-shadow:0 0 18px rgba(4,5,12,.7);max-width:760px}
.${id} .path{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin-top:36px}
.${id} .step{font-family:${FONT};font-size:16px;line-height:1;padding:10px 16px;border:1px solid rgba(255,255,255,.22);border-radius:999px;color:rgba(240,241,247,.92);white-space:nowrap}
.${id} .step.last{border:1.5px solid ${accent};color:#fff}
.${id} .arr{font-family:${FONT};color:rgba(255,255,255,.38);font-size:15px}
.${id} .proofs{display:flex;align-items:flex-start;gap:clamp(28px,6cqw,64px);margin-top:36px;max-width:1110px}
.${id} .proof{display:block;flex:0 1 auto;min-width:0;max-width:100%;border-top:1px solid rgba(255,255,255,.2);padding-top:14px;text-decoration:none;color:inherit}
.${id} a.proof:hover .v{color:${accent}}
.${id} .v{font-family:${FONT};font-size:32px;letter-spacing:-.02em;line-height:1.1;transition:color .2s}
.${id} .l{font-size:14px;line-height:1.45;color:rgba(200,203,216,.8);margin-top:6px;text-wrap:balance}
.${id} .line{display:inline-block;margin-top:30px;padding-top:14px;border-top:1px solid rgba(255,255,255,.2);font-size:var(--s5);line-height:1.5;color:rgba(232,234,242,.86);text-decoration:none;max-width:760px}
.${id} .line .ar{color:${accent};margin-left:6px;display:inline-block;transition:transform .2s}
.${id} a.line:hover{color:#fff}
.${id} a.line:hover .ar{transform:translateX(4px)}
.${id} .who{margin-top:34px;font-size:14px;line-height:1.45;color:rgba(200,203,216,.8)}
.${id} .who a{color:#fff;text-decoration:none;font-weight:500}
.${id} .who a:hover{color:${accent}}
.${id} .who a.in{display:inline-block;vertical-align:-2px;margin-left:10px;color:rgba(255,255,255,.5);transition:color .2s}
.${id} .who a.in:hover{color:${accent}}
.${id} .who .rlast{white-space:nowrap}
.${id} .fact{margin-top:10px;font-size:14px;line-height:1.45;color:rgba(200,203,216,.8)}
.${id} .doors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:64px;margin-top:56px;max-width:1120px}
.${id} .door{display:block;padding:12px 0 2px 0;text-decoration:none;color:inherit}
.${id} .door .dl{font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(200,203,216,.66)}
.${id} .door .dt{margin-top:10px;font-size:var(--s5);line-height:1.3;font-weight:500;color:#fff}
.${id} .door .dt .ar{color:${accent};margin-left:6px;display:inline-block;transition:transform .2s}
.${id} .door:hover .dt .ar{transform:translateX(4px)}
.${id} .door .dn{margin-top:8px;font-size:14px;line-height:1.45;color:rgba(200,203,216,.75)}
@container (min-width: 640px){
 .${id} .door{display:grid;grid-template-rows:subgrid;grid-row:span 3;row-gap:0}
 .${id} .door .dl{align-self:end}
}
@container (max-width: 899px){
 .${id} .doors{column-gap:36px;margin-top:44px}
}
@container (min-width: 640px) and (max-width: 819px){
 .${id} .proofs{gap:32px}
}
@container (max-width: 639px){
 .${id} .lead{color:rgba(232,234,242,.86);text-shadow:none}
 .${id} .path{flex-wrap:nowrap;gap:0 1.1cqw;margin-top:22px}
 .${id} .step{font-size:clamp(10px,3.5cqw,13.5px);padding:2.3cqw 2.4cqw}
 .${id} .arr{font-size:clamp(8px,2.6cqw,12px)}
 .is-translated .${id} .path{gap:0 .6cqw}
 .is-translated .${id} .step{font-size:clamp(9px,3.2cqw,12.5px);padding:2.3cqw 1.55cqw}
 .is-translated .${id} .arr{font-size:clamp(8px,2.4cqw,11px)}
 .${id} .proofs{display:grid;grid-template-columns:1fr;gap:0;margin-top:22px}
 .${id} .proof{display:flex;width:auto;align-items:baseline;gap:12px;padding:10px 0}
 .${id} .v{font-size:20px;min-width:96px}
 .${id} .l{margin-top:0}
 .${id} .line{display:block;font-size:14px;margin-top:22px;padding-top:16px}
 .${id} .line .l1{display:block;font-size:var(--s5);color:#fff}
 .${id} .line .ar{margin-left:5px}
 .${id} .who{margin-top:20px;line-height:1.6}
 .${id} .who .rsep{display:none}
 .${id} .who .w1,.${id} .who .w2{display:block}
 .${id} .fact{margin-top:8px}
 .${id} .doors{grid-template-columns:1fr;margin-top:16px;border-top:1px solid rgba(255,255,255,.14)}
 .${id} .door{position:relative;padding:11px 30px 11px 0;border-bottom:1px solid rgba(255,255,255,.14)}
 .${id} .door:last-child{border-bottom:none}
 .${id} .door .dt{margin-top:5px}
 .${id} .door .dt .ar{position:absolute;right:2px;bottom:11px;margin:0;font-size:17px;line-height:20px}
}` } }), jsx("p", {className: "lead" }, lead), jsx("div", {className: "path", "aria-label": "Working path" }, steps.map((s, i) => (jsx("span", {key: i, style: {display: "contents" } }, jsx("span", {className: "step" + (i === steps.length - 1 ? " last" : "") }, s), i < steps.length - 1 && (jsx("span", {className: "arr", "aria-hidden": "true" }, "→")
))
))), proofs.length ? (jsx("div", {className: "proofs" }, proofs.map((p, i) =>
p.link ? (jsx("a", {key: i, className: "proof", href: p.link, ...(ext(p.link)
? {target: "_blank", rel: "noopener" }
: {}) }, jsx("p", {className: "v" }, p.value), jsx("p", {className: "l" }, p.label))
) : (jsx("div", {key: i, className: "proof" }, jsx("p", {className: "v" }, p.value), jsx("p", {className: "l" }, p.label))
)
))
) : null, jsx("p", {className: "who" }, tail > 0 ? (jsx(jsx.F, null, jsx("span", {className: "w1" }, jsx("a", {href: nameLink }, name), " · ", role.slice(0, tail)), jsx("span", {className: "rsep" }, " · "), jsx("span", {className: "w2" }, jsx("span", {className: "rlast" }, role.slice(tail + 3)), inMark))
) : (jsx(jsx.F, null, jsx("a", {href: nameLink }, name), " · ", role, inMark)
)), fact ? jsx("p", {className: "fact" }, fact) : null, doors.length ? (jsx("div", {className: "doors" }, doors.map((d, i) => {const body = (jsx(jsx.F, null, d.label ? jsx("p", {className: "dl" }, d.label) : null, jsx("p", {className: "dt" }, d.title.lastIndexOf(" ") > 0 ? d.title.slice(0, d.title.lastIndexOf(" ") + 1) : "", jsx("span", {style: {whiteSpace: "nowrap" } }, d.title.slice(d.title.lastIndexOf(" ") + 1), jsx("span", {className: "ar", "aria-hidden": "true" }, "→"))), d.note ? jsx("p", {className: "dn" }, d.note) : null)
)
if (ext(d.link)) return jsx("a", {key: i, className: "door", href: d.link, target: "_blank", rel: "noopener" }, body)
if (d.link.indexOf("#") >= 0) return jsx("a", {key: i, className: "door", href: d.link, onClick: (e) => toPlace(e, d.link) }, body)
return (jsx(Link, {key: i, href: d.link.replace(/^\.\//, "/") }, jsx("a", {className: "door" }, body))
)
}))
) : line ? (lineLink ? (jsx("a", {className: "line", href: lineLink, ...(ext(lineLink)
? {target: "_blank", rel: "noopener" }
: {}) }, lineFirst ? (jsx("span", {className: "l1" }, lineFirst, " ")
) : null, lineHead, jsx("span", {style: {whiteSpace: "nowrap" } }, lineTail, jsx("span", {className: "ar", "aria-hidden": "true" }, "→")))
) : (jsx("p", {className: "line" }, line)
)
) : null)
)
}
HeroPath.displayName = "HeroPath"
