import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import {useState } from "../react.js"
import {SoundVideo } from "./SoundVideo.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const NAMES = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const GOLD_HOVER = "rgb(246, 212, 138)"
const CSS =
".X{container-type:inline-size;font-family:FONT;color:#fff;margin-top:22px;--s5:17px}@media (max-width: 1199.98px){.X{--s5:16px}}" +
".X .tr{display:flex;flex-direction:column}" +
".X .tk{min-width:0}" +
".X .tk+.tk{margin-top:22px;padding-top:22px;border-top:1px solid rgba(255,255,255,.09)}" +
".X .pl{display:inline-flex;align-items:center;height:28px;padding:0 13px;border-radius:999px;border:1px solid rgba(255,255,255,.28);box-sizing:border-box;font-family:NAMES;font-size:14px;font-weight:500;line-height:1;color:#fff;white-space:nowrap}" +
".X .pl.g{border-color:GOLD}" +
".X .ac{display:block;margin-top:14px;font-size:var(--s5);line-height:1.5;color:#fff;text-decoration:none;text-underline-offset:3px;text-decoration-thickness:1px}" +
".X a.ac:hover{text-decoration:underline;text-decoration-color:rgba(255,255,255,.4)}" +
".X .ac.g{color:GOLD;transition:color .2s}" +
".X a.ac.g:hover{color:HOVER;text-decoration:none}" +
".X a:focus-visible,.X button:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:3px;border-radius:2px}" +
".X .sb{margin:12px 0 0;font-size:14px;line-height:1.45;color:#8d9096}" +
".X .vd{margin-top:16px}" +
".X .vb{display:flex;align-items:center;gap:12px;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;appearance:none}" +
".X .th{flex:none;display:block;width:112px;aspect-ratio:16/9;border-radius:7px;background-color:#111;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);transition:box-shadow .2s}" +
".X .vb:hover .th{box-shadow:inset 0 0 0 1px rgba(255,255,255,.6)}" +
".X .t1{display:flex;align-items:center;gap:6px;font-size:14px;color:#fff;white-space:nowrap}" +
".X .t2{display:block;margin-top:3px;font-size:14px;color:#8d9096}" +
".X video{display:block;width:100%;max-width:420px;aspect-ratio:16/9;border-radius:8px;background:#000;box-shadow:0 0 0 1px rgba(255,255,255,.14)}" +
".X .vc{margin:8px 0 0;padding:0;border:0;background:none;font:inherit;font-size:14px;color:rgba(200,203,216,.75);cursor:pointer;appearance:none}" +
".X .vc:hover{color:#fff}" +
".X .br{margin-top:28px}" +
".X .ln{position:relative;height:12px;color:GOLD}" +
".X .ln:before{content:'';position:absolute;left:0;right:1px;top:5.5px;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.16),rgba(255,255,255,.18) 55%,GOLD)}" +
".X .ln svg{position:absolute;right:0;top:0;display:block}" +
".X .br p{margin:10px 0 0;font-size:var(--s5);line-height:1.5;color:#c9cbcf}" +
"@container (min-width: 700px){" +
".X .tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:40px}" +
".X .tk+.tk{margin-top:0;padding-top:0;border-top:0}" +
".X .br{margin-top:34px}" +
".X .ln{width:calc((100% - 80px) * 2 / 3 + 64px)}" +
"}" +
"@container (min-width: 700px) and (max-width: 1000px){.X .th{width:88px}}" +
"@media (prefers-reduced-motion: reduce){.X .ac.g,.X .th{transition:none}}"
function hash(s ) {let x = 0
for (let i = 0; i < s.length; i++) x = (Math.imul(x, 31) + s.charCodeAt(i)) >>> 0
return x.toString(36)
}
const ext = (href ) => (vneshnij(href || "") ? {target: "_blank", rel: "noopener" } : {})
function Clip({src, poster, label, note, title }) {const [on, setOn] = useState(false)
if (!src) return null
if (on)
return (jsx("div", {className: "vd" }, jsx(SoundVideo, {key: src, src: src, poster: poster }), jsx("button", {type: "button", className: "vc", onClick: () => setOn(false) }, "Close the video"))
)
return (jsx("div", {className: "vd" }, jsx("button", {type: "button", className: "vb", "aria-label": "Watch the video: " + title, onClick: () => setOn(true) }, jsx("span", {className: "th", style: poster ? {backgroundImage: "url(" + poster + ")" } : undefined }), jsx("span", null, jsx("span", {className: "t1" }, jsx("svg", {width: "16", height: "16", viewBox: "0 0 34 34", "aria-hidden": "true" }, jsx("circle", {cx: "17", cy: "17", r: "15.5", fill: "none", stroke: "currentColor", strokeWidth: "2" }), jsx("path", {d: "M13.5 10.5l10 6.5-10 6.5z", fill: "currentColor" })), label || "Watch 40 seconds"), jsx("span", {className: "t2" }, note || "With sound"))))
)
}
const glue = (s ) => (typeof s === "string" ? s.replace(/\s+([→↗])\s*$/, "\u00a0$1") : s)
export default function CaseEnd(props) {const style = props.style
const id = "ce" + hash(FONT + GOLD)
const css = CSS.split(".X").join("." + id).split("FONT").join(FONT).split("NAMES").join(NAMES).split("GOLD").join(GOLD).split("HOVER").join(GOLD_HOVER)
const test = glue(props.testText || "")
const read = props.readHref || ""
return (jsx("div", {className: id, style: {...style, width: "100%" } }, jsx("style", {dangerouslySetInnerHTML: {__html: css } }), jsx("div", {className: "tr" }, test ? (jsx("div", {className: "tk" }, jsx("span", {className: "pl" }, "Test"), props.testHref ? (jsx("a", {className: "ac", href: props.testHref, ...ext(props.testHref) }, test)
) : (jsx("span", {className: "ac" }, test)
), jsx(Clip, {src: props.clip, poster: props.clipPoster, label: props.clipLabel, note: props.clipNote, title: test }))
) : null, read ? (jsx("div", {className: "tk" }, jsx("span", {className: "pl" }, "Read"), jsx("a", {className: "ac", href: read, target: "_blank", rel: "noopener" }, glue(props.readText || "The pilot proposal in two pages (PDF) →")), props.readNote ? jsx("p", {className: "sb" }, props.readNote) : null)
) : null, jsx("div", {className: "tk" }, jsx("span", {className: "pl g" }, "Write"), jsx("a", {className: "ac g", href: props.talkHref || "/contact" }, glue(props.talkText || "Write one line about your decision →")), props.talkHint ? jsx("p", {className: "sb" }, props.talkHint) : null)), props.bridge ? (jsx("div", {className: "br" }, jsx("div", {className: "ln", "aria-hidden": "true" }, jsx("svg", {viewBox: "0 0 8 12", width: "8", height: "12" }, jsx("path", {d: "M1.5 1 L6.5 6 L1.5 11", fill: "none", stroke: "currentColor", strokeWidth: "1.2" }))), jsx("p", null, props.bridge))
) : null)
)
}
CaseEnd.displayName = "CaseEnd"
