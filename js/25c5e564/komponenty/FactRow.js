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
const gold = (s ) => String(s || "").split(/(\[\[[^\]]+\]\])/).map((p, i) => (/^\[\[[^\]]+\]\]$/.test(p) ? jsx("span", {key: i, className: "g" }, p.slice(2, -2)) : p))
const rich = (s ) =>
String(s || "").split(/(\[\[[^\]]+\]\]|\{\{[^}]+\}\} ?|\[[^\]]+\]\([^)\s]+\))/).map((p, i) => {if (/^\[\[[^\]]+\]\]$/.test(p)) return jsx("span", {key: i, className: "g" }, p.slice(2, -2))
if (/^\{\{[^}]+\}\} ?$/.test(p)) return jsx("span", {key: i, translate: "no", className: "notranslate" }, p.replace(/^\{\{([^}]+)\}\}( ?)$/, "$1$2"))
const m = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
return m ? jsx("a", {key: i, className: "q", href: m[2], ...ext(m[2]) }, m[1]) : p
})
const kind = (l , i ) => (l[0] === "~" ? "x3" : l[0] === "+" ? "x4" : i ? "x2" : undefined)
const bare = (l ) => (/^[~+]/.test(l) ? l.slice(1).trim() : l)
const lines = (s ) => String(s || "").split("\n").map((x) => x.trim()).filter(Boolean)
const BORDER = "var(--token-5c45dc6d-20c4-42dd-b89b-92183ad9c130, rgba(255,255,255,.12))"
const CSS = ".fr{width:100%;font-family:" + FONT + ";--s5:17px;font-size:var(--s5);line-height:1.5}@media (max-width:1199.98px){.fr{--s5:16px}}" +
".fr.row{display:grid;grid-template-columns:minmax(0,34fr) minmax(0,66fr);border:1px solid " + BORDER + ";padding:10px 12px;box-sizing:border-box}" +
".fr.row .t{color:" + GOLD + ";display:flex;align-items:center;padding-right:16px}" +
".fr .x{color:" + W + "}" +
".fr.list{padding:20px 0;display:flex;flex-direction:column;gap:8px}" +
".fr.list .t{color:" + GOLD + ";font-size:14px;line-height:1.45}" +
".fr.list .x{color:rgba(255,255,255,.86)}" +
".fr .g{color:" + GOLD + "}.fr .x2{margin-top:6px}" +
".fr .x3{margin-top:6px;font-size:14px;line-height:1.45;color:rgba(245,245,245,.66)}.fr .x4{margin-top:12px}" +
".fr a.q{color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,.24);text-underline-offset:3px;transition:color .2s ease,text-decoration-color .2s ease}" +
".fr a.q:hover,.fr a.q:focus-visible{color:#fff;text-decoration-color:rgba(255,255,255,.7)}" +
".fr .D{margin-top:6px}.fr .D .b{font-size:14px;line-height:1.45;color:rgba(245,245,245,.66)}" +
DET.split(".D").join(".fr .D")
export default function FactRow(props) {const mode = props.mode === "list" ? "list" : "row"
return (jsx("div", {className: "fr " + mode, style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("div", {className: "t" }, props.title), jsx("div", {className: "x" }, jsx("div", null, lines(props.text).map((l, i) => jsx("div", {key: i, className: kind(l, i) }, rich(bare(l))))), paras(props.details).length ? (jsx("details", {className: "D", ...(props.previewOpen && (RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export) ? {open: true } : {}) }, jsx("summary", null, props.label || "Details"), jsx("div", {className: "b" }, paras(props.details).map((p, j) => jsx("p", {key: j }, rich(p)))))
) : null))
)
}
FactRow.displayName = "Fact row"
