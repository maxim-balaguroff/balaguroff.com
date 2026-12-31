import { h as jsx } from "../react.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const FG = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const CSS = ".ch{container-type:inline-size;width:100%;font-family:" + FONT + ";--s2:40px;--s5:17px}@media (max-width:1199.98px){.ch{--s2:36px;--s5:16px}}@media (max-width:809.98px){.ch{--s2:30px}}" +
".ch .lb{margin:0;font-size:14px;line-height:1.45;font-weight:500;color:rgb(141,144,150);letter-spacing:0}" +
".ch .h{margin:12px 0 0;font-family:" + FG + ";font-size:var(--s2);line-height:1.12;font-weight:400;color:rgb(255,255,255);letter-spacing:-.03em;max-width:680px}" +
".ch .p{margin:16px 0 0;font-size:var(--s5);line-height:1.5;color:rgb(201,203,207)}" +
"@container (max-width:599px){.ch .h{margin-top:10px}}" +
".ch.c .h{margin-top:8px}" +
".ch.nl .h{margin-top:0}" +
"@media (max-width:809.98px){[data-sloj='Form label'] p,[data-sloj='Form label'] p *,.tp .lb{font-size:12px!important;line-height:1.3!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-weight:500!important;color:rgba(245,245,245,.62)!important}}" +
"form button[type=submit] p,form button[type=submit] p *{font-family:" + FONT + "!important;font-size:17px!important;font-weight:500!important;letter-spacing:0!important;font-feature-settings:normal!important}" +
"@media (max-width:1199.98px){form button[type=submit] p,form button[type=submit] p *{font-size:16px!important}}"
export default function ContactHead(props) {return (jsx("div", {className: "ch" + (props.compact ? " c" : "") + (props.label ? "" : " nl"), style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), props.label ? jsx("h1", {className: "lb" }, props.label) : null, props.heading ? (props.label ? jsx("h2", {className: "h" }, props.heading) : jsx("h1", {className: "h" }, props.heading)) : null, props.line && !props.compact ? jsx("p", {className: "p" }, props.line) : null)
)
}
ContactHead.displayName = "Contact head"
