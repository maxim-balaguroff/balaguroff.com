import { h as jsx } from "../react.js"
import {useEffect, useRef, useState, } from "../react.js"
import { RenderTarget } from "../sreda.js"
function musicLevel() {try {const sg = typeof window !== "undefined" ? (window ).__balaguroffSignal : null
const v = sg && typeof sg.energy === "function" ? +sg.energy() || 0 : 0
return v < 0 ? 0 : v > 1 ? 1 : v
} catch (err) {return 0
}
}
function toRGB(color , fallback ) {if (typeof document === "undefined" || !color) return fallback
const c = document.createElement("canvas")
c.width = 1
c.height = 1
const x = c.getContext("2d", {willReadFrequently: true })
if (!x) return fallback
x.fillStyle = "rgb(" + fallback.join(",") + ")"
x.fillStyle = color
x.fillRect(0, 0, 1, 1)
const d = x.getImageData(0, 0, 1, 1).data
return [d[0], d[1], d[2]]
}
function startAnomalyMulti(canvas , P , mode ) {const ctx = canvas.getContext("2d")
const none = {stop() {}, renderAt() {} }
if (!ctx) return none
const clamp = (x , a , b ) => (x < a ? a : x > b ? b : x)
const HUES = [toRGB(P.mid, [26, 30, 210]), toRGB(P.hueB, [140, 60, 255]), toRGB(P.hueC, [30, 160, 255])]
const LC = toRGB(P.line, [160, 182, 255])
const WARM = P.warm ? toRGB(P.warm, [232, 190, 104]).join(",") : ""
const neon = clamp(P.glow, 0, 1)
const bloom = clamp(P.bloom, 0, 1)
const nMain = clamp(Math.round(P.count), 1, 3)
const nBub = clamp(Math.round(P.bubbles), 0, 4)
const drift = Math.max(0, P.drift)
const pulse = Math.max(0, P.pulse)
let music = 0
const levels = Math.max(0, Math.round(P.levels))
const lineOpacity = clamp(P.lineOpacity, 0, 1)
const indexEvery = Math.max(0, Math.round(P.indexEvery))
const fb = clamp(P.fadeBottom, 0.4, 1)
const scrollFade = mode === 0 || mode === 1 ? clamp(P.scrollFade, 0, 1) : 0
const bleed = mode !== 2 && !!P.bleed
const reachTop = mode !== 2 && !!P.reachTop
const fine = !!P.fine
const reachDown = mode !== 2 ? Math.max(0, Number(P.reachDown) || 0) : 0
const fadeLen = clamp(Number(P.fadeLength) || 0.18, 0.05, 0.9)
const ridges = P.look === "ridges"
const squeeze = clamp(Number(P.squeezeTop) || 0, 0, 1)
let sqT = 1
let sqE = 0
const yf = (y ) => {if (sqE <= 0 || y >= BY + sqT) return y
const k = 1 - (y - BY) / sqT
return y - sqE * k * k
}
const slow = (mode === 0 || mode === 3) && Number(P.riseTime) > 0
const introLen = mode === 0 || mode === 3 ? (slow ? Number(P.riseTime) * P.speed : 2.4) : 0
const introWait = (mode === 3 ? Math.max(0, Number(P.__riseWait) || 0) : mode === 0 ? riseWait(P) : 0) * P.speed
let t0 = -1
let rise = 1
let late = 1
let settledSent = false
const MAIN =
nMain === 1
? [[0, 0, 0.8, 0.5, 0.23, 0.31, 0, 1.7, 1, 1.05, 1, 0, 0]]
: nMain === 2
? [[-1.15, 0.25, 0.85, 0.6, 0.23, 0.31, 0, 1.7, 1, 1, 1, 0.3, 0],
[1.25, -0.3, 0.8, 0.6, 0.19, 0.27, 2.1, 0.4, 0.82, 0.85, 0.75, -0.5, 1],
]
: [[0, 0, 0.9, 0.6, 0.23, 0.31, 0, 1.7, 1, 1, 1, 0, 0],
[-1.8, 0.55, 0.85, 0.6, 0.19, 0.27, 2.1, 0.4, 0.8, 0.82, 0.7, 0.6, 1],
[1.6, -0.5, 0.8, 0.55, 0.28, 0.17, 4, 2.6, 0.68, 0.72, 0.85, -0.7, 2],
]
const BUB = [[2.4, 1.3, 0.21, 0.29, 0.3, 1.1, 0.42, 0.4, 1],
[2, 1.5, 0.25, 0.19, 2.4, 3.3, 0.38, 0.36, 2],
[2.6, 1, 0.18, 0.31, 4.4, 0.2, 0.34, 0.34, 1],
[1.8, 1.6, 0.27, 0.23, 1.2, 5.1, 0.3, 0.32, 2],
].slice(0, nBub)
const NS = MAIN.length + BUB.length + 1
const gx = new Float64Array(NS)
const gy = new Float64Array(NS)
const ga = new Float64Array(NS)
const gu = new Float64Array(NS)
const gv = new Float64Array(NS)
const gc = new Float64Array(NS)
const gs = new Float64Array(NS)
const gm = new Float64Array(NS)
const gh = new Uint8Array(NS)
const C = [[0, 0, 0],
[0, 0, 0],
[0, 0, 0],
]
const pal = new Array(49)
const palS = new Array(49)
const off = document.createElement("canvas")
const octx = off.getContext("2d")
const haloC = document.createElement("canvas")
const hctx = haloC.getContext("2d")
const mask = document.createElement("canvas")
const mctx = mask.getContext("2d")
if (!octx || !hctx || !mctx) return none
let W = 1
let H = 1
let BX = 0
let BW = 1
let BY = 0
let BH = 1
let dpr = 1
let cell = 7
let cols = 2
let rows = 2
let HC = 28
let hcols = 2
let hrows = 2
let rowsEff = 2
let grid = new Float32Array(4)
let bins = new Uint8Array(4)
let wxRow = new Float32Array(2)
let rRow = new Float32Array(2)
let wyCol = new Float32Array(2)
let rCol = new Float32Array(2)
let img = octx.createImageData(2, 2)
let himg = hctx.createImageData(2, 2)
const buildMask = () => {const mw = Math.max(2, Math.ceil(W / 4))
const mh = Math.max(2, Math.ceil(H / 4))
mask.width = mw
mask.height = mh
mctx.globalCompositeOperation = "source-over"
mctx.fillStyle = "#000"
mctx.fillRect(0, 0, mw, mh)
mctx.globalCompositeOperation = "destination-in"
const v = mctx.createLinearGradient(0, 0, 0, mh)
v.addColorStop(0, "rgba(0,0,0,0)")
v.addColorStop(0.14, "rgba(0,0,0,1)")
const atY = (f ) => clamp((BY + f * BH) / H, 0, 1)
v.addColorStop(Math.max(0.15, atY(fb - fadeLen)), "rgba(0,0,0,1)")
v.addColorStop(Math.max(0.16, atY(fb)), "rgba(0,0,0,0)")
if (fb < 1) v.addColorStop(1, "rgba(0,0,0,0)")
mctx.fillStyle = v
mctx.fillRect(0, 0, mw, mh)
if (!bleed) {const h = mctx.createLinearGradient(0, 0, mw, 0)
h.addColorStop(0, "rgba(0,0,0,0)")
h.addColorStop(0.06, "rgba(0,0,0,1)")
h.addColorStop(0.94, "rgba(0,0,0,1)")
h.addColorStop(1, "rgba(0,0,0,0)")
mctx.fillStyle = h
mctx.fillRect(0, 0, mw, mh)
}
const at = (f ) => clamp((BX + f * BW) / W, 0, 1)
if (P.clearLeft && BW > BH * 0.85) {const l = mctx.createLinearGradient(0, 0, mw, 0)
l.addColorStop(0, "rgba(0,0,0,0.12)")
l.addColorStop(at(0.2), "rgba(0,0,0,0.12)")
l.addColorStop(at(0.55), "rgba(0,0,0,1)")
l.addColorStop(1, "rgba(0,0,0,1)")
mctx.fillStyle = l
mctx.fillRect(0, 0, mw, mh)
}
mctx.globalCompositeOperation = "source-over"
}
const resize = () => {const host = (canvas.offsetParent ) || canvas.parentElement
const mzM = canvas.currentCSSZoom || 1, svoiM = (r) => ({left: r.left / mzM, top: r.top / mzM, width: r.width / mzM, height: r.height / mzM }), hb = bleed && host ? svoiM(host.getBoundingClientRect()) : null
const use = !!hb && hb.width > 1
if (use && hb) {const vw = (document.documentElement.clientWidth || (P.__env ? P.__env.vw : window.innerWidth)) / mzM
BX = Math.max(0, hb.left)
BW = Math.max(1, hb.width)
canvas.style.position = "absolute"
canvas.style.top = "0px"
canvas.style.left = -BX + "px"
canvas.style.width = vw + "px"
canvas.style.height = "100%"
}
let lift = 0
if ((reachTop || reachDown > 0) && host) {const tb = svoiM(host.getBoundingClientRect())
lift = reachTop ? Math.max(0, Math.round(tb.top + (P.__env ? P.__env.scrollY : (window.scrollY || 0) / mzM))) : 0
canvas.style.position = "absolute"
canvas.style.top = -lift + "px"
canvas.style.height = "calc(100% + " + (lift + reachDown) + "px)"
if (!use) {canvas.style.left = "0px"
canvas.style.width = "100%"
}
}
W = Math.max(1, canvas.clientWidth)
H = Math.max(1, canvas.clientHeight)
if (!use) {BX = 0
BW = W
}
BY = Math.min(lift, H - 1)
BH = Math.max(1, H - BY)
sqT = Math.max(1, 0.42 * BH)
sqE = squeeze * 2.2 * Math.max(0.05, P.spread) * Math.max(BW, BH)
dpr = (levels > 0 && lineOpacity > 0) || P.stations || ridges ? Math.min(2, (P.__env ? P.__env.dpr : window.devicePixelRatio) || 1) : 1
canvas.width = Math.round(W * dpr)
canvas.height = Math.round(H * dpr)
cell = W < 600 ? 6 : W < 1100 ? 7 : 8
cols = Math.ceil(W / cell) + 1
rows = Math.ceil(H / cell) + 1
rowsEff = Math.min(rows, Math.ceil((BY + fb * BH) / cell) + 2)
grid = new Float32Array(cols * rows)
bins = new Uint8Array(cols * rows)
wxRow = new Float32Array(rows)
rRow = new Float32Array(rows)
wyCol = new Float32Array(cols)
rCol = new Float32Array(cols)
off.width = cols
off.height = rows
img = octx.createImageData(cols, rows)
HC = cell * 4
hcols = Math.ceil(W / HC) + 1
hrows = Math.ceil(H / HC) + 1
haloC.width = hcols
haloC.height = hrows
himg = hctx.createImageData(hcols, hrows)
buildMask()
}
let px = P.centerX
let py = P.centerY
let tx = px
let ty = py
let pull = 0
let inside = false
const sources = (t ) => {const s = Math.max(0.05, P.spread) * Math.max(BW, BH)
const k0 = Math.max(1, P.stretch)
const base = (P.angle * Math.PI) / 180
const ca = Math.cos(base)
const sa = Math.sin(base)
const ox = BX + P.centerX * BW
const oy = BY + P.centerY * BH
const cx = BX + px * BW
const cy = yf(BY + py * BH)
for (let k = 0; k < 3; k++) {const a = HUES[k]
const b = HUES[(k + 1) % 3]
const m = 0.22 * (0.5 + 0.5 * Math.sin(0.06 * t + 2.1 * k))
C[k][0] = a[0] + (b[0] - a[0]) * m
C[k][1] = a[1] + (b[1] - a[1]) * m
C[k][2] = a[2] + (b[2] - a[2]) * m
}
let n = 0
for (let q = 0; q < MAIN.length; q++) {const L = MAIN[q]
const al = L[0] + drift * L[2] * Math.sin(L[4] * t + L[6])
const ac = L[1] + drift * L[3] * Math.sin(L[5] * t + L[7])
let x = ox + (al * ca - ac * sa) * s
let y = oy + (al * sa + ac * ca) * s
if (pull > 0.01) {const dx = cx - x
const dy = cy - y
const att = 0.22 * pull * Math.exp(-(dx * dx + dy * dy) / (2 * 2.2 * s * s))
x += dx * att
y += dy * att
}
const sg = L[9] * s * (1 + 0.14 * pulse * Math.sin(0.29 * t + 2.1 * q + 0.5))
const r = Math.sqrt(1 + (k0 - 1) * L[10])
const th = base + L[11] + 0.45 * Math.sin(0.11 * t + 1.7 * q)
gx[n] = x
gy[n] = y
ga[n] = L[8] * (1 + 0.22 * pulse * (1 + 0.8 * music) * Math.sin(0.37 * t + 1.3 * q)) * (1 + 0.1 * music) * rise
gu[n] = 1 / (2 * (sg * r) * (sg * r))
gv[n] = 1 / (2 * (sg / r) * (sg / r))
gc[n] = Math.cos(th)
gs[n] = Math.sin(th)
gm[n] = sg
gh[n] = L[12]
n++
}
for (let q = 0; q < BUB.length; q++) {const B = BUB[q]
const al = drift * B[0] * Math.sin(B[2] * t + B[4])
const ac = drift * B[1] * Math.sin(B[3] * t + B[5])
const sg = B[7] * s * (1 + 0.2 * pulse * (1 + 0.8 * music) * Math.sin(0.5 * t + q))
gx[n] = ox + (al * ca - ac * sa) * s
gy[n] = oy + (al * sa + ac * ca) * s
ga[n] = B[6] * rise
gu[n] = 1 / (2 * sg * sg)
gv[n] = gu[n]
gc[n] = 1
gs[n] = 0
gm[n] = sg
gh[n] = B[8]
n++
}
if (pull > 0.01) {const sg = 0.36 * s
gx[n] = cx
gy[n] = cy
ga[n] = 0.3 * pull
gu[n] = 1 / (2 * sg * sg)
gv[n] = gu[n]
gc[n] = 1
gs[n] = 0
gm[n] = sg
gh[n] = 2
n++
}
return n
}
const field = (t , n ) => {const s = Math.max(0.05, P.spread) * Math.max(BW, BH)
const wa = 0.24 * s * Math.max(0, P.warp)
const fw = 1 / (0.45 * s)
const d = img.data
const C0 = C[0]
const C1 = C[1]
const C2 = C[2]
for (let j = 0; j < rowsEff; j++) {const y0 = j * cell
wxRow[j] = wa * Math.sin(y0 * fw + t * 0.3)
rRow[j] = Math.sin(y0 * 0.013 - t * 0.6)
}
for (let i = 0; i < cols; i++) {const x0 = i * cell
wyCol[i] = wa * Math.cos(x0 * fw * 0.8 - t * 0.25)
rCol[i] = 0.03 * Math.sin(x0 * 0.011 + t * 0.9)
}
for (let j = 0; j < rowsEff; j++) {const y0 = j * cell
const yb = yf(y0)
const wx = wxRow[j]
const rr = rRow[j]
for (let i = 0; i < cols; i++) {const x = i * cell + wx
const y = yb + wyCol[i]
let v = 0
let e0 = 0
let e1 = 0
let e2 = 0
for (let q = 0; q < n; q++) {const dx = x - gx[q]
const dy = y - gy[q]
const u = dx * gc[q] + dy * gs[q]
const w = dy * gc[q] - dx * gs[q]
const e = ga[q] * Math.exp(-(u * u * gu[q] + w * w * gv[q]))
v += e
const h = gh[q]
if (h === 0) e0 += e
else if (h === 1) e1 += e
else e2 += e
}
let w0 = 1
let w1 = 0
let w2 = 0
if (v > 1e-5) {w0 = e0 / v
w1 = e1 / v
w2 = e2 / v
}
v += rCol[i] * rr
const k = j * cols + i
grid[k] = v
const a6 = (w0 * 6 + 0.5) | 0
let b6 = (w1 * 6 + 0.5) | 0
if (a6 + b6 > 6) b6 = 6 - a6
bins[k] = a6 * 7 + b6
const hr = w0 * C0[0] + w1 * C1[0] + w2 * C2[0]
const hg = w0 * C0[1] + w1 * C1[1] + w2 * C2[1]
const hb = w0 * C0[2] + w1 * C1[2] + w2 * C2[2]
const f = v <= 0 ? 0 : 1 - Math.exp(-v * 1.55)
let r = 0
let g = 0
let b = 0
if (f < 0.55) {const m = 0.42 + 0.58 * (f / 0.55)
r = hr * m
g = hg * m
b = hb * m
} else {const m = 0.4 * ((f - 0.55) / 0.45)
r = hr + (255 - hr) * m
g = hg + (255 - hg) * m
b = hb + (255 - hb) * m
}
const o = k * 4
d[o] = r
d[o + 1] = g
d[o + 2] = b
d[o + 3] = (0.9 * f + 0.1 * f * f) * 200
}
}
}
const buildPalette = () => {for (let a = 0; a <= 6; a++) {for (let b = 0; a + b <= 6; b++) {const c = 6 - a - b
const r = (a * C[0][0] + b * C[1][0] + c * C[2][0]) / 6
const g = (a * C[0][1] + b * C[1][1] + c * C[2][1]) / 6
const bl = (a * C[0][2] + b * C[1][2] + c * C[2][2]) / 6
pal[a * 7 + b] =
Math.round(0.6 * (r + (255 - r) * 0.55) + 0.4 * LC[0]) + "," + Math.round(0.6 * (g + (255 - g) * 0.55) + 0.4 * LC[1]) + "," + Math.round(0.6 * (bl + (255 - bl) * 0.55) + 0.4 * LC[2])
palS[a * 7 + b] = Math.round(r + (255 - r) * 0.12) + "," + Math.round(g + (255 - g) * 0.12) + "," + Math.round(bl + (255 - bl) * 0.12)
}
}
}
const paintFill = () => {octx.putImageData(img, 0, 0)
ctx.imageSmoothingEnabled = true
ctx.imageSmoothingQuality = "high"
const dw = cols * cell * dpr
const dh = rows * cell * dpr
ctx.drawImage(off, 0, 0, cols, rows, 0, 0, dw, dh)
if (neon > 0) {ctx.globalCompositeOperation = "lighter"
ctx.globalAlpha = 0.4 * neon
ctx.drawImage(off, 0, 0, cols, rows, 0, 0, dw, dh)
ctx.globalAlpha = 1
ctx.globalCompositeOperation = "source-over"
}
}
const paintHalo = (n ) => {if (bloom <= 0) return
const d = himg.data
for (let j = 0; j < hrows; j++) {const y = yf(j * HC)
for (let i = 0; i < hcols; i++) {const x = i * HC
let v = 0
let e0 = 0
let e1 = 0
let e2 = 0
for (let q = 0; q < n; q++) {const dx = x - gx[q]
const dy = y - gy[q]
const sg = gm[q] * 2.3
const e = ga[q] * Math.exp(-(dx * dx + dy * dy) / (2 * sg * sg))
v += e
const h = gh[q]
if (h === 0) e0 += e
else if (h === 1) e1 += e
else e2 += e
}
const o = (j * hcols + i) * 4
if (v < 1e-4) {d[o + 3] = 0
continue
}
d[o] = (e0 * C[0][0] + e1 * C[1][0] + e2 * C[2][0]) / v
d[o + 1] = (e0 * C[0][1] + e1 * C[1][1] + e2 * C[2][1]) / v
d[o + 2] = (e0 * C[0][2] + e1 * C[1][2] + e2 * C[2][2]) / v
d[o + 3] = (1 - Math.exp(-1.2 * v)) * 150
}
}
hctx.putImageData(himg, 0, 0)
ctx.globalCompositeOperation = "lighter"
ctx.globalAlpha = 0.5 * bloom
ctx.drawImage(haloC, 0, 0, hcols, hrows, 0, 0, hcols * HC * dpr, hrows * HC * dpr)
ctx.globalAlpha = 1
ctx.globalCompositeOperation = "source-over"
}
const paintStations = () => {const gap = W < 600 ? 34 : 44
const size = 1.2 * dpr
for (let y = gap / 2; y < H; y += gap) {for (let x = gap / 2; x < W; x += gap) {const i = Math.min(cols - 1, Math.round(x / cell))
const j = Math.min(rows - 1, Math.round(y / cell))
const k = j * cols + i
const v = grid[k]
if (v < 0.06) continue
const a = 0.45 * Math.pow(Math.min(1, v), 1.2)
ctx.fillStyle = "rgba(" + pal[bins[k]] + "," + a.toFixed(3) + ")"
ctx.fillRect(x * dpr - size / 2, y * dpr - size / 2, size, size)
}
}
}
const paths = []
const used = []
const paintLines = () => {const S = cell * dpr
const step = 0.88 / (levels + 1)
for (let l = 1; l <= levels; l++) used[l] = []
for (let j = 0; j < rowsEff - 1; j++) {for (let i = 0; i < cols - 1; i++) {const a = grid[j * cols + i]
const b = grid[j * cols + i + 1]
const c = grid[(j + 1) * cols + i + 1]
const d = grid[(j + 1) * cols + i]
let lo = a
let hi = a
if (b < lo) lo = b
if (b > hi) hi = b
if (c < lo) lo = c
if (c > hi) hi = c
if (d < lo) lo = d
if (d > hi) hi = d
let l0 = Math.ceil((lo - 0.12) / step)
let l1 = Math.floor((hi - 0.12) / step)
if (l0 < 1) l0 = 1
if (l1 > levels) l1 = levels
if (l0 > l1) continue
const bi = bins[j * cols + i]
const x0 = i * S
const y0 = j * S
for (let l = l0; l <= l1; l++) {const iso = 0.12 + step * l
let idx = 0
if (a > iso) idx |= 8
if (b > iso) idx |= 4
if (c > iso) idx |= 2
if (d > iso) idx |= 1
if (idx === 0 || idx === 15) continue
const key = l * 49 + bi
let p = paths[key]
if (!p) {p = new Path2D()
paths[key] = p
used[l].push(bi)
}
const tX = x0 + (S * (iso - a)) / (b - a)
const rY = y0 + (S * (iso - b)) / (c - b)
const bX = x0 + (S * (iso - d)) / (c - d)
const lY = y0 + (S * (iso - a)) / (d - a)
switch (idx) {case 1: case 14: p.moveTo(x0, lY); p.lineTo(bX, y0 + S); break
case 2: case 13: p.moveTo(bX, y0 + S); p.lineTo(x0 + S, rY); break
case 3: case 12: p.moveTo(x0, lY); p.lineTo(x0 + S, rY); break
case 4: case 11: p.moveTo(tX, y0); p.lineTo(x0 + S, rY); break
case 6: case 9: p.moveTo(tX, y0); p.lineTo(bX, y0 + S); break
case 7: case 8: p.moveTo(x0, lY); p.lineTo(tX, y0); break
case 5: p.moveTo(x0, lY); p.lineTo(tX, y0); p.moveTo(bX, y0 + S); p.lineTo(x0 + S, rY); break
case 10: p.moveTo(tX, y0); p.lineTo(x0 + S, rY); p.moveTo(x0, lY); p.lineTo(bX, y0 + S); break
}
}
}
}
ctx.lineCap = fine ? "butt" : "round"
ctx.lineJoin = "round"
ctx.globalCompositeOperation = "lighter"
for (let l = 1; l <= levels; l++) {const iso = 0.12 + step * l
const major = indexEvery > 0 && l % indexEvery === 0
const a0 = lineOpacity * (0.3 + 0.7 * iso) * (major || indexEvery <= 0 ? 1 : 0.55)
const us = used[l]
for (let u = 0; u < us.length; u++) {const bi = us[u]
const key = l * 49 + bi
const p = paths[key]
if (!p) continue
if (neon > 0 && (major || indexEvery <= 0)) {const halo = WARM && major ? WARM : palS[bi]
if (!fine) {ctx.strokeStyle = "rgba(" + halo + "," + (a0 * 0.16 * neon).toFixed(3) + ")"
ctx.lineWidth = 9 * dpr
ctx.stroke(p)
}
ctx.strokeStyle = "rgba(" + halo + "," + (a0 * (fine ? 0.3 : 0.42) * neon).toFixed(3) + ")"
ctx.lineWidth = (fine ? 2.2 : 3.2) * dpr
ctx.stroke(p)
} else if (neon > 0) {ctx.strokeStyle = "rgba(" + palS[bi] + "," + (a0 * 0.18 * neon).toFixed(3) + ")"
ctx.lineWidth = 2.4 * dpr
ctx.stroke(p)
}
const warmLine = !!WARM && major
if (warmLine) ctx.globalCompositeOperation = "source-over"
ctx.strokeStyle = "rgba(" + (warmLine ? WARM : pal[bi]) + "," + (warmLine ? Math.min(1, a0 * 1.6) : a0).toFixed(3) + ")"
ctx.lineWidth = (major || indexEvery <= 0 ? (fine ? 0.8 : 1.15) : 0.6) * dpr
ctx.stroke(p)
if (warmLine) ctx.globalCompositeOperation = "lighter"
paths[key] = undefined
}
}
ctx.globalCompositeOperation = "source-over"
}
const fadeEdges = () => {ctx.globalCompositeOperation = "destination-in"
ctx.imageSmoothingEnabled = true
ctx.drawImage(mask, 0, 0, mask.width, mask.height, 0, 0, canvas.width, canvas.height)
ctx.globalCompositeOperation = "source-over"
}
let lastOp = -1
const applyScroll = () => {if (scrollFade <= 0) return
const r = canvas.getBoundingClientRect()
const vh = window.innerHeight || 800
const op = 1 - scrollFade * clamp(-r.top / (0.6 * vh), 0, 1)
if (Math.abs(op - lastOp) > 0.005) {canvas.style.opacity = op.toFixed(3)
lastOp = op
}
}
let sfq = 0
const onScrollFade = () => {if (sfq) return
sfq = requestAnimationFrame(() => {sfq = 0
applyScroll()
})
}
const RC = toRGB(P.ridgeColor, [64, 168, 240])
const RS = toRGB(P.ridgeShine, [176, 230, 255])
const paintRidges = (t , n ) => {const s = Math.max(0.05, P.spread) * Math.max(BW, BH)
const gapY = 8
const amp = 1.25 * s
const sx = 4
const nx = Math.ceil(W / sx) + 1
const yEnd = Math.min(H, BY + fb * BH)
const base = clamp(lineOpacity * 2.2, 0.05, 1)
const span = BW * 1.6
const sig = 0.16 * BW
const ys = new Float32Array(nx)
const zs = new Float32Array(nx)
ctx.lineJoin = "round"
ctx.lineCap = "round"
let j = 0
for (let yl = BY + gapY; yl < yEnd; yl += gapY, j++) {const ph = (((t * 0.07 - j * 0.006) % 1) + 1) % 1
const xs = BX - 0.3 * BW + ph * span
const ylf = yf(yl)
for (let i = 0; i < nx; i++) {const x = i * sx
let v = 0
for (let q = 0; q < n; q++) {const dx = x - gx[q]
const dy = ylf - gy[q]
const u = dx * gc[q] + dy * gs[q]
const w = dy * gc[q] - dx * gs[q]
v += ga[q] * Math.exp(-(u * u * gu[q] + w * w * gv[q]))
}
const z = v <= 0 ? 0 : 1 - Math.exp(-v * 1.4)
zs[i] = z
ys[i] = (yl - amp * z + 1.6 * rise * Math.sin(x * 0.035 - t * 0.9 + j * 0.42)) * dpr
}
ctx.globalCompositeOperation = "destination-out"
ctx.beginPath()
ctx.moveTo(0, ys[0])
for (let i = 1; i < nx; i++) ctx.lineTo(i * sx * dpr, ys[i])
ctx.lineTo(W * dpr, (yl + 3) * dpr)
ctx.lineTo(0, (yl + 3) * dpr)
ctx.closePath()
ctx.fill()
const gr = ctx.createLinearGradient(0, 0, W * dpr, 0)
for (let i = 0; i < nx; i += 6) {const x = i * sx
const d = (x - xs) / sig
const sh = late * Math.exp(-0.5 * d * d)
const z = zs[i]
const m = clamp(0.3 * z + 0.9 * sh * (0.3 + 0.7 * z), 0, 1)
const a = clamp(base * (0.1 + 0.9 * z) * (1 + 2.2 * neon * sh), 0, 1)
gr.addColorStop(Math.min(1, x / W), "rgba(" + Math.round(RC[0] + (RS[0] - RC[0]) * m) + "," + Math.round(RC[1] + (RS[1] - RC[1]) * m) + "," + Math.round(RC[2] + (RS[2] - RC[2]) * m) + "," + a.toFixed(3) + ")")
}
ctx.globalCompositeOperation = "lighter"
ctx.beginPath()
ctx.moveTo(0, ys[0])
for (let i = 1; i < nx; i++) ctx.lineTo(i * sx * dpr, ys[i])
ctx.strokeStyle = gr
if (neon > 0) {ctx.globalAlpha = 0.35 * neon * late
ctx.lineWidth = 3.2 * dpr
ctx.stroke()
ctx.globalAlpha = 1
}
ctx.lineWidth = (fine ? 0.8 : 1) * dpr
ctx.stroke()
}
ctx.globalCompositeOperation = "source-over"
}
const RIDGE_VS = `attribute vec2 a;
uniform vec2 uRes; uniform vec4 uG; uniform vec4 uLine; uniform vec4 uPass; uniform vec4 uC; uniform vec3 uRC; uniform vec3 uRS;
uniform int uN; uniform vec4 uA[24]; uniform vec3 uB[24];
varying vec4 vCol; varying vec3 vD;
float zAt(float x) {
  float v = 0.;
  for (int q = 0; q < 24; q++) {
    if (q >= uN) break;
    vec4 A = uA[q]; vec3 Bq = uB[q];
    float dx = x - A.x; float dy = uLine.y - A.y;
    float u1 = dx * A.z + dy * A.w; float w1 = dy * A.z - dx * A.w;
    v += Bq.x * exp(-(u1 * u1 * Bq.y + w1 * w1 * Bq.z));
  }
  return v <= 0. ? 0. : 1. - exp(-v * 1.4);
}
float yAt(float x, float z) { return (uLine.x - uG.y * z + 1.6 * uG.z * sin(x * .035 - uG.w * .9 + uLine.z * .42)) * uG.x; }
void main() {
  float x = a.x * 4.; float z = zAt(x); float y = yAt(x, z); float X = x * uG.x; vec2 p;
  if (uPass.x < .5) {
    float yb = (uLine.x + 3.) * uG.x; float yy = a.y < 0. ? y - .5 : yb + .5;
    p = vec2(X, yy); vD = vec3(yy - y, yb - yy, 0.); vCol = vec4(0.);
  } else {
    float y0 = yAt(x - 4., zAt(x - 4.)); float y1 = yAt(x + 4., zAt(x + 4.));
    vec2 tg = normalize(vec2(8. * uG.x, y1 - y0)); vec2 nr = vec2(-tg.y, tg.x); float e = uPass.y + .5;
    p = vec2(X, y) + nr * a.y * e; vD = vec3(a.y * e, 0., 0.);
    float d = (x - uLine.w) / uC.x; float sh = uC.y * exp(-.5 * d * d);
    float m = clamp(.3 * z + .9 * sh * (.3 + .7 * z), 0., 1.);
    float al = clamp(uC.z * (.1 + .9 * z) * (1. + 2.2 * uC.w * sh), 0., 1.);
    vCol = vec4(mix(uRC, uRS, m) / 255., al);
  }
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}`
const RIDGE_FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec4 uPass; varying vec4 vCol; varying vec3 vD;
void main() {
  if (uPass.x < .5) {
    float c = clamp(vD.x + .5, 0., 1.) * clamp(vD.y + .5, 0., 1.);
    gl_FragColor = vec4(0., 0., 0., c);
  } else {
    float c = clamp(uPass.y + .5 - abs(vD.x), 0., uPass.w);
    float al = vCol.a * c * uPass.z;
    gl_FragColor = vec4(vCol.rgb * al, al);
  }
}`
const touchFirst = P.__env ? !!P.__env.coarse && !P.__env.win : (typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(pointer: coarse)").matches) && !(typeof navigator !== "undefined" && /Windows NT/.test(navigator.userAgent || ""))
let rgl = null
const paintRidgesGL = (t , n ) => {if (rgl === 0 || touchFirst || n > 24) return false
try {const w = canvas.width
const hgt = canvas.height
const nx = Math.ceil(W / 4) + 1
if (!rgl) {const c = document.createElement("canvas")
c.width = w
c.height = hgt
const g = c.getContext("webgl", {alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false })
if (!g) throw new Error("no webgl")
const sh = (type , src ) => {const o = g.createShader(type)
g.shaderSource(o, src)
g.compileShader(o)
if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error("shader")
return o
}
const prog = g.createProgram()
g.attachShader(prog, sh(g.VERTEX_SHADER, RIDGE_VS))
g.attachShader(prog, sh(g.FRAGMENT_SHADER, RIDGE_FS))
g.bindAttribLocation(prog, 0, "a")
g.linkProgram(prog)
if (!g.getProgramParameter(prog, g.LINK_STATUS)) throw new Error("link")
const u = {}
for (const k of ["uRes", "uG", "uLine", "uPass", "uC", "uRC", "uRS", "uN", "uA", "uB"]) u[k] = g.getUniformLocation(prog, k)
rgl = {c, g, prog, u, buf: g.createBuffer(), nx: 0, A: new Float32Array(96), B: new Float32Array(72) }
}
const g = rgl.g
const u = rgl.u
if (g.isContextLost()) {rgl = 0
return false
}
if (rgl.c.width !== w || rgl.c.height !== hgt) {rgl.c.width = w
rgl.c.height = hgt
}
g.bindBuffer(g.ARRAY_BUFFER, rgl.buf)
if (rgl.nx !== nx) {const v = new Float32Array(nx * 4)
for (let k = 0; k < nx; k++) {v[4 * k] = k
v[4 * k + 1] = -1
v[4 * k + 2] = k
v[4 * k + 3] = 1
}
g.bufferData(g.ARRAY_BUFFER, v, g.STATIC_DRAW)
rgl.nx = nx
}
g.viewport(0, 0, w, hgt)
g.clearColor(0, 0, 0, 0)
g.clear(g.COLOR_BUFFER_BIT)
g.useProgram(rgl.prog)
g.enable(g.BLEND)
g.enableVertexAttribArray(0)
g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0)
const s = Math.max(0.05, P.spread) * Math.max(BW, BH)
const yEnd = Math.min(H, BY + fb * BH)
const base = clamp(lineOpacity * 2.2, 0.05, 1)
const span = BW * 1.6
for (let q = 0; q < n; q++) {rgl.A[4 * q] = gx[q]
rgl.A[4 * q + 1] = gy[q]
rgl.A[4 * q + 2] = gc[q]
rgl.A[4 * q + 3] = gs[q]
rgl.B[3 * q] = ga[q]
rgl.B[3 * q + 1] = gu[q]
rgl.B[3 * q + 2] = gv[q]
}
g.uniform2f(u.uRes, w, hgt)
g.uniform4f(u.uG, dpr, 1.25 * s, rise, t)
g.uniform4f(u.uC, 0.16 * BW, late, base, neon)
g.uniform3f(u.uRC, RC[0], RC[1], RC[2])
g.uniform3f(u.uRS, RS[0], RS[1], RS[2])
g.uniform1i(u.uN, n)
g.uniform4fv(u.uA, rgl.A)
g.uniform3fv(u.uB, rgl.B)
const hw = ((fine ? 0.8 : 1) * dpr) / 2
let j = 0
for (let yl = BY + 8; yl < yEnd; yl += 8, j++) {const ph = (((t * 0.07 - j * 0.006) % 1) + 1) % 1
g.uniform4f(u.uLine, yl, yf(yl), j, BX - 0.3 * BW + ph * span)
g.blendFunc(g.ZERO, g.ONE_MINUS_SRC_ALPHA)
g.uniform4f(u.uPass, 0, 0, 0, 0)
g.drawArrays(g.TRIANGLE_STRIP, 0, 2 * nx)
g.blendFunc(g.ONE, g.ONE)
if (neon > 0) {g.uniform4f(u.uPass, 1, 1.6 * dpr, 0.35 * neon * late, 1)
g.drawArrays(g.TRIANGLE_STRIP, 0, 2 * nx)
}
g.uniform4f(u.uPass, 1, hw, 1, Math.min(1, 2 * hw))
g.drawArrays(g.TRIANGLE_STRIP, 0, 2 * nx)
}
ctx.drawImage(rgl.c, 0, 0)
return true
} catch (e) {rgl = 0
return false
}
}
const draw = (t ) => {ctx.clearRect(0, 0, canvas.width, canvas.height)
if (t0 < 0) t0 = t
const gi = introLen > 0 ? clamp((t - t0 - introWait) / introLen, 0, 1) : 1
const ease = slow ? gi * gi * gi * (gi * (gi * 6 - 15) + 10) : gi * gi * (3 - 2 * gi)
rise = slow ? 0.2 + 0.8 * ease : ease
late = slow ? ease * ease : ease
if (gi >= 1 && !settledSent) {settledSent = true
try {const el = canvas
if (el && typeof el.setAttribute === "function" && typeof performance !== "undefined") {el.setAttribute("data-anomaly-settled", String(Math.round(performance.now())))
el.dispatchEvent(new CustomEvent("anomalysettled", {bubbles: true }))
}
} catch (err) {}
}
const n = sources(t)
if (ridges) {if (!paintRidgesGL(t, n)) paintRidges(t, n)
fadeEdges()
return
}
field(t, n)
buildPalette()
paintFill()
paintHalo(n)
if (P.stations) paintStations()
if (levels > 0 && lineOpacity > 0) paintLines()
fadeEdges()
}
resize()
let tSim = 6
draw(tSim)
if (mode === 3) {return {stop() {},
resize() {resize()
},
settled: () => settledSent,
renderAt(t , cx , cy , pl , mu ) {if (typeof mu === "number") music = mu
if (typeof cx === "number" && typeof cy === "number") {px = cx
py = cy
pull = pl || 0
}
draw(t)
},
}
}
const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {resize(); draw(tSim) }) : null
if (ro) ro.observe(canvas)
const hostEl = (canvas.offsetParent ) || canvas.parentElement
if (ro && (bleed || reachTop || reachDown > 0) && hostEl) ro.observe(hostEl)
const onWin = () => {resize(); draw(tSim) }
if (bleed || reachTop || reachDown > 0) window.addEventListener("resize", onWin, {passive: true })
if (mode !== 0) {applyScroll()
if (scrollFade > 0) window.addEventListener("scroll", onScrollFade, {passive: true })
return {stop() {if (ro) ro.disconnect()
window.removeEventListener("scroll", onScrollFade)
cancelAnimationFrame(sfq)
window.removeEventListener("resize", onWin)
},
renderAt() {},
}
}
let visible = true
const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((e) => {visible = e[e.length - 1].isIntersecting }) : null
if (io) io.observe(canvas)
const onMove = (e ) => {if (e.pointerType !== "mouse") return
const r = canvas.getBoundingClientRect()
const x = ((e.clientX - r.left) / (canvas.currentCSSZoom || 1) - BX) / BW
const y = ((e.clientY - r.top) / (canvas.currentCSSZoom || 1) - BY) / BH
inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
if (inside) {tx = x
ty = y
}
}
const onLeave = () => {inside = false }
if (P.interactive) {window.addEventListener("pointermove", onMove, {passive: true })
document.addEventListener("pointerleave", onLeave)
}
applyScroll()
if (scrollFade > 0) window.addEventListener("scroll", onScrollFade, {passive: true })
try {const cva = canvas
if (!cva.style.backgroundImage && typeof cva.animate === "function") fadeIn(cva, P, lastOp >= 0 ? lastOp : 1)
} catch (err) {}
let raf = 0
let last = performance.now()
let cost = 0
let gap = 33
let scrolled = 0
const onScrollPause = () => {scrolled = performance.now() }
window.addEventListener("scroll", onScrollPause, {passive: true })
const loop = (now ) => {raf = requestAnimationFrame(loop)
if (!visible || document.hidden) {last = now
return
}
if (now - scrolled < 160) {last = now
return
}
if (now - last < gap) return
const dt = Math.min(0.1, (now - last) / 1000)
last = now
let mz = 0
try {const sg = typeof window !== "undefined" ? (window ).__balaguroffSignal : null
mz = sg && typeof sg.energy === "function" ? +sg.energy() || 0 : 0
} catch (err) {}
music += (Math.max(0, Math.min(1, mz)) - music) * (1 - Math.pow(0.96, dt * 30))
tSim += dt * P.speed * (1 + 0.35 * music)
px += (tx - px) * 0.05
py += (ty - py) * 0.05
pull += ((inside ? 1 : 0) - pull) * 0.04
applyScroll()
const t0 = performance.now()
draw(tSim)
cost = cost * 0.9 + (performance.now() - t0) * 0.1
gap = cost > 14 ? 50 : 33
}
raf = requestAnimationFrame(loop)
return {stop() {cancelAnimationFrame(raf)
window.removeEventListener("scroll", onScrollPause)
if (ro) ro.disconnect()
if (io) io.disconnect()
window.removeEventListener("pointermove", onMove)
document.removeEventListener("pointerleave", onLeave)
window.removeEventListener("scroll", onScrollFade)
cancelAnimationFrame(sfq)
window.removeEventListener("resize", onWin)
},
renderAt() {},
}
}
function anomalyWorkerMain(g , start ) {let api = null
let P = null
let cv = null
let tSim = 6
let mus = 0
let musT = 0
let toldSettled = false
let px = 0.5
let py = 0.5
let tx = 0.5
let ty = 0.5
let pull = 0
let inside = false
let visible = true
let running = false
let stopped = false
let last = 0
let cost = 0
let gap = 33
let checks = 0
const raf = (f ) => (g.requestAnimationFrame ? g.requestAnimationFrame(f) : g.setTimeout(() => f(g.performance.now()), 16))
const shim = (c , m ) => {g.document = {createElement: () => new g.OffscreenCanvas(1, 1), documentElement: {clientWidth: m.vw } }
c.style = c.style || {}
c.clientWidth = m.W
c.clientHeight = m.H
const rect = {left: m.hl, top: m.ht, width: m.hw, height: m.hh }
c.offsetParent = {getBoundingClientRect: () => rect }
c.parentElement = c.offsetParent
P.__env = {vw: m.vw, scrollY: m.scrollY, dpr: m.dpr, coarse: !!m.coarse, win: !!m.win }
}
const loop = (now ) => {if (stopped) return
if (!visible) {running = false
return
}
raf(loop)
if (now - last < gap - 4) return
const dt = Math.min(0.1, (now - last) / 1000)
last = now
const k = dt * 30
mus += (musT - mus) * (1 - Math.pow(0.96, k))
tSim += dt * P.speed * (1 + 0.35 * mus)
px += (tx - px) * (1 - Math.pow(0.95, k))
py += (ty - py) * (1 - Math.pow(0.95, k))
pull += ((inside ? 1 : 0) - pull) * (1 - Math.pow(0.96, k))
const t0 = g.performance.now()
api.renderAt(tSim, px, py, pull, mus)
if (!toldSettled && api.settled && api.settled()) {toldSettled = true
g.postMessage({type: "settled" })
}
cost = cost * 0.9 + (g.performance.now() - t0) * 0.1
if (++checks >= 20) {checks = 0
gap = cost < 24 ? 33 : 50
}
}
const kick = () => {if (running || stopped || !api) return
running = true
last = g.performance.now()
raf(loop)
}
g.onmessage = (e ) => {const d = e.data
if (d.type === "probe") {try {P = d.P
const c = new g.OffscreenCanvas(Math.max(1, Math.round(d.m.W)), Math.max(1, Math.round(d.m.H)))
shim(c, d.m)
const a = start(c, P, 3)
if (!a || !a.resize) throw new Error("no api")
a.renderAt(6, P.centerX, P.centerY, 0)
g.postMessage({type: "ready" })
} catch (err) {g.postMessage({type: "fail", why: String(err) })
}
} else if (d.type === "init") {P = d.P
cv = d.canvas
px = tx = P.centerX
py = ty = P.centerY
shim(cv, d.m)
api = start(cv, P, 3)
api.renderAt(tSim, px, py, pull)
g.postMessage({type: "frame" })
kick()
} else if (d.type === "resize" && api) {shim(cv, d.m)
api.resize()
api.renderAt(tSim, px, py, pull)
} else if (d.type === "pointer") {inside = d.inside
if (inside) {tx = d.x
ty = d.y
}
} else if (d.type === "visible") {visible = d.on
if (visible) kick()
} else if (d.type === "music") {musT = Math.max(0, Math.min(1, +d.v || 0))
} else if (d.type === "stop") {stopped = true
g.close()
}
}
}
function fadeIn(cv , P , target ) {const rt = Number(P.riseTime) > 0 ? Number(P.riseTime) : 0
if (rt > 0) cv.animate([{opacity: 0, offset: 0 }, {opacity: 0, offset: 0.28 }, {opacity: target * 0.5, offset: 0.6 }, {opacity: target, offset: 1 }], {duration: rt * 800, easing: "linear" })
else cv.animate([{opacity: 0 }, {opacity: target }], {duration: 1400, easing: "cubic-bezier(0.3, 0, 0.2, 1)" })
}
function riseWait(P ) {const after = Number(P.riseAfter) || 0
if (after <= 0 || typeof performance === "undefined") return 0
let painted = 800
try {const e = performance.getEntriesByType("paint").find((x) => x.name === "first-contentful-paint")
if (e) painted = e.startTime
} catch (err) {}
return Math.max(0, (painted + after * 1000 - performance.now()) / 1000)
}
const movedCanvases = typeof WeakSet !== "undefined" ? new WeakSet () : null
function startAnomalyWorker(canvas , P , onFirst ) {const cv = canvas
if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined" || typeof cv.transferControlToOffscreen !== "function" || typeof Blob === "undefined" || typeof URL === "undefined") return null
if (movedCanvases && movedCanvases.has(canvas)) return null
const clamp = (x , a , b ) => (x < a ? a : x > b ? b : x)
const PP = {}
for (const k in P) {const v = P[k]
if (v === null || v === undefined || typeof v === "number" || typeof v === "string" || typeof v === "boolean") PP[k] = v
}
let worker
let url = ""
try {const src = toRGB.toString() + "\n" + startAnomalyMulti.toString() + "\n(" + anomalyWorkerMain.toString() + ")(this, " + startAnomalyMulti.name + ")\n"
url = URL.createObjectURL(new Blob([src], {type: "text/javascript" }))
worker = new Worker(url)
} catch (e) {if (url) URL.revokeObjectURL(url)
return null
}
const bleed = !!P.bleed
const reachTop = !!P.reachTop
const reachDown = Math.max(0, Number(P.reachDown) || 0)
const scrollFade = clamp(P.scrollFade, 0, 1)
let BX = 0
let BW = 1
let BY = 0
let BH = 1
let fallback = null
let started = false
let done = false
let lastOp = -1
let sfq = 0
let ro = null
let io = null
let inView = true
let wasInside = false
const post = (msg , tr ) => {try {worker.postMessage(msg, tr || [])
} catch (e) {}
}
const measure = () => {const host = (canvas.offsetParent ) || canvas.parentElement
const mzM = canvas.currentCSSZoom || 1, hrM = host ? host.getBoundingClientRect() : null, hb = hrM ? {left: hrM.left / mzM, top: hrM.top / mzM, width: hrM.width / mzM, height: hrM.height / mzM } : null
const vw = (document.documentElement.clientWidth || window.innerWidth) / mzM
const use = bleed && !!hb && hb.width > 1
if (use && hb) {BX = Math.max(0, hb.left)
BW = Math.max(1, hb.width)
canvas.style.position = "absolute"
canvas.style.top = "0px"
canvas.style.left = -BX + "px"
canvas.style.width = vw + "px"
canvas.style.height = "100%"
}
let lift = 0
if ((reachTop || reachDown > 0) && hb) {lift = reachTop ? Math.max(0, Math.round(hb.top + (window.scrollY || 0) / mzM)) : 0
canvas.style.position = "absolute"
canvas.style.top = -lift + "px"
canvas.style.height = "calc(100% + " + (lift + reachDown) + "px)"
if (!use) {canvas.style.left = "0px"
canvas.style.width = "100%"
}
}
const W = Math.max(1, canvas.clientWidth)
const H = Math.max(1, canvas.clientHeight)
if (!use) {BX = 0
BW = W
}
BY = Math.min(lift, H - 1)
BH = Math.max(1, H - BY)
return {W, H, vw, dpr: window.devicePixelRatio || 1, coarse: !!window.matchMedia && window.matchMedia("(pointer: coarse)").matches, win: typeof navigator !== "undefined" && /Windows NT/.test(navigator.userAgent || ""), scrollY: (window.scrollY || 0) / mzM, hl: hb ? hb.left : 0, ht: hb ? hb.top : 0, hw: hb ? hb.width : 0, hh: hb ? hb.height : 0 }
}
const applyScroll = () => {if (scrollFade <= 0) return
const r = canvas.getBoundingClientRect()
const vh = window.innerHeight || 800
const op = 1 - scrollFade * clamp(-r.top / (0.6 * vh), 0, 1)
if (Math.abs(op - lastOp) > 0.005) {canvas.style.opacity = op.toFixed(3)
lastOp = op
}
}
const onScroll = () => {if (sfq) return
sfq = requestAnimationFrame(() => {sfq = 0
applyScroll()
})
}
let resting = false
let restT = 0
const sendVis = () => post({type: "visible", on: inView && !document.hidden && !resting })
const onScrollRest = () => {if (!resting) {resting = true
sendVis()
}
clearTimeout(restT)
restT = setTimeout(() => {resting = false
sendVis()
}, 200)
}
const onMove = (e ) => {if (e.pointerType !== "mouse") return
const r = canvas.getBoundingClientRect()
const x = ((e.clientX - r.left) / (canvas.currentCSSZoom || 1) - BX) / BW
const y = ((e.clientY - r.top) / (canvas.currentCSSZoom || 1) - BY) / BH
const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
if (!inside && !wasInside) return
wasInside = inside
post({type: "pointer", x, y, inside })
}
const onLeave = () => {wasInside = false
post({type: "pointer", x: 0, y: 0, inside: false })
}
const onResize = () => {if (started) post({type: "resize", m: measure() })
}
const goFallback = () => {if (done) return
done = true
clearTimeout(timer)
worker.terminate()
URL.revokeObjectURL(url)
fallback = startAnomalyMulti(canvas, P, 0)
if (onFirst) onFirst()
}
const timer = setTimeout(goFallback, 3000)
worker.onerror = () => {if (!started) goFallback()
}
worker.onmessage = (e ) => {const d = e.data
if (d.type === "fail") goFallback()
else if (d.type === "settled") {try {canvas.setAttribute("data-anomaly-settled", String(Math.round(performance.now())))
canvas.dispatchEvent(new CustomEvent("anomalysettled", {bubbles: true }))
} catch (err) {}
} else if (d.type === "ready" && !done) {clearTimeout(timer)
let off
try {off = cv.transferControlToOffscreen()
} catch (err) {goFallback()
return
}
started = true
done = true
if (movedCanvases) movedCanvases.add(canvas)
PP.__riseWait = riseWait(P)
post({type: "init", canvas: off, P: PP, m: measure() }, [off])
ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null
if (ro) {ro.observe(canvas)
const h = (canvas.offsetParent ) || canvas.parentElement
if ((bleed || reachTop || reachDown > 0) && h) ro.observe(h)
}
if (bleed || reachTop || reachDown > 0) window.addEventListener("resize", onResize, {passive: true })
io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((en) => {inView = en[en.length - 1].isIntersecting; sendVis() }) : null
if (io) io.observe(canvas)
document.addEventListener("visibilitychange", sendVis)
if (P.interactive) {window.addEventListener("pointermove", onMove, {passive: true })
document.addEventListener("pointerleave", onLeave)
}
applyScroll()
window.addEventListener("scroll", onScrollRest, {passive: true })
if (scrollFade > 0) window.addEventListener("scroll", onScroll, {passive: true })
} else if (d.type === "frame") {const held = onFirst ? onFirst() : false
if (!held) {try {fadeIn(canvas, P, lastOp >= 0 ? lastOp : 1)
} catch (err) {}
}
}
}
post({type: "probe", P: PP, m: measure() })
let musSent = 0
const musTimer = setInterval(() => {const v = musicLevel()
if (Math.abs(v - musSent) > 0.004) {musSent = v
post({type: "music", v })
}
}, 120)
return {stop() {clearInterval(musTimer)
clearTimeout(timer)
done = true
if (fallback) fallback.stop()
if (ro) ro.disconnect()
if (io) io.disconnect()
window.removeEventListener("resize", onResize)
window.removeEventListener("scroll", onScroll)
window.removeEventListener("scroll", onScrollRest)
clearTimeout(restT)
cancelAnimationFrame(sfq)
window.removeEventListener("pointermove", onMove)
document.removeEventListener("pointerleave", onLeave)
document.removeEventListener("visibilitychange", sendVis)
post({type: "stop" })
worker.terminate()
URL.revokeObjectURL(url)
},
}
}
function ridgeHold(p ) {if (p.hold === false) return {}
if (!(p.count > 0) || p.look !== "ridges" || p.bleed || p.reachTop) return {}
const mm = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(String(p.ridgeColor || ""))
const c = mm ? [mm[1], mm[2], mm[3]].join(", ") : "64, 168, 240"
const a = Math.min(1, Math.max(0.05, (Number(p.lineOpacity) || 0) * 2.2)) * 0.1
const R = Math.max(0, Number(p.reachDown) || 0)
const fb = Math.min(1, Math.max(0.4, Number(p.fadeBottom) || 1))
const fl = Math.min(0.9, Math.max(0.05, Number(p.fadeLength) || 0.18))
const at = (f ) => "calc(" + (f * 100).toFixed(2) + "% + " + (f * R).toFixed(1) + "px)"
const v = "linear-gradient(to bottom, transparent 0px, #000 " + at(0.14) + ", #000 " + at(Math.max(0.15, fb - fl)) + ", transparent " + at(Math.max(0.16, fb)) + ")"
const h = "linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%)"
const ln = "rgba(" + c + ", " + a.toFixed(3) + ")"
const cl = p.clearLeft ? ", linear-gradient(to right, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.12) 20%, #000 55%, #000 100%)" : ""
const m = v + ", " + h + cl
return {backgroundImage: "repeating-linear-gradient(to bottom, " + ln + " 0px, " + ln + " 0.5px, transparent 0.5px, transparent 7.5px, " + ln + " 7.5px, " + ln + " 8px)",
WebkitMaskImage: m,
maskImage: m,
WebkitMaskComposite: "source-in",
maskComposite: "intersect",
}
}
export default function AnomalyField(props ) {const {deep, mid, core, line, lineOpacity, levels, stations, speed, centerX, centerY, spread, interactive, glow, glowColor, indexEvery, clearLeft, stretch, angle, warp, count, bubbles, drift, pulse, hueB, hueC, bloom, scrollFade, fadeBottom, warm, style } = props
const ref = useRef (null)
const [gen, setGen] = useState(0)
useEffect(() => {const canvas = ref.current
if (!canvas) return
if (movedCanvases && movedCanvases.has(canvas)) {setGen((g) => g + 1)
return
}
const target = RenderTarget.current()
const frozen = target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export
const calm = false
const still = frozen || calm
if (count > 0) {const mode = frozen ? 2 : calm ? 1 : 0
const release = () => {const cs = canvas.style
if (!cs.backgroundImage) return false
const clear = () => {cs.backgroundImage = ""
cs.maskImage = ""
cs.webkitMaskImage = ""
cs.maskComposite = ""
cs.webkitMaskComposite = ""
}
if (mode === 0 && typeof requestAnimationFrame === "function") requestAnimationFrame(() => requestAnimationFrame(clear))
else clear()
return true
}
if (mode === 0) {const wk = startAnomalyWorker(canvas, props, release)
if (wk) return () => wk.stop()
}
const multi = startAnomalyMulti(canvas, props, mode)
release()
return () => multi.stop()
}
const ctx = canvas.getContext("2d")
if (!ctx) return
const cDeep = toRGB(deep, [6, 5, 120])
const cMid = toRGB(mid, [26, 30, 210])
const cCore = toRGB(core, [96, 116, 255])
const cLine = toRGB(line, [160, 182, 255])
const lineRGB = cLine.join(",")
const glowRGB = toRGB(glowColor, [40, 72, 255]).join(",")
const neon = Math.max(0, Math.min(1, glow))
const off = document.createElement("canvas")
const octx = off.getContext("2d")
if (!octx) return
let W = 1
let H = 1
let dpr = 1
let cell = 7
let cols = 2
let rows = 2
let grid = new Float32Array(4)
let img = octx.createImageData(2, 2)
const resize = () => {W = Math.max(1, canvas.clientWidth)
H = Math.max(1, canvas.clientHeight)
dpr = Math.min(2, window.devicePixelRatio || 1)
canvas.width = Math.round(W * dpr)
canvas.height = Math.round(H * dpr)
cell = W < 600 ? 6 : 7
cols = Math.ceil(W / cell) + 1
rows = Math.ceil(H / cell) + 1
grid = new Float32Array(cols * rows)
off.width = cols
off.height = rows
img = octx.createImageData(cols, rows)
}
let px = centerX
let py = centerY
let tx = centerX
let ty = centerY
let pull = 0
let inside = false
let mus = 0
const field = (t ) => {const s = Math.max(0.05, spread) * Math.max(W, H)
const k = Math.max(1, stretch)
const base = (angle * Math.PI) / 180
const ca = Math.cos(base)
const sa = Math.sin(base)
const ox = centerX * W
const oy = centerY * H
const lobes = [[0.12 * Math.sin(t * 0.7), 0.1 * Math.cos(t * 0.5), 1, 1, k, 0],
[-1.25 + 0.12 * Math.sin(t * 0.43 + 1.3), 0.38 + 0.08 * Math.cos(t * 0.61 + 0.4), 0.6, 0.72, Math.max(1, k * 0.8), 0.22],
[1.15 + 0.1 * Math.cos(t * 0.37 + 2.1), -0.28 + 0.08 * Math.sin(t * 0.52), 0.34, 0.5, 1.4, -0.35],
[0.35 + 0.08 * Math.sin(t * 0.29 + 0.7), -1.05 + 0.06 * Math.cos(t * 0.41), -0.28, 0.62, 1.6, 0.1],
]
const nl = lobes.length
const n = nl + (pull > 0.01 ? 1 : 0)
const gx = new Float64Array(n)
const gy = new Float64Array(n)
const ga = new Float64Array(n)
const gu = new Float64Array(n)
const gv = new Float64Array(n)
const gc = new Float64Array(n)
const gs = new Float64Array(n)
for (let q = 0; q < nl; q++) {const L = lobes[q]
gx[q] = ox + (L[0] * ca - L[1] * sa) * s
gy[q] = oy + (L[0] * sa + L[1] * ca) * s
ga[q] = L[2]
const sg = L[3] * s
const r = Math.sqrt(L[4])
gu[q] = 1 / (2 * (sg * r) * (sg * r))
gv[q] = 1 / (2 * (sg / r) * (sg / r))
gc[q] = Math.cos(base + L[5])
gs[q] = Math.sin(base + L[5])
}
if (n > nl) {const sg = 0.3 * s
gx[nl] = px * W
gy[nl] = py * H
ga[nl] = 0.16 * pull
gu[nl] = 1 / (2 * sg * sg)
gv[nl] = gu[nl]
gc[nl] = 1
gs[nl] = 0
}
const wa = 0.24 * s * Math.max(0, warp)
const fw = 1 / (0.45 * s)
for (let j = 0; j < rows; j++) {const y0 = j * cell
for (let i = 0; i < cols; i++) {const x0 = i * cell
const x = x0 + wa * Math.sin(y0 * fw + t * 0.3)
const y = y0 + wa * Math.cos(x0 * fw * 0.8 - t * 0.25)
let v = 0
for (let q = 0; q < n; q++) {const dx = x - gx[q]
const dy = y - gy[q]
const u = dx * gc[q] + dy * gs[q]
const w = dy * gc[q] - dx * gs[q]
v += ga[q] * Math.exp(-(u * u * gu[q] + w * w * gv[q]))
}
v += 0.035 * Math.sin(x * 0.011 + t * 0.9) * Math.sin(y * 0.013 - t * 0.6)
grid[j * cols + i] = v
}
}
}
const paintFill = () => {const d = img.data
for (let k = 0; k < grid.length; k++) {const v = grid[k]
const f = v <= 0 ? 0 : 1 - Math.exp(-v * 1.6)
let r
let g
let b
if (f < 0.55) {const q = f / 0.55
r = cDeep[0] + (cMid[0] - cDeep[0]) * q
g = cDeep[1] + (cMid[1] - cDeep[1]) * q
b = cDeep[2] + (cMid[2] - cDeep[2]) * q
} else {const q = (f - 0.55) / 0.45
r = cMid[0] + (cCore[0] - cMid[0]) * q
g = cMid[1] + (cCore[1] - cMid[1]) * q
b = cMid[2] + (cCore[2] - cMid[2]) * q
}
const o = k * 4
d[o] = r
d[o + 1] = g
d[o + 2] = b
d[o + 3] = Math.pow(f, 1.1) * 205
}
octx.putImageData(img, 0, 0)
ctx.imageSmoothingEnabled = true
ctx.imageSmoothingQuality = "high"
ctx.drawImage(off, 0, 0, cols, rows, 0, 0, cols * cell * dpr, rows * cell * dpr)
if (neon > 0) {ctx.globalCompositeOperation = "lighter"
ctx.globalAlpha = 0.45 * neon
ctx.drawImage(off, 0, 0, cols, rows, 0, 0, cols * cell * dpr, rows * cell * dpr)
ctx.globalAlpha = 1
ctx.globalCompositeOperation = "source-over"
}
}
const paintStations = () => {const gap = W < 600 ? 34 : 44
const size = 1.2 * dpr
for (let y = gap / 2; y < H; y += gap) {for (let x = gap / 2; x < W; x += gap) {const i = Math.min(cols - 1, Math.round(x / cell))
const j = Math.min(rows - 1, Math.round(y / cell))
const v = grid[j * cols + i]
if (v < 0.06) continue
const a = 0.45 * Math.pow(Math.min(1, v), 1.2)
ctx.fillStyle = "rgba(" + lineRGB + "," + a.toFixed(3) + ")"
ctx.fillRect(x * dpr - size / 2, y * dpr - size / 2, size, size)
}
}
}
const paintLines = () => {const S = cell * dpr
ctx.lineCap = "round"
ctx.lineJoin = "round"
ctx.globalCompositeOperation = "lighter"
for (let l = 1; l <= levels; l++) {const iso = 0.12 + (0.88 * l) / (levels + 1)
const major = indexEvery > 0 && l % indexEvery === 0
const a0 = lineOpacity * (0.3 + 0.7 * iso) * (major || indexEvery <= 0 ? 1 : 0.55)
const p = new Path2D()
for (let j = 0; j < rows - 1; j++) {for (let i = 0; i < cols - 1; i++) {const a = grid[j * cols + i]
const b = grid[j * cols + i + 1]
const c = grid[(j + 1) * cols + i + 1]
const d = grid[(j + 1) * cols + i]
let idx = 0
if (a > iso) idx |= 8
if (b > iso) idx |= 4
if (c > iso) idx |= 2
if (d > iso) idx |= 1
if (idx === 0 || idx === 15) continue
const x0 = i * S
const y0 = j * S
const tX = x0 + (S * (iso - a)) / (b - a)
const rY = y0 + (S * (iso - b)) / (c - b)
const bX = x0 + (S * (iso - d)) / (c - d)
const lY = y0 + (S * (iso - a)) / (d - a)
switch (idx) {case 1: case 14: p.moveTo(x0, lY); p.lineTo(bX, y0 + S); break
case 2: case 13: p.moveTo(bX, y0 + S); p.lineTo(x0 + S, rY); break
case 3: case 12: p.moveTo(x0, lY); p.lineTo(x0 + S, rY); break
case 4: case 11: p.moveTo(tX, y0); p.lineTo(x0 + S, rY); break
case 6: case 9: p.moveTo(tX, y0); p.lineTo(bX, y0 + S); break
case 7: case 8: p.moveTo(x0, lY); p.lineTo(tX, y0); break
case 5: p.moveTo(x0, lY); p.lineTo(tX, y0); p.moveTo(bX, y0 + S); p.lineTo(x0 + S, rY); break
case 10: p.moveTo(tX, y0); p.lineTo(x0 + S, rY); p.moveTo(x0, lY); p.lineTo(bX, y0 + S); break
}
}
}
if (neon > 0 && (major || indexEvery <= 0)) {ctx.strokeStyle = "rgba(" + glowRGB + "," + (a0 * 0.16 * neon).toFixed(3) + ")"
ctx.lineWidth = 9 * dpr
ctx.stroke(p)
ctx.strokeStyle = "rgba(" + glowRGB + "," + (a0 * 0.42 * neon).toFixed(3) + ")"
ctx.lineWidth = 3.2 * dpr
ctx.stroke(p)
} else if (neon > 0) {ctx.strokeStyle = "rgba(" + glowRGB + "," + (a0 * 0.18 * neon).toFixed(3) + ")"
ctx.lineWidth = 2.4 * dpr
ctx.stroke(p)
}
ctx.strokeStyle = "rgba(" + lineRGB + "," + a0.toFixed(3) + ")"
ctx.lineWidth = (major || indexEvery <= 0 ? 1.15 : 0.6) * dpr
ctx.stroke(p)
}
ctx.globalCompositeOperation = "source-over"
}
const fadeEdges = () => {const cw = canvas.width
const ch = canvas.height
ctx.globalCompositeOperation = "destination-in"
const v = ctx.createLinearGradient(0, 0, 0, ch)
v.addColorStop(0, "rgba(0,0,0,0)")
v.addColorStop(0.22, "rgba(0,0,0,1)")
v.addColorStop(0.8, "rgba(0,0,0,1)")
v.addColorStop(1, "rgba(0,0,0,0)")
ctx.fillStyle = v
ctx.fillRect(0, 0, cw, ch)
const h = ctx.createLinearGradient(0, 0, cw, 0)
h.addColorStop(0, "rgba(0,0,0,0)")
h.addColorStop(0.06, "rgba(0,0,0,1)")
h.addColorStop(0.94, "rgba(0,0,0,1)")
h.addColorStop(1, "rgba(0,0,0,0)")
ctx.fillStyle = h
ctx.fillRect(0, 0, cw, ch)
if (clearLeft && cw > ch * 0.85) {const t = ctx.createLinearGradient(0, 0, cw, 0)
t.addColorStop(0, "rgba(0,0,0,0.12)")
t.addColorStop(0.2, "rgba(0,0,0,0.12)")
t.addColorStop(0.55, "rgba(0,0,0,1)")
t.addColorStop(1, "rgba(0,0,0,1)")
ctx.fillStyle = t
ctx.fillRect(0, 0, cw, ch)
}
ctx.globalCompositeOperation = "source-over"
}
const draw = (t ) => {ctx.clearRect(0, 0, canvas.width, canvas.height)
field(t)
paintFill()
if (stations) paintStations()
if (levels > 0 && lineOpacity > 0) paintLines()
fadeEdges()
}
resize()
let tSim = 6
draw(tSim)
const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {resize(); draw(tSim) }) : null
if (ro) ro.observe(canvas)
if (still) return () => {if (ro) ro.disconnect() }
let visible = true
const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((e) => {visible = e[e.length - 1].isIntersecting }) : null
if (io) io.observe(canvas)
const onMove = (e ) => {if (e.pointerType !== "mouse") return
const r = canvas.getBoundingClientRect()
const x = (e.clientX - r.left) / r.width
const y = (e.clientY - r.top) / r.height
inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
if (inside) {tx = x
ty = y
}
}
const onLeave = () => {inside = false }
if (interactive) {window.addEventListener("pointermove", onMove, {passive: true })
document.addEventListener("pointerleave", onLeave)
}
let raf = 0
let last = performance.now()
let scrolled = 0
const onScrollPause = () => {scrolled = performance.now() }
window.addEventListener("scroll", onScrollPause, {passive: true })
const loop = (now ) => {raf = requestAnimationFrame(loop)
if (!visible || document.hidden) {last = now
return
}
if (now - scrolled < 160) {last = now
return
}
if (now - last < 33) return
const dt = Math.min(0.1, (now - last) / 1000)
last = now
mus += (musicLevel() - mus) * (1 - Math.pow(0.96, dt * 30))
tSim += dt * speed * (1 + 0.35 * mus)
px += (tx - px) * 0.05
py += (ty - py) * 0.05
pull += ((inside ? 1 : 0) - pull) * 0.04
draw(tSim)
}
raf = requestAnimationFrame(loop)
return () => {cancelAnimationFrame(raf)
window.removeEventListener("scroll", onScrollPause)
if (ro) ro.disconnect()
if (io) io.disconnect()
window.removeEventListener("pointermove", onMove)
document.removeEventListener("pointerleave", onLeave)
}
}, [deep, mid, core, line, lineOpacity, levels, stations, speed, centerX, centerY, spread, interactive, glow, glowColor, indexEvery, clearLeft, stretch, angle, warp, count, bubbles, drift, pulse, hueB, hueC, bloom, scrollFade, fadeBottom, warm, props.bleed, props.reachTop, props.fine, props.reachDown, props.fadeLength, props.look, props.ridgeColor, props.ridgeShine, props.squeezeTop, props.riseAfter, props.riseTime, gen])
return jsx("canvas", {key: gen, ref: ref, "aria-hidden": "true", style: {...style, ...ridgeHold(props), display: "block", width: "100%", height: "100%", pointerEvents: "none" } })
}
AnomalyField.defaultProps = {deep: "rgb(4, 42, 48)",
mid: "rgb(24, 165, 186)",
core: "rgb(120, 218, 230)",
line: "rgb(196, 231, 236)",
lineOpacity: 0.36,
levels: 13,
stations: true,
speed: 0.35,
centerX: 0.72,
centerY: 0.58,
spread: 0.15,
interactive: true,
glow: 0.8,
glowColor: "rgb(30, 178, 200)",
indexEvery: 4,
clearLeft: true,
stretch: 1.8,
angle: -18,
warp: 0.5,
count: 0,
bubbles: 2,
drift: 1,
pulse: 1,
hueB: "rgb(232, 178, 98)",
hueC: "rgb(40, 172, 180)",
bloom: 0.6,
scrollFade: 0,
fadeBottom: 1,
warm: "",
bleed: false,
reachTop: false,
reachDown: 0,
fine: false,
fadeLength: 0.18,
look: "lava",
ridgeColor: "rgb(64, 168, 240)",
ridgeShine: "rgb(176, 230, 255)",
squeezeTop: 0,
}
