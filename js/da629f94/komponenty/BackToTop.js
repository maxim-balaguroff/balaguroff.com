import { h as jsx } from "../react.js"
import {useState, useEffect, } from "../react.js"
import { RenderTarget } from "../sreda.js"
import {useStackEnd } from "./StackEnd.js"
const SITE_CSS =
"::selection{background:rgb(232, 190, 104);color:rgb(12, 12, 14)}" +
'a[href*="u.wechat.com"]>[data-fon]{transform-origin:100% 0;transition:scale .35s ease,box-shadow .35s ease,background-color .35s ease}' +
'@media (hover:hover) and (pointer:fine){a[href*="u.wechat.com"]:hover>[data-fon],a[href*="u.wechat.com"]:focus-visible>[data-fon]{scale:2.2;z-index:5;background-color:rgb(20, 21, 26);box-shadow:0 0 0 4.5px rgb(20, 21, 26),0 0 0 5px rgb(232, 190, 104),0 14px 40px rgba(0, 0, 0, .6)}}' +
'@media (prefers-reduced-motion:reduce){a[href*="u.wechat.com"]>[data-fon]{transition:none}}'
const PRESS_SEL = 'button, a, label, summary, [role="button"]'
function pressBoxy(s ) {if (parseFloat(s.borderTopLeftRadius) < 6) return false
const line = parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== "none"
const fill = s.backgroundColor !== "rgba(0, 0, 0, 0)" && s.backgroundColor !== "transparent"
return line || fill || s.boxShadow !== "none"
}
function pressTarget(t ) {const el = t && (t ).closest ? ((t ).closest(PRESS_SEL) ) : null
if (!el || el.closest("[data-no-press]")) return null
const r = el.getBoundingClientRect()
if (r.width < 16 || r.height < 16 || r.width > 520 || r.height > 160) return null
if (pressBoxy(getComputedStyle(el))) return el
const k = el.firstElementChild
return k && pressBoxy(getComputedStyle(k)) ? el : null
}
function installPress() {let held = null
const release = () => {const a = held
held = null
if (!a) return
try {a.onfinish = () => a.cancel()
a.reverse()
} catch (e) {a.cancel()
}
}
const down = (e ) => {if (e.pointerType === "mouse" && e.button !== 0) return
const el = pressTarget(e.target)
if (!el || !el.animate) return
release()
const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
const frames = calm ? [{filter: "brightness(1)" }, {filter: "brightness(0.9)" }] : [{scale: "1" }, {scale: "0.98" }]
held = el.animate(frames, {duration: 120, easing: "ease-out", fill: "forwards" })
}
const ends = ["pointerup", "pointercancel", "dragstart", "blur"]
document.addEventListener("pointerdown", down, {capture: true, passive: true })
ends.forEach((n) => window.addEventListener(n, release, {capture: true, passive: true }))
return () => {document.removeEventListener("pointerdown", down, {capture: true })
ends.forEach((n) => window.removeEventListener(n, release, {capture: true }))
release()
}
}
let pressUsers = 0
let pressOff = null
function usePressFeedback() {useEffect(() => {if (typeof document === "undefined" || RenderTarget.current() === RenderTarget.canvas) return
pressUsers++
if (pressUsers === 1) pressOff = installPress()
return () => {pressUsers--
if (pressUsers === 0 && pressOff) {pressOff()
pressOff = null
}
}
}, [])
}
export default function BackToTop({label, hoverColor, style } ) {const [lit, setLit] = useState(false)
useStackEnd()
usePressFeedback()
const toTop = () => {const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
window.scrollTo({top: 0, behavior: calm ? "auto" : "smooth" })
}
const calmMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
return (jsx("div", {style: {...style, position: "relative", width: "100%", height: "100%" } }, jsx("style", {dangerouslySetInnerHTML: {__html: SITE_CSS } }), jsx("span", {"aria-hidden": "true", style: {position: "absolute",
left: "50%",
bottom: "calc(100% + 10px)",
transform: lit ? "translate(-50%, 0)" : "translate(-50%, 4px)",
opacity: lit ? 1 : 0,
whiteSpace: "nowrap",
fontFamily: '"Geist", "Geist Placeholder", sans-serif',
fontSize: 14,
lineHeight: 1,
fontWeight: 400,
color: "rgb(232, 190, 104)",
pointerEvents: "none",
transition: calmMotion ? "opacity 0.35s ease" : "opacity 0.35s ease, transform 0.35s ease",
} }, label), jsx("button", {type: "button", "data-to-surface": "", "aria-label": label, onClick: toTop, onPointerEnter: (e) => {if (e.pointerType === "mouse") setLit(true)
}, onPointerLeave: () => setLit(false), onFocus: (e) => {try {if (e.currentTarget.matches(":focus-visible")) setLit(true)
} catch (err) {}
}, onBlur: () => setLit(false), style: {display: "flex",
alignItems: "center",
justifyContent: "center",
width: "100%",
height: "100%",
margin: 0,
padding: 0,
appearance: "none",
cursor: "pointer",
borderRadius: "50%",
border: "1px solid " + (lit ? "rgba(232, 190, 104, 0.85)" : "rgba(232, 190, 104, 0.4)"),
background: lit ? "rgba(232, 190, 104, 0.08)" : "transparent",
boxShadow: lit ? "0 0 22px rgba(232, 190, 104, 0.2)" : "none",
transition: "border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.35s ease",
} }, jsx("svg", {width: "58%", height: "58%", viewBox: "0 0 24 24", fill: "none", stroke: "rgb(232, 190, 104)", strokeWidth: 1.1, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: {display: "block", opacity: 1, transform: lit ? "translateY(-1px)" : "none", transition: "opacity 0.25s ease, transform 0.25s ease" } }, jsx("path", {d: "M6 15l6-6 6 6" }))))
)
}
BackToTop.defaultProps = {label: "Back to the surface", hoverColor: "rgb(232, 190, 104)" }
