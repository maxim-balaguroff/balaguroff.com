import { h as jsx } from "../react.js"
import {useEffect, useRef, } from "../react.js"
import { RenderTarget } from "../sreda.js"
function runClip(video , o ) {let stopped = false
let inView = false
let near = false
let pageReady = false
let started = false
let lastB = 0
let lastGrow = 0
let timer = 0
let idle = 0
const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now())
const length = () => (video.duration > 0 && isFinite(video.duration) ? video.duration : 0)
const bufferedTo = () => {const b = video.buffered
const t = video.currentTime
for (let i = 0; i < b.length; i++) if (b.start(i) <= t + 0.25 && b.end(i) >= t) return b.end(i)
return 0
}
const pick = () => {if (!o.light) return o.src
if (!o.src) return o.light
const c = (navigator ).connection
const slow = !!c && (c.saveData || /^(slow-2g|2g|3g)$/.test(c.effectiveType || ""))
const px = video.clientWidth * (window.devicePixelRatio || 1)
return slow || px <= o.lightUpTo ? o.light : o.src
}
const show = () => {video.style.opacity = "1"
}
const play = () => {if (stopped || !started || !inView || !video.paused) return
const p = video.play()
if (p && p.catch) p.catch(() => {})
}
const go = () => {if (started || stopped) return
started = true
clearInterval(timer)
play()
}
const enough = () => {const d = length()
return d > 0 && bufferedTo() >= d - 0.25
}
const check = () => {if (stopped || started) return
const b = bufferedTo()
if (b > lastB + 0.05) {lastB = b
lastGrow = now()
}
const still = video.readyState >= 1 && now() - lastGrow > 2500
if (enough() || still) go()
}
const load = () => {if (stopped || !near || !pageReady || video.getAttribute("src")) return
const file = pick()
if (!file) return
lastGrow = now()
video.preload = "auto"
video.src = file
timer = setInterval(check, 300)
}
const onPlaying = () => {if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(() => show())
else setTimeout(show, 120)
}
const onSuspend = () => {if (!started && video.readyState >= 1 && bufferedTo() > 0) go()
}
const onPageReady = () => {idle = setTimeout(() => {pageReady = true
load()
}, 250)
}
video.muted = true
video.addEventListener("playing", onPlaying)
video.addEventListener("suspend", onSuspend)
video.addEventListener("progress", check)
if (document.readyState === "complete") onPageReady()
else window.addEventListener("load", onPageReady, {once: true })
const ioNear = new IntersectionObserver((entries) => {if (!entries.some((e) => e.isIntersecting)) return
ioNear.disconnect()
near = true
load()
},
{rootMargin: "400px 0px" }
)
const ioSeen = new IntersectionObserver((entries) => {const e = entries[entries.length - 1]
inView = e.isIntersecting
if (inView) play()
else if (!video.paused) video.pause()
},
{threshold: 0.1 }
)
ioNear.observe(video)
ioSeen.observe(video)
return () => {stopped = true
clearInterval(timer)
clearTimeout(idle)
ioNear.disconnect()
ioSeen.disconnect()
window.removeEventListener("load", onPageReady)
video.removeEventListener("playing", onPlaying)
video.removeEventListener("suspend", onSuspend)
video.removeEventListener("progress", check)
try {video.pause()
} catch (e) {}
}
}
export default function LoopClip(props ) {const {src, light, poster, style } = props
const lightUpTo = props.lightUpTo > 0 ? props.lightUpTo : 1300
const fade = props.fade >= 0 ? props.fade : 0.6
const position = props.position || "50% 50%"
const ref = useRef (null)
const target = RenderTarget.current()
const frozen = target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export
useEffect(() => {const video = ref.current
if (!video || frozen || (!src && !light) || typeof IntersectionObserver === "undefined") return
return runClip(video, {src, light, lightUpTo })
}, [src, light, lightUpTo, frozen])
const fill = {position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "block", objectFit: "cover", objectPosition: position }
return (jsx("div", {style: {...style, position: "relative", overflow: "hidden", borderRadius: "inherit" } }, poster ? jsx("img", {src: poster, alt: "", decoding: "async", style: fill }) : null, frozen ? (src || light ? jsx("video", {src: src || light, muted: true, playsInline: true, preload: "metadata", "aria-hidden": "true", style: {...fill, background: "transparent" } }) : null
) : (jsx("video", {ref: ref, muted: true, loop: true, playsInline: true, preload: "none", disablePictureInPicture: true, "aria-hidden": "true", tabIndex: -1, style: {...fill, background: "transparent", opacity: 0, transition: "opacity " + fade + "s ease" } })
))
)
}
LoopClip.defaultProps = {src: "", light: "", lightUpTo: 1300, poster: "", fade: 0.6, position: "50% 50%" }
