import { h as jsx } from "../react.js"
import {useEffect, useRef, useState, } from "../react.js"
import {createPortal } from "../react.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const found = {}
let jumpUntil = 0
function visibleLayer(name ) {const hit = found[name]
if (hit && hit.isConnected && hit.offsetHeight > 0) return hit
const all = Array.from(document.querySelectorAll('[data-sloj="' + name + '"]'))
const el = all.find((el) => el.getBoundingClientRect().height > 0) || null
found[name] = el
return el
}
export default function SectionRail({items, accent, minWidth, offset, compact, settle = true, reach = 110, ends = true, endLayer = "", topLabel = "Top of the page", endLabel = "Write to me", style } ) {const list = (items || []).filter((i) => i && i.label && i.layer)
const still = RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.thumbnail || RenderTarget.current() === RenderTarget.export
const [mounted, setMounted] = useState(false)
const [active, setActive] = useState(still ? 2 : 0)
const [shown, setShown] = useState(still)
const [open, setOpen] = useState(still)
const [hover, setHover] = useState(-1)
const [narrow, setNarrow] = useState(!!compact)
const [tight, setTight] = useState(false)
const [moving, setMoving] = useState(false)
const [past, setPast] = useState(still)
const [endIn, setEndIn] = useState(false)
const sheet = useRef (null)
const closeTimer = useRef (0)
const [lift, setLift] = useState(0)
const [above, setAbove] = useState(0)
const [room, setRoom] = useState(0)
const lifted = useRef(0)
const key = list.map((i) => i.layer).join("|")
useEffect(() => {if (still) return
setMounted(true)
let raf = 0
const update = () => {raf = 0
const wide = window.innerWidth >= minWidth
setNarrow(!wide)
setTight(true)
setShown(window.scrollY > window.innerHeight * 0.45)
setPast(window.scrollY > window.innerHeight * 0.9)
const end = endLayer ? visibleLayer(endLayer) : null
setEndIn(!end || end.getBoundingClientRect().top < window.innerHeight * 0.85)
const line = window.innerHeight * 0.38
let current = 0
list.forEach((it, i) => {const el = visibleLayer(it.layer)
if (el && el.getBoundingClientRect().top <= line) current = i
})
setActive(current)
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
}, [key, minWidth, still, endLayer])
useEffect(() => {if (still || !narrow) return
let t
const on = () => {setMoving(true)
clearTimeout(t)
t = setTimeout(() => setMoving(false), 1400)
}
window.addEventListener("scroll", on, {passive: true })
return () => {window.removeEventListener("scroll", on)
clearTimeout(t)
}
}, [still, narrow])
useEffect(() => {if (still || !settle || list.length < 2) return
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
let timer = 0
let own = 0
let armed = 0
let touching = false
const check = () => {if (touching || !armed) return
if (performance.now() < jumpUntil) {armed = 0
return
}
const fresh = performance.now() - armed < 5000
armed = 0
if (!fresh) return
const y = window.scrollY
const max = document.documentElement.scrollHeight - window.innerHeight
const below = Math.min(reach, window.innerHeight * 0.16)
const above = below * 0.6
let best = -1
let dist = Infinity
list.forEach((it, i) => {if (i === 0) return
const el = visibleLayer(it.layer)
if (!el) return
const top = Math.max(0, el.getBoundingClientRect().top + y - offset * (el.currentCSSZoom || 1))
const d = top - y
if (top > max || d > below || d < -above) return
if (Math.abs(d) < Math.abs(dist)) {dist = d
best = top
}
})
if (best < 0 || Math.abs(dist) < 3) return
own = performance.now() + 1200
window.scrollTo({top: best, behavior: "smooth" })
}
const plan = (ms ) => {clearTimeout(timer)
timer = setTimeout(check, ms)
}
const onScroll = () => {if (performance.now() < jumpUntil) {armed = 0
return
}
if (performance.now() < own || !armed) return
plan(240)
}
const input = () => {armed = performance.now()
own = 0
clearTimeout(timer)
}
const onKey = (e ) => {if ([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"].indexOf(e.key) >= 0) input()
}
const onTouchStart = () => {touching = true
own = 0
clearTimeout(timer)
}
const onTouchMove = () => {armed = performance.now()
}
const onTouchEnd = () => {touching = false
if (armed) plan(420)
}
window.addEventListener("scroll", onScroll, {passive: true })
window.addEventListener("wheel", input, {passive: true })
window.addEventListener("keydown", onKey)
window.addEventListener("touchstart", onTouchStart, {passive: true })
window.addEventListener("touchmove", onTouchMove, {passive: true })
window.addEventListener("touchend", onTouchEnd, {passive: true })
window.addEventListener("touchcancel", onTouchEnd, {passive: true })
return () => {clearTimeout(timer)
window.removeEventListener("scroll", onScroll)
window.removeEventListener("wheel", input)
window.removeEventListener("keydown", onKey)
window.removeEventListener("touchstart", onTouchStart)
window.removeEventListener("touchmove", onTouchMove)
window.removeEventListener("touchend", onTouchEnd)
window.removeEventListener("touchcancel", onTouchEnd)
}
}, [key, offset, still, settle, reach])
useEffect(() => {if (still || !narrow) return
let raf = 0
let btn = null
const place = () => {raf = 0
const el = sheet.current
if (!el) return
let next = 0
const rest = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
if (rest < 320) {if (!btn || !btn.isConnected || btn.offsetHeight === 0) {const all = Array.from(document.querySelectorAll("[data-to-surface]"))
btn = all.find((b) => b.offsetHeight > 0) || null
}
if (btn) {const base = el.getBoundingClientRect().bottom + lifted.current
const r = btn.getBoundingClientRect()
if (r.top - 10 < base) next = Math.round(Math.min(base - (r.top - 10), window.innerHeight * 0.4))
}
}
if (next !== lifted.current) {lifted.current = next
setLift(next)
}
}
const queue = () => {if (!raf) raf = requestAnimationFrame(place)
}
queue()
window.addEventListener("scroll", queue, {passive: true })
window.addEventListener("resize", queue)
return () => {cancelAnimationFrame(raf)
window.removeEventListener("scroll", queue)
window.removeEventListener("resize", queue)
}
}, [still, narrow])
useEffect(() => {if (still || !narrow || !open) {setAbove(0)
setRoom(0)
return
}
let raf = 0
const place = () => {raf = 0
const box = sheet.current
const btn = box ? (box.lastElementChild ) : null
if (!btn) return
let end = btn.getBoundingClientRect().top - 8
const mini = document.querySelector("[data-line-mini]")
if (mini && mini.style.opacity !== "0" && mini.offsetHeight > 0) {const top = mini.getBoundingClientRect().top - 10
setAbove(Math.max(0, Math.round(end - top)))
end = Math.min(end, top)
} else setAbove(0)
setRoom(Math.max(160, Math.round(end - 76)))
}
const queue = () => {if (!raf) raf = requestAnimationFrame(place)
}
queue()
const tick = setInterval(queue, 400)
window.addEventListener("resize", queue)
return () => {cancelAnimationFrame(raf)
clearInterval(tick)
window.removeEventListener("resize", queue)
}
}, [still, narrow, open])
useEffect(() => {if (still || !narrow || !open) return
const away = (e ) => {if (sheet.current && !sheet.current.contains(e.target )) setOpen(false)
}
document.addEventListener("pointerdown", away)
return () => document.removeEventListener("pointerdown", away)
}, [still, narrow, open])
const go = (i ) => {const el = visibleLayer(list[i].layer)
if (!el) return
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
const top = i === 0 ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset * (el.currentCSSZoom || 1))
jumpUntil = performance.now() + 1600
window.scrollTo({top, behavior: calm ? "auto" : "smooth" })
}
const jump = (kind ) => {const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
const end = kind === "end" ? visibleLayer(endLayer) : null
if (kind === "end" && !end) return
const top = end ? Math.max(0, end.getBoundingClientRect().top + window.scrollY - offset * (end.currentCSSZoom || 1)) : 0
jumpUntil = performance.now() + 1600
window.scrollTo({top, behavior: calm ? "auto" : "smooth" })
const heads = Array.from((end || document).querySelectorAll(end ? "h1, h2, h3, p" : "h1"))
const h = heads.find((x) => x.getBoundingClientRect().height > 0)
if (h) {if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1")
h.focus({preventScroll: true })
}
}
const ring = (up , size , hot , nudge = 0) => (jsx("span", {"aria-hidden": "true", style: {display: "flex", alignItems: "center", justifyContent: "center", flex: "none", boxSizing: "border-box", width: size, height: size, marginRight: nudge, borderRadius: "50%", border: "1px solid " + (hot ? "rgba(232, 190, 104, 0.85)" : "rgba(232, 190, 104, 0.4)"), background: hot ? "rgba(232, 190, 104, 0.08)" : "transparent", transition: "border-color .25s ease, background-color .25s ease" } }, jsx("svg", {width: Math.round(size * 0.58), height: Math.round(size * 0.58), viewBox: "0 0 24 24", fill: "none", stroke: accent, strokeWidth: size <= 22 ? 2 : 1.8, strokeLinecap: "round", strokeLinejoin: "round", style: {display: "block", transform: hot ? "translateY(" + (up ? -1 : 1) + "px)" : "none", transition: "transform .25s ease" } }, jsx("path", {d: up ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6" })))
)
const edge = (kind ) => {const up = kind === "top"
const vis = up ? past : !!endLayer && !endIn
const hot = hover === (up ? -2 : -3)
const label = up ? topLabel : endLabel
return (jsx("button", {key: kind, type: "button", "aria-label": label, tabIndex: vis ? 0 : -1, "aria-hidden": vis ? undefined : true, onMouseEnter: () => setHover(up ? -2 : -3), onClick: (e) => {const touch = (e.nativeEvent ).pointerType === "touch"
if (touch && !open) {setOpen(true)
clearTimeout(closeTimer.current)
closeTimer.current = setTimeout(() => setOpen(false), 4000)
return
}
jump(kind)
if (touch) setOpen(false)
}, style: {display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, height: 26, margin: 0, padding: 0, border: 0, background: "transparent", cursor: "pointer", appearance: "none", color: "inherit", font: "inherit", opacity: vis ? 1 : 0, visibility: vis ? "visible" : "hidden", pointerEvents: vis ? "auto" : "none", transition: "opacity .25s ease, visibility .25s ease" } }, ring(up, tight ? 20 : 22, hot))
)
}
const row = (kind ) => (jsx("button", {key: kind, type: "button", "aria-label": kind === "top" ? topLabel : endLabel, onClick: () => {jump(kind)
setOpen(false)
}, style: {display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 10, height: 40, flex: "none", margin: 0, padding: "0 16px", border: 0, background: "transparent", appearance: "none", textAlign: "right", font: "inherit", fontSize: 16, lineHeight: 1, color: "rgba(245, 245, 245, 0.86)" } }, ring(kind === "top", 26, false, -10))
)
const rail = (jsx("nav", {"data-page-rail": "", "aria-label": "Page sections", onMouseEnter: () => {clearTimeout(closeTimer.current)
setOpen(true)
}, onMouseLeave: () => {setOpen(false)
setHover(-1)
}, style: {position: still ? "absolute" : "fixed",
right: still ? 0 : tight ? 2 : 12,
top: "50%",
transform: "translateY(-50%)",
zIndex: 9,
display: "flex",
flexDirection: "column",
alignItems: "flex-end",
padding: tight ? "10px 6px 10px 14px" : "10px 10px 10px 14px",
borderRadius: 8,
border: "1px solid " + (open ? "rgba(255, 255, 255, 0.09)" : "rgba(255, 255, 255, 0)"),
background: open ? "rgba(12, 12, 14, 0.82)" : "rgba(12, 12, 14, 0)",
backdropFilter: open ? "blur(10px)" : "none",
WebkitBackdropFilter: open ? "blur(10px)" : "none",
opacity: shown ? 1 : 0,
pointerEvents: shown ? "auto" : "none",
transition: "opacity .35s ease, background .25s ease, border-color .25s ease",
fontFamily: FONT,
} }, ends ? edge("top") : null, list.map((it, i) => {const on = i === active
const hot = i === hover
return (jsx("button", {key: it.layer, type: "button", "aria-label": it.label, "aria-current": on ? "true" : undefined, onMouseEnter: () => setHover(i), onClick: (e) => {const touch = (e.nativeEvent ).pointerType === "touch"
if (touch && !open) {setOpen(true)
clearTimeout(closeTimer.current)
closeTimer.current = setTimeout(() => setOpen(false), 4000)
return
}
go(i)
if (touch) setOpen(false)
}, style: {display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, height: 22, margin: 0, padding: 0, border: 0, background: "transparent", cursor: "pointer", appearance: "none", color: "inherit", font: "inherit" } }, jsx("span", {style: {maxWidth: open ? 230 : 0, opacity: open ? 1 : 0, overflow: "hidden", whiteSpace: "nowrap", fontSize: 14, lineHeight: 1.2, color: on ? accent : hot ? "#fff" : "rgba(245, 245, 245, 0.62)", transition: "max-width .3s ease, opacity .25s ease, color .2s ease" } }, it.label), jsx("span", {style: {display: "block", width: tight ? (on ? 18 : hot ? 14 : 10) : on ? 26 : hot ? 18 : 12, height: 2, borderRadius: 2, background: on ? accent : hot ? "#fff" : "rgba(255, 255, 255, 0.34)", transition: "width .25s ease, background .2s ease" } }))
)
}), ends ? edge("end") : null)
)
const glass = {background: "rgba(14, 14, 17, 0.92)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", border: "1px solid rgba(255, 255, 255, 0.1)" }
const current = list[Math.min(active, list.length - 1)]
const pill = (jsx("div", {ref: sheet, style: {position: still ? "absolute" : "fixed", right: still ? 0 : 16, bottom: still ? 0 : "calc(18px + env(safe-area-inset-bottom, 0px))", zIndex: 9, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, opacity: shown ? (open || still ? 1 : moving ? 0.7 : 0.26) : 0, pointerEvents: shown ? "auto" : "none", transform: lift ? "translateY(-" + lift + "px)" : "none", transition: "opacity .35s ease", fontFamily: FONT } }, jsx("nav", {"aria-label": "Page sections", style: {...glass, display: open ? "flex" : "none", flexDirection: "column", minWidth: 200, padding: "6px 0", borderRadius: 8, boxShadow: "0 18px 50px rgba(0, 0, 0, 0.55)", marginBottom: above, maxHeight: room || undefined, overflowY: room ? "auto" : undefined } }, ends ? row("top") : null, list.map((it, i) => {const on = i === active
return (jsx("button", {key: it.layer, type: "button", "aria-current": on ? "true" : undefined, onClick: () => {go(i)
setOpen(false)
}, style: {display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 10, height: 40, flex: "none", margin: 0, padding: "0 16px", border: 0, background: "transparent", appearance: "none", textAlign: "right", font: "inherit", fontSize: 16, lineHeight: 1, color: on ? accent : "rgba(245, 245, 245, 0.86)" } }, jsx("span", {style: {width: 6, height: 6, borderRadius: 6, background: on ? accent : "rgba(255, 255, 255, 0.22)", flex: "none" } }), it.label)
)
}), ends && endLayer ? row("end") : null), jsx("button", {type: "button", "data-page-rail": "", "aria-label": "Page sections", "aria-expanded": open, onClick: () => setOpen(!open), style: {...glass, borderColor: "rgba(232, 190, 104, 0.28)", display: "flex", alignItems: "center", gap: 7, height: 32, maxWidth: "70vw", margin: 0, padding: open ? "0 12px" : "0 10px", borderRadius: 16, appearance: "none", font: "inherit", fontSize: 14, lineHeight: 1, color: "#fff" } }, jsx("span", {style: {width: 6, height: 6, borderRadius: 6, background: accent, flex: "none" } }), open ? jsx("span", {style: {overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, current ? current.label : "") : null, jsx("svg", {width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: accent, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: {flex: "none", transform: open ? "rotate(180deg)" : "none", transition: "transform .25s ease" } }, jsx("path", {d: "M6 15l6-6 6 6" }))))
)
const view = narrow ? pill : rail
if (still) return jsx("div", {style: {...style, position: "relative", width: "100%", height: "100%" } }, view)
return (jsx("div", {style: {...style, pointerEvents: "none" }, "aria-hidden": "true" }, mounted ? createPortal(view, document.body) : null)
)
}
SectionRail.defaultProps = {items: [{label: "Start", layer: "Landing Hero" },
{label: "Approach", layer: "Approach" },
{label: "Selected work", layer: "Work" },
],
accent: "rgb(232, 190, 104)",
minWidth: 810,
offset: 90,
compact: false,
settle: true,
reach: 110,
ends: true,
endLayer: "",
topLabel: "Top of the page",
endLabel: "Write to me",
}
