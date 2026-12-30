import { h as jsx } from "../react.js"
import {useEffect, useMemo, useRef, useState, } from "../react.js"
import { RenderTarget } from "../sreda.js"
import {CornerLines } from "./CornerLines.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const TEXT = '"Geist", "Geist Placeholder", sans-serif'
const MUTED = "rgba(245, 245, 245, 0.66)"
const CARD = "rgb(15, 15, 15)"
const HAIR = "rgba(255, 255, 255, 0.08)"
const ICE = "rgb(176, 223, 230)"
const GOLD = "rgb(232, 190, 104)"
const STEP_MS = 2100
const DESK_MS = 2600
const DESK_HOLD = 15000
const SUN = [[246, 222, 160], [238, 205, 128], [251, 234, 188], [242, 213, 146]]
const ICE_RGB = [176, 223, 230]
const GOLD_RGB = [232, 190, 104]
const OFF = "rgb(42, 45, 49)"
const DIM = "rgba(245, 245, 245, 0.45)"
const EASE_D = "cubic-bezier(.3, .7, .2, 1)"
const TICKS = "linear-gradient(to right, #000 0 6px, transparent 6px 28px, #000 28px)"
const DESK_CSS = ".tl-knob::after{content:'';position:absolute;left:5px;right:5px;top:5.5px;height:2px;background:rgba(0,0,0,0.5)}.tl-desk-c .tl-knob::after{left:5.5px;right:auto;top:5px;bottom:5px;width:2px;height:auto}.tl-row:last-child{border-bottom:none!important}"
const CAPS = {fontFamily: TEXT, fontSize: 12, lineHeight: 1.3, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(245, 245, 245, 0.62)" }
const PLACES = {display: "flex", alignItems: "flex-start", gap: 10, fontFamily: TEXT, fontSize: 14, lineHeight: 1.45, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.62)" }
const DOT = {flex: "none", width: 5, height: 5, marginTop: 7, borderRadius: 5, background: "rgb(150, 232, 245)", boxShadow: "0 0 6px 1px rgba(150, 232, 245, 0.55)" }
const PILL = {appearance: "none", WebkitAppearance: "none", margin: 0, flex: "none", display: "inline-block", verticalAlign: "top", height: 28, lineHeight: "26px", maxWidth: "100%", padding: "0 12px", borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(255, 255, 255, 0.24)", background: "transparent", color: "#fff", fontFamily: FONT, fontSize: 14, letterSpacing: "-0.01em", textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", cursor: "pointer", boxSizing: "border-box" }
const PILL_CSS = ".tl-pill:focus-visible{outline:2px solid rgba(255,255,255,0.75);outline-offset:3px}.tl-pill:focus:not(:focus-visible){outline:none}"
const ROW_CSS = ".tl-row:focus:not(:focus-visible){outline:none}.tl-row:focus-visible{outline:2px solid rgba(255,255,255,0.6);outline-offset:6px;border-radius:14px}"
function parseRoles(text ) {return (text || "")
.split(/\r?\n/)
.map((l) => l.trim())
.filter(Boolean)
.map((l) => {const [name, spans] = l.split("|")
const on = (spans || "")
.split(",")
.map((s) => Number(s.trim()) - 1)
.filter((n) => n >= 0)
return {name: name.trim(), on, lead: /^\*/.test(name.trim()) }
})
.map((r) => ({...r, name: r.name.replace(/^\*\s*/, "") }))
}
function runs(on ) {const sorted = [...on].sort((a, b) => a - b)
const out = []
sorted.forEach((n) => {const last = out[out.length - 1]
if (last && last.to === n - 1) last.to = n
else out.push({from: n, to: n })
})
return out
}
function dotted(text ) {const parts = (text || "").split(" · ")
return parts.map((p, i) => (jsx("span", {key: i }, p.split(/(\S*[-–]\S*)/).map((w, k) => (k % 2 ? jsx("span", {key: k, style: {whiteSpace: "nowrap" } }, w) : w)), i < parts.length - 1 ? " · " : null)
))
}
export default function TeamLanes({label, heading, note, stages, roles, compact, headOut, plain, track, pills, desk, canvasStage, creditsLabel, credits, places, corner, scale, style } ) {const zm = scale && scale > 0 && scale < 1 ? {zoom: scale } : null
const px = (n ) => (zm ? Math.round((n / (scale )) * 100) / 100 : n)
const steps = useMemo(() => (stages || "").split("·").map((s) => s.trim()).filter(Boolean), [stages])
const lanes = useMemo(() => parseRoles(roles), [roles])
const ref = useRef (null)
const visible = useRef(false)
const [seen, setSeen] = useState(false)
const [still, setStill] = useState(true)
const [auto, setAuto] = useState(-1)
const [hover, setHover] = useState (null)
const [sel, setSel] = useState(0)
useEffect(() => {const t = RenderTarget.current(); if (desk && (t === RenderTarget.canvas || t === RenderTarget.thumbnail || t === RenderTarget.export)) setSel(Math.max(0, Math.min((canvasStage || 1) - 1, 9))) }, [desk, canvasStage])
const [rm, setRm] = useState(false)
const holdTo = useRef(0)
const [user, setUser] = useState(false)
const prow = useRef (null)
useEffect(() => {const el = prow.current
if (!el || typeof window === "undefined") return
let busy = false
const fitRow = () => {if (busy) return
busy = true
for (let f = 13; f >= 10; f -= 0.5) {el.style.setProperty("--tlf", f + "px")
el.style.setProperty("--tlp", Math.max(4, Math.round(7 * f / 13)) + "px")
if (el.scrollWidth <= el.clientWidth + 0.5) break
}
busy = false
}
fitRow()
const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitRow) : null
if (ro) ro.observe(el)
const mo = new MutationObserver(fitRow)
mo.observe(el, {childList: true, characterData: true, subtree: true })
if ((document ).fonts && (document ).fonts.ready) (document ).fonts.ready.then(fitRow)
return () => {if (ro) ro.disconnect(); mo.disconnect() }
}, [desk, pills, compact, stages])
const creditRows = useMemo(() =>
(credits || "")
.split(/\r?\n/)
.map((l) => l.trim())
.filter(Boolean)
.map((l) => {const k = l.indexOf("|")
return k < 0 ? {head: "", text: l } : {head: l.slice(0, k).trim(), text: l.slice(k + 1).trim() }
}),
[credits]
)
useEffect(() => {if (!pills || typeof window === "undefined" || !window.matchMedia) return
const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
const sync = () => setRm(mq.matches)
sync()
if (mq.addEventListener) mq.addEventListener("change", sync)
else mq.addListener(sync)
return () => {if (mq.removeEventListener) mq.removeEventListener("change", sync)
else mq.removeListener(sync)
}
}, [pills])
useEffect(() => {const el = ref.current
const target = RenderTarget.current()
const frozen = target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export
const calm = false
if (!el || frozen || calm || typeof IntersectionObserver === "undefined") {setSeen(true)
return
}
setStill(false)
const io = new IntersectionObserver((entries) => {const e = entries[entries.length - 1]
if (!e) return
const on = pills ? e.isIntersecting && (e.intersectionRatio >= 0.4 || e.intersectionRect.height >= window.innerHeight * 0.5) : entries.some((x) => x.isIntersecting)
visible.current = on
if (on) setSeen(true)
},
{threshold: pills ? [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1] : 0.25 }
)
io.observe(el)
return () => io.disconnect()
}, [])
useEffect(() => {if (!seen || still || pills) return
let i = -1
const id = setInterval(() => {if (!visible.current || document.hidden) return
i = (i + 1) % (steps.length + 1)
setAuto(i === steps.length ? -1 : i)
}, STEP_MS)
return () => clearInterval(id)
}, [seen, still, steps.length, pills])
useEffect(() => {if (!seen || still || !pills || (user && !desk) || (desk && rm)) return
const id = setInterval(() => {if (!visible.current || document.hidden) return
if (desk && Date.now() < holdTo.current) return
setSel((s) => (s + 1) % Math.max(1, steps.length))
}, desk ? DESK_MS : STEP_MS)
return () => clearInterval(id)
}, [seen, still, pills, user, steps.length, desk, rm])
const shown = pills ? sel : hover !== null ? hover : auto
const pick = (i ) => {setSel(i)
if (desk) holdTo.current = Date.now() + DESK_HOLD
else setUser(true)
}
const deskOn = !!(desk && pills)
const lit = (l ) => seen && (l.lead || l.on.includes(sel))
const toneOf = (l ) => {if (l.lead) return GOLD_RGB; if (sel !== steps.length - 1) return ICE_RGB; let h = 0; for (const ch of l.name || "") h += ch.charCodeAt(0); return SUN[h % SUN.length] }
const tone = (l ) => "rgb(" + toneOf(l).join(", ") + ")"
const glow = (l , a ) => "rgba(" + toneOf(l).join(", ") + ", " + a + ")"
const led = (l ) => (jsx("i", {"aria-hidden": "true", style: {display: "block", flex: "none", width: 6, height: 6, borderRadius: 6, background: lit(l) ? tone(l) : OFF, boxShadow: lit(l) ? "0 0 10px " + glow(l, 0.75) : "none", transition: tr("background .45s ease, box-shadow .45s ease") } })
)
const deskPill = (s , i , small ) => (jsx("button", {key: s, type: "button", className: "tl-pill", "aria-pressed": sel === i, onFocus: () => pick(i), onClick: () => pick(i), style: {...PILL, height: small ? 28 : 32, lineHeight: small ? "26px" : "30px", padding: small ? "0 var(--tlp, 7px)" : "0 15px", fontSize: small ? "var(--tlf, 13px)" : 15, fontWeight: 500, borderColor: sel === i ? GOLD : "rgba(255, 255, 255, 0.26)", boxShadow: sel === i ? "0 0 0 4px rgba(232, 190, 104, 0.09)" : "none", transition: tr("border-color .35s ease, box-shadow .35s ease") } }, s)
)
const strip = (l ) => {const on = lit(l)
const col = tone(l)
return (jsx("div", {key: l.name, style: {flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center" } }, led(l), jsx("div", {"aria-hidden": "true", style: {position: "relative", width: 34, height: 128, margin: "14px 0 16px" } }, jsx("span", {style: {position: "absolute", inset: 0, background: "repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.13) 0 1px, transparent 1px 16px)", WebkitMaskImage: TICKS, maskImage: TICKS } }), jsx("span", {style: {position: "absolute", left: 16, top: 0, bottom: 0, width: 2, borderRadius: 1, background: OFF } }), jsx("span", {style: {position: "absolute", left: 16, bottom: 0, width: 2, borderRadius: 1, background: col, opacity: l.lead ? 1 : 0.75, height: on ? "100%" : "0%", transition: tr("height .8s " + EASE_D + ", background .6s ease") } }), jsx("span", {className: "tl-knob", style: {position: "absolute", left: 3, width: 28, height: 13, borderRadius: 3, bottom: on ? "calc(100% - 13px)" : 0, background: on ? col : "rgb(59, 62, 67)", boxShadow: on ? "0 0 14px " + glow(l, 0.28) : "none", transition: tr("bottom .8s " + EASE_D + ", background .45s ease, box-shadow .45s ease") } })), jsx("span", {style: {fontFamily: TEXT, fontSize: px(14), lineHeight: 1.3, letterSpacing: "0em", textAlign: "center", padding: "0 8px", color: on ? "#f2f2f2" : DIM, transition: tr("color .45s ease") } }, l.name))
)
}
const row = (l ) => {const on = lit(l)
const col = tone(l)
return (jsx("div", {key: l.name, className: "tl-row", style: {display: "flex", alignItems: "center", gap: 12, minHeight: 40, borderBottom: "1px solid " + HAIR } }, jsx("span", {style: {flex: 1, minWidth: 0, fontFamily: TEXT, fontSize: 16, lineHeight: 1.25, letterSpacing: "0em", padding: "6px 0", color: on ? "#f2f2f2" : DIM, transition: tr("color .45s ease") } }, l.name), led(l), jsx("div", {"aria-hidden": "true", style: {position: "relative", flex: "none", width: 84, height: 24 } }, jsx("span", {style: {position: "absolute", left: 0, right: 0, top: 11, height: 2, borderRadius: 1, background: OFF } }), jsx("span", {style: {position: "absolute", left: 0, top: 11, height: 2, borderRadius: 1, background: col, opacity: l.lead ? 1 : 0.75, width: on ? "100%" : "0%", transition: tr("width .8s " + EASE_D) } }), jsx("span", {className: "tl-knob", style: {position: "absolute", top: 1, width: 13, height: 22, borderRadius: 3, left: on ? "calc(100% - 13px)" : 0, background: on ? col : "rgb(59, 62, 67)", boxShadow: on ? "0 0 14px " + glow(l, 0.28) : "none", transition: tr("left .8s " + EASE_D + ", background .45s ease, box-shadow .45s ease") } })))
)
}
const leads = lanes.filter((l) => l.lead)
const crew = lanes.filter((l) => !l.lead)
const tr = (t ) => (pills && rm ? "none" : t)
const sw = pills ? ".25s" : ".35s"
const root = {...style, ...zm, width: "100%", borderRadius: 8, background: CARD, color: "#fff", fontFamily: FONT, letterSpacing: "-0.01em", overflow: "hidden" }
const n = Math.max(1, steps.length)
if (plain) {const GEIST = '"Geist", "Geist Placeholder", sans-serif'
const body = {maxWidth: 720, fontFamily: GEIST, fontSize: compact ? 16 : 18, lineHeight: 1.5, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.72)" }
return (jsx("div", {ref: ref, style: {...style, ...zm, width: "100%", color: "#fff", fontFamily: FONT, letterSpacing: "-0.01em", display: "grid", gridTemplateColumns: compact ? "minmax(0, 1fr)" : "1fr 3fr", columnGap: 24, rowGap: 16, borderTop: "1px solid rgba(255, 255, 255, 0.14)", paddingTop: compact ? 28 : 36 } }, jsx("div", {style: {fontFamily: GEIST, fontSize: compact ? 14 : 16, lineHeight: 1.4, color: "rgba(245, 245, 245, 0.56)", paddingTop: compact ? 0 : 8 } }, label), jsx("div", null, jsx("div", {style: {maxWidth: 820, fontSize: compact ? 28 : 38, lineHeight: 1.12, fontWeight: 400, letterSpacing: "-0.03em" } }, heading), jsx("div", {style: {...body, marginTop: compact ? 18 : 22 } }, note), track ? jsx("div", {style: {...body, marginTop: 12 } }, track) : null))
)
}
if (compact) {const ease = "cubic-bezier(0.22, 1, 0.36, 1)"
const credC =
creditRows.length || places ? (jsx("div", {style: {marginTop: 30, paddingTop: 24, borderTop: "1px solid " + HAIR } }, creditsLabel ? jsx("div", {style: {marginBottom: 18, fontFamily: TEXT, fontSize: 14, lineHeight: 1.45, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.62)" } }, creditsLabel) : null, creditRows.map((c) => (jsx("div", {key: c.head + c.text, style: {marginBottom: 16 } }, c.head ? jsx("div", {style: CAPS }, c.head) : null, jsx("div", {style: {marginTop: 6, fontFamily: TEXT, fontSize: 16, lineHeight: 1.5, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.68)" } }, dotted(c.text)))
)), places ? (jsx("div", {style: {...PLACES, marginTop: 20 } }, jsx("span", {style: DOT }), jsx("span", null, dotted(places)))
) : null)
) : null
const listL = (jsx("div", {style: {padding: "28px 24px 30px" } }, pills ? jsx("style", {dangerouslySetInnerHTML: {__html: ROW_CSS } }) : null, lanes.filter((l) => l.lead && l.on.length >= steps.length).map((l) => (jsx("div", {key: l.name, style: {marginBottom: 22, fontSize: 15, lineHeight: 1.4, color: GOLD } }, l.name, ": at every step")
)), steps.map((s, i) => {const on = shown === i
const onC = on
const last = i === steps.length - 1
const who = lanes.filter((l) => l.on.includes(i) && !(l.lead && l.on.length >= steps.length))
return (jsx("div", {key: s, ...(pills ? {role: "button", tabIndex: 0, "aria-pressed": on, className: "tl-row", onClick: () => pick(i), onKeyDown: (ev ) => {if (ev.key === "Enter" || ev.key === " ") {ev.preventDefault(); pick(i) } } } : {}), style: {display: "grid", gridTemplateColumns: "30px 1fr", columnGap: 16, cursor: pills ? "pointer" : undefined, WebkitTapHighlightColor: "transparent", opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(12px)", transition: "opacity .7s ease " + i * 0.08 + "s, transform .7s " + ease + " " + i * 0.08 + "s" } }, jsx("div", {style: {position: "relative", display: "flex", justifyContent: "center" } }, last ? null : jsx("span", {style: {position: "absolute", top: 34, bottom: 4, left: "50%", width: 1, background: "rgba(255, 255, 255, 0.12)" } }), jsx("span", {style: {width: 30, height: 30, borderRadius: 100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontVariantNumeric: "tabular-nums", color: onC ? "rgb(14, 14, 22)" : "rgba(245, 245, 245, 0.86)", background: onC ? GOLD : "rgba(255, 255, 255, 0.04)", boxShadow: onC ? "none" : "inset 0 0 0 1px rgba(255, 255, 255, 0.16)", transition: pills ? tr("background .3s ease, color .3s ease, box-shadow .3s ease") : "background .4s ease, color .4s ease" } }, i + 1)), jsx("div", {style: {paddingTop: pills ? 0 : 3, paddingBottom: last ? 0 : 24 } }, pills ? (jsx("span", {style: {...PILL, height: 30, lineHeight: "28px", padding: "0 13px", fontSize: 16, fontWeight: 500, cursor: "pointer", borderColor: on ? GOLD : "rgba(255, 255, 255, 0.24)", transition: tr("border-color .3s ease") } }, s)
) : (jsx("div", {style: {fontSize: 19, lineHeight: 1.25, fontWeight: 500, letterSpacing: "-0.02em", color: on ? GOLD : "#fff", transition: "color .4s ease" } }, s)
), jsx("div", {style: {marginTop: 6, fontSize: 15, lineHeight: 1.5, color: pills ? (on ? "#fff" : "rgba(245, 245, 245, 0.5)") : "rgba(245, 245, 245, 0.68)", transition: pills ? tr("color .3s ease") : undefined } }, who.map((l, k) => (jsx("span", {key: l.name }, k ? jsx("span", {style: {color: "rgba(245, 245, 245, 0.32)" } }, " · ") : null, jsx("span", {style: {color: l.lead ? GOLD : undefined } }, l.name))
)))))
)
}), credC)
)
const list = deskOn ? (jsx("div", {className: "tl-desk-c", style: {padding: "24px 18px 26px" } }, jsx("style", {dangerouslySetInnerHTML: {__html: PILL_CSS + DESK_CSS } }), jsx("div", {ref: prow, style: {display: "flex", flexWrap: "nowrap", justifyContent: "space-between", gap: 4 } }, steps.map((st, i) => deskPill(st, i, true))), jsx("div", {style: {marginTop: 20 } }, [...leads, ...crew].map(row)), credC)
) : listL
if (headOut) {const GEIST = '"Geist", "Geist Placeholder", sans-serif'
return (jsx("div", {ref: ref, style: {...style, ...zm, width: "100%", color: "#fff", fontFamily: FONT, letterSpacing: "-0.01em" } }, jsx("div", {style: {paddingBottom: 40 } }, jsx("div", {style: {fontFamily: GEIST, fontSize: 14, lineHeight: 1.4, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.62)" } }, label), jsx("div", {style: {marginTop: 16, fontSize: 30, lineHeight: 1.12, fontWeight: 400, letterSpacing: "-0.03em" } }, heading), jsx("div", {style: {marginTop: 24, fontFamily: GEIST, fontSize: 16, lineHeight: 1.5, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.72)" } }, note)), jsx("div", {style: {borderRadius: 8, background: "rgb(20, 21, 26)", boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.09)", overflow: "hidden" } }, list))
)
}
return (jsx("div", {ref: ref, style: {...root, borderRadius: 8, background: "rgb(20, 21, 26)", boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.09)" } }, jsx("div", {style: {padding: "28px 24px 4px", position: "relative", isolation: "isolate" } }, corner ? jsx(CornerLines, {style: {zIndex: -1, width: "min(16%, 128px)" } }) : null, jsx("div", {style: {fontFamily: TEXT, fontSize: 14, lineHeight: 1.45, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.62)" } }, label), jsx("div", {style: {marginTop: 12, fontSize: 36, lineHeight: 1.12, fontWeight: 400, letterSpacing: "-0.03em" } }, heading), jsx("div", {style: {marginTop: 14, fontFamily: TEXT, fontSize: 16, lineHeight: 1.5, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.72)" } }, note)), list)
)
}
const grid = "minmax(232px, 1.5fr) repeat(" + n + ", minmax(0, 1fr))"
const credD =
creditRows.length || places ? (jsx("div", {style: {padding: "0 32px 34px" } }, jsx("div", {style: {display: "grid", gridTemplateColumns: grid, borderTop: "1px solid " + HAIR, paddingTop: 32 } }, jsx("div", {style: {paddingRight: 24, fontFamily: TEXT, fontSize: px(14), lineHeight: 1.45, letterSpacing: "0em", color: MUTED } }, creditsLabel), jsx("div", {style: {gridColumn: "2 / -1", paddingLeft: 8 } }, jsx("div", {style: {display: "grid", gridTemplateColumns: "repeat(" + Math.max(1, creditRows.length) + ", minmax(0, 1fr))", columnGap: 32 } }, creditRows.map((c) => (jsx("div", {key: c.head + c.text }, c.head ? jsx("div", {style: {...CAPS, fontSize: px(12) } }, c.head) : null, jsx("div", {style: {marginTop: 8, fontFamily: TEXT, fontSize: px(14), lineHeight: 1.45, letterSpacing: "0em", color: MUTED } }, dotted(c.text)))
))), places ? (jsx("div", {style: {...PLACES, fontSize: px(14), marginTop: 26 } }, jsx("span", {style: DOT }), jsx("span", null, dotted(places)))
) : null)))
) : null
return (jsx("div", {ref: ref, style: root }, pills ? jsx("style", {dangerouslySetInnerHTML: {__html: PILL_CSS } }) : null, jsx("div", {style: {display: "grid", gridTemplateColumns: "1fr 3fr", columnGap: 24, padding: "32px 32px 30px", position: "relative", isolation: "isolate" } }, corner ? jsx(CornerLines, {style: {zIndex: -1, width: "min(22%, calc(75% - 710px))" } }) : null, jsx("div", {style: {fontFamily: TEXT, fontSize: px(14), lineHeight: 1.45, letterSpacing: "0em", color: MUTED, paddingTop: 12 } }, label), jsx("div", null, jsx("div", {style: {fontSize: px(40), lineHeight: 1.12, fontWeight: 400, letterSpacing: "-0.03em" } }, heading), jsx("div", {style: {marginTop: 14, maxWidth: px(700), fontFamily: TEXT, fontSize: px(17), lineHeight: 1.5, letterSpacing: "0em", color: "rgba(245, 245, 245, 0.72)" } }, note))), deskOn ? (jsx("div", {style: {padding: "8px 32px 32px" } }, jsx("style", {dangerouslySetInnerHTML: {__html: DESK_CSS } }), jsx("div", {style: {display: "grid", gridTemplateColumns: "1fr 3fr", columnGap: 24 } }, jsx("div"), jsx("div", {style: {display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 22px" } }, steps.map((st, i) => [deskPill(st, i, false), i < steps.length - 1 ? jsx("span", {key: "a" + i, "aria-hidden": "true", style: {fontSize: 15, color: "rgba(245, 245, 245, 0.34)" } }, "→") : null]))), jsx("div", {style: {display: "flex", alignItems: "flex-start", marginTop: 30, paddingTop: 26, borderTop: "1px solid " + HAIR } }, leads.map(strip), leads.length ? jsx("div", {style: {width: 1, alignSelf: "stretch", background: HAIR, margin: "0 6px" } }) : null, crew.map(strip)))
) : (jsx("div", {style: {padding: "0 32px 28px" }, onMouseLeave: () => setHover(null) }, jsx("div", {style: {display: "grid", gridTemplateColumns: grid } }, jsx("div"), steps.map((s, i) =>
pills ? (jsx("div", {key: s, style: {display: "flex", alignItems: "center", minWidth: 0, padding: "0 0 12px" } }, jsx("button", {type: "button", className: "tl-pill", "aria-pressed": sel === i, onMouseEnter: () => pick(i), onFocus: () => pick(i), onClick: () => pick(i), style: {...PILL, borderColor: sel === i ? GOLD : "rgba(255, 255, 255, 0.24)", transition: tr("border-color .25s ease") } }, s), i < steps.length - 1 ? (jsx("span", {"aria-hidden": "true", style: {flex: 1, minWidth: 0, textAlign: "center", fontSize: 13, color: "rgba(245, 245, 245, 0.34)" } }, "→")
) : null)
) : (jsx("div", {key: s, onMouseEnter: () => setHover(i), style: {padding: "0 8px 12px", fontSize: 15, color: shown === i ? GOLD : MUTED, transition: "color .35s ease", cursor: "default" } }, s)
)
)), lanes.map((l, r) => {const active = shown >= 0 && l.on.includes(shown)
return (jsx("div", {key: l.name, style: {position: "relative", display: "grid", gridTemplateColumns: grid, alignItems: "center", minHeight: 34, borderTop: "1px solid " + HAIR } }, jsx("div", {style: {fontSize: 15, lineHeight: 1.2, color: active || (shown < 0 && l.lead) ? "#fff" : pills ? "rgba(245, 245, 245, 0.5)" : "rgba(245, 245, 245, 0.72)", transition: tr("color " + sw + " ease"), padding: "6px 12px 6px 0" } }, l.name), steps.map((_, i) => (jsx("div", {key: i, onMouseEnter: pills ? undefined : () => setHover(i), style: {height: "100%", background: shown === i ? "rgba(176, 223, 230, 0.05)" : "transparent", transition: tr("background " + sw + " ease") } })
)), jsx("div", {style: {position: "absolute", inset: 0, display: "grid", gridTemplateColumns: grid, alignItems: "center", pointerEvents: "none" } }, runs(l.on).map((run) => {const hit = shown >= run.from && shown <= run.to
return (jsx("div", {key: run.from, style: {gridColumn: run.from + 2 + " / " + (run.to + 3),
gridRow: 1,
margin: "0 8px",
height: l.lead ? 8 : 6,
borderRadius: 8,
background: l.lead ? "linear-gradient(90deg, rgb(232, 190, 104), rgb(246, 222, 160) 70%, #fff)" : ICE,
opacity: !seen ? 0 : l.lead ? 1 : hit ? 0.95 : shown < 0 ? 0.55 : 0.3,
transformOrigin: "left center",
transform: seen ? "scaleX(1)" : "scaleX(0)",
transition: (pills && rm ? "opacity 0s" : pills ? "opacity .25s ease" : "opacity .4s ease") + ", transform 1s cubic-bezier(.2, .7, .2, 1) " + (0.15 + r * 0.07 + run.from * 0.05) + "s",
} })
)
})))
)
}))
), credD)
)
}
TeamLanes.defaultProps = {label: "Who is at the table",
heading: "Every project is staffed around its question.",
note: "I lead the geology and the decision. Specialists join at the stage where they change the answer. Partners are selected for each project.",
stages: "Question · Data · Model · Decision · Next data",
roles: "* Project lead | 1,2,3,4,5\nYour subsurface team | 1,2,4\nGeologists and geophysicists | 2,3\nLaboratories | 2\nData and AI engineers | 2,3\nResearch groups and institutes | 3\nData processing and geophysical inversion | 3,5\nEconomists | 4\nLicensed operators, drillers | 5",
compact: false,
headOut: false,
plain: false,
track: "",
pills: false,
desk: false,
canvasStage: 1,
scale: 1,
creditsLabel: "",
credits: "",
places: "",
corner: false,
}
