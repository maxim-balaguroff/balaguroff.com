import { h as jsx } from "../react.js"
import {useEffect, useState } from "../react.js"
import {createPortal } from "../react.js"
import { RenderTarget } from "../sreda.js"
export default function TopButton({label, after, style }) {const still = RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.thumbnail || RenderTarget.current() === RenderTarget.export
const [mounted, setMounted] = useState(false)
const [show, setShow] = useState(false)
const [lit, setLit] = useState(false)
useEffect(() => {if (still) return
setMounted(true)
let raf = 0
let foot = null
const update = () => {raf = 0
if (document.querySelector("[data-page-rail]")) {setShow(false)
return
}
if (!foot || !foot.isConnected || foot.offsetHeight === 0) {foot = (Array.from(document.querySelectorAll("[data-to-surface]")) ).find((b) => b.offsetHeight > 0) || null
}
const footIn = foot ? foot.getBoundingClientRect().top < window.innerHeight : false
setShow(window.scrollY > window.innerHeight * (after || 1.5) && !footIn)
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
}, [still, after])
const go = () => {const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
window.scrollTo({top: 0, behavior: calm ? "auto" : "smooth" })
const h = Array.from(document.querySelectorAll("h1")).find((x) => x.getBoundingClientRect().height > 0)
if (h) {if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1")
h.focus({preventScroll: true })
}
setLit(false)
}
const btn = (jsx("button", {type: "button", "aria-label": label, title: label, tabIndex: show ? 0 : -1, "aria-hidden": show ? undefined : true, onClick: go, onPointerEnter: (e) => {if (e.pointerType === "mouse") setLit(true)
}, onPointerLeave: () => setLit(false), onFocus: () => setLit(true), onBlur: () => setLit(false), style: {position: "fixed",
right: 18,
bottom: "calc(18px + env(safe-area-inset-bottom, 0px))",
zIndex: 9,
display: "flex",
alignItems: "center",
justifyContent: "center",
width: 40,
height: 40,
margin: 0,
padding: 0,
appearance: "none",
cursor: "pointer",
borderRadius: "50%",
border: "1px solid " + (lit ? "rgba(232, 190, 104, 0.85)" : "rgba(232, 190, 104, 0.4)"),
background: lit ? "rgba(232, 190, 104, 0.08)" : "rgba(12, 12, 14, 0.5)",
opacity: show ? (lit ? 1 : 0.26) : 0,
visibility: show ? "visible" : "hidden",
pointerEvents: show ? "auto" : "none",
transition: "opacity .3s ease, visibility .3s ease, border-color .25s ease, background-color .25s ease",
} }, jsx("svg", {width: "58%", height: "58%", viewBox: "0 0 24 24", fill: "none", stroke: "rgb(232, 190, 104)", strokeWidth: 1.1, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: {display: "block" } }, jsx("path", {d: "M6 15l6-6 6 6" })))
)
if (still) return jsx("div", {style: {...style } })
return (jsx("div", {style: {...style, pointerEvents: "none" }, "aria-hidden": "true" }, mounted ? createPortal(btn, document.body) : null)
)
}
TopButton.defaultProps = {label: "Top of the page", after: 1.5 }
