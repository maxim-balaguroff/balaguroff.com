import { h as jsx } from "../react.js"
import {useEffect, } from "../react.js"
import { RenderTarget } from "../sreda.js"
const TOP_ZONE = 140
const STEP = 6
const EDGE = 90
export default function NavAutoHide({layer, style } ) {useEffect(() => {if (RenderTarget.current() === RenderTarget.canvas) return
const apply = (hidden ) => {const pill = document.querySelector('[data-sloj="' + layer + '"]')
if (!pill) return
pill.style.transition = "translate .36s cubic-bezier(.4, 0, .2, 1), opacity .26s ease"
pill.style.translate = hidden ? "0 -130px" : "0 0"
pill.style.opacity = hidden ? "0" : "1"
pill.style.pointerEvents = hidden ? "none" : ""
}
const mzNav = () => (document.querySelector('[data-sloj="' + layer + '"]') || {}).currentCSSZoom || 1
let lastY = window.scrollY
let pointerNear = false
let raf = 0
const update = () => {raf = 0
const y = window.scrollY
if (y < TOP_ZONE * mzNav()) {apply(false)
lastY = y
return
}
const delta = y - lastY
if (Math.abs(delta) < STEP * mzNav()) return
lastY = y
apply(delta > 0 && !pointerNear)
}
const onScroll = () => {if (!raf) raf = requestAnimationFrame(update)
}
const onMove = (e ) => {pointerNear = e.clientY < EDGE * mzNav()
if (pointerNear) apply(false)
}
const onKey = (e ) => {if (e.key === "Tab") apply(false)
}
window.addEventListener("scroll", onScroll, {passive: true })
window.addEventListener("mousemove", onMove, {passive: true })
window.addEventListener("keydown", onKey)
return () => {cancelAnimationFrame(raf)
window.removeEventListener("scroll", onScroll)
window.removeEventListener("mousemove", onMove)
window.removeEventListener("keydown", onKey)
apply(false)
}
}, [layer])
return jsx("div", {style: {...style, opacity: 0, pointerEvents: "none" }, "aria-hidden": "true" })
}
NavAutoHide.defaultProps = {layer: "Nav pill" }
