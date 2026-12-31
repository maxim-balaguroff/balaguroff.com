import { h as jsx } from "../react.js"
import {useEffect, useRef, useState } from "../react.js"
const PREF = "balaguroff-video-sound"
const MUSIC = "__balaguroffLinePlayer"
const ALBUM = "__balaguroffSignal"
const EV = "balaguroff-video-play"
const wantSound = () => {try {return window.localStorage.getItem(PREF) !== "off"
} catch (e) {return true
}
}
const keep = (on ) => {try {window.localStorage.setItem(PREF, on ? "on" : "off")
} catch (e) {}
}
const siteMusic = () => {try {const s = (window )[MUSIC]
return s && s.a ? s.a : null
} catch (e) {return null
}
}
const album = () => {try {const s = (window )[ALBUM]
return s && s.state && typeof s.pause === "function" ? s : null
} catch (e) {return null
}
}
const hold = {kind: "", by: null }
const hush = (v ) => {if (hold.kind) {hold.by = v
return
}
const s = album()
if (s && s.state.playing) {try {s.pause()
} catch (e) {}
hold.kind = "album"
hold.by = v
return
}
const a = siteMusic()
if (a && !a.paused) {try {a.pause()
} catch (e) {}
hold.kind = "line"
hold.by = v
}
}
const back = (v ) => {if (!hold.kind || hold.by !== v) return
const was = hold.kind
hold.kind = ""
hold.by = null
if (was === "album") {const s = album()
if (s && !s.state.playing)
try {s.play()
} catch (e) {}
return
}
const a = siteMusic()
if (a && a.paused) a.play().catch(() => {})
}
const FADE = 400
function ramp(v , to , ms , done ) {const w = v
if (w.__svr) cancelAnimationFrame(w.__svr)
if (w.__svt) clearTimeout(w.__svt)
const from = v.volume
const t0 = performance.now()
let over = false
const end = () => {if (over) return
over = true
if (w.__svr) cancelAnimationFrame(w.__svr)
clearTimeout(w.__svt)
try {v.volume = to
} catch (e) {}
if (done) done()
}
const step = (t ) => {const k = Math.min(1, (t - t0) / ms)
const e = k * k * (3 - 2 * k)
try {v.volume = Math.max(0, Math.min(1, from + (to - from) * e))
} catch (er) {}
if (k < 1) w.__svr = requestAnimationFrame(step)
else end()
}
w.__svr = requestAnimationFrame(step)
w.__svt = setTimeout(end, ms + 120)
}
const GOLD = "rgb(232,190,104)"
const CSS =
".svw{position:relative;width:100%;height:100%}" +
".svm{position:absolute;top:12px;right:12px;z-index:3;box-sizing:border-box;width:40px;height:40px;margin:0;padding:0;display:flex;align-items:center;justify-content:center;" +
"border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(10,11,14,.5);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);" +
"color:rgba(255,255,255,.86);cursor:pointer;appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;" +
"transition:color .25s ease,border-color .25s ease,background-color .25s ease,box-shadow .25s ease;animation:svmi .5s ease both}" +
".svm:hover,.svm:focus-visible{color:GOLD;border-color:rgba(232,190,104,.6);background:rgba(10,11,14,.7);outline:none}" +
".svm svg{display:block}" +
".svm.ask{color:GOLD;border-color:rgba(232,190,104,.85);animation:svmi .5s ease both,svmp 2.2s ease-in-out .5s 3}" +
"@keyframes svmi{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}" +
"@keyframes svmp{50%{box-shadow:0 0 0 7px rgba(232,190,104,.14)}}" +
"@media (prefers-reduced-motion: reduce){.svm,.svm.ask{animation:none}}" +
"@media (pointer: coarse){.svm{width:44px;height:44px}}" +
".pv-vd .svm{right:auto;left:12px}"
const On = () => (jsx("svg", {width: "18", height: "18", viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }, jsx("path", {d: "M11 5 6.5 9H3.5v6h3L11 19z" }), jsx("path", {d: "M15.5 9.2a4 4 0 0 1 0 5.6" }), jsx("path", {d: "M18.3 6.5a8 8 0 0 1 0 11" }))
)
const Off = () => (jsx("svg", {width: "18", height: "18", viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }, jsx("path", {d: "M11 5 6.5 9H3.5v6h3L11 19z" }), jsx("path", {d: "M16 9.5l5 5M21 9.5l-5 5" }))
)
export function SoundVideo({src, poster } ) {const ref = useRef (null)
const [muted, setMuted] = useState(false)
const [ask, setAsk] = useState(false)
useEffect(() => {const v = ref.current
if (!v) return
const onPlay = () => {if (!v.muted) hush(v)
window.dispatchEvent(new CustomEvent(EV, {detail: v }))
}
const onStop = () => back(v)
const onVolume = () => {setMuted(v.muted)
if (!v.muted) setAsk(false)
if (!v.paused) v.muted ? back(v) : hush(v)
}
const onOther = (e ) => {if ((e ).detail !== v && !v.paused) v.pause()
}
v.addEventListener("play", onPlay)
v.addEventListener("pause", onStop)
v.addEventListener("ended", onStop)
v.addEventListener("volumechange", onVolume)
window.addEventListener(EV, onOther)
const sound = wantSound()
v.muted = !sound
setMuted(!sound)
if (sound)
try {v.volume = 0
} catch (e) {}
const p = v.play()
const rise = () => {if (sound && !v.muted) ramp(v, 1, FADE)
}
if (p && typeof p.then === "function")
p.then(rise, () => {v.muted = true
try {v.volume = 1
} catch (e) {}
setMuted(true)
if (sound) setAsk(true)
v.play().catch(() => {})
})
else rise()
return () => {v.removeEventListener("play", onPlay)
v.removeEventListener("pause", onStop)
v.removeEventListener("ended", onStop)
v.removeEventListener("volumechange", onVolume)
window.removeEventListener(EV, onOther)
const w = v
if (w.__svr) cancelAnimationFrame(w.__svr)
if (w.__svt) clearTimeout(w.__svt)
try {v.pause()
} catch (e) {}
back(v)
}
}, [src])
const toggle = () => {const v = ref.current
if (!v) return
const off = !muted
keep(!off)
setMuted(off)
setAsk(false)
if (off) {ramp(v, 0, FADE * 0.9, () => {v.muted = true
try {v.volume = 1
} catch (e) {}
})
} else {if (v.muted) {try {v.volume = 0
} catch (e) {}
v.muted = false
}
ramp(v, 1, FADE)
if (v.paused) v.play().catch(() => {})
}
}
const label = muted ? "Turn the sound on" : "Mute the video"
return (jsx("div", {className: "svw" }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS.split("GOLD").join(GOLD) } }), jsx("video", {ref: ref, src: src, poster: poster || undefined, controls: true, playsInline: true, preload: "auto" }), jsx("button", {type: "button", className: "svm" + (ask ? " ask" : ""), onClick: toggle, "aria-pressed": muted, "aria-label": label, title: label }, muted ? jsx(Off) : jsx(On)))
)
}
