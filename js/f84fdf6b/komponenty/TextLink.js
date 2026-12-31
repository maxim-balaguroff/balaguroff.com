import { h as jsx } from "../react.js"
const CSS = ".txlk{font-family:Geist,\"Geist Placeholder\",sans-serif;font-weight:400;font-size:17px;line-height:1.5;text-decoration:none}" +
"@media (max-width:1199.98px){.txlk{font-size:16px}}" +
".txlk:hover{text-decoration:underline;text-underline-offset:3px}" +
".txlk:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:3px;border-radius:2px}"
export default function TextLink(props ) {const {text, href, size, color, style } = props
return (jsx("div", {style: {...style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("a", {className: "txlk", href: href || "/contact", style: {...(size ? {fontSize: size } : {}), color: color || "rgb(232, 190, 104)" } }, text || "Write to me →"))
)
}
TextLink.displayName = "Text link"
