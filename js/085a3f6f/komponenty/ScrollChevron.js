import { h as jsx } from "../react.js"
import {useEffect, useRef, } from "../react.js"
import { RenderTarget } from "../sreda.js"
export default function ScrollChevron({track, fadeFrom, fadeLength, strength, style } ) {const ref = useRef (null)
useEffect(() => {const el = ref.current
if (!el || RenderTarget.current() === RenderTarget.canvas) return
const rail = el.closest('[data-sloj="' + track + '"]')
if (!rail) return
let raf = 0
const update = () => {raf = 0
const left = rail.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom
const k = Math.min(1, Math.max(0, (left - fadeFrom) / Math.max(1, fadeLength)))
el.style.opacity = String(strength * k)
}
const queue = () => {if (!raf) raf = requestAnimationFrame(update)
}
update()
window.addEventListener("scroll", queue, {passive: true })
window.addEventListener("resize", queue)
return () => {cancelAnimationFrame(raf)
window.removeEventListener("scroll", queue)
window.removeEventListener("resize", queue)
}
}, [track, fadeFrom, fadeLength, strength])
return (jsx("div", {ref: ref, style: {...style, opacity: strength, willChange: "opacity" }, "aria-hidden": "true" }, jsx("svg", {width: "100%", height: "100%", viewBox: "0 0 24 24", fill: "none", stroke: "rgb(232, 190, 104)", strokeWidth: 1, strokeLinecap: "round", strokeLinejoin: "round", style: {display: "block" } }, jsx("path", {d: "M6 9l6 6 6-6" })))
)
}
ScrollChevron.defaultProps = {track: "Title track", fadeFrom: 543, fadeLength: 90, strength: 0.29 }
