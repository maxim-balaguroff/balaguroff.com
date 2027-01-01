import { h as jsx } from "../react.js"
import {useEffect, useMemo, useRef, useState, } from "../react.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const MUTED = "rgba(245, 245, 245, 0.62)"
const TEXT = '"Geist", "Geist Placeholder", sans-serif'
const SCALE = ".cwf{--s3:24px;--s4:20px;--s5:17px}@media (max-width:1199.98px){.cwf{--s3:22px;--s4:19px;--s5:16px}}@media (max-width:809.98px){.cwf{--s3:20px;--s4:18px}}"
const CARD = "rgb(15, 15, 15)"
const HAIR = "rgba(255, 255, 255, 0.1)"
const ICE = "rgb(176, 223, 230)"
const STEP_MS = 2300
const REST_MS = 3200
function parseSteps(text ) {return (text || "")
.split(/\r?\n/)
.map((l) => l.trim())
.filter(Boolean)
.map((l) => {const [title, note, tags] = l.split("|")
const [up, down, up2, down2] = (tags || "").split("/")
const words = (t ) => (t || "").split(",").map((w) => w.trim()).filter(Boolean)
return {title: title.trim(), note: (note || "").trim(), up: words(up), down: words(down), up2: words(up2), down2: words(down2) }
})
}
function hash(s ) {let h = 2166136261
for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
return (h >>> 0) / 4294967295
}
const ease = (t ) => t * t * (3 - 2 * t)
function seeded(seed ) {let a = Math.floor(seed * 1e9) | 0
return () => {a = (a + 0x6d2b79f5) | 0
let t = Math.imul(a ^ (a >>> 15), 1 | a)
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
}
function growRoot(out , stage , parent , x , y , angle , len , level , rand , keep , lo , hi ) {const a = Math.min(hi, Math.max(lo, angle + (rand() - 0.5) * 0.24))
const ex = x + Math.cos(a) * len
const ey = y + Math.sin(a) * len
if (!keep(ex, ey)) return
const cx = x + Math.cos(angle) * len * 0.5
const cy = y + Math.sin(angle) * len * 0.5
const limb = {d: "M" + x.toFixed(1) + " " + y.toFixed(1) + " Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + ex.toFixed(1) + " " + ey.toFixed(1), stage, crown: 0, parent, level, x: ex, y: ey, x0: x, y0: y, cx, cy, tip: true }
const self = out.length
out.push(limb)
const before = out.length
if (level > 0) {growRoot(out, stage, self, ex, ey, a - 0.24 - rand() * 0.2, len * (0.68 + rand() * 0.1), level - 1, rand, keep, lo, hi)
growRoot(out, stage, self, ex, ey, a + 0.22 + rand() * 0.2, len * (0.66 + rand() * 0.1), level - 1, rand, keep, lo, hi)
}
limb.tip = out.length === before
}
function useView() {const ref = useRef (null)
const visible = useRef(false)
const [seen, setSeen] = useState(false)
const [still, setStill] = useState(true)
useEffect(() => {const el = ref.current
const target = RenderTarget.current()
const frozen = target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export
const calm = false
if (!el || frozen || calm || typeof IntersectionObserver === "undefined") {setSeen(true)
return
}
setStill(false)
const io = new IntersectionObserver((entries) => {const on = entries.some((e) => e.isIntersecting)
visible.current = on
if (on) setSeen(true)
},
{threshold: 0.2 }
)
io.observe(el)
return () => io.disconnect()
}, [])
return {ref, seen, still, visible }
}
function useWidth(fallback ) {const ref = useRef (null)
const [width, setWidth] = useState(fallback)
useEffect(() => {const el = ref.current
if (!el || typeof ResizeObserver === "undefined") return
const ro = new ResizeObserver((e) => {const w = Math.round(e[0].contentRect.width)
if (w > 0) setWidth(w)
})
ro.observe(el)
return () => ro.disconnect()
}, [])
return {ref, width }
}
function Section({width, height, nodes, seed, run, still, active, visible, onActive, variant, tags } ) {const rise = variant === "rise"
const rooted = variant === "tree"
const startX = nodes[0]
const endX = width - 64
const surfaceY = (x ) => height * 0.4 + 5 * Math.sin((x / width) * 6 + seed * 5)
const wellY = (x ) => {const t = Math.min(1, Math.max(0, (x - startX) / (endX - startX)))
if (rise) return height * (0.86 - 0.7 * Math.pow(t, 1.45))
if (rooted) {const lastX = nodes[nodes.length - 1]
const u = Math.min(1, Math.max(0, (x - lastX) / (endX - lastX)))
const ground = surfaceY(x)
return ground + (height * 0.8 - ground) * ease(u)
}
const u = Math.min(1, t / 0.8)
return height * (0.14 + 0.62 * Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u))))
}
const drilled = !rise && !rooted
const bore = (a , b , count ) => {const pts = []
for (let i = 0; i <= count; i++) {const q = a + ((b - a) * i) / count
const x = startX + (endX - startX) * (drilled ? q * q : q)
pts.push((i ? "L" : "M") + x.toFixed(1) + " " + wellY(x).toFixed(1))
}
return pts.join(" ")
}
const well = useMemo(() => bore(0, 1, drilled ? 180 : 90), [width, height, startX, variant, seed])
const casing = [[0, 0.34, 9],
[0.34, 0.66, 7],
[0.66, 1, 5],
]
const bed = (j , x ) => height * (0.12 + j * 0.15) + 9 * Math.sin((x / width) * 5.2 + seed * 6.3 + j * 0.5) + 4 * Math.sin((x / width) * 13 + seed * 2.1 + j * 0.9)
const plot = (from , to , count , y , moveFirst = true) => {const pts = []
for (let i = 0; i <= count; i++) {const x = from + ((to - from) * i) / count
pts.push((i === 0 && moveFirst ? "M" : "L") + x.toFixed(1) + " " + y(x).toFixed(1))
}
return pts.join(" ")
}
const from = -width * 0.05
const to = width * 1.05
const fault0 = width * (0.56 + seed * 0.12)
const faultAt = (y ) => fault0 + width * 0.09 * Math.pow(Math.max(0, y) / height, 2.2)
const bedY = (j , x , side ) => {const y = bed(j, x)
const drag = 4 * Math.exp(-Math.abs(x - faultAt(y)) / 44)
return y + side * (11 - drag)
}
const cutAt = (j , side ) => {let lo = from
let hi = to
for (let i = 0; i < 20; i++) {const mid = (lo + hi) / 2
if (mid < faultAt(bedY(j, mid, side))) lo = mid
else hi = mid
}
return (lo + hi) / 2
}
const faulted = (j ) => plot(from, cutAt(j, 1), 60, (x) => bedY(j, x, 1)) + " " + plot(cutAt(j, -1), to, 40, (x) => bedY(j, x, -1))
const faultLine = plot(wellY(startX), height, 30, (y) => y).replace(/([ML])([\d.-]+) ([\d.-]+)/g, (_, c, y) => c + faultAt(Number(y)).toFixed(1) + " " + y)
const traces = useMemo(() => {if (!rise) return []
const rand = seeded(seed + 0.29)
const step = 15
const count = Math.ceil((to - from) / step)
const ricker = (u ) => (1 - 2 * u * u) * Math.exp(-u * u)
return Array.from({length: count + 1 }, (_, i) => {const x0 = from + i * step
const c = ease(Math.min(1, Math.max(0, (x0 / width - 0.12) / 0.62)))
const events = [0, 1, 2, 3, 4, 5].map((k) => ({t: bed(k, x0) + (1 - c) * (rand() - 0.5) * 46,
a: (c + (1 - c) * rand()) * (k % 2 ? 6 : -6),
}))
const pts = []
for (let y = 0; y <= height; y += 3) {let dx = (1 - c) * 1.6 * (rand() - 0.5)
for (const e of events) dx += e.a * ricker((y - e.t) / 5)
pts.push((y ? "L" : "M") + (x0 + dx).toFixed(1) + " " + y)
}
return pts.join(" ")
})
}, [rise, width, height, seed])
const stopAt = {x: startX + 62, y: wellY(startX) + 92 }
const stopRoot = "M" + startX + " " + wellY(startX) + " Q" + (startX + 6) + " " + (wellY(startX) + 62) + " " + stopAt.x + " " + stopAt.y
const rootlets = useMemo(() => {const out = []
if (!rooted) return out
const rand = seeded(seed + 0.137)
const lastX = nodes[nodes.length - 1]
const keep = (x , y ) => y > 12 && y < height - 8 && x < width + 30 && !(x > width - 345 && y > height - 62)
const fan = (i , crown , x , reach , level ) => {const y = surfaceY(x)
const first = out.length
growRoot(out, i, -1, x, y, -0.92 - rand() * 0.22, reach * 0.62, level, rand, keep, -1.5, -0.28)
if (x < lastX) growRoot(out, i, -1, x, y, 0.92 + rand() * 0.22, reach, level, rand, keep, 0.28, 1.6)
for (let k = first; k < out.length; k++) out[k].crown = crown
}
nodes.forEach((x, i) => {if (i === 0) {growRoot(out, 0, -1, x, surfaceY(x), -0.98, height * 0.17, 2, seeded(seed + 0.61), keep, -1.5, -0.28)
return
}
const reach = height * (0.2 + i * 0.022)
fan(i, 0, x, reach, i > 2 ? 3 : 2)
if (x < lastX) fan(i, 1, x + (lastX - nodes[lastX === x ? i : nodes.length - 2]) * 0.48, reach * 0.66, 1)
})
return out
}, [rooted, width, height, seed, nodes.length])
const tagKey = JSON.stringify(tags)
const {notes, limbs } = useMemo(() => {const limbs = rootlets.map((r) => ({...r }))
const placed = []
if (!rooted) return {notes: placed, limbs }
const lastX = nodes[nodes.length - 1]
const trace = (r ) => {const pts = []
for (let k = 0; k <= 20; k++) {const q = k / 20
const a = (1 - q) * (1 - q)
const b = 2 * q * (1 - q)
const c = q * q
pts.push([a * r.x0 + b * r.cx + c * r.x, a * r.y0 + b * r.cy + c * r.y])
}
return pts
}
const inks = limbs.map(trace)
const held = new Set ()
const chain = (k ) => {const up = []
for (let p = k; p >= 0; p = limbs[p].parent) up.push(p)
return up
}
const lift = (k ) => limbs.forEach((l, j) => {if (!l.gone && chain(j).includes(k)) l.gone = true
})
const hits = (x , y , w ) => {const found = []
limbs.forEach((l, k) => {if (!l.gone && inks[k].some((p) => p[0] > x - 6 && p[0] < x + w + 6 && p[1] > y - 9 && p[1] < y + 11)) found.push(k)
})
return found
}
const free = (x , y , w ) => {if (x < 6 || x + w > width - 12) return false
if (Math.abs(y - surfaceY(x)) < 15 || Math.abs(y - surfaceY(x + w)) < 15 || Math.abs(y - surfaceY(x + w / 2)) < 15) return false
if (x + w > width - 345 && y > height - 70) return false
if (x + w > width - 90 && Math.abs(y - surfaceY(width - 32) + 13) < 17) return false
if (y < surfaceY(x) && nodes.some((n) => n > x - 7 && n < x + w + 7)) return false
if (x < stopAt.x + 86 && x + w > stopAt.x - 10 && Math.abs(y - stopAt.y) < 18) return false
for (let s = Math.max(x, lastX); s < x + w + 8; s += 6) if (Math.abs(wellY(s) - y) < 16) return false
return !placed.some((p) => Math.abs(p.y - y) < 18 && x < p.x + p.w + 12 && p.x < x + w + 12)
}
const jobs = []
tags.forEach((t, stage) => jobs.push({stage, crown: 0, up: true, words: t.up }, {stage, crown: 0, up: false, words: t.down }))
if (width >= 1000) tags.forEach((t, stage) => jobs.push({stage, crown: 1, up: true, words: t.up2 }, {stage, crown: 1, up: false, words: t.down2 }))
jobs.forEach(({stage, crown, up, words }) => {const side = (r ) => r.stage === stage && r.crown === crown && !r.gone && (up ? r.y < surfaceY(r.x) : r.y > surfaceY(r.x))
const open = (r , k ) => side(r) && !limbs.some((c) => !c.gone && !c.spur && c.parent === k)
words.forEach((text) => {const w = text.length * 6.3 + 2
let best = null
let bestCost = Infinity
limbs.forEach((tip, k) => {if (!open(tip, k) || held.has(k)) return
for (const end of [false, true]) {const x = end ? tip.x - 8 - w : tip.x + 8
if (!free(x, tip.y, w)) continue
const loose = hits(x, tip.y, w)
const own = chain(k)
if (loose.some((l) => held.has(l) || own.includes(l) || limbs[l].parent < 0 || limbs[l].stage !== stage || limbs[l].crown !== crown)) continue
const spill = stage < nodes.length - 1 && x + w > nodes[stage + 1] + 16 ? 4 : 0
const cost = loose.length * 3 + (end ? 5 : 0) + spill + (up ? tip.y : height - tip.y) * 0.02
if (cost < bestCost) {bestCost = cost
best = {k, end, x, loose }
}
}
})
if (best) {best.loose.forEach(lift)
chain(best.k).forEach((c) => held.add(c))
placed.push({x: best.x, y: limbs[best.k].y, w, text, stage, end: best.end, tip: limbs[best.k] })
return
}
let slot = null
let low = Infinity
limbs.forEach((r, k) => {if (!side(r) || placed.some((n) => n.tip === r)) return
for (const q of [20, 11]) {const [sx, sy] = inks[k][q]
for (const dx of [12, 20, 30, 42, 56, 72]) {for (const dy of [2, 10, 18, 26, 36, 46, 58]) {const x = sx + dx
const y = sy + (up ? -dy : dy)
if (y < 14 || y > height - 12 || !free(x + 8, y, w) || hits(x + 8, y, w).length) continue
const cost = Math.hypot(dx, dy) + (q < 20 ? 8 : 0) + (dy < 6 ? 6 : 0)
if (cost >= low) continue
const near = inks.some((ink, j) => j !== k && !limbs[j].gone && ink.some((p) => {for (let s = 2; s <= 8; s++) if (Math.hypot(p[0] - (sx + (dx * s) / 8), p[1] - (sy + ((y - sy) * s) / 8)) < 5) return true
return false
}))
if (near) continue
low = cost
slot = {k, q, x, y }
}
}
}
})
if (!slot) return
const [sx, sy] = inks[slot.k][slot.q]
const cx = sx + (slot.x - sx) * 0.3
const cy = sy + (slot.y - sy) * 0.8
const twig = {d: "M" + sx.toFixed(1) + " " + sy.toFixed(1) + " Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + slot.x.toFixed(1) + " " + slot.y.toFixed(1), stage, crown, parent: slot.k, spur: slot.q < 20, level: 0, x: slot.x, y: slot.y, x0: sx, y0: sy, cx, cy, tip: true }
limbs.push(twig)
inks.push(trace(twig))
chain(limbs.length - 1).forEach((c) => held.add(c))
placed.push({x: slot.x + 8, y: slot.y, w, text, stage, end: false, tip: twig })
})
})
const tips = () => limbs.map((l, k) => k).filter((k) => !limbs[k].gone && !limbs.some((c) => !c.gone && !c.spur && c.parent === k))
for (let pass = 0; pass < 3; pass++) {tips().forEach((k) => {if (held.has(k) || limbs[k].gone) return
if (tips().some((j) => j !== k && Math.hypot(limbs[j].x - limbs[k].x, limbs[j].y - limbs[k].y) < 12) || placed.some((n) => n.tip !== limbs[k] && limbs[k].x > n.x - 18 && limbs[k].x < n.x + n.w + 18 && Math.abs(limbs[k].y - n.y - 1) < 18)) lift(k)
})
}
const live = limbs.filter((l) => !l.gone)
live.forEach((l) => {l.tip = !live.some((c) => !c.spur && limbs[c.parent] === l)
})
return {notes: placed, limbs: live }
}, [rooted, rootlets, tagKey, width])
const lines = [0, 1, 2, 3, 4, 5].map((j) => {if (rise) return ""
if (rooted) return j < 2 ? "" : plot(from, to, 90, (x) => bed(j, x) + height * (0.1 - (j - 2) * 0.02))
return j === 0 ? "" : faulted(j)
})
const target = {x: endX, y: wellY(endX) }
const id = "w" + Math.round(seed * 1e6)
const wellRef = useRef (null)
const trailRef = useRef (null)
const headRef = useRef (null)
const waveRefs = useRef ([])
useEffect(() => {const path = wellRef.current
if (!run || still || !path) return
const len = path.getTotalLength()
const stops = nodes.map((x) => {let lo = 0
let hi = len
for (let i = 0; i < 24; i++) {const mid = (lo + hi) / 2
if (path.getPointAtLength(mid).x < x) lo = mid
else hi = mid
}
return hi
})
stops.push(len)
const segs = stops.length - 1
const cycle = segs * STEP_MS + REST_MS
const waves = [0, 1, 2, 3].map(() => ({x: 0, y: 0, t0: -1e9 }))
let nextWave = 0
let reached = -1
let last = -2
let raf = 0
let begin = 0
let paused = 0
const shoot = (now , x , y ) => {for (const delay of [0, 420]) {const w = waves[nextWave++ % waves.length]
w.x = x
w.y = y
w.t0 = now + delay
}
}
const tick = (now ) => {raf = requestAnimationFrame(tick)
if (!visible.current || document.hidden) {if (!paused) paused = now
return
}
if (paused) {begin += now - paused
paused = 0
}
if (!begin) begin = now + 2900
const clock = now - begin
if (clock < 0) return
const t = clock % cycle
const seg = Math.min(segs - 1, Math.floor(t / STEP_MS))
const done = t >= segs * STEP_MS
const local = done ? 1 : ease((t - seg * STEP_MS) / STEP_MS)
const at = done ? len : stops[seg] + (stops[seg + 1] - stops[seg]) * local
const pt = path.getPointAtLength(at)
const fade = t > cycle - 900 ? (cycle - t) / 900 : 1
if (headRef.current) {headRef.current.setAttribute("transform", "translate(" + pt.x.toFixed(1) + " " + pt.y.toFixed(1) + ")")
headRef.current.setAttribute("opacity", String(done ? Math.max(0, 1 - (t - segs * STEP_MS) / 500) : Math.min(1, t / 400)))
}
if (trailRef.current) {trailRef.current.setAttribute("stroke-dasharray", at.toFixed(1) + " " + (len + 10).toFixed(0))
trailRef.current.setAttribute("stroke-opacity", (0.95 * fade).toFixed(2))
}
const step = done ? segs : seg
if (step !== reached) {if (step < reached) reached = -1
if (step > reached) {reached = step
const p = path.getPointAtLength(stops[Math.min(step, segs)])
shoot(now, p.x, p.y)
}
}
const show = done ? segs - 1 + 1 : seg
if (show !== last) {last = show
onActive(show)
}
waves.forEach((w, i) => {const c = waveRefs.current[i]
if (!c) return
const dt = (now - w.t0) / 2600
if (dt < 0 || dt >= 1) {c.setAttribute("stroke-opacity", "0")
return
}
c.setAttribute("cx", w.x.toFixed(1))
c.setAttribute("cy", w.y.toFixed(1))
c.setAttribute("r", (10 + dt * 250).toFixed(1))
c.setAttribute("stroke-opacity", (0.42 * Math.pow(1 - dt, 1.6)).toFixed(3))
})
}
raf = requestAnimationFrame(tick)
return () => cancelAnimationFrame(raf)
}, [run, still, well, nodes.length])
const PAD = 20
return (jsx("div", {style: {position: "relative", width, height, overflow: "hidden" }, "aria-hidden": "true" }, jsx("style", {dangerouslySetInnerHTML: {__html: "@keyframes cwDrift{0%{transform:translate3d(0,0,0)}50%{transform:translate3d(-12px,2px,0)}100%{transform:translate3d(0,0,0)}}" } }), jsx("svg", {width: width, height: height, style: {position: "absolute", left: 0, top: 0, display: "block", overflow: "visible", pointerEvents: "none" } }, jsx("g", {style: {opacity: run ? (active >= nodes.length ? 1 : 0.72) : 0, transition: "opacity 1.4s ease" } }, jsx("circle", {cx: target.x, cy: target.y, r: 170, fill: "url(#" + id + "b)" }))), jsx("div", {style: {position: "absolute", left: 0, top: 0, width, height, pointerEvents: "none", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 30%)", maskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 30%)" } }, jsx("div", {style: {position: "absolute", left: -PAD, top: 0, width: width + 2 * PAD, height, willChange: still ? undefined : "transform", animation: still ? "none" : "cwDrift 30s linear infinite" } }, jsx("svg", {width: width + 2 * PAD, height: height, viewBox: -PAD + " 0 " + (width + 2 * PAD) + " " + height, style: {display: "block", overflow: "visible" } }, rise
? traces.map((d, i) => jsx("path", {key: i, d: d, fill: "none", stroke: "url(#" + id + "r)", strokeWidth: 0.7 }))
: lines.map((d, j) => (d ? jsx("path", {key: j, d: d, fill: "none", stroke: "white", strokeOpacity: 0.09 + j * 0.018, strokeWidth: 1 }) : null)), !rise && !rooted ? jsx("path", {d: faultLine, fill: "none", stroke: "white", strokeOpacity: 0.3, strokeWidth: 1.2, strokeLinecap: "round" }) : null))), jsx("svg", {width: width, height: height, viewBox: "0 0 " + width + " " + height, style: {position: "relative", display: "block", overflow: "hidden" } }, jsx("defs", null, jsx("linearGradient", {id: id + "a", x1: "0", x2: "1", y1: "0", y2: "0" }, jsx("stop", {offset: "0", stopColor: "rgb(64, 192, 210)" }), jsx("stop", {offset: "0.7", stopColor: ICE }), jsx("stop", {offset: "1", stopColor: "rgb(255, 255, 255)" })), jsx("radialGradient", {id: id + "b" }, jsx("stop", {offset: "0", stopColor: "rgb(232, 190, 104)", stopOpacity: "0.6" }), jsx("stop", {offset: "0.45", stopColor: "rgb(120, 86, 34)", stopOpacity: "0.32" }), jsx("stop", {offset: "0.75", stopColor: "rgb(6, 56, 64)", stopOpacity: "0.14" }), jsx("stop", {offset: "1", stopColor: "rgb(0, 0, 0)", stopOpacity: "0" })), jsx("radialGradient", {id: id + "h" }, jsx("stop", {offset: "0", stopColor: "rgb(210, 236, 240)", stopOpacity: "0.9" }), jsx("stop", {offset: "0.35", stopColor: "rgb(50, 185, 206)", stopOpacity: "0.45" }), jsx("stop", {offset: "1", stopColor: "rgb(30, 168, 190)", stopOpacity: "0" })), jsx("linearGradient", {id: id + "c", x1: "0", x2: "0", y1: "0", y2: "1" }, jsx("stop", {offset: "0", stopColor: "white", stopOpacity: "0" }), jsx("stop", {offset: "0.3", stopColor: "white", stopOpacity: "1" })), jsx("mask", {id: id + "m" }, jsx("rect", {x: -40, width: width + 80, height: height, fill: "url(#" + id + "c)" })), rise ? (jsx("linearGradient", {id: id + "r", gradientUnits: "userSpaceOnUse", x1: 0, x2: width, y1: 0, y2: 0 }, jsx("stop", {offset: "0", stopColor: "white", stopOpacity: "0.1" }), jsx("stop", {offset: "1", stopColor: "white", stopOpacity: "0.34" }))
) : null), rooted ? (jsx("g", null, jsx("path", {d: plot(0, width, 120, surfaceY), fill: "none", stroke: "white", strokeOpacity: 0.3, strokeWidth: 1 }), jsx("text", {x: width - 32, y: surfaceY(width - 32) - 9, textAnchor: "end", fontFamily: FONT, fontSize: 12, fill: MUTED, style: {letterSpacing: "0.01em" } }, "Surface"), limbs.map((r, i) => {const grown = still || (run && active >= r.stage)
const delay = (2 - r.level) * 0.42
return (jsx("g", {key: i }, jsx("path", {d: r.d, pathLength: 1, fill: "none", stroke: ICE, strokeOpacity: 0.2 + r.level * 0.13, strokeWidth: 0.7 + r.level * 0.28, strokeLinecap: "butt", strokeDasharray: "1 1", strokeDashoffset: grown ? 0 : 1, style: {transition: "stroke-dashoffset " + (grown ? 0.9 : 0.5) + "s ease " + (grown ? delay : 0) + "s" } }), r.tip ? jsx("circle", {cx: r.x, cy: r.y, r: notes.some((n) => n.tip === r) ? 2.6 : 1.3, fill: ICE, style: {opacity: grown ? (notes.some((n) => n.tip === r) ? 1 : 0.5) : 0, transition: "opacity .4s ease " + (grown ? delay + 0.8 : 0) + "s" } }) : null)
)
}), jsx("g", {fontFamily: FONT, fontSize: 12, fill: "rgba(245, 245, 245, 0.72)", stroke: CARD, strokeWidth: 4, strokeLinejoin: "round", style: {letterSpacing: "0.01em" } }, notes.map((n, i) => (jsx("text", {key: i, x: n.end ? n.x + n.w : n.x, y: n.y + 4, textAnchor: n.end ? "end" : "start", style: {paintOrder: "stroke", opacity: still || (run && active >= n.stage) ? 1 : 0, transition: "opacity .5s ease " + (still || (run && active >= n.stage) ? 1.1 : 0) + "s" } }, n.text)
))), jsx("path", {d: stopRoot, pathLength: 1, fill: "none", stroke: ICE, strokeOpacity: 0.5, strokeWidth: 1, strokeDasharray: "1 1", strokeDashoffset: still || (run && active >= 0) ? 0 : 1, style: {transition: "stroke-dashoffset 1s ease" } }), jsx("g", {style: {opacity: still || (run && active >= 0) ? 1 : 0, transition: "opacity .5s ease .8s" } }, jsx("circle", {cx: stopAt.x, cy: stopAt.y, r: 4.5, fill: CARD, stroke: ICE, strokeOpacity: 0.8, strokeWidth: 1 }), jsx("text", {x: stopAt.x + 12, y: stopAt.y + 4, fontFamily: FONT, fontSize: 12, fill: MUTED, style: {letterSpacing: "0.01em" } }, "Continue or stop")))
) : null, drilled ? (jsx("g", {style: {opacity: run ? 1 : 0, transition: "opacity 1s ease .3s" } }, jsx("path", {d: "M0 " + wellY(startX) + " L" + width + " " + wellY(startX), fill: "none", stroke: "white", strokeOpacity: 0.3, strokeWidth: 1 }), jsx("path", {d: "M" + (startX - 11) + " " + wellY(startX) + " L" + (startX - 3) + " " + (wellY(startX) - 28) + " L" + (startX + 3) + " " + (wellY(startX) - 28) + " L" + (startX + 11) + " " + wellY(startX) + " M" + (startX - 8) + " " + (wellY(startX) - 10) + " L" + (startX + 8) + " " + (wellY(startX) - 10) + " M" + (startX - 5.5) + " " + (wellY(startX) - 19) + " L" + (startX + 5.5) + " " + (wellY(startX) - 19), fill: "none", stroke: ICE, strokeOpacity: 0.7, strokeWidth: 1, strokeLinejoin: "round" }), casing.map(([a, b, w], i) => (jsx("g", {key: i }, jsx("path", {d: bore(a, b, 50), fill: "none", stroke: ICE, strokeOpacity: 0.6, strokeWidth: w }), jsx("path", {d: bore(a, b, 50), fill: "none", stroke: CARD, strokeWidth: w - 1.8 }))
)))
) : null, [0, 1, 2, 3].map((i) => (jsx("circle", {key: i, ref: (el) => {waveRefs.current[i] = el }, r: 0, fill: "none", stroke: ICE, strokeWidth: 1.2, strokeOpacity: 0 })
)), nodes.map((x, i) => (jsx("line", {key: i, x1: x, x2: x, y1: 0, y2: wellY(x) - (drilled && i === 0 ? 30 : 8), stroke: "rgb(200, 210, 235)", strokeOpacity: active === i ? 0.75 : 0.26, strokeWidth: 1, style: {opacity: run ? 1 : 0, transition: "opacity .7s ease " + (0.3 + (i * 2) / nodes.length) + "s, stroke-opacity .5s ease" } })
)), jsx("path", {ref: wellRef, d: well, fill: "none", stroke: "url(#" + id + "a)", strokeWidth: 2, strokeLinecap: "round", strokeDasharray: still ? undefined : "2400", strokeDashoffset: still ? undefined : run ? 0 : 2400, strokeOpacity: drilled ? 0 : 0.75, style: {transition: "stroke-dashoffset 2.6s cubic-bezier(.4, 0, .2, 1)" } }), jsx("path", {ref: trailRef, d: well, fill: "none", stroke: "white", strokeWidth: drilled ? 1.6 : 2.4, strokeLinecap: "round", strokeDasharray: "0 4000", strokeOpacity: 0 }), nodes.map((x, i) => (jsx("g", {key: i, style: {opacity: run ? 1 : 0, transition: "opacity .6s ease " + (0.3 + (i * 2) / nodes.length) + "s" } }, jsx("circle", {cx: x, cy: wellY(x), r: active === i ? 9 : 7, fill: active === i ? "rgb(22, 132, 150)" : CARD, stroke: active === i ? "white" : ICE, strokeWidth: 1.5, style: {transition: "r .4s ease, fill .4s ease, stroke .4s ease" } }), jsx("circle", {cx: x, cy: wellY(x), r: 2.5, fill: "white" }))
)), jsx("g", {ref: headRef, opacity: 0 }, jsx("circle", {r: 22, fill: "url(#" + id + "h)" }), jsx("circle", {r: 3.5, fill: "white" })), jsx("circle", {cx: target.x, cy: target.y, r: active >= nodes.length ? 17 : 13, fill: "none", stroke: "rgb(232, 190, 104)", strokeOpacity: 0.9, style: {opacity: run ? 1 : 0, transition: "opacity .8s ease, r .6s ease" } }), jsx("circle", {cx: target.x, cy: target.y, r: 5, fill: "white", style: {opacity: run ? 1 : 0, transition: "opacity .8s ease 2.4s" } })))
)
}
function Chips({items } ) {return (jsx("div", {style: {display: "flex", flexWrap: "wrap", gap: 8 } }, items.map((t) => (jsx("span", {key: t, style: {padding: "6px 12px", borderRadius: 100, background: "rgba(255, 255, 255, 0.07)", fontSize: 14, lineHeight: 1.1, color: "rgba(245, 245, 245, 0.85)", whiteSpace: "nowrap" } }, t)
)))
)
}
function ArchiveScene({width, height, nodes, run, still, active, visible, onActive } ) {const n = nodes.length
const colW = nodes[1] - nodes[0]
const mid = height / 2
const live = run && !still
const wide = width >= 900
useEffect(() => {if (!live) return
let i = -1
const id = setInterval(() => {if (!visible.current || document.hidden) return
i = (i + 1) % (n + 2)
onActive(i > n ? -1 : i)
}, 2300)
return () => clearInterval(id)
}, [live, n])
const dim = (i ) => (active < 0 || active >= n || active === i ? 1 : 0.38)
const AMBER = "rgb(255, 190, 120)"
const f1 = (v ) => v.toFixed(1)
const sw = Math.min(76, colW * 0.4)
const sh = sw * 1.3
const gap = Math.min(24, colW * 0.1)
const sheets = [0, 1, 2, 3].map((k) => ({k, x: nodes[0] + 2 + k * gap, y: mid - sh / 2 - 24 + k * 12, r: (k - 1.5) * 4 }))
const tones = ["rgb(62, 62, 64)", "rgb(76, 70, 58)", "rgb(44, 48, 60)", "rgb(34, 36, 48)"]
const ax = nodes[1] + 30
const ay = mid
const fields = ["Wellhead", "Deviation", "Picks", "Core"]
const pills = fields.map((t, k) => ({t, x: nodes[1] + Math.max(76, colW * 0.42), y: mid - 54 + k * 36, w: t.length * 6.4 + 18 }))
const rows = 6
const cols = 5
const g = 3
const c = Math.max(10, Math.min(16, (colW - 70) / cols - g))
const mx = nodes[2] + 14
const my = mid - (rows * (c + g) - g) / 2
const mW = cols * (c + g) - g
const conflicts = [[1, 3], [3, 1], [4, 4]]
const isC = (r , q ) => conflicts.some(([a, b]) => a === r && b === q)
const gx = nodes[3] + 26
const gy = mid
const dx = width - 64
const dy = mid - 30
const drx = wide ? 26 : 20
const flows = []
sheets.forEach((p) => {const sx = p.x + sw - 4
const sy = p.y + sh * 0.55
const ex = ax - 26
flows.push({stage: 1, tone: "rgba(176, 223, 230, 0.35)", d: "M" + f1(sx) + " " + f1(sy) + " C" + f1(sx + (ex - sx) * 0.55) + " " + f1(sy) + " " + f1(sx + (ex - sx) * 0.45) + " " + f1(ay) + " " + f1(ex) + " " + f1(ay) })
})
pills.forEach((p) => {flows.push({stage: 1, tone: "rgba(176, 223, 230, 0.35)", d: "M" + f1(ax + 26) + " " + f1(ay) + " C" + f1(ax + 46) + " " + f1(ay) + " " + f1(p.x - 22) + " " + f1(p.y) + " " + f1(p.x) + " " + f1(p.y) })
})
pills.forEach((p, k) => {const ty = my + (k * 1.5 + 0.5) * (c + g)
const sx = p.x + p.w
const ex = mx - 6
flows.push({stage: 2, tone: "rgba(176, 223, 230, 0.3)", d: "M" + f1(sx) + " " + f1(p.y) + " C" + f1(sx + (ex - sx) * 0.5) + " " + f1(p.y) + " " + f1(sx + (ex - sx) * 0.5) + " " + f1(ty) + " " + f1(ex) + " " + f1(ty) })
})
conflicts.forEach(([r, q]) => {const cx = mx + q * (c + g) + c / 2
const cy = my + r * (c + g) + c / 2
const ox = mx + mW + 8
const ex = gx - 24
flows.push({stage: 3, tone: "rgba(255, 190, 120, 0.55)", d: "M" + f1(cx) + " " + f1(cy) + " L" + f1(ox) + " " + f1(cy) + " C" + f1(ox + (ex - ox) * 0.5) + " " + f1(cy) + " " + f1(ox + (ex - ox) * 0.5) + " " + f1(gy) + " " + f1(ex) + " " + f1(gy) })
})
const out = "M" + f1(gx + 24) + " " + f1(gy) + " C" + f1(gx + 60) + " " + f1(gy) + " " + f1(dx - drx - 30) + " " + f1(dy + 23) + " " + f1(dx - drx - 2) + " " + f1(dy + 23)
const logPath = (() => {const pts = []
for (let y = 8; y <= sh - 8; y += 2) pts.push((y === 8 ? "M" : "L") + f1(sw / 2 + Math.sin(y * 0.37) * sw * 0.16 + Math.sin(y * 1.3) * sw * 0.06) + " " + y)
return pts.join(" ")
})()
const packet = (d , k , tone , dur ) =>
live ? (jsx("circle", {key: "p" + k, r: 2.2, fill: tone }, jsx("animateMotion", {dur: dur + "s", begin: (k * 0.37) % dur + "s", repeatCount: "indefinite", path: d }))
) : null
return (jsx("svg", {width: width, height: height, style: {position: "absolute", inset: 0, display: "block" }, "aria-hidden": "true" }, jsx("defs", null, jsx("pattern", {id: "arDots", width: "22", height: "22", patternUnits: "userSpaceOnUse" }, jsx("circle", {cx: "1", cy: "1", r: "0.8", fill: "rgba(255, 255, 255, 0.07)" })), jsx("radialGradient", {id: "arGlow" }, jsx("stop", {offset: "0", stopColor: "rgba(56, 190, 210, 0.55)" }), jsx("stop", {offset: "1", stopColor: "rgba(56, 166, 210, 0)" })), jsx("linearGradient", {id: "arDb", x1: "0", y1: "0", x2: "0", y2: "1" }, jsx("stop", {offset: "0", stopColor: "rgb(30, 142, 160)" }), jsx("stop", {offset: "1", stopColor: "rgb(24, 22, 52)" }))), jsx("rect", {width: width, height: height, fill: "url(#arDots)" }), jsx("line", {x1: 0, x2: width, y1: 0.5, y2: 0.5, stroke: HAIR }), nodes.map((x, i) => (jsx("line", {key: "v" + i, x1: x, x2: x, y1: 0, y2: 18, stroke: "rgba(255, 255, 255, 0.18)", style: {opacity: dim(i), transition: "opacity .5s ease" } })
)), flows.map((fl, k) => (jsx("path", {key: "f" + k, d: fl.d, fill: "none", stroke: fl.tone, strokeWidth: 1, style: {opacity: dim(fl.stage) * 0.9 + 0.1, transition: "opacity .5s ease" } })
)), jsx("path", {d: out, fill: "none", stroke: "rgba(255, 255, 255, 0.6)", strokeWidth: 1.2, style: {opacity: dim(3), transition: "opacity .5s ease" } }), jsx("g", {style: {opacity: dim(0), transition: "opacity .5s ease" } }, sheets.map((p) => (jsx("g", {key: "s" + p.k, transform: "translate(" + f1(p.x) + " " + f1(p.y) + ") rotate(" + p.r + " " + f1(sw / 2) + " " + f1(sh / 2) + ")" }, jsx("rect", {width: sw, height: sh, rx: 3, fill: tones[p.k], stroke: "rgba(255, 255, 255, 0.2)" }), p.k === 0 && [0, 1, 2, 3, 4, 5].map((j) => jsx("line", {key: j, x1: 7, x2: sw - 7 - (j % 3) * 8, y1: 12 + j * ((sh - 20) / 6), y2: 12 + j * ((sh - 20) / 6), stroke: "rgba(255, 255, 255, 0.28)", strokeDasharray: "3 2" })), p.k === 1 && [0, 1, 2, 3, 4, 5].map((j) => jsx("line", {key: j, x1: 7, x2: sw - 7 - (j === 5 ? 18 : 0), y1: 12 + j * ((sh - 20) / 6), y2: 12 + j * ((sh - 20) / 6), stroke: "rgba(255, 240, 210, 0.35)" })), p.k === 2 && jsx("path", {d: logPath, fill: "none", stroke: ICE, strokeWidth: 1, opacity: 0.8 }), p.k === 3 && (jsx("g", {stroke: "rgba(255, 255, 255, 0.22)" }, [1, 2].map((j) => jsx("line", {key: "c" + j, x1: (sw * j) / 3, x2: (sw * j) / 3, y1: 6, y2: sh - 6 })), [1, 2, 3, 4, 5].map((j) => jsx("line", {key: "r" + j, x1: 4, x2: sw - 4, y1: (sh * j) / 6, y2: (sh * j) / 6 })))
))
))), jsx("g", {style: {opacity: dim(1), transition: "opacity .5s ease" } }, jsx("rect", {x: ax - 18, y: ay - 18, width: 44, height: 44, rx: 10, fill: "rgb(26, 24, 52)", stroke: "rgba(176, 223, 230, 0.35)" }), jsx("rect", {x: ax - 24, y: ay - 24, width: 48, height: 48, rx: 11, fill: "rgb(30, 28, 64)", stroke: ICE }), [-1, 0, 1].map((i) => [-1, 0, 1].map((j) => jsx("circle", {key: i + "," + j, cx: ax + i * 11, cy: ay + j * 11, r: 2.3, fill: i === 0 && j === 0 ? "#fff" : ICE }))), jsx("path", {d: "M" + (ax - 11) + " " + (ay - 11) + " L" + ax + " " + ay + " L" + (ax + 11) + " " + (ay - 11) + " M" + (ax - 11) + " " + (ay + 11) + " L" + ax + " " + ay + " L" + (ax + 11) + " " + (ay + 11) + " M" + (ax - 11) + " " + ay + " L" + (ax + 11) + " " + ay, stroke: "rgba(176, 223, 230, 0.5)", fill: "none" }), pills.map((p) => (jsx("g", {key: p.t }, jsx("rect", {x: p.x, y: p.y - 10, width: p.w, height: 20, rx: 10, fill: "rgb(24, 24, 32)", stroke: "rgba(176, 223, 230, 0.4)" }), jsx("text", {x: p.x + p.w / 2, y: p.y + 4, textAnchor: "middle", fontSize: 11, fill: "rgba(245, 245, 245, 0.85)", style: {fontFamily: FONT } }, p.t))
))), jsx("g", {style: {opacity: dim(2), transition: "opacity .5s ease" } }, Array.from({length: rows }).map((_, r) =>
Array.from({length: cols }).map((__, q) => (jsx("rect", {key: r + "-" + q, x: mx + q * (c + g), y: my + r * (c + g), width: c, height: c, rx: 2, fill: isC(r, q) ? AMBER : "rgba(176, 223, 230, " + (0.1 + ((r * 7 + q * 3) % 5) * 0.035) + ")" }, live && isC(r, q) && jsx("animate", {attributeName: "opacity", values: "1;0.45;1", dur: "1.6s", repeatCount: "indefinite" }))
))
), live && (jsx("rect", {x: mx - 3, y: my - 4, width: 2, height: rows * (c + g) + 5, fill: ICE, opacity: 0.7 }, jsx("animate", {attributeName: "x", values: mx - 3 + ";" + (mx + mW + 1) + ";" + (mx - 3), dur: "3.2s", repeatCount: "indefinite" }))
)), jsx("g", {style: {opacity: dim(3), transition: "opacity .5s ease" } }, jsx("circle", {cx: gx, cy: gy, r: 24, fill: "rgb(22, 22, 30)", stroke: "#fff", strokeWidth: 1.5 }), jsx("circle", {cx: gx, cy: gy - 5, r: 5.5, fill: "none", stroke: "#fff", strokeWidth: 1.4 }), jsx("path", {d: "M" + (gx - 11) + " " + (gy + 13) + " Q" + gx + " " + (gy + 1) + " " + (gx + 11) + " " + (gy + 13), fill: "none", stroke: "#fff", strokeWidth: 1.4 }), wide && [0, 1, 2].map((k) => {const cx = gx + 52 + k * 20
const cy = gy - 26
return (jsx("g", {key: "ok" + k }, jsx("circle", {cx: cx, cy: cy, r: 7, fill: "rgb(22, 22, 30)", stroke: ICE }), jsx("path", {d: "M" + (cx - 3) + " " + cy + " l2 2.4 l4 -4.6", fill: "none", stroke: "#fff", strokeWidth: 1.3 }))
)
})), jsx("circle", {cx: dx, cy: dy + 23, r: wide ? 70 : 50, fill: "url(#arGlow)" }), jsx("g", null, jsx("rect", {x: dx - drx, y: dy, width: drx * 2, height: 46, fill: "url(#arDb)" }), jsx("ellipse", {cx: dx, cy: dy + 46, rx: drx, ry: 7, fill: "rgb(24, 22, 52)", stroke: ICE }), jsx("rect", {x: dx - drx, y: dy, width: drx * 2, height: 46, fill: "url(#arDb)" }), jsx("line", {x1: dx - drx, x2: dx - drx, y1: dy, y2: dy + 46, stroke: ICE }), jsx("line", {x1: dx + drx, x2: dx + drx, y1: dy, y2: dy + 46, stroke: ICE }), jsx("path", {d: "M" + (dx - drx) + " " + (dy + 16) + " A" + drx + " 7 0 0 0 " + (dx + drx) + " " + (dy + 16), fill: "none", stroke: "rgba(176, 223, 230, 0.5)" }), jsx("path", {d: "M" + (dx - drx) + " " + (dy + 31) + " A" + drx + " 7 0 0 0 " + (dx + drx) + " " + (dy + 31), fill: "none", stroke: "rgba(176, 223, 230, 0.5)" }), jsx("path", {d: "M" + (dx - drx) + " " + (dy + 46) + " A" + drx + " 7 0 0 0 " + (dx + drx) + " " + (dy + 46), fill: "none", stroke: ICE }), jsx("ellipse", {cx: dx, cy: dy, rx: drx, ry: 7, fill: "rgb(40, 166, 186)", stroke: "#fff" })), flows.map((fl, k) => packet(fl.d, k, fl.stage === 3 ? AMBER : "#fff", fl.stage === 3 ? 2.2 : 2.8)), packet(out, 40, "#fff", 2.4))
)
}
const SUN = "rgb(232, 190, 104)"
function PhoneScene({variant, st, still } ) {const on = (k ) => st >= k
const fade = (k , d = 0) => ({opacity: on(k) ? 1 : 0, transition: "opacity .7s ease " + d + "s" })
const draw = (k , d = 0, t = 1.2) => ({pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: on(k) ? 0 : 1, style: {transition: "stroke-dashoffset " + t + "s ease " + d + "s" } })
const small = {fontSize: 10, letterSpacing: "0.02em" }
const W = 302
const H = 172
let body = null
if (variant === "rise") {const cols = 12
const rows = 6
const x0 = 14
const y0 = 26
const cells = []
for (let r = 0; r < rows; r++) {for (let c = 0; c < cols; c++) {const q = Math.pow((c - 6.2) / 2.8, 2) + Math.pow((r - 2.6) / 1.7, 2)
const kind = q < 1 ? 2 : q < 2 ? 1 : 0
cells.push(jsx("rect", {key: r + "-" + c, x: x0 + c * 23, y: y0 + r * 19, width: 20, height: 16, rx: 2.5, fill: kind === 2 ? "#fff" : ICE, fillOpacity: on(1) ? (kind === 2 ? 0.07 : kind === 1 ? 0.3 : 0.72) : 0, style: {transition: "fill-opacity .6s ease " + (c * 0.04 + r * 0.03) + "s" } }))
}
}
const waves = [40, 66, 92, 118].map((y, i) => "M10 " + y + " C 60 " + (y - 8) + ", 100 " + (y + 8) + ", 151 " + y + " S 250 " + (y - 8) + ", 292 " + y)
body = (jsx("g", null, waves.map((d, i) => (jsx("path", {key: i, d: d, fill: "none", stroke: ICE, strokeWidth: 1.2, strokeOpacity: on(1) ? 0.16 : 0.5, ...draw(0, i * 0.12) })
)), jsx("path", {d: "M104 62 C 120 44, 172 40, 198 56 C 218 68, 214 100, 190 108 C 160 118, 116 112, 104 94 C 98 84, 98 72, 104 62 Z", fill: "rgba(255,255,255,0.05)", stroke: "#fff", strokeOpacity: on(1) ? 0 : 0.55, strokeDasharray: "3 4", style: {...fade(0, 0.5), transition: "opacity .7s ease .5s, stroke-opacity .6s ease" } }), cells, jsx("path", {d: "M106 53 H241 V72 H106 V91 H241 V110 H106", fill: "none", stroke: SUN, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", ...draw(2, 0.1, 2) }), jsx("circle", {cx: 106, cy: 53, r: 3.2, fill: SUN, style: fade(2) }), jsx("g", {style: {...small, ...fade(1, 0.4) }, fill: "rgba(245,245,245,0.6)" }, jsx("rect", {x: 14, y: 150, width: 9, height: 9, rx: 2, fill: ICE, fillOpacity: 0.72 }), jsx("text", {x: 28, y: 158 }, "Reliable"), jsx("rect", {x: 82, y: 150, width: 9, height: 9, rx: 2, fill: ICE, fillOpacity: 0.3 }), jsx("text", {x: 96, y: 158 }, "Partly"), jsx("rect", {x: 138, y: 150, width: 9, height: 9, rx: 2, fill: "#fff", fillOpacity: 0.1 }), jsx("text", {x: 152, y: 158 }, "Weak")), jsx("g", {style: {...small, ...fade(2, 0.6) } }, jsx("line", {x1: 204, y1: 154.5, x2: 222, y2: 154.5, stroke: SUN, strokeWidth: 1.8, strokeLinecap: "round" }), jsx("text", {x: 228, y: 158, fill: SUN }, "New data")))
)
} else if (variant === "tree") {const fly = "M28 38 C 44 38, 44 22, 60 22 H272 V36 H60 V50 H272 V64 H60"
body = (jsx("g", null, jsx("path", {d: "M0 86 C 40 78, 70 94, 110 84 S 180 72, 220 86 S 280 92, 302 82", fill: "none", stroke: "#fff", strokeOpacity: 0.55, strokeWidth: 1.3 }), jsx("path", {d: "M0 116 C 50 110, 90 124, 140 114 S 230 104, 302 114", fill: "none", stroke: "#fff", strokeOpacity: 0.16, strokeWidth: 1.2 }), jsx("path", {d: "M0 146 C 60 140, 100 152, 150 144 S 240 136, 302 146", fill: "none", stroke: "#fff", strokeOpacity: on(4) ? 0.6 : 0.16, strokeWidth: 1.2, style: {transition: "stroke-opacity .8s ease" } }), jsx("circle", {cx: 22, cy: 38, r: 6, fill: "none", stroke: SUN, strokeWidth: 1.6, style: fade(0) }), jsx("circle", {cx: 22, cy: 38, r: 2, fill: SUN, style: fade(0) }), jsx("text", {x: 12, y: 18, fill: SUN, style: {...small, ...fade(0, 0.2) } }, "Continue or stop"), jsx("path", {d: fly, fill: "none", stroke: "#fff", strokeOpacity: 0.35, strokeWidth: 1, strokeDasharray: "2 4", style: fade(1) }), jsx("path", {d: fly, fill: "none", stroke: SUN, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", ...draw(2, 0, 3) }), on(2) && !still ? (jsx("g", null, jsx("circle", {r: 4.2, fill: "rgb(20, 21, 26)", stroke: "#fff", strokeWidth: 1.4 }), jsx("path", {d: "M-7 -3 H-3 M3 -3 H7 M-7 3 H-3 M3 3 H7", stroke: "#fff", strokeWidth: 1.4, strokeLinecap: "round" }), jsx("animateMotion", {dur: "9s", repeatCount: "indefinite", path: fly }))
) : null, jsx("g", {style: fade(3) }, jsx("ellipse", {cx: 118, cy: 120, rx: 36, ry: 13, fill: ICE, fillOpacity: 0.16, stroke: ICE, strokeOpacity: 0.7 }), jsx("ellipse", {cx: 118, cy: 120, rx: 20, ry: 7, fill: "none", stroke: ICE, strokeOpacity: 0.5 }), jsx("ellipse", {cx: 216, cy: 128, rx: 27, ry: 10, fill: ICE, fillOpacity: 0.12, stroke: ICE, strokeOpacity: 0.6 })), jsx("g", {style: fade(4) }, jsx("path", {d: "M118 84 V146 M216 86 V146", fill: "none", stroke: SUN, strokeWidth: 1.3, strokeDasharray: "3 4" }), jsx("path", {d: "M118 140 l5 6 l-5 6 l-5 -6 Z", fill: SUN }), jsx("text", {x: 130, y: 162, fill: SUN, style: small }, "Tied to the model")))
)
} else if (variant === "archive") {const rowsY = [30, 55, 80, 105, 130]
const clash = [false, true, false, true, false]
body = (jsx("g", null, [-7, 0, 7].map((a, i) => (jsx("rect", {key: i, x: 22, y: 46, width: 56, height: 76, rx: 5, fill: "rgb(26, 27, 33)", stroke: "#fff", strokeOpacity: 0.5, strokeWidth: 1.1, style: {transformBox: "fill-box", transformOrigin: "50% 100%", transform: on(0) ? "rotate(" + a + "deg)" : "rotate(0deg)", transition: "transform .8s ease " + i * 0.08 + "s" } })
)), [60, 72, 84, 96, 108].map((y, i) => (jsx("line", {key: i, x1: 32, x2: i % 2 ? 60 : 68, y1: y, y2: y, stroke: "#fff", strokeOpacity: 0.3, strokeWidth: 1.5, strokeLinecap: "round" })
)), st === 1 && !still ? (jsx("line", {x1: 18, x2: 86, y1: 50, y2: 50, stroke: SUN, strokeWidth: 2, strokeLinecap: "round" }, jsx("animateTransform", {attributeName: "transform", type: "translate", values: "0 0; 0 70; 0 0", dur: "2.2s", repeatCount: "indefinite" }))
) : null, rowsY.map((y, i) => (jsx("g", {key: i }, jsx("path", {d: "M84 " + (62 + i * 11) + " C 110 " + (62 + i * 11) + ", 112 " + (y + 9) + ", 138 " + (y + 9), fill: "none", stroke: ICE, strokeOpacity: 0.5, strokeWidth: 1.1, ...draw(1, i * 0.12, 0.9) }), jsx("rect", {x: 138, y: y, width: 152, height: 18, rx: 4, fill: "#fff", fillOpacity: 0.055 }), jsx("rect", {x: 148, y: y + 7.5, width: 46 + ((i * 11) % 18), height: 3, rx: 1.5, fill: "#fff", fillOpacity: 0.45, style: fade(1, 0.5 + i * 0.12) }), jsx("rect", {x: 216, y: y + 7.5, width: 26 + ((i * 7) % 14), height: 3, rx: 1.5, fill: clash[i] && st === 2 ? SUN : "#fff", fillOpacity: clash[i] && st === 2 ? 1 : 0.25, style: {...fade(1, 0.6 + i * 0.12), transition: "opacity .7s ease, fill .4s ease, fill-opacity .4s ease" } }), clash[i] ? (jsx("g", null, jsx("g", {style: {opacity: st === 2 ? 1 : 0, transition: "opacity .4s ease" } }, jsx("circle", {cx: 276, cy: y + 9, r: 6, fill: "none", stroke: SUN, strokeWidth: 1.4 }), jsx("path", {d: "M276 " + (y + 5.5) + " v4.2 M276 " + (y + 12) + " v0.1", stroke: SUN, strokeWidth: 1.6, strokeLinecap: "round" })), jsx("path", {d: "M271 " + (y + 9) + " l3.4 3.4 l6.4 -6.4", fill: "none", stroke: SUN, strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", ...draw(3, 0.15 + i * 0.1, 0.5) }))
) : (jsx("path", {d: "M271 " + (y + 9) + " l3.4 3.4 l6.4 -6.4", fill: "none", stroke: ICE, strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", ...draw(2, 0.1 + i * 0.1, 0.5) })
))
)), jsx("text", {x: 22, y: 150, fill: "rgba(245,245,245,0.6)", style: small }, "Archive"), jsx("text", {x: 138, y: 162, fill: "rgba(245,245,245,0.6)", style: small }, "One well database"), jsx("text", {x: 246, y: 162, fill: SUN, style: {...small, ...fade(3, 0.3) } }, "Resolved"))
)
} else {const strata = ["M8 66 C 70 60, 110 38, 151 40 S 240 62, 294 58", "M8 92 C 70 86, 110 64, 151 66 S 240 88, 294 84", "M8 118 C 70 112, 110 92, 151 94 S 240 114, 294 110", "M8 144 C 70 138, 110 120, 151 122 S 240 140, 294 136"]
const dots = [[22, 30, 30, 64], [48, 156, 60, 87], [70, 22, 84, 53], [96, 160, 100, 104], [120, 28, 128, 43], [140, 154, 151, 66], [168, 24, 176, 45], [190, 160, 196, 104], [214, 34, 222, 57], [240, 152, 246, 88], [266, 26, 272, 60], [284, 142, 286, 110], [36, 100, 40, 116], [258, 104, 262, 137]]
const targets = [[84, 62, 10, 2], [151, 53, 18, 1], [222, 66, 8, 4], [120, 100, 14, 3], [196, 112, 6, 5]]
body = (jsx("g", null, strata.map((d, i) => (jsx("path", {key: i, d: d, fill: "none", stroke: ICE, strokeOpacity: 0.42, strokeWidth: 1.2, ...draw(1, i * 0.1) })
)), dots.map((p, i) => (jsx("circle", {key: i, cx: p[2], cy: p[3], r: 2.4, fill: "#fff", fillOpacity: 0.7, style: {...fade(0, i * 0.03), transform: on(1) ? "translate(0px, 0px)" : "translate(" + (p[0] - p[2]) + "px, " + (p[1] - p[3]) + "px)", transition: "opacity .5s ease " + i * 0.03 + "s, transform 1.1s cubic-bezier(.2,.7,.2,1) " + i * 0.03 + "s" } })
)), targets.map((t, i) => {const first = t[3] === 1
return (jsx("g", {key: i }, jsx("ellipse", {cx: t[0], cy: t[1], rx: 15, ry: 5.5, fill: first && on(3) ? SUN : ICE, fillOpacity: first && on(3) ? 0.9 : 0.14, stroke: first && on(3) ? SUN : ICE, strokeWidth: 1.2, style: {...fade(2, i * 0.1), transition: "opacity .6s ease " + i * 0.1 + "s, fill .5s ease, fill-opacity .5s ease, stroke .5s ease" } }), jsx("path", {d: "M" + (t[0] - t[2]) + " " + (t[1] + 12) + " H" + (t[0] + t[2]) + " M" + (t[0] - t[2] * 0.2) + " " + (t[1] + 9) + " v6", fill: "none", stroke: "#fff", strokeOpacity: 0.7, strokeWidth: 1.3, strokeLinecap: "round", style: fade(2, 0.3 + i * 0.1) }), jsx("text", {x: t[0] + 19, y: t[1] + 3.5, fill: first ? SUN : "#fff", fillOpacity: first ? 1 : t[3] < 4 ? 0.8 : 0.4, style: {...small, fontSize: 11, ...fade(3, 0.2 + t[3] * 0.12) } }, t[3]))
)
}), jsx("path", {d: "M151 16 V48", fill: "none", stroke: SUN, strokeWidth: 2, strokeLinecap: "round", ...draw(3, 0.5, 0.9) }), jsx("path", {d: "M145 16 L151 5 L157 16 Z", fill: "none", stroke: SUN, strokeWidth: 1.5, strokeLinejoin: "round", style: fade(3, 0.3) }), jsx("text", {x: 163, y: 15, fill: SUN, style: {...small, fontSize: 11, ...fade(3, 0.6) } }, "First target"))
)
}
return (jsx("svg", {viewBox: "0 0 " + W + " " + H, width: "100%", fontFamily: FONT, "aria-hidden": "true", style: {display: "block", height: "auto", overflow: "visible" } }, body)
)
}
const PIN = true
export default function CaseWorkflow(props ) {const {label, heading, steps, result, baseLabel, base, compact, variant, style } = props
const list = useMemo(() => parseSteps(steps), [steps])
const chips = useMemo(() => (base || "").split("·").map((s) => s.trim()).filter(Boolean), [base])
const {ref, seen, still, visible } = useView()
const measure = useWidth(1136)
const seed = useMemo(() => hash(variant === "tree" ? "20" + list.map((s) => s.title).join() : steps || "seed"), [steps, variant])
const n = Math.max(1, list.length)
const pad = compact ? 20 : 32
const sectionH = 280
const inner = measure.width - pad * 2
const nodes = list.map((_, i) => pad + (inner * i) / n + 7)
const num = (i ) => String(i + 1).padStart(2, "0")
const [active, setActive] = useState(-1)
const [hover, setHover] = useState (null)
const [entered, setEntered] = useState(false)
useEffect(() => {if (!seen) return
const t = setTimeout(() => setEntered(true), 2900)
return () => clearTimeout(t)
}, [seen])
const sceneRef = useRef (null)
const resRef = useRef (null)
const stepRefs = useRef ([])
useEffect(() => {if (!compact || !PIN || typeof window === "undefined") return
let raf = 0
const read = () => {raf = 0
const sc = sceneRef.current
if (!sc) return
const probe = sc.getBoundingClientRect().bottom + 90
let a = -1
stepRefs.current.forEach((el, i) => {if (el && el.getBoundingClientRect().top <= probe) a = i
})
const r = resRef.current
if (r && r.getBoundingClientRect().top <= probe) a = n
setActive(a)
}
const onMove = () => {if (!raf) raf = requestAnimationFrame(read)
}
read()
window.addEventListener("scroll", onMove, {passive: true })
window.addEventListener("resize", onMove)
return () => {window.removeEventListener("scroll", onMove)
window.removeEventListener("resize", onMove)
if (raf) cancelAnimationFrame(raf)
}
}, [compact, n])
const shown = hover !== null ? hover : active
const root = {...style, position: "relative", width: "100%", overflow: compact ? "clip" : "hidden", borderRadius: 8, background: compact ? "rgb(20, 21, 26)" : CARD, ...(compact ? {border: "1px solid rgba(255, 255, 255, 0.09)", boxSizing: "border-box" } : {}), color: "#fff", fontFamily: TEXT, fontWeight: 400 }
const titleStyle = {fontSize: "var(--s5)", lineHeight: 1.35, fontWeight: 500 }
const headStyle = {fontFamily: FONT, fontSize: "var(--s3)", lineHeight: 1.22, fontWeight: 500, letterSpacing: "-0.02em" }
const resultStyle = {fontSize: "var(--s4)", lineHeight: 1.45, fontWeight: 500 }
const noteStyle = compact ? ({marginTop: 6, fontSize: "var(--s5)", lineHeight: 1.5, textWrap: "pretty", color: "rgba(245, 245, 245, 0.72)" } ) : {marginTop: 6, fontSize: 14, lineHeight: 1.45, color: "rgba(245, 245, 245, 0.68)" }
if (compact) {const SOFT = "rgba(245, 245, 245, 0.62)"
const DOT = "rgb(20, 21, 26)"
return (jsx("div", {ref: ref, className: "cwf", style: root }, jsx("style", {dangerouslySetInnerHTML: {__html: SCALE } }), jsx("div", {style: {padding: "28px 24px 8px" } }, jsx("div", {style: {fontSize: 14, lineHeight: 1.45, color: SOFT } }, label), jsx("div", {style: {...headStyle, marginTop: 14 } }, heading)), jsx("div", {ref: sceneRef, style: {...(PIN ? {position: "sticky" , top: 42 } : {position: "relative" }), zIndex: 3, padding: "14px 24px 10px", background: "rgb(20, 21, 26)", boxShadow: "0 16px 18px -16px rgba(0, 0, 0, 0.85)" } }, jsx(PhoneScene, {variant: variant, st: active < 0 ? n : active, still: still }), jsx("div", {style: {marginTop: 8, minHeight: 20, fontSize: 14, lineHeight: 1.4, color: SUN, transition: "opacity .3s ease", opacity: active < 0 ? 0 : 1 } }, active >= 0 && active < n ? num(active) + " · " + list[active].title : active >= n ? result : "")), jsx("div", {style: {position: "relative", padding: "16px 24px 0" } }, list.map((s, i) => (jsx("div", {key: i, ref: (el) => {stepRefs.current[i] = el }, style: {position: "relative", padding: "14px 0 16px 36px" } }, jsx("div", {style: {position: "absolute", left: 7, top: 22, bottom: i === list.length - 1 ? -24 : -22, width: 2, background: "rgba(176, 223, 230, 0.28)" } }, jsx("div", {style: {position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, rgb(232, 190, 104), rgb(246, 222, 160))", transformOrigin: "top", transform: "scaleY(" + (active > i ? 1 : 0) + ")", transition: "transform .9s ease" } })), jsx("div", {style: {position: "absolute", left: 0, top: 14, width: 16, height: 16, borderRadius: 16, background: active === i ? SUN : DOT, border: "1.5px solid " + (active === i ? SUN : ICE), boxSizing: "border-box", transition: "background .4s ease, border-color .4s ease" } }), jsx("div", {style: {opacity: active < 0 || active === i ? 1 : 0.8, transition: "opacity .5s ease" } }, jsx("div", {style: {fontSize: 14, lineHeight: 1.2, color: active === i ? SUN : SOFT, marginBottom: 4, transition: "color .4s ease" } }, num(i)), jsx("div", {style: titleStyle }, s.title), jsx("div", {style: noteStyle }, s.note)))
)), jsx("div", {ref: resRef, style: {position: "relative", padding: "12px 0 24px 36px" } }, jsx("div", {style: {position: "absolute", left: -6, top: 10, width: 28, height: 28, borderRadius: 28, background: "radial-gradient(circle, #fff 0 18%, rgb(232, 190, 104) 30%, rgba(0, 0, 0, 0) 70%)", transform: active >= n ? "scale(1.5)" : "scale(1)", transition: "transform .8s ease" } }), jsx("div", {style: resultStyle }, result))), chips.length ? (jsx("div", {style: {borderTop: "1px solid " + HAIR, padding: "18px 24px 24px" } }, jsx("div", {style: {fontSize: 14, lineHeight: 1.45, color: SOFT, marginBottom: 12 } }, baseLabel), jsx(Chips, {items: chips }))
) : null)
)
}
return (jsx("div", {ref: ref, className: "cwf", style: root }, jsx("style", {dangerouslySetInnerHTML: {__html: SCALE } }), jsx("div", {style: {display: "grid", gridTemplateColumns: "1fr 3fr", columnGap: 24, padding: "32px 32px 28px" } }, jsx("div", {style: {fontSize: 14, lineHeight: 1.45, color: MUTED, paddingTop: 5 } }, label), jsx("div", {style: headStyle }, heading)), jsx("div", {style: {display: "grid", gridTemplateColumns: "repeat(" + n + ", 1fr)", padding: "0 " + pad + "px" }, onMouseLeave: () => setHover(null) }, list.map((s, i) => {const on = shown === i
const delay = 0.2 + (i * 2) / n
return (jsx("div", {key: i, onMouseEnter: () => setHover(i), style: {paddingRight: 22, paddingBottom: 14, opacity: !seen ? 0 : shown < 0 || shown >= n || on ? 1 : 0.62, transform: seen ? "none" : "translateY(10px)", transition: entered ? "opacity .5s ease" : "opacity .7s ease " + delay + "s, transform .7s ease " + delay + "s" } }, jsx("div", {style: {fontSize: 14, color: on ? ICE : MUTED, marginBottom: 8, transition: "color .4s ease" } }, num(i)), jsx("div", {style: titleStyle }, s.title), jsx("div", {style: noteStyle }, s.note))
)
})), jsx("div", {ref: measure.ref, style: {position: "relative", height: sectionH } }, variant === "archive" && nodes.length >= 4 ? (jsx(ArchiveScene, {width: measure.width, height: sectionH, nodes: nodes, run: seen, still: still, active: shown, visible: visible, onActive: setActive })
) : (jsx(Section, {width: measure.width, height: sectionH, nodes: nodes, seed: seed, run: seen, still: still, active: shown, visible: visible, onActive: setActive, variant: variant, tags: list })
)), jsx("div", {style: {display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid " + HAIR, padding: "16px 32px", opacity: seen ? (active < 0 || active >= n ? 1 : 0.6) : 0, transition: entered ? "opacity .7s ease" : "opacity .8s ease 2.5s" } }, jsx("span", {"aria-hidden": "true", style: {flex: "none", width: 8, height: 8, borderRadius: 8, background: SUN } }), jsx("div", {style: resultStyle }, result)), chips.length ? (jsx("div", {style: {display: "flex", alignItems: "center", gap: 20, borderTop: "1px solid " + HAIR, padding: "16px 32px" } }, jsx("div", {style: {fontSize: 14, lineHeight: 1.45, color: MUTED, whiteSpace: "nowrap" } }, baseLabel), jsx(Chips, {items: chips }))
) : null)
)
}
CaseWorkflow.defaultProps = {label: "How it works",
heading: "From scattered data to a clear decision",
steps: "Data review | Check what exists and agree the decision\nIntegrated model | Bring the data into one model\nAssessment | Assess each target on one basis\nRecommendation | One ranked list",
result: "A clear decision",
baseLabel: "Built on",
base: "Seismic · Wells · Core",
compact: false,
variant: "well",
}
