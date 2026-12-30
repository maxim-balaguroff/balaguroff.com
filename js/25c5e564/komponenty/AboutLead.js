import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const FG = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const W = "rgb(245, 245, 245)"
const GREY = "rgb(141, 144, 150)"
const GOLD = "rgb(232, 190, 104)"
const ext = (h ) => (vneshnij(h || "") ? {target: "_blank", rel: "noopener" } : {})
const paras = (s ) => String(s || "").split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)
const DET = ".D summary{display:inline-flex;align-items:center;gap:8px;min-height:28px;cursor:pointer;list-style:none;font-family:" + FONT + ";font-size:14px;letter-spacing:.01em;color:" + GREY + ";transition:color .2s}" +
".D summary::-webkit-details-marker{display:none}.D summary::marker{content:''}" +
".D summary:after{content:'';width:6px;height:6px;margin-top:-3px;border-right:1.4px solid currentColor;border-bottom:1.4px solid currentColor;transform:rotate(45deg);transition:transform .25s ease}" +
".D[open] summary:after{margin-top:3px;transform:rotate(-135deg)}.D summary:hover{color:#fff}" +
".D summary:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:4px;border-radius:2px}" +
".D .b p{margin:0}.D .b p+p{margin-top:.6em}.D .b{padding-top:6px}" +
"@media (prefers-reduced-motion: reduce){.D summary,.D summary:after{transition:none}}"
const CSS = ".al{container-type:inline-size;width:100%;font-family:" + FONT + ";--s2:40px;--s5:17px}@media (max-width:1199.98px){.al{--s2:36px;--s5:16px}}@media (max-width:809.98px){.al{--s2:30px}}" +
".al .cap{margin:0;font-size:14px;line-height:1.45;color:" + GREY + "}" +
".al .h{margin:12px 0 0;max-width:1000px;font-family:" + FG + ";font-size:var(--s2);line-height:1.12;font-weight:400;color:" + W + ";letter-spacing:-.03em}" +
".al .p{margin:18px 0 0;max-width:760px;font-size:var(--s5);line-height:1.5;color:rgba(245,245,245,.86)}" +
".al .p+.p{margin-top:8px}" +
".al .D{margin-top:12px;max-width:760px}.al .D .b{font-size:var(--s5);line-height:1.5;color:rgba(245,245,245,.68)}" +
DET.split(".D").join(".al .D") +
"@container (max-width:699px){.al .p{margin-top:16px}.al .p+.p{margin-top:8px}}"
export default function AboutLead(props) {const lines = String(props.lines || "").split("\n").map((s) => s.trim()).filter(Boolean)
return (jsx("div", {className: "al", style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), props.caption ? jsx("p", {className: "cap" }, props.caption) : null, props.heading ? jsx("h3", {className: "h" }, props.heading) : null, lines.map((l, i) => jsx("p", {className: "p", key: i }, l)), paras(props.details).length ? (jsx("details", {className: "D", ...(props.previewOpen && (RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export) ? {open: true } : {}) }, jsx("summary", null, props.label || "Details"), jsx("div", {className: "b" }, paras(props.details).map((p, j) => jsx("p", {key: j }, p))))
) : null)
)
}
AboutLead.displayName = "About lead"
