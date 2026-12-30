import { h as jsx } from "../react.js"
import {useEffect, useState } from "../react.js"
import {createPortal } from "../react.js"
import { RenderTarget } from "../sreda.js"
import AnomalyField from "./AnomalyField.js"
const BASE = {deep: "rgb(4, 42, 48)", mid: "rgb(24, 165, 186)", core: "rgb(120, 218, 230)", line: "rgb(196, 231, 236)", lineOpacity: 0.36,
levels: 10, stations: false, speed: 1.1, centerX: 0.6, centerY: 0.52, spread: 0.1, interactive: true, glow: 0.95,
glowColor: "rgb(30, 178, 200)", indexEvery: 0, clearLeft: false, stretch: 1.8, angle: -20, warp: 0.5, count: 3, bubbles: 2,
drift: 1, pulse: 1, hueB: "rgb(232, 178, 98)", hueC: "rgb(206, 168, 108)", bloom: 0.6, scrollFade: 0, riseAfter: 0,
hold: false, riseTime: 3, fadeBottom: 0.9, warm: "rgb(232, 190, 104)", bleed: false, reachTop: false, fine: true,
reachDown: 0, fadeLength: 0.5, look: "ridges", ridgeColor: "rgb(64, 168, 240)", ridgeShine: "rgb(176, 230, 255)",
squeezeTop: 0.8,
}
const TABLET = {centerX: 0.62, angle: -50, bubbles: 1 }
const PHONE = {centerX: 0.55, centerY: 0.46, spread: 0.14, angle: -30, fadeBottom: 1, fadeLength: 0.62 }
const CSS =
"[data-gz-field]{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;opacity:0;transform:scale(1.06);" +
"transition:opacity .8s ease,transform 1.4s ease}" +
"html.gz-field [data-gz-field]{opacity:.85;transform:none;transition:opacity 4.5s ease .6s,transform 14s cubic-bezier(.2,.6,.2,1)}" +
"@media (prefers-reduced-motion:reduce){[data-gz-field]{display:none}}"
export default function GazeField() {const [host, setHost] = useState (null)
const [on, setOn] = useState(false)
useEffect(() => {if (typeof document === "undefined" || RenderTarget.current() !== RenderTarget.preview) return
const H = document.documentElement
const st = document.createElement("style")
st.textContent = CSS
document.head.appendChild(st)
const d = document.createElement("div")
d.setAttribute("data-gz-field", "")
d.setAttribute("aria-hidden", "true")
d.setAttribute("data-kk-off", "")
document.body.appendChild(d)
setHost(d)
let t = 0
const check = () => {if (H.classList.contains("gz-field")) {clearTimeout(t)
setOn(true)
} else {clearTimeout(t)
t = setTimeout(() => setOn(false), 1500)
}
}
const mo = new MutationObserver(check)
mo.observe(H, {attributes: true, attributeFilter: ["class"] })
check()
return () => {mo.disconnect()
clearTimeout(t)
d.remove()
st.remove()
}
}, [])
if (!host || !on) return null
const w = typeof window !== "undefined" ? window.innerWidth : 1440
const P = {...BASE, ...(w < 810 ? PHONE : w < 1200 ? TABLET : {}) }
return createPortal(jsx(AnomalyField, {...P, style: {position: "absolute", left: 0, top: 0, width: "100%", height: "100%" } }),
host
)
}
GazeField.displayName = "Gaze field"
