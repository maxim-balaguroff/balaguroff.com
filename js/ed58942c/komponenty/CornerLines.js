import { h as jsx } from "../react.js"
import * as React from "../react.js"
const N = 10
const IDLE = [3, 2]
const CSS =
".tlm{position:absolute;top:30px;right:34px;display:flex;align-items:flex-end;gap:20px;pointer-events:none}" +
".tlm .k{display:flex;gap:12px;padding-bottom:1px}" +
".tlm .kn{width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.03);position:relative;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)}" +
".tlm .kn:after{content:'';position:absolute;left:50%;top:3px;width:1.5px;height:7px;margin-left:-.75px;border-radius:1px;background:rgba(255,255,255,.5)}" +
".tlm .m{display:flex;gap:5px}.tlm .c{display:flex;flex-direction:column-reverse;gap:3px}" +
".tlm .s{width:12px;height:3px;border-radius:1px;background:rgba(255,255,255,.09);transition:background .12s linear}" +
".tlm .s.on{background:rgba(150,232,245,.62)}.tlm .s.pk{background:rgba(232,190,104,.9)}" +
"@media (max-width:1099px){.tlm{display:none}}"
function level() {try {const s = (window ).__balaguroffSignal
const st = s && (typeof s.state === "function" ? s.state() : s.state)
if (!st || !st.playing) return -1
return Math.max(0, Math.min(1, typeof s.energy === "function" ? +s.energy() || 0 : 0.5))
} catch (e) {return -1
}
}
export function CornerLines({style } ) {const [lv, setLv] = React.useState (IDLE)
React.useEffect(() => {if (typeof window === "undefined") return
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
let cur = IDLE.slice(), t = 0
const id = window.setInterval(() => {if (document.visibilityState !== "visible") return
const e = level()
t += 0.09
const k = e < 0 ? 0 : Math.min(1, Math.sqrt(e) * 2.2)
const want = e < 0 ? IDLE : [2 + k * 7 + Math.sin(t * 5.1) * 0.9, 2 + k * 7 + Math.sin(t * 4.3 + 1) * 0.9].map((v) => Math.max(1, Math.min(N, Math.round(v))))
const next = cur.map((v, i) => (want[i] >= v ? want[i] : v - 1))
if (next[0] !== cur[0] || next[1] !== cur[1]) {cur = next; setLv(next) }
}, 90)
return () => window.clearInterval(id)
}, [])
const {width, height, aspectRatio, ...rest } = (style || {})
const col = (n ) => (jsx("div", {className: "c" }, Array.from({length: N }, (_, i) => (jsx("div", {key: i, className: "s" + (i < n ? (i >= N - 2 ? " pk" : " on") : "") })
)))
)
return (jsx("div", {className: "tlm", "aria-hidden": "true", style: rest }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("div", {className: "k" }, jsx("div", {className: "kn", style: {transform: "rotate(-42deg)" } }), jsx("div", {className: "kn", style: {transform: "rotate(56deg)" } })), jsx("div", {className: "m" }, col(lv[0]), col(lv[1])))
)
}
