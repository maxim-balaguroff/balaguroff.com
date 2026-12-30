import { h as jsx } from "../react.js"
import { RenderTarget } from "../sreda.js"
import {useEffect, useRef, useState, } from "../react.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const SIG = "__balaguroffSignal"
function pick(track , byPath , note ) {if (track) return [track, note || ""]
if (typeof window === "undefined") return ["", ""]
const path = window.location.pathname
const rows = String(byPath || "").split(";")
for (let i = 0; i < rows.length; i++) {const k = rows[i].indexOf("=")
if (k > 0 && path.indexOf(rows[i].slice(0, k).trim()) >= 0) {const v = rows[i].slice(k + 1).split("|")
return [v[0].trim(), (v[1] || "").trim()]
}
}
return ["", ""]
}
export default function ThemeTrack(props ) {const {track, byPath, caption, beside, rest, style } = props
const accent = props.accent || "rgb(232, 190, 104)"
const onCanvas = RenderTarget.current() === RenderTarget.canvas
const root = useRef (null)
const [name, setName] = useState(track || (onCanvas ? (String(byPath || "").split(";")[0].split("=")[1] || "").split("|")[0].trim() : ""))
const [line, setLine] = useState(track ? props.note || "" : "")
const [on, setOn] = useState(false)
const [tight, setTight] = useState(false)
const [mine, setMine] = useState(false)
const sig = useRef (null)
useEffect(() => {if (onCanvas) return
const p = pick(track, byPath, props.note)
setName(p[0])
setLine(p[1])
}, [track, byPath, props.note, onCanvas])
useEffect(() => {if (onCanvas || !name) return
const w = window
const low = name.toLowerCase()
let off = null
let io = null
let tries = 0
let timer = 0
let later = 0
const join = () => {const s = w[SIG]
if (!s) {if (++tries < 60) timer = setTimeout(join, 400)
return
}
sig.current = s
off = s.subscribe((st ) => {const same = String(st.title || "").toLowerCase().indexOf(low) >= 0
setOn(!!st.playing && same)
setMine(!!st.open && same)
})
let ua = ""
let touch = false
try {ua = navigator.userAgent || ""
touch = window.matchMedia("(pointer: coarse)").matches
} catch (e) {}
const safari = /Safari\//.test(ua) && !/Chrome\/|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua)
if ((touch || safari) && root.current && typeof IntersectionObserver !== "undefined" && s.prepare) {io = new IntersectionObserver((e) => {if (e.some((x) => x.isIntersecting)) {if (io) io.disconnect()
const run = () => {later = setTimeout(() => s.prepare(), 4000)
}
if (document.readyState === "complete") run()
else window.addEventListener("load", run, {once: true })
}
},
{rootMargin: "2500px 0px" }
)
io.observe(root.current)
}
}
join()
return () => {clearTimeout(timer)
clearTimeout(later)
if (off) off()
if (io) io.disconnect()
sig.current = null
}
}, [name, onCanvas])
useEffect(() => {if (onCanvas || !beside || !name) return
let n = 0
let timer = 0
const place = () => {const el = root.current
if (!el) return
const host = (el.closest('[data-sloj="Landing Hero"]') ) || document.body
const tw = document.createTreeWalker(host, NodeFilter.SHOW_TEXT)
let node
let tn = null
while ((node = tw.nextNode())) {if (String(node.nodeValue).trim() === beside && node.parentElement && node.parentElement.getBoundingClientRect().width > 0) {tn = node
break
}
}
const op = el.offsetParent
if (!tn || !op) return
const rg = document.createRange()
rg.selectNodeContents(tn)
const r = rg.getBoundingClientRect()
const o = op.getBoundingClientRect()
const me = el.getBoundingClientRect()
if (!r.width) return
const word = el.querySelector(".lnt-t")
const mz = el.currentCSSZoom || 1, full = me.width + (word && !word.offsetWidth ? 140 * mz : 0)
setTight(r.right + 18 * mz + full > window.innerWidth - 12)
el.style.transform = "translate(" + Math.round((r.right - o.left) / mz + 18) + "px," + Math.round((r.top - o.top + r.height / 2) / mz - (me.height / mz || 22) / 2) + "px)"
el.style.opacity = "1"
}
const loop = () => {place()
if (++n < 16) timer = setTimeout(loop, 500)
}
timer = setTimeout(loop, 900)
window.addEventListener("resize", place)
return () => {clearTimeout(timer)
window.removeEventListener("resize", place)
}
}, [beside, name, onCanvas, mine])
if (!name) return null
const warm = () => {if (sig.current && sig.current.prepare) sig.current.prepare()
}
const press = () => {const s = sig.current || (typeof window !== "undefined" ? (window )[SIG] : null)
if (!s) return
if (on) s.pause()
else if (s.playTrack) s.playTrack(name)
else s.play()
}
const lone = beside && !onCanvas ? {position: "absolute", left: 0, top: 0, opacity: 0, transition: "opacity .8s ease" } : {}
return (jsx("div", {ref: root, className: "lnt-w" + (on ? " on" : "") + (tight ? " tight" : ""), style: {...style, ...lone }, onPointerEnter: warm, onTouchStart: warm, onFocusCapture: warm }, jsx("style", {dangerouslySetInnerHTML: {__html: `
.lnt-w{display:inline-flex;flex-direction:column;align-items:flex-start;gap:7px;font-family:${FONT}}
.lnt-c{margin:0;font:400 14px/1.45 ${FONT};color:rgba(255,255,255,.62)}
.lnt-row{display:inline-flex;align-items:center;gap:9px}
.lnt-n{margin:1px 0 0;max-width:300px;font:400 14px/1.45 ${FONT};color:rgba(255,255,255,.62);text-wrap:balance}
.lnt{all:unset;box-sizing:border-box;flex:0 0 auto;width:28px;height:28px;margin:-3px;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:50%;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.lnt-r{box-sizing:border-box;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:${accent};box-shadow:inset 0 0 0 1px rgba(255,255,255,.26);transition:box-shadow .25s ease,background-color .25s ease}
.lnt-r svg{display:block}
.lnt-t{font:500 12px/1 ${FONT};letter-spacing:.08em;text-transform:uppercase;color:rgba(200,203,216,.62);white-space:nowrap;cursor:pointer;transition:color .25s ease;user-select:none;-webkit-user-select:none}
.lnt-w.tight .lnt-t{display:none}
@media (hover:hover){.lnt-row:hover .lnt-r{box-shadow:inset 0 0 0 1px rgba(232,190,104,.85),0 0 14px rgba(232,190,104,.2);background-color:rgba(232,190,104,.08)}.lnt-row:hover .lnt-t{color:rgba(240,241,247,.92)}}
.lnt-w.on .lnt-r{box-shadow:inset 0 0 0 1px ${accent},0 0 12px rgba(232,190,104,.18)}
.lnt-w.on .lnt-t{color:rgba(240,241,247,.92)}
.lnt:focus{outline:none}
html.kbd-nav .lnt:focus-visible .lnt-r{outline:1px solid ${accent};outline-offset:3px}
@media (pointer:coarse){.lnt{width:40px;height:40px;margin:-9px}.lnt-t{pointer-events:none}}
` } }), caption ? jsx("p", {className: "lnt-c" }, caption) : null, jsx("span", {className: "lnt-row" }, jsx("button", {type: "button", className: "lnt", "data-track": name, "aria-pressed": on, "aria-label": (on ? "Pause " : "Play ") + name + ", a track of the album THE SIGNΛL", onClick: press }, jsx("span", {className: "lnt-r" }, on ? (jsx("svg", {width: "8", height: "9", viewBox: "0 0 10 12", "aria-hidden": "true" }, jsx("rect", {x: "1.5", y: "1", width: "2.4", height: "10", rx: "0.8", fill: "currentColor" }), jsx("rect", {x: "6.1", y: "1", width: "2.4", height: "10", rx: "0.8", fill: "currentColor" }))
) : (jsx("svg", {width: "8", height: "9", viewBox: "0 0 10 12", "aria-hidden": "true", style: {marginLeft: 1 } }, jsx("path", {d: "M1.6 1.3 L9 6 L1.6 10.7 Z", fill: "currentColor" }))
))), rest && !mine ? (jsx("span", {className: "lnt-t", onClick: press }, rest)
) : (jsx("span", {className: "lnt-t", translate: "no", onClick: press }, name)
)), line ? jsx("p", {className: "lnt-n" }, line) : null)
)
}
ThemeTrack.defaultProps = {track: "Coordinate Zero", byPath: "", caption: "", beside: "", rest: "", note: "", accent: "rgb(232, 190, 104)" }
