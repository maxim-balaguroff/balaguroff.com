import { h as jsx } from "../react.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const CSS = ".X{margin:0}" +
".X summary{display:inline-flex;align-items:center;gap:8px;min-height:28px;cursor:pointer;list-style:none;font-size:LSZpx;letter-spacing:.01em;color:LCOL;transition:color .2s}" +
".X summary::-webkit-details-marker{display:none}" +
".X summary::marker{content:''}" +
".X summary:after{content:'';width:6px;height:6px;margin-top:-3px;border-right:1.4px solid currentColor;border-bottom:1.4px solid currentColor;transform:rotate(45deg);transition:transform .25s ease}" +
".X[open] summary:after{margin-top:3px;transform:rotate(-135deg)}" +
".X summary:hover{color:#fff}" +
".X summary:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:4px;border-radius:2px}" +
".X .b{padding-top:4px}" +
".X .b p{margin:0}" +
".X .b p+p{margin-top:.6em}" +
"@media (prefers-reduced-motion: reduce){.X summary:after,.X summary{transition:none}}"
function hash(s ) {let x = 7
for (let i = 0; i < s.length; i++) x = (Math.imul(x, 31) + s.charCodeAt(i)) >>> 0
return x.toString(36)
}
export default function MoreText(props) {const style = props.style
const label = props.label || "Details"
const size = props.size || 14
const lh = props.lineHeight || 1.5
const color = props.color || "rgba(245, 245, 245, 0.66)"
const lsz = props.labelSize || 14
const lcol = props.labelColor || "rgba(200, 203, 216, 0.62)"
const paras = String(props.text || "")
.split(/\n\s*\n/)
.map((s) => s.trim())
.filter(Boolean)
const id = "mt" + hash(lsz + "|" + lcol)
const css = CSS.split(".X").join("." + id).split("LSZ").join(String(lsz)).split("LCOL").join(lcol)
if (!paras.length) return jsx("div", {style: {...style } })
if (props.open)
return (jsx("div", {style: {...style, fontFamily: FONT, maxWidth: props.maxWidth ? props.maxWidth : undefined } }, jsx("div", {style: {fontSize: size, lineHeight: lh, color: color } }, paras.map((p, i) => (jsx("p", {key: i, style: {margin: i ? "0.6em 0 0" : 0 } }, p)
))))
)
return (jsx("div", {style: {...style, fontFamily: FONT, maxWidth: props.maxWidth ? props.maxWidth : undefined } }, jsx("style", {dangerouslySetInnerHTML: {__html: css } }), jsx("details", {className: id }, jsx("summary", null, label), jsx("div", {className: "b", style: {fontSize: size, lineHeight: lh, color: color } }, paras.map((p, i) => (jsx("p", {key: i }, p)
)))))
)
}
MoreText.displayName = "MoreText"
