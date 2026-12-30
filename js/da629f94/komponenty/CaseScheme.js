import { h as jsx } from "../react.js"
import {useEffect, useId, useRef, useState } from "../react.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const NAMES = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const AZ = "rgb(56, 178, 214)"
const CARD = "rgb(15, 15, 15)"
const CSS =
".X{container-type:inline-size;position:relative;width:100%;box-sizing:border-box;border-radius:8px;background:CARD;color:#fff;font-family:FONT;font-weight:400;padding:30px 32px 26px;--s3:24px;--s5:17px}" +
"@media (max-width: 1199.98px){.X{--s3:22px;--s5:16px}}@media (max-width: 809.98px){.X{--s3:20px}}" +
".X *{box-sizing:border-box}" +
".X .hd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr) minmax(0,1fr);align-items:baseline;column-gap:24px}" +
".X .lb{font-size:14px;line-height:1.45;color:rgba(245,245,245,.62)}" +
".X .h{margin:0;font-family:NAMES;font-size:var(--s3);line-height:1.22;font-weight:500;text-align:center;letter-spacing:-0.02em;text-wrap:balance}" +
".X .sg{text-align:right;font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.62)}" +
".X .bd{display:grid;grid-template-columns:minmax(250px,330px) minmax(0,1fr);column-gap:34px;margin-top:28px}" +
".X .st{padding:14px 0 16px;border-top:1px solid rgba(255,255,255,.1)}" +
".X .st:first-child{border-top:0;padding-top:4px}" +
".X .n{font-size:12px;font-weight:500;line-height:1.3;color:rgba(255,255,255,.62);letter-spacing:.08em}" +
".X .t{font-size:var(--s5);line-height:1.35;font-weight:500;margin:4px 0 6px}" +
".X .d{font-size:14px;line-height:1.45;color:rgba(255,255,255,.66)}" +
".X .w{display:inline-block;margin-top:8px;font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:AZ}" +
".X .w.g{color:GOLD}" +
".X .pic{min-width:0}" +
".X svg{display:block;width:100%;height:auto;overflow:visible}" +
".X svg text{font-family:NAMES;letter-spacing:0}" +
".X .pt{transition:opacity .3s ease}" +
".X:not(.tm) .pic svg{max-height:calc(100vh - 360px);min-height:300px}" +
".X .bd{align-items:center}" +
".X .st .n b{display:inline-grid;place-items:center;width:20px;height:20px;border:1px solid rgba(255,255,255,.55);border-radius:50%;font-weight:500;font-size:11px;letter-spacing:0;color:#fff;margin-right:2px}" +
".X .rs{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center;border-top:1px solid rgba(255,255,255,.1);margin-top:18px;padding-top:16px}" +
".X .rt{font-size:var(--s5);line-height:1.5}" +
".X .rt i{display:inline-block;width:9px;height:9px;border-radius:50%;background:GOLD;box-shadow:0 0 14px rgba(232,190,104,.8);margin-right:12px;vertical-align:1px}" +
".X .tl{font-size:14px;line-height:1.7;color:rgba(255,255,255,.66);text-align:right;max-width:660px}" +
".X .tl a{display:inline-block;white-space:nowrap;line-height:1.35;color:#fff;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.3);margin-left:10px;transition:border-color .2s}" +
".X .tl a:hover{border-color:#fff}" +
".X .ch{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:16px;font-size:14px;line-height:1.2;color:rgba(255,255,255,.62)}" +
".X .ch em{font-style:normal;margin-right:6px}" +
".X .ch span{border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:5px 12px;color:rgba(255,255,255,.82)}" +
".X a:focus-visible,.X button:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:3px;border-radius:2px}" +
".X.tm{padding:28px 24px 24px}" +
".X.tm .hd{grid-template-columns:minmax(0,1fr) auto}" +
".X.tm .h{grid-column:1 / -1;order:3;margin-top:14px;text-align:left}" +
".X.tm .tb{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:14px;margin-top:24px}" +
".X.tm .tb button{appearance:none;background:none;border:0;border-bottom:2px solid rgba(255,255,255,.14);padding:0 0 10px;color:rgba(255,255,255,.62);font:inherit;font-size:14px;line-height:1.2;letter-spacing:.08em;text-align:left;cursor:pointer;transition:color .2s,border-color .2s}" +
".X.tm .tb button[aria-selected=true]{color:#fff;border-color:rgb(176,223,230)}" +
".X.tm .ta{margin:14px 0 22px}" +
".X.tm .ta .t{font-family:NAMES;font-size:var(--s3);line-height:1.22;letter-spacing:-0.02em;margin-top:0}" +
".X.tm .ta .d{font-size:var(--s5);line-height:1.5;color:rgba(245,245,245,.72)}" +
".X.tm .rs{grid-template-columns:minmax(0,1fr);gap:10px}" +
".X.tm .tl{text-align:left;max-width:none}" +
".X.tm .tl a{margin:0 10px 0 0}" +
"@media (prefers-reduced-motion: reduce){.X .pt,.X .tl a,.X.tm .tb button{transition:none}}"
function hash(s ) {let x = 0
for (let i = 0; i < s.length; i++) x = (Math.imul(x, 31) + s.charCodeAt(i)) >>> 0
return x.toString(36)
}
function parseSteps(text ) {return (text || "")
.split(/\r?\n/)
.map((l) => l.trim())
.filter(Boolean)
.map((l) => {const [title, note] = l.split("|")
return {title: (title || "").trim(), note: (note || "").trim() }
})
}
function parseTools(text ) {return (text || "")
.split(/\r?\n/)
.map((l) => l.trim())
.filter(Boolean)
.map((l) => {const k = l.lastIndexOf("|")
return k < 0 ? {text: l, href: "" } : {text: l.slice(0, k).trim(), href: l.slice(k + 1).trim() }
})
}
function SeismicScene({m, mc, hl, uid, note, badges }) {const s = (v ) => +(v * m).toFixed(2)
const c = (v ) => +(v * mc).toFixed(2)
const op = (i ) => (hl === null || hl === i ? 1 : 0.22)
const hatch = uid + "h"
const salt = uid + "s"
const dim = uid + "d"
return (jsx("svg", {viewBox: "0 0 880 540", xmlns: "http://www.w3.org/2000/svg", role: "img", "aria-label": "Schematic: gravity-magnetic data along a seismic section with an igneous sill and salt. Next to it, a reliability map of the same area with the proposed UAV survey", className: "notranslate" }, jsx("defs", null, jsx("pattern", {id: hatch, width: "9", height: "9", patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, jsx("line", {x1: "0", y1: "0", x2: "0", y2: "9", stroke: "rgba(255,255,255,.26)", strokeWidth: "1.2" })), jsx("pattern", {id: salt, width: "7", height: "7", patternUnits: "userSpaceOnUse" }, jsx("circle", {cx: "2", cy: "2", r: ".9", fill: "rgba(255,255,255,.35)" })), jsx("linearGradient", {id: dim, x1: "0", y1: "0", x2: "0", y2: "1" }, jsx("stop", {offset: "0", stopColor: CARD, stopOpacity: ".25" }), jsx("stop", {offset: ".35", stopColor: CARD, stopOpacity: ".78" }), jsx("stop", {offset: "1", stopColor: CARD, stopOpacity: ".86" }))), jsx("g", {className: "pt", opacity: op(0) }, jsx("text", {x: "0", y: "12", fontSize: c(11.5), fill: "rgba(255,255,255,.55)", letterSpacing: "1.2" }, "GRAVITY-MAGNETIC DATA ALONG THE SECTION"), jsx("path", {d: "M300,46 C360,22 430,20 500,42 L500,50 C440,48 380,48 300,50 Z", fill: "rgba(56,178,214,.20)" }), jsx("path", {d: "M0,56 C120,54 220,52 300,46 C360,22 430,20 500,42 C600,58 720,54 880,52", fill: "none", stroke: AZ, strokeWidth: "1.8" }), jsx("path", {d: "M0,56 C120,54 220,53 300,50 C380,48 440,48 500,50 C600,56 720,54 880,52", fill: "none", stroke: "rgba(255,255,255,.6)", strokeWidth: "1.3", strokeDasharray: "5 5" }), jsx("text", {x: "14", y: "42", fontSize: s(12.5), fill: AZ }, "observed"), jsx("text", {x: "92", y: "42", fontSize: s(12.5), fill: "rgba(255,255,255,.62)" }, "model from seismic (dashed)"), jsx("text", {x: "416", y: "14", fontSize: s(12.5), fill: "#fff", textAnchor: "middle" }, "model and data disagree here"), jsx("rect", {x: "0", y: "84", width: "880", height: "252", fill: "none", stroke: "rgba(255,255,255,.10)" }), jsx("line", {x1: "0", y1: "100", x2: "880", y2: "100", stroke: "rgba(255,255,255,.5)", strokeWidth: "1.2" }), jsx("g", {stroke: "rgba(255,255,255,.75)", strokeWidth: "1.2" }, [338, 356, 374, 392, 410, 428, 446, 464].map((x) => (jsx("line", {key: x, x1: x, y1: "100", x2: x - 6, y2: "92" })
))), jsx("text", {x: "400", y: "80", fontSize: s(12.5), fill: "rgba(255,255,255,.75)", textAnchor: "middle" }, "rock at the surface"), jsx("g", {fill: "none", stroke: AZ, strokeWidth: "1.5", opacity: ".78" }, jsx("path", {d: "M0,136 C200,126 420,146 880,132" }), jsx("path", {d: "M0,166 C200,154 420,178 880,160" }), jsx("path", {d: "M0,198 C200,184 420,212 880,190" }), jsx("path", {d: "M0,232 C200,216 420,248 880,222" }), jsx("path", {d: "M0,266 C200,250 420,284 880,256" }), jsx("path", {d: "M0,302 C200,286 420,320 880,292" })), jsx("rect", {x: "296", y: "176", width: "244", height: "158", fill: "url(#" + dim + ")" }), jsx("rect", {x: "646", y: "150", width: "160", height: "184", fill: "url(#" + dim + ")" }), jsx("path", {d: "M286,170 L548,150 L548,158 L286,178 Z", fill: "rgba(255,255,255,.95)" }), jsx("line", {x1: "262", y1: "150", x2: "290", y2: "170", stroke: "rgba(255,255,255,.5)" }), jsx("text", {x: "258", y: "146", fontSize: s(13), fill: "#fff", textAnchor: "end" }, "igneous sill"), jsx("path", {d: "M318,268 C380,226 458,226 520,268", fill: "none", stroke: "#fff", strokeWidth: "1.4", strokeDasharray: "4 5", opacity: ".9" }), jsx("text", {x: "419", y: "254", fontSize: s(20), fill: "#fff", textAnchor: "middle" }, "?"), jsx("text", {x: "419", y: "296", fontSize: s(12.5), fill: "rgba(255,255,255,.8)", textAnchor: "middle" }, "structural high: real or an effect of the sill?"), jsx("path", {d: "M650,336 C658,250 694,152 726,152 C758,152 794,250 802,336 Z", fill: "url(#" + salt + ")", stroke: "rgba(255,255,255,.7)", strokeWidth: "1.3" }), jsx("text", {x: "726", y: "250", fontSize: s(13), fill: "#fff", textAnchor: "middle" }, "salt"), jsx("g", {stroke: "#fff", strokeWidth: "1.4" }, jsx("line", {x1: "140", y1: "100", x2: "140", y2: "310" }), jsx("line", {x1: "596", y1: "100", x2: "596", y2: "236" })), jsx("g", {fill: "#fff" }, [132, 161, 192, 225, 258, 294].map((y) => (jsx("circle", {key: "a" + y, cx: "140", cy: y, r: "3" })
)), [140, 169, 202].map((y) => (jsx("circle", {key: "b" + y, cx: "596", cy: y, r: "3" })
)), jsx("path", {d: "M134,100 L140,88 L146,100 Z" }), jsx("path", {d: "M590,100 L596,88 L602,100 Z" })), jsx("text", {x: "152", y: "118", fontSize: s(12.5), fill: "rgba(255,255,255,.8)" }, "well tie"), jsx("text", {x: "608", y: "118", fontSize: s(12.5), fill: "rgba(255,255,255,.8)" }, "well tie"), jsx("text", {x: "8", y: "326", fontSize: c(11.5), fill: "rgba(255,255,255,.5)", letterSpacing: "1.2" }, "SEISMIC SECTION")), jsx("g", {className: "pt", opacity: op(1) }, jsx("text", {x: "0", y: "364", fontSize: c(11.5), fill: "rgba(255,255,255,.55)", letterSpacing: "1.2" }, "RELIABILITY MAP · THE SAME AREA FROM ABOVE"), jsx("polygon", {points: "0,374 300,374 282,486 0,486", fill: "rgba(56,178,214,.46)" }), jsx("polygon", {points: "300,374 552,374 536,486 282,486", fill: "url(#" + hatch + ")", stroke: "rgba(255,255,255,.22)" }), jsx("polygon", {points: "552,374 652,374 642,486 536,486", fill: "rgba(56,178,214,.20)" }), jsx("polygon", {points: "652,374 800,374 810,486 642,486", fill: "url(#" + hatch + ")", stroke: "rgba(255,255,255,.22)" }), jsx("polygon", {points: "800,374 880,374 880,486 810,486", fill: "rgba(56,178,214,.46)" }), jsx("text", {x: "16", y: "398", fontSize: s(14), fill: "#fff" }, "Reliable"), jsx("text", {x: "16", y: 398 + s(18), fontSize: s(12.5), fill: "rgba(255,255,255,.8)" }, "reason: well tie"), jsx("text", {x: "312", y: "398", fontSize: s(14), fill: "#fff" }, "Not reliable"), jsx("text", {x: "312", y: 398 + s(18), fontSize: s(12.5), fill: "rgba(255,255,255,.8)" }, "reason: under the sill"), jsx("text", {x: "560", y: "398", fontSize: s(14), fill: "#fff" }, "Partly"), jsx("text", {x: "664", y: "398", fontSize: s(14), fill: "#fff" }, "Not reliable"), jsx("text", {x: "664", y: 398 + s(18), fontSize: s(12.5), fill: "rgba(255,255,255,.8)" }, "reason: under salt")), jsx("g", {className: "pt", opacity: op(2) }, jsx("line", {x1: "286", y1: "478", x2: "538", y2: "478", stroke: AZ, strokeWidth: "1.6", strokeDasharray: "7 5" }), jsx("text", {x: "440", y: "446", fontSize: s(12), fill: AZ }, "gravity-magnetic"), jsx("text", {x: "440", y: 446 + s(15), fontSize: s(12), fill: AZ }, "data first"), jsx("rect", {x: "300", y: "428", width: "132", height: "40", rx: "4", fill: "rgba(232,190,104,.10)", stroke: GOLD, strokeWidth: "1.8", strokeDasharray: "6 4" }), jsx("text", {x: "366", y: 448 + s(4.5), fontSize: s(12.5), fill: GOLD, textAnchor: "middle" }, "UAV survey"), jsx("text", {x: "656", y: "470", fontSize: s(12), fill: "rgba(255,255,255,.55)" }, "no new survey here")), jsx("g", {fontSize: s(12.5), fill: "rgba(255,255,255,.75)" }, jsx("rect", {x: "0", y: "508", width: "14", height: "14", fill: "rgba(56,178,214,.46)" }), jsx("text", {x: "22", y: "520" }, "Reliable"), jsx("rect", {x: "96", y: "508", width: "14", height: "14", fill: "rgba(56,178,214,.20)" }), jsx("text", {x: "118", y: "520" }, "Partly reliable"), jsx("rect", {x: "232", y: "508", width: "14", height: "14", fill: "url(#" + hatch + ")", stroke: "rgba(255,255,255,.3)" }), jsx("text", {x: "254", y: "520" }, "Not reliable"), jsx("rect", {x: "346", y: "508", width: "14", height: "14", fill: "none", stroke: GOLD, strokeDasharray: "3 2" }), jsx("text", {x: "368", y: "520" }, "New survey")), badges
? [[-16, 8], [-16, 360], [292, 432]].map(([x, y], i) => (jsx("g", {key: "nb" + i }, jsx("circle", {cx: x, cy: y, r: "9", fill: CARD, stroke: "rgba(255,255,255,.75)", strokeWidth: "1.1" }), jsx("text", {x: x, y: y + 4, fontSize: "11.5", fill: "#fff", textAnchor: "middle" }, i + 1))
))
: null, note ? (jsx("text", {x: "880", y: "520", fontSize: s(12), fill: "rgba(255,255,255,.42)", textAnchor: "end" }, note)
) : null)
)
}
const SCENES = {rise: {Scene: SeismicScene, see: ["cross-section", "map", "gold outline"], gold: 2 },
}
export default function CaseScheme(props) {const {label, heading, steps, result, baseLabel, base, stage, toolsLabel, tools, variant, mode, note, style } = props
const id = "cs" + hash(FONT + GOLD + AZ)
const css = CSS.split(".X").join("." + id).split("FONT").join(FONT).split("NAMES").join(NAMES).split("GOLD").join(GOLD).split("CARD").join(CARD).split("AZ").join(AZ)
const uid = "p" + useId().replace(/[^a-zA-Z0-9]/g, "")
const list = parseSteps(steps)
const links = parseTools(tools)
const chips = (base || "").split("·").map((x) => x.trim()).filter(Boolean)
const scene = SCENES[variant ]
const tabs = mode === "tabs"
const [hl, setHl] = useState (null)
const [tab, setTab] = useState(0)
const picRef = useRef (null)
const [w, setW] = useState(880)
useEffect(() => {const el = picRef.current
if (!el || typeof ResizeObserver === "undefined") return
const ro = new ResizeObserver((e) => {const v = Math.round(e[0].contentRect.width)
if (v > 0) setW(v)
})
ro.observe(el)
return () => ro.disconnect()
}, [tabs])
if (!scene) return null
const k = w / 880
const m = Math.min(1.15, Math.max(1, 0.9 / k))
const mc = Math.min(m, 1.05)
const Scene = scene.Scene
const num = (i ) => String(i + 1).padStart(2, "0")
const see = (i ) =>
scene.see[i] ? jsx("span", {className: "w" + (i === scene.gold ? " g" : "") }, "see: " + scene.see[i]) : null
const res = (result || "").trim()
const resText = res
const active = Math.min(tab, Math.max(0, list.length - 1))
const head = (jsx("div", {className: "hd" }, jsx("div", {className: "lb" }, label), jsx("h3", {className: "h" }, heading), jsx("div", {className: "sg" }, stage))
)
const pic = (jsx("div", {className: "pic notranslate", translate: "no", ref: picRef }, jsx(Scene, {m: m, mc: mc, hl: tabs ? hl : null, uid: uid, note: (note || "").trim(), badges: !tabs }))
)
const foot = (jsx(jsx.F, null, jsx("div", {className: "rs" }, jsx("div", {className: "rt" }, jsx("i", {"aria-hidden": "true" }), resText), links.length ? (jsx("div", {className: "tl" }, toolsLabel + " ", links.map((l, i) =>
l.href ? (jsx("a", {key: i, href: l.href, target: "_blank", rel: "noopener" }, l.text + " ↗")
) : (jsx("span", {key: i }, l.text + " ")
)
))
) : null), chips.length ? (jsx("div", {className: "ch" }, jsx("em", null, baseLabel), chips.map((x, i) => (jsx("span", {key: i }, x)
)))
) : null)
)
if (tabs) {const s = list[active]
return (jsx("div", {className: id + " tm", style: {...style, width: "100%" } }, jsx("style", {dangerouslySetInnerHTML: {__html: css } }), head, jsx("div", {className: "tb", role: "tablist", "aria-label": label }, list.map((_, i) => (jsx("button", {key: i, type: "button", role: "tab", "aria-selected": i === active, onClick: () => {setTab(i)
setHl(hl === i ? null : i)
} }, num(i))
))), s ? (jsx("div", {className: "ta", role: "tabpanel" }, jsx("div", {className: "t" }, s.title), jsx("div", {className: "d" }, s.note), see(active))
) : null, pic, foot)
)
}
return (jsx("div", {className: id, style: {...style, width: "100%" } }, jsx("style", {dangerouslySetInnerHTML: {__html: css } }), head, jsx("div", {className: "bd" }, jsx("div", null, list.map((s, i) => (jsx("div", {key: i, className: "st" }, jsx("div", {className: "n" }, jsx("b", null, i + 1)), jsx("div", {className: "t" }, s.title), jsx("div", {className: "d" }, s.note), see(i))
))), pic), foot)
)
}
CaseScheme.displayName = "CaseScheme"
