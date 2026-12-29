import { h as jsx } from "../react.js"
import {useEffect, useRef, useState, } from "../react.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const W = 1170
const VY = -150
const VH = 1098
const VX = 86
const VW = 1000
const AXIS = 528
const CX = 586
const CY = 423
const PAD = 80
const AX = 484
const BY = 484
const TILT = (9 * Math.PI) / 180
const VIEW = (16 * Math.PI) / 180
const DAY = 84000
const LAP = 16000
const TAU = Math.PI * 2
const CT = Math.cos(TILT)
const ST = Math.sin(TILT)
const SUN = [-0.5, 0.56, 0.66]
const GOLD = "232, 190, 104"
const STILL = 7
const CORE_RY = 112
const MID_RY = 306
const ORDER = [0, 1, 3, 5, 7, 6, 4, 2]
const MASK = "    0b01 0907 0a080401 0c090402 0d020108 0a02020203070j02 0a010b070j05 0b04030205060f010201010a 0e02040304070g01020d0104 040502020203050303070a03080l0201 0001020d0503020204050b06010y 0002010n020303040d070110 0001020n030303040403070301030212 050m0502040306010803011a 050m050107030f03021c 050n050307020f0402180104 0604040f06050n0502140601 0702070f05060k01050202160602 07010a0g04060k02050102170703 0j0j01080j010101040103190802 0k0j01090j04031h0701 0l0k01090l03011m0501 0n0s01010l01021n 0p0o04020n1s 0p0r04020m1t 0q0t0s0e04050213 0r0s0u070107040501150202 0r0r0u0603020205060302130501 0s0q0v060601020304070213 0t0p0y050a02010c020y01030601 0u0p0y050b02010c020y04010601 0v0p11020304091e03010303 0w0p12090d1a04010204 0y0n130a0e1b 0z0l140e0302061d0501 100l140g0108011e 110d0602140q01080115 120201080802130s01080214 140101070a01130t01090312 150102061e0u01090201050x0101 19061e0v020c060t0301 1a050a03110x020c070b030c 1b0504020602100y010c09090408 1c05030209030x0y020b0a070607 1e081a0z02080c0607090801 1j07171002050f050a070801 1l06171101030i030c070702 1o0318110m030c010105 1p020602111203020g030c010203 1q02040a0v170h020c01 1s0g0v150i0101010b010g01 1w0d0v130l010c010e02 1w0f0v03040u0z010902 1w0h150o0x020904 1w0i140o0z0201010505 1v0k130n100305050202 1u0m120m120304050201 1u0o110k1403030502010705 1u0s0x0j1502070102020707 1u0t0w0j16020j07 1u0u0v0i18040g08 1v0t0v0i1c020f010403 1v0s0w0i1z01 1v0q0x0i1u01 1v0p0y0h05011h040302 1w0n0y0i04021c0102050302 1w0m0x0i03041b080303 1x0l0w0h04031a0b0103 1x0k0x0e0504190g 1x0i0y0e0503180i 1w0i0y0e0404150l 1v0g100d0503140n 1u0f110b0702140o 1t0e110b1d0n 1s0d120a1c0n 1r0d12091c0m 1q0c13071d0m 1p0b14061c07030b 1o0a14051d0406020107 1m092y070c01 1l092w060c02 1k082w030e02 1j063d02 1h042x020c02 1g042v010b02 1f043302 1d043002 1b04 1a03 1902 1802 1702 1602       0w02 0u020x0h 0r030p0r 0p030f0z 0n030a11 0h070711 090e050z 050h020x 030h010u 001b 0015 000y 000s 000m 000g 0009 0003"
function buildDots(sparse) {const rows = MASK.split(" ")
const out = []
rows.forEach((s, k) => {if (!s) return
const lat = Math.PI / 2 - ((k + 0.5) / rows.length) * Math.PI
if (sparse && k % 2) return
const n = Math.max(1, Math.round(240 * Math.cos(lat)))
let j = 0
let land = false
for (let i = 0; i < s.length; i += 2) {const run = parseInt(s.substr(i, 2), 36)
if (land) {for (let q = 0; q < run; q++) {if (sparse && (j + q) % 2) continue
out.push(Math.cos(lat), Math.sin(lat), -Math.PI + ((j + q + 0.5) / n) * TAU)
}
}
j += run
land = !land
}
})
return new Float32Array(out)
}
const axisX = (y) => CX + (CY - y) * Math.tan(TILT)
const FS = 34
const SMALL = 0.3
function ringLine(R, dir, xc, half) {const h = Math.min(half, xc - (CX - AX * 0.975), CX + AX * 0.975 - xc)
let d = ""
for (let x = xc - h; x <= xc + h + 0.01; x += 6) {const u = (x - CX) / AX
const y = CY - dir * R * Math.sqrt(Math.max(0, 1 - u * u))
d += (d ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1)
}
return d
}
function label(lines, radii, dir, side, off) {let x = CX + side * off
let y = CY
for (let i = 0; i < 3; i++) {const u = (x - CX) / AX
y = CY - dir * radii[0] * Math.sqrt(Math.max(0, 1 - u * u))
x = axisX(y) + side * off
}
return {lines, d: radii.map((R) => ringLine(R, dir, x, 250)), at: [x, y] }
}
const LABELS = [label(["Satellite · UAV"], [365], 1, -1, 165),
label(["UAV operators"], [365], 1, 1, 165),
label(["Field geology"], [197], 1, -1, 220),
label(["Research institutes"], [197], 1, 1, 220),
label(["Seismic · gravity ·", "magnetics"], [198, 244], -1, -1, 200),
label(["Geophysical partners"], [221], -1, 1, 200),
label(["Wells · core ·", "archives"], [372, 418], -1, -1, 150),
label(["Laboratories ·", "AI engineers"], [372, 418], -1, 1, 150),
]
function arc(ry, dir, left) {const pts = []
const steps = 240
for (let i = 0; i <= steps; i++) {const a = (i / steps) * Math.PI
const x = CX + AX * Math.cos(left ? Math.PI - a : a)
const y = CY - dir * ry * Math.sin(a)
if (left ? x < axisX(y) : x > axisX(y)) pts.push([x, y])
else if (pts.length) break
}
const tan = Math.tan(TILT)
const v = -dir / Math.sqrt((tan * tan) / (AX * AX) + 1 / (ry * ry))
pts.push([CX - v * tan, CY + v])
return pts
}
function polygon(pts) {const p = new Path2D()
pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])))
p.closePath()
return p
}
function buildBlocks() {const cap = (dir, left) => {const far = dir > 0 ? VY - 90 : VY + VH + 90
const side = left ? -90 : W + 90
return polygon([...arc(MID_RY, dir, left), [axisX(far), far], [side, far], [side, CY]])
}
const band = (dir, left) => polygon([...arc(CORE_RY, dir, left), ...arc(MID_RY, dir, left).reverse()])
return [cap(1, true), cap(1, false), band(1, true), band(1, false), band(-1, true), band(-1, false), cap(-1, true), cap(-1, false)]
}
function limb() {const p = new Path2D()
p.ellipse(CX, CY, AX, BY, TILT, 0, TAU)
return p
}
function project(cl, sl, lon, out) {const z0 = cl * Math.cos(lon)
const x = cl * Math.sin(lon)
const y = sl * Math.cos(VIEW) - z0 * Math.sin(VIEW)
const z = sl * Math.sin(VIEW) + z0 * Math.cos(VIEW)
const sx = x * AX
const sy = -y * BY
out[0] = CX + sx * CT - sy * ST
out[1] = CY + sx * ST + sy * CT
out[2] = z
out[3] = x * SUN[0] + y * SUN[1] + z * SUN[2]
}
function paint(ctx, t, glow, dots, blocks, radius) {const spin = (t / DAY) * TAU - 0.7
const edge = limb()
ctx.save()
ctx.translate(CX, CY)
ctx.rotate(TILT)
ctx.scale(1, BY / AX)
let g = ctx.createRadialGradient(0, 0, AX * 0.94, 0, 0, AX * 1.14)
g.addColorStop(0, "rgba(236, 198, 146, 0)")
g.addColorStop(0.3, "rgba(236, 200, 150, 0.22)")
g.addColorStop(0.62, "rgba(190, 150, 104, 0.08)")
g.addColorStop(1, "rgba(150, 116, 80, 0)")
ctx.fillStyle = g
ctx.beginPath()
ctx.arc(0, 0, AX * 1.15, 0, TAU)
ctx.fill()
ctx.restore()
ctx.save()
ctx.globalCompositeOperation = "destination-out"
g = ctx.createLinearGradient(CX - 330, CY - 330, CX + 420, CY + 420)
g.addColorStop(0, "rgba(0, 0, 0, 0)")
g.addColorStop(1, "rgba(0, 0, 0, 0.82)")
ctx.fillStyle = g
ctx.fillRect(-PAD, VY - PAD, W + PAD * 2, VH + PAD * 2)
ctx.restore()
g = ctx.createRadialGradient(CX - 170, CY - 170, 40, CX - 70, CY - 60, 700)
g.addColorStop(0, "rgb(41, 37, 33)")
g.addColorStop(0.42, "rgb(23, 21, 20)")
g.addColorStop(0.78, "rgb(10, 10, 11)")
g.addColorStop(1, "rgb(3, 3, 4)")
ctx.fillStyle = g
ctx.fill(edge)
ctx.save()
ctx.clip(edge)
g = ctx.createRadialGradient(CX + 50, CY + 46, AX * 0.8, CX + 50, CY + 46, AX * 1.1)
g.addColorStop(0, "rgba(236, 198, 146, 0)")
g.addColorStop(1, "rgba(236, 200, 150, 0.2)")
ctx.fillStyle = g
ctx.fillRect(0, VY, W, VH)
const levels = [new Path2D(), new Path2D(), new Path2D(), new Path2D(), new Path2D()]
const p = [0, 0, 0, 0]
for (let i = 0; i < dots.length; i += 3) {project(dots[i], dots[i + 1], dots[i + 2] + spin, p)
if (p[2] < 0.03) continue
const fade = Math.min(1, Math.max(0, (p[2] - 0.05) / 0.38))
const level = Math.min(4, Math.floor((0.32 + 0.68 * Math.max(0, p[3])) * fade * 5))
if (fade < 0.12) continue
levels[level].moveTo(p[0] + radius, p[1])
levels[level].arc(p[0], p[1], radius, 0, TAU)
}
const shades = ["rgba(206, 202, 194, 0.12)", "rgba(212, 207, 198, 0.24)", "rgba(220, 215, 205, 0.38)", "rgba(230, 225, 214, 0.54)", "rgba(244, 240, 230, 0.72)"]
levels.forEach((path, i) => {ctx.fillStyle = shades[i]
ctx.fill(path)
})
ctx.lineWidth = 1.3
ctx.strokeStyle = "rgba(255, 255, 255, 0.085)"
ctx.beginPath()
for (let m = 0; m < 6; m++) {const lon = (m * Math.PI) / 3 + spin
let open = false
for (let i = 0; i <= 36; i++) {const lat = -Math.PI / 2 + (i / 36) * Math.PI
project(Math.cos(lat), Math.sin(lat), lon, p)
if (p[2] < 0) {open = false
continue
}
if (open) ctx.lineTo(p[0], p[1])
else ctx.moveTo(p[0], p[1])
open = true
}
}
ctx.stroke()
blocks.forEach((block, i) => {if (glow[i] < 0.01) return
ctx.save()
ctx.clip(block)
const c = LABELS[i].at
const h = ctx.createRadialGradient(c[0], c[1], 20, c[0], c[1], 470)
h.addColorStop(0, "rgba(244, 208, 132, " + (0.3 * glow[i]).toFixed(3) + ")")
h.addColorStop(0.55, "rgba(" + GOLD + ", " + (0.17 * glow[i]).toFixed(3) + ")")
h.addColorStop(1, "rgba(214, 170, 90, " + (0.09 * glow[i]).toFixed(3) + ")")
ctx.fillStyle = h
ctx.fillRect(0, VY, W, VH)
ctx.lineWidth = 5
ctx.lineJoin = "round"
ctx.strokeStyle = "rgba(" + GOLD + ", " + (0.5 * glow[i]).toFixed(3) + ")"
ctx.stroke(block)
ctx.restore()
})
ctx.save()
ctx.translate(CX, CY)
ctx.scale(1, (CORE_RY + 74) / AX)
g = ctx.createRadialGradient(0, 0, AX * 0.52, 0, 0, AX)
g.addColorStop(0, "rgba(0, 0, 0, 0.5)")
g.addColorStop(1, "rgba(0, 0, 0, 0)")
ctx.fillStyle = g
ctx.beginPath()
ctx.arc(0, 0, AX, 0, TAU)
ctx.fill()
ctx.restore()
ctx.restore()
ctx.beginPath()
ctx.ellipse(CX, CY, AX, CORE_RY, 0, 0, TAU)
g = ctx.createLinearGradient(CX - AX, 0, CX + AX, 0)
g.addColorStop(0, "rgba(64, 66, 72, 0.96)")
g.addColorStop(0.5, "rgba(30, 31, 35, 0.96)")
g.addColorStop(1, "rgba(64, 66, 72, 0.96)")
ctx.fillStyle = g
ctx.fill()
g = ctx.createLinearGradient(0, CY - CORE_RY, 0, CY + CORE_RY)
g.addColorStop(0, "rgba(255, 255, 255, 0.13)")
g.addColorStop(0.5, "rgba(255, 255, 255, 0)")
g.addColorStop(1, "rgba(0, 0, 0, 0.2)")
ctx.fillStyle = g
ctx.fill()
ctx.lineWidth = 1.5
ctx.strokeStyle = "rgba(255, 244, 226, 0.42)"
ctx.stroke(edge)
ctx.lineWidth = 4
ctx.strokeStyle = "rgba(244, 238, 226, 0.86)"
ctx.beginPath()
ctx.ellipse(CX, CY, AX, CORE_RY, 0, 0, TAU)
ctx.stroke()
const head = (t / LAP) * TAU
const n = 90
ctx.lineCap = "round"
for (let i = 0; i < n; i++) {const a = (i / n) * TAU
const f = Math.pow(0.5 + 0.5 * Math.cos(2 * (a - head)), 5)
if (f < 0.03) continue
const b = ((i + 1.15) / n) * TAU
ctx.beginPath()
ctx.ellipse(CX, CY, AX, CORE_RY, 0, a, b)
ctx.strokeStyle = "rgba(255, 222, 160, " + (0.18 * f).toFixed(3) + ")"
ctx.lineWidth = 18
ctx.stroke()
ctx.strokeStyle = "rgba(255, 238, 206, " + f.toFixed(3) + ")"
ctx.lineWidth = 6
ctx.stroke()
}
}
export default function IntegrationGlobe({cycle, style } ) {const box = useRef(null)
const plate = useRef(null)
const [on, setOn] = useState(-1)
const [geo, setGeo] = useState(null)
const geoSign = useRef("")
useEffect(() => {const el = box.current
const canvas = plate.current
const ctx = canvas && canvas.getContext("2d")
if (!el || !ctx) return
const target = RenderTarget.current()
const frozen = target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export
const calm = false
const blocks = buildBlocks()
const glow = [0, 0, 0, 0, 0, 0, 0, 0]
let dots = null
let sparse = false
let k = 1
let clock = 0
let lit = -1
if (frozen && STILL >= 0) {glow[STILL] = 1
setOn(STILL)
}
const draw = () => {if (!dots) return
ctx.setTransform(k, 0, 0, k, PAD * k, (PAD - VY) * k)
ctx.clearRect(-PAD, VY - PAD, W + PAD * 2, VH + PAD * 2)
paint(ctx, clock, glow, dots, blocks, sparse ? 3.4 : 2.6)
}
const fit = () => {const w = el.clientWidth
const h = el.clientHeight
if (!w || !h) return
const s0 = Math.min(w / VW, h / VH)
const small = s0 < SMALL
const s = small ? s0 * 0.92 : s0
const left = (w - VW * s) / 2
const top = small ? 4 : (h - VH * s) / 2
const sign = small ? left.toFixed(2) + "|" + top.toFixed(2) + "|" + s.toFixed(4) : ""
if (sign !== geoSign.current) {geoSign.current = sign
setGeo(small ? {left, top, s } : null)
}
const ratio = Math.min(2, window.devicePixelRatio || 1)
canvas.style.left = left - (PAD + VX) * s + "px"
canvas.style.top = top - PAD * s + "px"
canvas.style.width = (W + PAD * 2) * s + "px"
canvas.style.height = (VH + PAD * 2) * s + "px"
canvas.width = Math.round((W + PAD * 2) * s * ratio)
canvas.height = Math.round((VH + PAD * 2) * s * ratio)
k = s * ratio
const thin = s < 0.45
if (!dots || thin !== sparse) dots = buildDots(thin)
sparse = thin
draw()
}
const ro = new ResizeObserver(fit)
ro.observe(el)
fit()
if (frozen || calm) return () => ro.disconnect()
let seen = false
const io = new IntersectionObserver((e) => (seen = e.some((x) => x.isIntersecting)), {threshold: 0.05 })
io.observe(el)
let raf = 0
let last = 0
let stepAt = 0
let step = 0
const tick = (now) => {raf = requestAnimationFrame(tick)
const dt = now - last
if (!seen || document.hidden || dt < 32) return
last = now
const d = Math.min(100, dt)
clock += d
if (clock - stepAt > cycle * 1000 || lit < 0) {stepAt = clock
lit = ORDER[step++ % ORDER.length]
setOn(lit)
}
for (let i = 0; i < glow.length; i++) glow[i] += ((i === lit ? 1 : 0) - glow[i]) * Math.min(1, d / 420)
draw()
}
raf = requestAnimationFrame(tick)
return () => {cancelAnimationFrame(raf)
io.disconnect()
ro.disconnect()
}
}, [cycle])
return (jsx("div", {ref: box, style: {...style, position: "relative", width: "100%", height: "100%" } }, jsx("canvas", {ref: plate, "aria-hidden": "true", style: {position: "absolute", display: "block", pointerEvents: "none" } }), jsx("svg", {viewBox: VX + " " + VY + " " + VW + " " + VH, preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Sphere diagram: data on the left, partners on the right; in the middle, one geological model and one drilling decision.", style: geo ? {position: "absolute", left: geo.left, top: geo.top, display: "block", width: VW * geo.s, height: VH * geo.s, overflow: "visible" } : {position: "absolute", left: 0, top: 0, display: "block", width: "100%", height: "100%", overflow: "visible" } }, jsx("defs", null, LABELS.map((l, i) => l.d.map((d, j) => jsx("path", {key: i + "-" + j, id: "ig-a" + i + "-" + j, d: d })))), jsx("rect", {x: CX - 3, y: CY - AXIS, width: 6, height: AXIS * 2, rx: 3, fill: "white", fillOpacity: 0.62, transform: "rotate(9 " + CX + " " + CY + ")" }), jsx("ellipse", {cx: CX, cy: CY, rx: AX, ry: MID_RY, fill: "none", stroke: "rgb(205, 207, 212)", strokeOpacity: 0.5, strokeWidth: 2.6 }), jsx("g", {fontFamily: FONT, fontWeight: 500, fill: "white", textAnchor: "middle", display: geo ? "none" : undefined }, LABELS.map((l, i) =>
l.lines.map((line, j) => (jsx("text", {key: i + "-" + j, fontSize: FS, letterSpacing: "0.01em", stroke: "rgb(8, 8, 10)", strokeOpacity: 0.45, strokeWidth: 6, strokeLinejoin: "round", paintOrder: "stroke", style: {fill: on === i ? "rgb(244, 208, 132)" : "rgb(255, 255, 255)", fillOpacity: on === i ? 1 : 0.7, transition: "fill-opacity 1.1s ease, fill 1.1s ease" } }, jsx("textPath", {href: "#ig-a" + i + "-" + j, startOffset: "50%" }, line))
))
)), jsx("g", {fontFamily: FONT, fontSize: geo ? 37 : FS, fontWeight: 600, fill: "white", textAnchor: "middle" }, jsx("text", {x: CX - 234, y: CY + 12 }, "One geological model"), jsx("text", {x: CX + 234, y: CY + 12 }, "One drilling decision")), jsx("g", {fontFamily: FONT, fontSize: geo ? 46 : 24, fontWeight: 500, fill: "rgb(232, 190, 104)", letterSpacing: "0.06em" }, jsx("text", {x: axisX(-96) - 22, y: -96, textAnchor: "end" }, "Data"), jsx("text", {x: axisX(-96) + 22, y: -96, textAnchor: "start" }, "Partners"))), geo ? (jsx("div", {translate: "no", className: "notranslate", style: {position: "absolute", left: 0, top: geo.top + (CY + AXIS - VY) * geo.s + 3, width: "100%", height: 28, pointerEvents: "none" } }, LABELS.map((l, i) => (jsx("span", {key: i, style: {position: "absolute", left: 0, top: 0, width: "100%", padding: "0 6px", boxSizing: "border-box", textAlign: "center", textWrap: "balance", font: "500 11px/14px " + FONT, letterSpacing: "0.02em", color: "rgb(244, 208, 132)", opacity: on === i ? 1 : 0, transition: "opacity 0.9s ease" } }, l.lines.join(" "))
)))
) : null)
)
}
IntegrationGlobe.defaultProps = {cycle: 2.6 }
