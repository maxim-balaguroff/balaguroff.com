import { h as jsx } from "../react.js"
import * as React from "../react.js"
import { RenderTarget } from "../sreda.js"
export default function StickyFade(props) {const {target = "Scroll arrow", fade = 160 } = props
const ref = React.useRef(null)
React.useEffect(() => {if (RenderTarget.current() === RenderTarget.canvas) return
const me = ref.current
if (!me) return
let sticky = me.parentElement
while (sticky && getComputedStyle(sticky).position !== "sticky") sticky = sticky.parentElement
if (!sticky) return
let box = sticky.parentElement
while (box && getComputedStyle(box).display === "contents") box = box.parentElement
const el = sticky.querySelector('[data-sloj="' + target + '"]')
if (!box || !el) return
el.style.transition = "opacity 120ms linear"
let raf = 0
const update = () => {raf = 0
const cs = getComputedStyle(box)
const stop = box.getBoundingClientRect().bottom - parseFloat(cs.paddingBottom || "0")
const d = stop - sticky.getBoundingClientRect().bottom
const o = Math.max(0, Math.min(1, d / Math.max(1, fade)))
el.style.opacity = String(o)
}
const onScroll = () => {if (!raf) raf = requestAnimationFrame(update) }
update()
window.addEventListener("scroll", onScroll, {passive: true })
window.addEventListener("resize", onScroll)
return () => {window.removeEventListener("scroll", onScroll)
window.removeEventListener("resize", onScroll)
if (raf) cancelAnimationFrame(raf)
el.style.opacity = ""
}
}, [target, fade])
return jsx("span", {ref: ref, "aria-hidden": "true", style: {display: "block", width: 1, height: 1, pointerEvents: "none" } })
}
