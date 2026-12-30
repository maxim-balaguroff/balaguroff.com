import { h as jsx } from "../react.js"
import { fayl } from "../fayly.js"
import {useEffect, useRef, } from "../react.js"
import { RenderTarget } from "../sreda.js"
const TITLE_FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const BODY_FONT = '"Geist", "Geist Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const CARD = "rgb(18, 18, 20)"
const RANGE = 420
const PATH = "Question · Data · Model · Decision · Result"
const STEPS = [{title: "Data",
text: "Seismic, wells, earlier interpretations and new field surveys go into one checked data set. Conflicts between data sets are logged and resolved before modelling.",
result: "One data set and a list of assumptions.",
outcomes: "",
image: {src: fayl("images/a585mccAEztLQgsblOAVYA59bGo.jpg"), alt: "UAV lifting off a rocky northern plateau at low sun" },
video: fayl("assets/Vm7nd0hboWGp9pNRx3prQ5QHxyI.mp4"),
},
{title: "Model",
text: "Faults, layers and hydrocarbon traps are built on the checked data. Other possible models are kept as scenarios.",
result: "A structural model, its scenarios and an uncertainty map.",
outcomes: "",
image: {src: fayl("images/Xd75kndSKoLqWBDGWaG8XhWATOU.png"), alt: "Framed 3D block model of a mountain with faulted layers below it" },
video: "",
},
{title: "Decision",
text: "One clear recommendation, with the zones where the drilling risk is acceptable and a short summary for managers.",
result: "The recommendation, with its uncertainty map and list of assumptions.",
outcomes: "Go · Conditional Go · Redesign · Stop",
image: {src: fayl("images/DySHCaIzcCKcxAthGwTRZy2g.jpg"), alt: "Empty high-floor room with a city skyline behind the glass" },
video: fayl("assets/68fVae2icnqBqyFtF7DT3LmfM.mp4"),
},
]
const CSS = ".pstk-ol{display:grid;grid-template-columns:minmax(0,1fr);grid-auto-rows:1fr;gap:20px;width:100%;margin:0;padding:0;list-style:none}.pstk-li{margin:0;padding:0;min-width:0}"
const FILL = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }
const SHADE = "linear-gradient(180deg, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0) 30%, rgba(0, 0, 0, 0) 52%, rgba(0, 0, 0, 0.72) 100%)"
const pad = (n ) => (n < 10 ? "0" : "") + n
const srcOf = (m ) => (!m ? "" : typeof m === "string" ? m : m.src || "")
const altOf = (m ) => (m && typeof m === "object" && m.alt ? m.alt : "")
const num = (v , d ) => (typeof v === "number" && isFinite(v) ? v : d)
export default function ProcessStack(props ) {const {style } = props
const steps = props.steps && props.steps.length ? props.steps : STEPS
const label = props.resultLabel === undefined ? "Result" : props.resultLabel
const top = num(props.top, 84)
const step = num(props.step, 16)
const count = steps.length
const path = (props.path === undefined ? PATH : props.path || "")
.split("·")
.map((t) => t.trim())
.filter(Boolean)
const cards = useRef ([])
const boxes = useRef ([])
const shades = useRef ([])
const clips = useRef ([])
const pics = useRef ([])
useEffect(() => {const target = RenderTarget.current()
if (target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export) return
const seen = []
const under = []
const load = (v ) => {if (v.getAttribute("src") || !v.dataset.src) return
v.preload = "auto"
v.src = v.dataset.src
}
const sync = (i ) => {const v = clips.current[i]
if (!v) return
if (seen[i] && !under[i]) {load(v)
if (v.paused) {const p = v.play()
if (p) p.catch(() => {})
}
} else if (!v.paused) v.pause()
}
let frame = 0
const update = () => {frame = 0
for (let i = 0; i < count; i++) {const box = boxes.current[i]
if (!box) continue
const next = cards.current[i + 1]
let p = 0
if (next) {const gap = next.getBoundingClientRect().top - (top + step * (i + 1))
p = Math.max(0, Math.min(1, 1 - gap / RANGE))
}
box.style.transform = p > 0 ? "scale(" + (1 - 0.06 * p).toFixed(4) + ")" : ""
const sh = shades.current[i]
if (sh) sh.style.opacity = (0.5 * p).toFixed(3)
const covered = p > 0.995
if (covered !== !!under[i]) {under[i] = covered
sync(i)
}
}
}
const onScroll = () => {if (!frame) frame = requestAnimationFrame(update)
}
const IO = typeof IntersectionObserver === "undefined" ? null : IntersectionObserver
const near = IO
? new IO((entries) => {entries.forEach((e) => {if (!e.isIntersecting) return
near && near.unobserve(e.target)
if (e.target instanceof HTMLImageElement) e.target.loading = "eager"
else load(e.target )
})
},
{rootMargin: "900px 0px" }
)
: null
const view = IO
? new IO((entries) => {entries.forEach((e) => {const v = e.target
const i = clips.current.indexOf(v)
if (i < 0) return
let left = false
if (e.intersectionRatio >= 0.25) seen[i] = true
else if (!e.isIntersecting) {seen[i] = false
left = true
}
sync(i)
if (left && v.readyState > 0 && v.currentTime > 0) {try {v.currentTime = 0
} catch (err) {}
}
})
},
{threshold: [0, 0.25] }
)
: null
const offs = []
clips.current.forEach((v, i) => {if (!v) return
v.muted = true
const ready = () => sync(i)
v.addEventListener("canplay", ready)
offs.push(() => v.removeEventListener("canplay", ready))
if (near) near.observe(v)
if (view) view.observe(v)
else {seen[i] = true
sync(i)
}
})
pics.current.forEach((im) => {if (!im) return
if (near) near.observe(im)
else im.loading = "eager"
})
update()
window.addEventListener("scroll", onScroll, {passive: true })
window.addEventListener("resize", onScroll)
return () => {window.removeEventListener("scroll", onScroll)
window.removeEventListener("resize", onScroll)
cancelAnimationFrame(frame)
if (near) near.disconnect()
if (view) view.disconnect()
offs.forEach((off) => off())
clips.current.forEach((v) => v && v.pause())
}
}, [count, top, step])
return (jsx("div", {style: {...style, width: "100%" } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("ol", {className: "pstk-ol" }, steps.map((s, i) => {const img = srcOf(s.image)
const clip = s.video || ""
const tags = (s.outcomes || "")
.split("·")
.map((t) => t.trim())
.filter(Boolean)
return (jsx("li", {key: i, className: "pstk-li", ref: (el) => {cards.current[i] = el
}, style: {position: "sticky", top: top + step * i, zIndex: i + 1 } }, jsx("div", {ref: (el) => {boxes.current[i] = el
}, style: {position: "relative", minHeight: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", borderRadius: 8, overflow: "hidden", background: CARD, border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 -14px 34px rgba(0, 0, 0, 0.55)", transformOrigin: "50% 0", willChange: "transform" } }, jsx("div", {style: {position: "relative", flex: "none", aspectRatio: "16 / 10", overflow: "hidden", background: "rgb(11, 11, 12)" } }, img ? (jsx("img", {ref: (el) => {pics.current[i] = el
}, src: img, alt: altOf(s.image), loading: RenderTarget.current() === RenderTarget.canvas ? "eager" : "lazy", decoding: "async", style: FILL })
) : null, clip ? (jsx("video", {ref: (el) => {clips.current[i] = el
}, "data-src": clip, muted: true, loop: true, playsInline: true, preload: "none", disablePictureInPicture: true, "aria-hidden": "true", style: {...FILL, background: "transparent" } })
) : null, jsx("div", {"aria-hidden": "true", style: {...FILL, background: SHADE } }), props.chip === false ? null : path.length ? (jsx("span", {"data-kk-off": "", style: {position: "absolute", left: 14, top: 14, maxWidth: "calc(100% - 28px)", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", padding: "6px 10px", borderRadius: 14, background: "rgba(10, 10, 12, 0.55)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", fontFamily: BODY_FONT, fontSize: 12, lineHeight: 1.2 } }, props.scale ? (jsx("span", {role: "img", "aria-label": "Step " + (i + num(props.from, 1)) + " of " + path.length + ": " + (path[i + num(props.from, 1) - 1] || ""), style: {display: "inline-flex", alignItems: "center", gap: 5, height: 14 } }, path.map((name, k) => {const at = i + num(props.from, 1) - 1
return jsx("span", {key: name, style: {width: 20, height: 2, borderRadius: 2, background: k === at ? GOLD : k < at ? "rgba(255, 255, 255, 0.5)" : "rgba(255, 255, 255, 0.2)", boxShadow: k === at ? "0 0 8px rgba(232, 190, 104, 0.5)" : "none" } })
}), jsx("span", {translate: "no", className: "notranslate", style: {marginLeft: 6, letterSpacing: "0.04em", color: "rgba(235, 235, 238, 0.62)", whiteSpace: "nowrap" } }, jsx("b", {style: {fontWeight: 500, color: "#fff" } }, i + num(props.from, 1)), " / ", path.length))
) : path.map((name, k) => {const on = k === i + num(props.from, 1) - 1
return (jsx("span", {key: name, style: {display: "inline-flex", alignItems: "center" } }, jsx("span", {"aria-current": on ? "step" : undefined, style: {whiteSpace: "nowrap", color: on ? GOLD : "rgba(235, 235, 238, 0.62)", fontWeight: on ? 500 : 400 } }, name), k < path.length - 1 ? (jsx("span", {"aria-hidden": "true", style: {margin: "0 4px", color: "rgba(235, 235, 238, 0.32)" } }, "→")
) : null)
)
}))
) : (jsx("span", {translate: "no", className: "notranslate", style: {position: "absolute", left: 14, top: 14, padding: "5px 10px", borderRadius: 999, background: "rgba(10, 10, 12, 0.5)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", fontFamily: BODY_FONT, fontSize: 12, lineHeight: 1.2, letterSpacing: "0.1em", color: "rgba(235, 235, 238, 0.7)", fontVariantNumeric: "tabular-nums" } }, jsx("b", {style: {fontWeight: 500, color: GOLD } }, pad(i + num(props.from, 1))), " / ", pad(num(props.of, 0) || count))
), jsx("h3", {style: props.titleTag ? {position: "absolute", left: 16, bottom: 16, margin: 0, boxSizing: "border-box", maxWidth: "calc(100% - 32px)", height: 44, padding: "0 18px", borderRadius: 999, border: "1px solid " + GOLD, boxShadow: "0 0 0 5px rgba(232, 190, 104, 0.09)", background: "rgba(10, 10, 12, 0.42)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", fontFamily: TITLE_FONT, fontSize: 22, lineHeight: "42px", letterSpacing: "-0.01em", fontWeight: 500, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } : {position: "absolute", left: 18, right: 18, bottom: 14, margin: 0, fontFamily: TITLE_FONT, fontSize: 32, lineHeight: 1.05, letterSpacing: "-0.02em", fontWeight: 400, color: "#fff" } }, s.title)), jsx("div", {style: {flex: "1 1 auto", display: "flex", flexDirection: "column", padding: "16px 18px 18px" } }, tags.length ? (jsx("ul", {translate: "no", className: "notranslate", style: {display: "flex", flexWrap: "wrap", gap: 6, margin: "0 0 12px", padding: 0, listStyle: "none" } }, tags.map((t) => (jsx("li", {key: t, style: {margin: 0, padding: "5px 11px", borderRadius: 999, border: "1px solid rgba(214, 232, 236, 0.22)", fontFamily: TITLE_FONT, fontSize: 14, lineHeight: 1.2, color: "rgb(214, 232, 236)" } }, t)
)))
) : null, s.text ? jsx("p", {style: {margin: "0 0 14px", fontFamily: BODY_FONT, fontSize: 16, lineHeight: 1.5, color: "rgba(200, 203, 216, 0.8)" } }, s.text) : null, s.result ? (jsx("div", {style: {marginTop: "auto", paddingTop: 12, borderTop: "1px solid rgba(255, 255, 255, 0.1)" } }, label ? jsx("div", {style: {fontFamily: BODY_FONT, fontWeight: 500, fontSize: 12, lineHeight: 1.3, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(200, 214, 228, 0.66)" } }, label) : null, jsx("p", {style: {margin: "4px 0 0", fontFamily: BODY_FONT, fontSize: 16, lineHeight: 1.5, color: "rgb(243, 241, 237)" } }, s.result))
) : null), jsx("div", {ref: (el) => {shades.current[i] = el
}, "aria-hidden": "true", style: {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "#000", opacity: 0, pointerEvents: "none" } })))
)
})))
)
}
ProcessStack.defaultProps = {steps: STEPS, resultLabel: "Result", top: 84, step: 16 }
