import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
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
const CSS = ".an{container-type:inline-size;width:100%;--s5:17px}@media (max-width:1199.98px){.an{--s5:16px}}" +
".an .g{padding-top:28px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:40px;row-gap:28px}" +
".an a,.an .i{display:block;text-decoration:none;color:inherit}" +
".an .v{font-family:" + FG + ";font-size:48px;line-height:1;color:" + W + ";letter-spacing:-.02em}" +
".an .l{margin-top:12px;font-family:" + FONT + ";font-size:14px;line-height:1.45;color:" + GREY + ";max-width:240px;transition:color .2s}" +
".an a:hover .l{color:#fff}.an a:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:4px;border-radius:2px}" +
".an .r{margin-top:32px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:40px;row-gap:20px}" +
".an .r a,.an .r .i{border-left:1px solid rgba(255,255,255,.16);padding-left:16px}" +
".an .rk{font-family:" + FONT + ";font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:" + GREY + "}" +
".an .rt{margin-top:8px;font-family:" + FONT + ";font-size:var(--s5);line-height:1.5;color:rgba(245,245,245,.92);max-width:340px;transition:color .2s}" +
".an .r a:hover .rt{color:#fff}" +
"@container (max-width:699px){.an .r{grid-template-columns:1fr;margin-top:26px;row-gap:18px}.an .rt{max-width:none}}" +
"@container (max-width:699px){.an .g{grid-template-columns:repeat(2,minmax(0,1fr));padding-top:24px;column-gap:20px;row-gap:24px}.an .v{font-size:34px}.an .l{margin-top:8px}}"
export default function AboutNumbers(props) {const rows = String(props.items || "").split("\n").map((s) => s.trim()).filter(Boolean).map((s) => {const [v, l, h] = s.split("|")
return {v: (v || "").trim(), l: (l || "").trim(), h: (h || "").trim() }
})
const res = String(props.results || "").split("\n").map((s) => s.trim()).filter(Boolean).map((s) => {const [k, t, h] = s.split("|")
return {k: (k || "").trim(), t: (t || "").trim(), h: (h || "").trim() }
})
return (jsx("div", {className: "an", style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("div", {className: "g" }, rows.map((r, i) =>
r.h ? (jsx("a", {key: i, href: r.h, ...ext(r.h) }, jsx("div", {className: "v notranslate", translate: "no" }, r.v), jsx("div", {className: "l" }, r.l))
) : (jsx("div", {key: i, className: "i" }, jsx("div", {className: "v notranslate", translate: "no" }, r.v), jsx("div", {className: "l" }, r.l))
)
)), res.length ? (jsx("div", {className: "r" }, res.map((r, i) =>
r.h ? (jsx("a", {key: i, href: r.h, ...ext(r.h) }, jsx("div", {className: "rk" }, r.k), jsx("div", {className: "rt" }, r.t))
) : (jsx("div", {key: i, className: "i" }, jsx("div", {className: "rk" }, r.k), jsx("div", {className: "rt" }, r.t))
)
))
) : null)
)
}
AboutNumbers.displayName = "About numbers"
