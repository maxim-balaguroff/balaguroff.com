import { h as jsx } from "../react.js"
import {useEffect, useRef, useState } from "../react.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const NAMES = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const CSS = `
.cclip{container-type:inline-size;width:100%;box-sizing:border-box;padding-top:24px;font-family:${FONT};color:#fff;font-weight:400;--s3:24px;--s5:17px}
@media (max-width:1199.98px){.cclip{--s3:22px;--s5:16px}}
@media (max-width:809.98px){.cclip{--s3:20px}}
.cclip *{box-sizing:border-box}
.cclip .card{background:rgb(15,15,15);border-radius:8px;padding:32px;overflow:hidden}
.cclip .head,.cclip .body{display:grid;grid-template-columns:1fr 3fr;column-gap:24px}
.cclip .lb{font-size:14px;line-height:1.45;color:rgba(245,245,245,.62);padding-top:6px;margin:0}
.cclip h3{margin:0;font-family:${NAMES};font-size:var(--s3);line-height:1.22;font-weight:500;letter-spacing:-0.02em}
.cclip .body{margin-top:28px;align-items:start}
.cclip .tx{margin:0;font-size:var(--s5);line-height:1.5;color:rgba(245,245,245,.86)}
.cclip .win{position:relative;max-width:760px;aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:rgb(8,12,16);border:1px solid rgba(255,255,255,.1)}
.cclip video,.cclip img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}
.cclip .cap{max-width:none;margin:10px 0 0;font-size:14px;line-height:1.45;color:rgba(245,245,245,.62)}
@container (max-width: 820px){
.cclip .head{grid-template-columns:1fr;row-gap:12px}
.cclip .lb{padding-top:0}
.cclip .body{grid-template-columns:1fr;row-gap:20px;margin-top:16px}
}
.cclip.compact{padding-top:16px}
.cclip.compact .card{background:rgb(20,21,26);border:1px solid rgba(255,255,255,.09);border-radius:8px;padding:28px 24px}
.cclip.compact .win{border-radius:6px}
.cclip.merged{padding-top:0}
.cclip.merged .card{border-bottom-left-radius:0;border-bottom-right-radius:0;padding-bottom:28px}
.cclip.merged .win,.cclip.merged .cap{max-width:640px}
.cclip.merged.compact .card{border-bottom:0;padding-bottom:24px}
.cclip .win{max-width:none;aspect-ratio:21/9}
.cclip .win img,.cclip .win video{object-position:50% 62%}
.cclip:not(.merged){padding-bottom:32px}
@container (max-width: 820px){ .cclip:not(.merged){padding-bottom:20px} }
.cclip .lb{color:rgba(245,245,245,.62)}
@container (max-width: 820px){ .cclip .win{aspect-ratio:16/9} }
.cclip.merged .lb{color:rgba(245,245,245,.62)}
`
const JOIN = `
[data-sloj="Discuss"] [data-sloj="Card"]{border-top-left-radius:0 !important;border-top-right-radius:0 !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
@media (max-width: 809.98px){ [data-sloj="Discuss"] [data-sloj="Card"]{border-top:0 !important} }
`
function spravka(spec) {const st = String(spec || "").split("\n").map((s) => s.trim()).filter(Boolean)
if (st.length < 2) return null
const ryady = st.slice(1).filter((s) => s.includes(" | ")).map((s) => s.split(" | "))
const snoska = st.slice(1).filter((s) => s.startsWith("* ")).map((s) => s.slice(2))
return jsx("div", {className: "sp", "data-svoj-vid": "" }, jsx("h4", null, st[0]), jsx("dl", null, ryady.flatMap((r, i) => [jsx("dt", {key: "t" + i }, r[0]), jsx("dd", {key: "d" + i }, r[1])])), snoska.length ? jsx("p", null, snoska.join(" ")) : null)
}
export default function CaseClip(props) {const {scene = "", showFor = "rise", src = "", poster = "", label = "", heading = "", text = "", caption = "", compact = false, merge = false, spec = "", style } = props
const ref = useRef(null)
const [still, setStill] = useState(false)
const onCanvas = RenderTarget.current() === RenderTarget.canvas
const show = String(scene).trim() === String(showFor).trim()
useEffect(() => {if (typeof window === "undefined" || !window.matchMedia) return
setStill(false)
}, [])
useEffect(() => {const v = ref.current
if (!v || !show || still || onCanvas || typeof IntersectionObserver === "undefined") return
v.muted = true
const io = new IntersectionObserver(([e]) => {if (e.isIntersecting) {const p = v.play()
if (p && p.catch) p.catch(() => {})
} else v.pause()
},
{threshold: 0.25 }
)
io.observe(v)
const near = new IntersectionObserver((es) => {if (!es.some((e) => e.isIntersecting)) return
near.disconnect()
v.preload = "auto"
},
{rootMargin: "900px 0px" }
)
near.observe(v)
return () => {io.disconnect()
near.disconnect()
}
}, [show, still, onCanvas, src])
if (!show) return jsx("div", {style: {display: "none" } })
return (jsx("div", {className: "cclip" + (compact ? " compact" : "") + (merge ? " merged" : ""), style: style }, jsx("style", {dangerouslySetInnerHTML: {__html: merge ? CSS + JOIN : CSS } }), jsx("div", {className: "card" }, jsx("div", {className: "head" }, jsx("p", {className: "lb" }, label), jsx("h3", null, heading)), jsx("div", {className: "body" }, jsx("p", {className: "tx" }, text), jsx("div", null, jsx("div", {className: "win" }, still || onCanvas || !src ? (poster ? jsx("img", {src: poster, alt: caption || heading, loading: "lazy", decoding: "async" }) : null
) : (jsx("video", {ref: ref, src: src, poster: poster || undefined, muted: true, loop: true, playsInline: true, preload: "none", "aria-label": caption || heading })
)), caption ? jsx("p", {className: "cap" }, caption) : null), spravka(spec))))
)
}
CaseClip.displayName = "CaseClip"
