import { h as jsx } from "../react.js"
import {useEffect, useRef, } from "../react.js"
import { RenderTarget } from "../sreda.js"
export default function CardClip({src, startAt, loop, holdBefore, ahead, fadeIn, style } ) {const at = Math.min(1, Math.max(0.1, startAt || 0.5))
const round = loop !== false
const hold = !round && Number(holdBefore) > 0 ? Number(holdBefore) : 0
const lead = ahead === undefined || ahead === null || !(Number(ahead) >= 0) ? 300 : Number(ahead)
const soft = fadeIn === true
const ref = useRef (null)
useEffect(() => {const video = ref.current
const target = RenderTarget.current()
const frozen = target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export
if (!video || !src || frozen || typeof IntersectionObserver === "undefined") return
video.muted = true
video.loop = round && !hold
let inView = false
let held = false
let dip = 0
const shown = () => (soft && video.readyState < 2 ? "0" : "1")
const onFirst = () => {video.style.opacity = "1"
}
if (soft) {video.style.opacity = shown()
video.addEventListener("loadeddata", onFirst)
}
const load = () => {if (video.getAttribute("src")) return
video.preload = "auto"
video.src = src
}
const play = () => {if (!inView || video.ended || held || !video.paused) return
const played = video.play()
if (played) played.catch(() => {})
}
video.addEventListener("canplay", play)
const onEnded = () => {if (!round) return
video.style.opacity = "0"
clearTimeout(dip)
dip = setTimeout(() => {try {video.currentTime = 0
} catch (e) {}
video.style.opacity = "1"
if (inView) {const again = video.play()
if (again) again.catch(() => {})
}
}, 480)
}
video.addEventListener("ended", onEnded)
const onTime = () => {if (!hold || held || !(video.duration > 0)) return
if (video.currentTime >= video.duration - hold) {if (round) {try {video.currentTime = 0
} catch (e) {}
return
}
held = true
video.pause()
}
}
video.addEventListener("timeupdate", onTime)
const near = new IntersectionObserver((entries) => {if (!entries.some((e) => e.isIntersecting)) return
near.disconnect()
load()
},
{rootMargin: lead + "px 0px" }
)
const seen = new IntersectionObserver((entries) => {const e = entries[entries.length - 1]
if (e.intersectionRatio >= at) {inView = true
load()
play()
} else if (!e.isIntersecting) {inView = false
held = false
clearTimeout(dip)
video.style.opacity = shown()
video.pause()
if (video.readyState > 0) video.currentTime = 0
}
},
{threshold: [0, at] }
)
near.observe(video)
seen.observe(video)
return () => {near.disconnect()
seen.disconnect()
clearTimeout(dip)
video.removeEventListener("canplay", play)
video.removeEventListener("ended", onEnded)
video.removeEventListener("timeupdate", onTime)
video.removeEventListener("loadeddata", onFirst)
}
}, [src, at, round, hold, lead, soft])
if (!src) return jsx("div", {style: style })
return jsx("video", {ref: ref, muted: true, playsInline: true, preload: "none", disablePictureInPicture: true, "aria-hidden": "true", style: {...style, display: "block", width: "100%", height: "100%", objectFit: "cover", background: "transparent", transition: "opacity 0.5s ease" } })
}
CardClip.defaultProps = {src: "", startAt: 0.5, loop: true, holdBefore: 0, ahead: 300, fadeIn: false }
