import { h as jsx } from "../react.js"
import {useEffect, } from "../react.js"
import { RenderTarget } from "../sreda.js"
const CLEAN = /[​-‍⁠﻿]/g
const norm = (s ) => String(s || "").replace(CLEAN, "").replace(/\s+/g, " ").trim()
const english = new WeakMap ()
const saved = new Map ()
let sig = ""
let on = false
function marked() {const h = document.documentElement
return h.classList.contains("translated-ltr") || h.classList.contains("translated-rtl") || !/^en/i.test(h.lang || "en")
}
function set(el , prop , value ) {let s = saved.get(el)
if (!s) {s = new Map()
saved.set(el, s)
}
if (!s.has(prop)) s.set(prop, [el.style.getPropertyValue(prop), el.style.getPropertyPriority(prop)])
el.style.setProperty(prop, value, "important")
}
function giveBack() {saved.forEach((s, el) => s.forEach(([v, p], prop) => (v ? el.style.setProperty(prop, v, p) : el.style.removeProperty(prop))))
saved.clear()
}
const parts = (h ) => [h, ...(Array.from(h.querySelectorAll("*")) )]
const shown = (sel ) => (Array.from(document.querySelectorAll(sel)) ).filter((e) => e.getClientRects().length > 0)
function lines(el ) {const cs = getComputedStyle(el)
const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2
return Math.max(1, Math.round(el.offsetHeight / lh))
}
function englishLines(h ) {const src = english.get(h)
const box = h.parentElement
if (!src || !box) return 0
const bs = getComputedStyle(box)
let w = box.clientWidth - (parseFloat(bs.paddingLeft) || 0) - (parseFloat(bs.paddingRight) || 0)
const mw = parseFloat(getComputedStyle(h).maxWidth)
if (mw > 0) w = Math.min(w, mw)
const c = src.cloneNode(true)
c.removeAttribute("id")
c.setAttribute("translate", "no")
c.setAttribute("aria-hidden", "true")
c.classList.add("notranslate")
const st = c.style
st.setProperty("position", "absolute", "important")
st.setProperty("visibility", "hidden", "important")
st.setProperty("pointer-events", "none", "important")
st.setProperty("left", "0px", "important")
st.setProperty("top", "0px", "important")
st.setProperty("margin", "0px", "important")
st.setProperty("width", Math.max(1, Math.round(w)) + "px", "important")
st.setProperty("max-width", "none", "important")
box.appendChild(c)
const n = lines(c)
c.remove()
return n
}
function apply(now ) {giveBack()
document.documentElement.classList.toggle("is-translated", now)
if (!now) return
shown("h1").forEach((h) => {const cs = getComputedStyle(h)
const fs0 = parseFloat(cs.fontSize)
const want = englishLines(h)
const all = parts(h)
if (parseFloat(cs.letterSpacing) < -0.021 * fs0) all.forEach((e) => set(e, "letter-spacing", "-0.02em"))
if (!want) return
const min = Math.min(32, fs0)
let fs = fs0
while (lines(h) > want && fs - 1 >= min) {fs -= 1
all.forEach((e) => set(e, "font-size", fs + "px"))
}
})
shown("h2").forEach((h) => {const cs = getComputedStyle(h)
if (parseFloat(cs.letterSpacing) < -0.021 * parseFloat(cs.fontSize)) parts(h).forEach((e) => set(e, "letter-spacing", "-0.02em"))
set(h, "text-wrap", "balance")
})
}
function check(force ) {const hs = Array.from(document.querySelectorAll("h1"))
const mk = marked()
hs.forEach((h) => {if (english.has(h)) return
const en = h.getAttribute("data-en")
if (en) {const c = h.cloneNode(false)
en.split(/\n/).forEach((line, i) => {if (i) c.appendChild(document.createElement("br"))
c.appendChild(document.createTextNode(line))
})
english.set(h, c)
} else if (!h.querySelector("font")) english.set(h, h.cloneNode(true) )
})
const now = mk || hs.some((h) => !!h.querySelector("font")) || hs.some((h) => {const e = english.get(h)
return !!e && norm(h.textContent) !== norm(e.textContent)
})
const wrapped = hs.some((h) => !!h.querySelector("font"))
if ((mk || wrapped) && hs.some((h) => !english.has(h) && h.getClientRects().length > 0)) fetchEnglish()
const s = (now ? "1" : "0") + "|" + window.innerWidth + "|" + location.pathname + "|" + hs.map((h) => (h.getClientRects().length ? norm(h.textContent) : "")).join("|")
if (s === sig && !force) return
sig = s
apply(now)
if (now !== on) {on = now
;(window ).__siteTranslated = now
window.dispatchEvent(new CustomEvent("site-translation", {detail: {on: now } }))
}
}
let asked = ""
function fetchEnglish() {const path = location.pathname + location.search
if (asked === path) return
asked = path
fetch(location.href, {credentials: "same-origin" })
.then((r) => (r.ok ? r.text() : ""))
.then((html) => {if (!html || asked !== path) return
const doc = new DOMParser().parseFromString(html, "text/html")
const src = Array.from(doc.querySelectorAll("h1"))
const live = Array.from(document.querySelectorAll("h1"))
if (src.length !== live.length) return
const key = (e ) => (e.parentElement ? e.parentElement.className : "") + "|" + e.className
live.forEach((h, i) => {if (english.has(h) || key(h) !== key(src[i])) return
english.set(h, document.importNode(src[i], true) )
})
check(true)
})
.catch(() => {})
}
export function isTranslated() {return on
}
export default function TranslateFit({style } ) {useEffect(() => {const rt = RenderTarget.current()
if (rt === RenderTarget.canvas || rt === RenderTarget.thumbnail || rt === RenderTarget.export) return
check(true)
const tick = setInterval(() => check(), 800)
const onResize = () => check()
const again = () => check(true)
window.addEventListener("resize", onResize)
window.addEventListener("pageshow", again)
window.addEventListener("popstate", again)
return () => {clearInterval(tick)
window.removeEventListener("resize", onResize)
window.removeEventListener("pageshow", again)
window.removeEventListener("popstate", again)
giveBack()
document.documentElement.classList.remove("is-translated")
sig = ""
}
}, [])
return jsx("div", {"aria-hidden": "true", style: {...style, pointerEvents: "none" } })
}
