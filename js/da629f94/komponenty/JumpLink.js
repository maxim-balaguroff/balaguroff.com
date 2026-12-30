import { h as jsx } from "../react.js"
const CSS = ".jmpl{font-family:Geist,\"Geist Placeholder\",sans-serif;font-weight:400;font-size:17px;line-height:1.5;color:rgba(255,255,255,.92);text-decoration:underline;text-decoration-color:rgba(255,255,255,.35);text-decoration-thickness:1px;text-underline-offset:3px;transition:color .2s,text-decoration-color .2s}" +
"@media (max-width:1199.98px){.jmpl{font-size:16px}}" +
".jmpl:hover{color:#fff;text-decoration-color:rgba(255,255,255,.8)}" +
".jmpl:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:3px;border-radius:2px}"
export default function JumpLink(props ) {const {text, target, size, lift, style } = props
const id = target || "joint-research"
const go = (e) => {if (typeof document === "undefined") return
const el = document.getElementById(id)
if (!el) return
e.preventDefault()
const y = el.getBoundingClientRect().top + window.scrollY - 110 * (el.currentCSSZoom || 1)
window.scrollTo({top: Math.max(0, y), behavior: "smooth" })
}
return (jsx("div", {style: {...style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("div", {style: {marginTop: -(lift || 0) } }, jsx("a", {className: "jmpl", href: "#" + id, onClick: go, style: size ? {fontSize: size } : undefined }, text || "Joint research \u2193")))
)
}
JumpLink.displayName = "Jump link"
