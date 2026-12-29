import { h as jsx } from "../react.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const LINE = "1px solid rgba(255, 255, 255, 0.14)"
const ROWS = [{label: "For your team", text: "A Senior Geologist, open to relocation", href: "/contact?topic=job" },
{label: "For one decision in exploration", text: "A pilot on your data, with a stop point", href: "/contact?topic=result" },
{label: "For research and training", text: "Joint publications, the open\u2060-\u2060access tools and a workshop on them", href: "/contact?topic=programme" },
]
const CSS = `
.p37d{list-style:none;margin:0 auto;padding:0;width:100%;max-width:342px;text-align:left;border-top:${LINE}}
.p37d li{margin:0;padding:0;border-bottom:${LINE}}
.p37d li:last-child{border-bottom:none}
.p37d a{display:grid;grid-template-columns:1fr 22px;align-items:center;column-gap:14px;padding:15px 2px 16px;text-decoration:none;color:inherit;-webkit-tap-highlight-color:transparent;outline:none}
.p37d a:focus-visible{outline:1px solid ${GOLD};outline-offset:2px;border-radius:2px}
.p37d .k{display:block;font:500 12px/1.3 ${FONT};letter-spacing:.08em;text-transform:uppercase;color:${GOLD};margin-bottom:7px}
.p37d .v{display:block;font:400 15px/1.45 ${FONT};color:rgba(255,255,255,.95)}
.p37d .n{display:block;margin-top:4px;font:400 13.5px/1.5 ${FONT};color:rgba(200,203,216,.72)}
.p37d .ar{font:400 19px/1 ${FONT};color:${GOLD};justify-self:end;transition:transform .2s ease}
@media (hover:hover){.p37d a:hover .ar{transform:translateX(3px)}}
`
const hrefOf = (h ) => String(h || "/contact").replace(/^\.\//, "/")
const cut = (t ) => String(t || "").indexOf(". ")
const lead = (t ) => (cut(t) < 0 ? String(t || "") : String(t).slice(0, cut(t)))
const note = (t ) => (cut(t) < 0 ? "" : String(t).slice(cut(t) + 2))
export default function IntentDoors({rows, style } ) {const list = rows && rows.length ? rows : ROWS
return (jsx("div", {style: {...style, padding: "6px 0", boxSizing: "border-box" } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("ul", {className: "p37d" }, list.map((r, i) => (jsx("li", {key: i }, jsx("a", {href: hrefOf(r.href) }, jsx("span", null, jsx("span", {className: "k" }, r.label), jsx("span", {className: "v" }, lead(r.text)), note(r.text) ? jsx("span", {className: "n" }, note(r.text)) : null), jsx("span", {className: "ar", "aria-hidden": "true", translate: "no" }, "→")))
))))
)
}
