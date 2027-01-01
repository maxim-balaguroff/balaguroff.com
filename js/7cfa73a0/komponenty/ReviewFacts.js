import { h as jsx } from "../react.js"
const CSS =
".rvf{container-type:inline-size;box-sizing:border-box;width:100%;margin:0;padding:6px 0}" +
".rvf-g{display:grid;grid-template-columns:max-content minmax(0,1fr);column-gap:22px;row-gap:9px;align-items:baseline;margin:0;padding:0}" +
".rvf-l{margin:0;font-family:Geist,\"Geist Placeholder\",sans-serif;font-weight:500;font-size:12px;line-height:1.3;letter-spacing:0.08em;text-transform:uppercase;color:rgb(154,155,150);white-space:nowrap}" +
".rvf-t{margin:0;text-wrap:balance;font-family:Geist,\"Geist Placeholder\",sans-serif;font-weight:400;font-size:var(--rvf-s,17px);line-height:var(--rvf-lh,1.5);color:var(--rvf-c)}" +
"@media (max-width:1199.98px){.rvf-t{font-size:var(--rvf-s,16px)}}" +
"@container (max-width:519.98px){.rvf-g{grid-template-columns:minmax(0,1fr);row-gap:0}.rvf-l{margin-top:12px}.rvf-l:first-child{margin-top:0}.rvf-t{margin-top:3px}}"
const NB = "\u00a0"
const glue = (v ) => {const w = String(v || "").trim().split(/[ \t\n]+/)
if (w.length < 3) return w.join(NB)
let o = ""
for (let i = 0; i < w.length; i++) {o += w[i]
if (i === w.length - 1) break
const short = w[i].replace(/[^A-Za-z]/g, "").length <= 3 && !/[.,:;!?]$/.test(w[i])
const pair = i === w.length - 2
const triple = i === w.length - 3 && (w[w.length - 2] + w[w.length - 1]).length < 12
o += short || pair || triple ? NB : " "
}
return o
}
export default function ReviewFacts(props ) {const rows = Array.isArray(props.rows) ? props.rows.filter((r ) => r && (r.label || r.text)) : []
const vars = {...(props.size ? {"--rvf-s": props.size + "px" } : {}), ...(props.lineHeight ? {"--rvf-lh": String(props.lineHeight) } : {}), "--rvf-c": props.color || "rgba(255,255,255,0.86)" }
return (jsx("div", {className: "rvf", "data-kk-off": "", style: {...vars, ...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("dl", {className: "rvf-g" }, rows.map((r , i ) => [jsx("dt", {className: "rvf-l", key: "l" + i }, r.label),
jsx("dd", {className: "rvf-t", key: "t" + i }, glue(r.text)),
])))
)
}
ReviewFacts.defaultProps = {rows: [{label: "You bring", text: "Your own estimates for both drilling targets" },
{label: "You receive", text: "One page: under which assumptions the priority changes and which uncertainty to check first" },
{label: "Not included", text: "A check of the seismic data, a recalculation of volumes or advice on where to drill" },
],
size: 0,
lineHeight: 0,
color: "rgba(255,255,255,0.86)",
}
