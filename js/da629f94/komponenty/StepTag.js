import { h as jsx } from "../react.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const CSS =
".sttg{display:flex;flex-wrap:wrap;align-items:center;column-gap:10px;row-gap:6px;margin:0;width:100%}" +
".sttg-p{box-sizing:border-box;flex:none;height:28px;line-height:26px;padding:0 11px;border-radius:999px;border:1px solid " + GOLD + ";box-shadow:0 0 0 4px rgba(232,190,104,0.09);color:#fff;font-family:" + FONT + ";font-size:13px;font-weight:500;letter-spacing:-0.01em;white-space:nowrap}" +
".sttg-r{font-family:Geist,\"Geist Placeholder\",sans-serif;font-weight:400;font-size:17px;line-height:1.2;color:" + GOLD + "}" +
"@media (max-width:1199.98px){.sttg-r{font-size:16px}}"
const ALIAS = {"programme design": "Question", "program design": "Question" }
export default function StepTag(props ) {const parts = (props.from || "")
.split("·")
.map((x) => x.replace(/^[\s\u2060]+|[\s\u2060]+$/g, ""))
.filter(Boolean)
if (!parts.length) return null
const alias = ALIAS[parts[0].toLowerCase()]
const tag = alias || parts[0]
const rr = parts.slice(1)
const nb = (x ) => x.replace(/ /g, "\u00a0")
const tail = rr.length > 1 ? nb(rr[rr.length - 2]) + "\u00a0\u2060·\u00a0" + nb(rr[rr.length - 1]) : rr.join("").replace(/ (\S+)$/, "\u00a0$1")
const rest = rr.length > 2 ? rr.slice(0, -2).join(" \u2060· ") + " \u2060· " + tail : tail
return (jsx("p", {className: "sttg", "data-kk-off": "", style: {...props.style, width: "100%" } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("span", {className: "sttg-p" }, tag), rest ? jsx("span", {className: "sttg-r" }, rest) : null)
)
}
StepTag.defaultProps = {from: "Decision · North Kara Sea · 2018–2023" }
