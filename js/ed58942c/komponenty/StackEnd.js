import { h as jsx } from "../react.js"
import {useEffect } from "../react.js"
import { RenderTarget } from "../sreda.js"
const flow = (el ) => {let p = el.parentElement
while (p && getComputedStyle(p).display === "contents") p = p.parentElement
return p
}
const clear = (el , grid ) => {el.style.marginTop = ""
el.style.marginBottom = ""
el.style.minHeight = ""
if (grid) el.style.height = ""
}
const stretched = new Map ()
const shown = (el ) => Array.from(el.children).filter((k) => getComputedStyle(k).display !== "none")
const stretch = (card , add ) => {if (add < 1) return
let x = card
for (let d = 0; d < 8; d++) {let kids = shown(x)
if (kids.length !== 1) return
let k = kids[0]
while (getComputedStyle(k).display === "contents") {kids = shown(k)
if (kids.length !== 1) return
k = kids[0]
}
if (!stretched.has(k)) stretched.set(k, k.style.minHeight)
k.style.minHeight = Math.round(k.offsetHeight + add) + "px"
const s = getComputedStyle(k)
if (s.backgroundColor !== "rgba(0, 0, 0, 0)" || s.backgroundImage !== "none" || s.boxShadow !== "none") {fill(k, add)
return
}
x = k
}
}
const filled = new Map ()
const fill = (box , add ) => {let kids = shown(box)
while (kids.length && getComputedStyle(kids[0]).display === "contents") kids = shown(kids[0]).concat(kids.slice(1))
const pic = kids[0]
if (!pic || kids.length < 2 || pic.offsetHeight < 80 || !pic.querySelector("img, video, picture, canvas")) return
if (!filled.has(pic)) filled.set(pic, pic.style.height)
pic.style.height = Math.round(pic.offsetHeight + add) + "px"
}
const unstretch = () => {stretched.forEach((v, el) => (el.style.minHeight = v))
stretched.clear()
filled.forEach((v, el) => (el.style.height = v))
filled.clear()
}
const DEPTH_RANGE = 420
const DEPTH_SHADOW = "0px -14px 34px 0px rgba(0, 0, 0, 0.55)"
const OWN_DEPTH = ".pstk-li, .as-stk"
const deepKept = new Map ()
const shadowKept = new Map ()
const painted = (card ) => {let x = card
for (let d = 0; d < 8; d++) {const s = getComputedStyle(x)
if (s.backgroundColor !== "rgba(0, 0, 0, 0)" || s.backgroundImage !== "none") return x
let kids = shown(x)
if (kids.length !== 1) return card
let k = kids[0]
while (getComputedStyle(k).display === "contents") {kids = shown(k)
if (kids.length !== 1) return card
k = kids[0]
}
x = k
}
return card
}
const guards = []
const veiled = new Map ()
const heads = new WeakMap ()
const headOf = (card ) => {const had = heads.get(card)
if (had && had.isConnected && card.contains(had) && had.offsetHeight) return had
const w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT)
let t
while ((t = w.nextNode())) {const p = t.parentElement
if (!p || !(t.nodeValue || "").trim() || !p.offsetHeight) continue
const blk = p.closest("h1,h2,h3,h4,h5,h6,p")
const h = blk && card.contains(blk) ? blk : p
heads.set(card, h)
return h
}
return null
}
const wordsOf = (card ) => {let kids = shown(painted(card))
for (let n = 0; n < 4 && kids.some((k) => getComputedStyle(k).display === "contents"); n++)
kids = ([] ).concat(...kids.map((k) => (getComputedStyle(k).display === "contents" ? shown(k) : [k])))
return kids.filter((k) => (k.textContent || "").trim())
}
const veil = (card , on ) => {wordsOf(card).forEach((k) => {if (on) {if (veiled.has(k)) return
veiled.set(k, {opacity: k.style.opacity, transition: k.style.transition })
k.style.transition = "opacity 0.18s ease"
k.style.opacity = "0"
} else {const v = veiled.get(k)
if (!v) return
k.style.opacity = v.opacity
k.style.transition = v.transition
veiled.delete(k)
}
})
}
const unveil = () => {veiled.forEach((v, k) => {k.style.opacity = v.opacity
k.style.transition = v.transition
})
veiled.clear()
}
const guard = () => {guards.forEach((list) => {for (let i = 0; i < list.length - 1; i++) {const card = list[i]
if (!card.isConnected) continue
const h = headOf(card)
if (!h) continue
const hr = h.getBoundingClientRect()
let cut = false
for (let j = i + 1; j < list.length && !cut; j++) {if (!list[j].isConnected) continue
const r = list[j].getBoundingClientRect()
if (r.top < hr.bottom + 6 && r.bottom > hr.top) cut = true
}
veil(card, cut)
}
})
}
const undepth = (depths ) => {deepKept.forEach((v, el) => {el.style.setProperty("scale", v.scale)
el.style.transformOrigin = v.origin
el.style.filter = v.filter
})
shadowKept.forEach((v, el) => (el.style.boxShadow = v))
deepKept.clear()
shadowKept.clear()
depths.length = 0
}
const shade = (box ) => {if (box.style.boxShadow.indexOf("-14px 34px") >= 0) return
if (!shadowKept.has(box)) shadowKept.set(box, box.style.boxShadow)
const own = box.style.boxShadow || getComputedStyle(box).boxShadow
box.style.boxShadow = own && own !== "none" ? own + ", " + DEPTH_SHADOW : DEPTH_SHADOW
}
const deepen = (depths ) => {depths.forEach((d) => {for (let i = 0; i < d.cards.length - 1; i++) {const card = d.cards[i]
const next = d.cards[i + 1]
if (!card.isConnected || !next.isConnected) continue
const gap = next.getBoundingClientRect().top - d.tops[i + 1]
const p = Math.round(Math.max(0, Math.min(1, 1 - gap / d.ranges[i])) * 1000) / 1000
if (p > 0 && card.style.transformOrigin.indexOf("50% 0") !== 0) card.style.transformOrigin = "50% 0"
if (p !== d.seen[i]) {d.seen[i] = p
const k = deepKept.get(card)
card.style.setProperty("scale", p > 0 ? (1 - 0.06 * p).toFixed(4) : k ? k.scale : "")
card.style.filter = p > 0 ? "brightness(" + (1 - 0.5 * p).toFixed(3) + ")" : k ? k.filter : ""
}
shade(d.boxes[i + 1])
}
})
}
function arrange(root , touched , frames , depths ) {undepth(depths)
unveil()
guards.length = 0
unstretch()
touched.forEach((grid, el) => clear(el, grid))
frames.forEach((el) => {el.style.gridTemplateRows = ""
el.style.gridAutoRows = ""
el.style.marginBottom = ""
})
touched.clear()
frames.clear()
const sets = new Map ()
root.querySelectorAll ("#main *").forEach((el) => {if (getComputedStyle(el).position !== "sticky" || !el.offsetHeight) return
const box = flow(el)
if (!box) return
const list = sets.get(box)
if (list) list.push(el)
else sets.set(box, [el])
})
if (window.innerWidth < 810) sets.forEach((list) => {if (list.length > 1) guards.push(list)
})
const jobs = []
sets.forEach((list, box) => {if (list.length < 2) return
const cards = list.map((el) => ({el, top: parseFloat(getComputedStyle(el).top), height: el.offsetHeight }))
for (let i = 1; i < cards.length; i++) if (!(cards[i].top > cards[i - 1].top)) return
jobs.push({box, grid: getComputedStyle(box).display.indexOf("grid") >= 0, cards })
})
jobs.forEach(({box, grid, cards }) => {const nat = new Map ()
cards.forEach((c) => nat.set(c.el, c.height))
let line = 0
const grew = new Set ()
if (window.innerWidth < 810) {const tall = Math.max(...cards.map((c) => c.height))
cards.forEach((c) => {if (c.height < tall - 0.5) {c.height = tall
grew.add(c.el)
}
})
}
cards.forEach((c) => {const bottom = Math.max(c.top + c.height, line)
if (bottom - c.top > c.height + 0.5) {c.height = Math.round(bottom - c.top)
grew.add(c.el)
}
line = bottom
})
const end = Math.max(...cards.map((c) => c.top + c.height))
frames.add(box)
if (grid) {box.style.gridTemplateRows = "none"
box.style.gridAutoRows = "auto"
}
let prev = 0
cards.forEach((c) => {const add = Math.max(0, Math.round(end - c.top - c.height))
if (grid) c.el.style.height = c.height + "px"
else if (grew.has(c.el)) {c.el.style.minHeight = c.height + "px"
stretch(c.el, c.height - (nat.get(c.el) || c.height))
}
c.el.style.marginTop = prev ? -prev + "px" : ""
c.el.style.marginBottom = add ? add + "px" : ""
touched.set(c.el, grid)
prev = add
})
if (prev) box.style.marginBottom = parseFloat(getComputedStyle(box).marginBottom) - prev + "px"
})
if (window.innerWidth >= 810) return
jobs.forEach(({box, cards }) => {const els = cards.map((c) => c.el)
if (els.some((el) => el.matches(OWN_DEPTH))) return
const gap = parseFloat(getComputedStyle(box).rowGap) || 0
const d = {cards: els, tops: cards.map((c) => c.top), ranges: [], boxes: els.map(painted), seen: [] }
cards.forEach((c, i) => {if (i < cards.length - 1) d.ranges.push(Math.min(DEPTH_RANGE, Math.max(60, c.height + gap - (cards[i + 1].top - c.top))))
deepKept.set(c.el, {scale: c.el.style.getPropertyValue("scale"), origin: c.el.style.transformOrigin, filter: c.el.style.filter })
c.el.style.transformOrigin = "50% 0"
d.seen.push(-1)
})
depths.push(d)
})
}
export function useStackEnd() {useEffect(() => {const target = RenderTarget.current()
if (target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export) return
const touched = new Map ()
const frames = new Set ()
const depths = []
const heights = new Map ()
const kept = new Map ()
let width = window.innerWidth
let timer = 0
const ro =
typeof ResizeObserver === "undefined"
? null
: new ResizeObserver((list) => {if (list.some((e) => Math.abs((heights.get(e.target) || 0) - (e.target ).offsetHeight) > 1)) plan(200)
})
let texts = ""
const sign = () => {let s = ""
frames.forEach((box) => (s += (box.textContent || "").length + ","))
return s
}
const mo =
typeof MutationObserver === "undefined"
? null
: new MutationObserver(() => {if (sign() !== texts) plan(350)
})
const run = () => {if (ro) ro.disconnect()
if (mo) mo.disconnect()
heights.clear()
arrange(document, touched, frames, depths)
touched.forEach((grid, el) => {if (grid || !ro) return
heights.set(el, el.offsetHeight)
ro.observe(el)
})
const head = Array.from(document.querySelectorAll ("#main h1")).find((h) => h.offsetHeight)
if (ro && head) {heights.set(head, head.offsetHeight)
ro.observe(head)
}
texts = sign()
kept.clear()
touched.forEach((grid, el) => kept.set(el, {h: el.offsetHeight, mt: el.style.marginTop, mb: el.style.marginBottom }))
if (mo) frames.forEach((box) => mo.observe(box, {subtree: true, childList: true, characterData: true }))
deepen(depths)
guard()
}
const plan = (ms ) => {clearTimeout(timer)
timer = setTimeout(run, ms)
}
const stale = () => {if (sign() !== texts) return true
let bad = false
frames.forEach((box) => {if (!box.isConnected) bad = true
})
touched.forEach((grid, el) => {if (bad) return
const k = kept.get(el)
if (!k || !el.isConnected || el.style.marginTop !== k.mt || el.style.marginBottom !== k.mb) bad = true
else if (!grid && Math.abs(el.offsetHeight - k.h) > 1) bad = true
})
return bad
}
let last = 0
let frame = 0
let dframe = 0
const onDepth = () => {if (dframe || (!depths.length && !guards.length)) return
dframe = requestAnimationFrame(() => {dframe = 0
deepen(depths)
guard()
})
}
const onScroll = () => {if (frame || !frames.size || performance.now() - last < 150) return
frame = requestAnimationFrame(() => {frame = 0
last = performance.now()
if (stale()) {clearTimeout(timer)
run()
}
})
}
const onShow = (e ) => {if (e.persisted) plan(100)
}
const onResize = () => {if (window.innerWidth === width) return
width = window.innerWidth
plan(250)
}
plan(600)
const late = setTimeout(run, 2600)
let alive = true
const fonts = (document ).fonts
if (fonts && fonts.ready) fonts.ready.then(() => {if (alive) plan(120)
})
window.addEventListener("resize", onResize)
window.addEventListener("scroll", onScroll, {passive: true })
window.addEventListener("scroll", onDepth, {passive: true })
window.addEventListener("pageshow", onShow)
const onTranslation = () => plan(150)
window.addEventListener("site-translation", onTranslation)
const onFold = (e ) => {const card = Array.from(touched.keys()).find((c) => touched.get(c) && c.contains(e.target ))
if (!card) return
const was = card.getBoundingClientRect().top
clearTimeout(timer)
run()
const move = Math.round(card.getBoundingClientRect().top - was)
if (move) window.scrollBy({top: move, behavior: "instant" })
else window.dispatchEvent(new Event("scroll"))
}
document.addEventListener("toggle", onFold, true)
return () => {alive = false
clearTimeout(timer)
clearTimeout(late)
window.removeEventListener("resize", onResize)
window.removeEventListener("scroll", onScroll)
window.removeEventListener("scroll", onDepth)
window.removeEventListener("pageshow", onShow)
window.removeEventListener("site-translation", onTranslation)
document.removeEventListener("toggle", onFold, true)
cancelAnimationFrame(frame)
cancelAnimationFrame(dframe)
undepth(depths)
unveil()
guards.length = 0
if (ro) ro.disconnect()
if (mo) mo.disconnect()
unstretch()
touched.forEach((grid, el) => clear(el, grid))
frames.forEach((el) => {el.style.gridTemplateRows = ""
el.style.gridAutoRows = ""
el.style.marginBottom = ""
})
}
}, [])
}
