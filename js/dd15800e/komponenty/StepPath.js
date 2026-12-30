import { h as jsx } from "../react.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const GOLD = "rgb(232, 190, 104)"
const STAGES = "Question · Data · Model · Decision · Result"
const CSS =
".stp{container-type:inline-size;width:100%}" +
".stp-r{display:flex;flex-wrap:wrap;align-items:center;row-gap:6px;margin:0;padding:0}" +
".stp-i{display:flex;align-items:center;flex:none}" +
".stp-p{box-sizing:border-box;height:28px;line-height:26px;padding:0 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);color:rgba(255,255,255,0.5);font-family:" + FONT + ";font-size:13px;font-weight:500;letter-spacing:-0.01em;white-space:nowrap}" +
".stp-p[data-on]{border-color:" + GOLD + ";box-shadow:0 0 0 4px rgba(232,190,104,0.09);color:#fff}" +
".stp-a{flex:none;width:24px;text-align:center;font-family:" + FONT + ";font-size:12px;line-height:1;color:rgba(245,245,245,0.3)}" +
"@container (max-width:430px){.stp-r:not([data-full]) .stp-p:not([data-on]){border-color:transparent;padding:0}.stp-a{width:20px}}" +
"@container (max-width:430px){.stp-r[data-full]{max-width:300px;row-gap:8px}}" +
".stp-k{margin-right:6px;font-family:Geist,\"Geist Placeholder\",sans-serif;font-size:12px;font-weight:500;letter-spacing:0;color:rgba(255,255,255,0.86);font-variant-numeric:tabular-nums}" +
".stp-r[data-leg]{box-sizing:border-box;padding-left:var(--stp-ind,0px);margin-top:calc(-1 * var(--stp-lift,0px))}" +
"@container (max-width:1260px){.stp-r[data-leg]{margin-top:calc(-1 * var(--stp-lift2,0px))}}" +
"@container (max-width:920px){.stp-r[data-leg]{padding-left:0;margin-top:8px}}" +
".stp-m{flex-wrap:nowrap;user-select:none;-webkit-user-select:none}" +
".stp-m .stp-p,.stp-m .stp-p[data-on]{position:relative;height:20px;line-height:18px;border-color:transparent;box-shadow:none;color:transparent}" +
".stp-m .stp-k,.stp-m .stp-a{color:transparent}" +
".stp-m .stp-p:after{content:\"\";position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;border-radius:2px;background:rgba(255,255,255,0.16)}" +
".stp-m .stp-p[data-was]:after{background:rgba(255,255,255,0.42)}" +
".stp-m .stp-p[data-on]:after{background:" + GOLD + ";box-shadow:0 0 10px rgba(232,190,104,0.45)}" +
".stp-m .stp-n{flex:none;margin-left:14px}" +
"@container (max-width:539px){.stp-m .stp-n{display:none}}" +
"@container (max-width:479px){.stp-m .stp-p,.stp-m .stp-p[data-on]{width:34px;padding:0;font-size:0;overflow:hidden}.stp-m .stp-k{display:none}.stp-m .stp-a{width:6px;font-size:0}.stp-m .stp-n{display:inline;margin-left:10px}}" +
".stp-t{flex-wrap:nowrap;margin-top:6px}" +
".stp-t .stp-i:not([data-cur]){visibility:hidden;user-select:none;-webkit-user-select:none}" +
".stp-t .stp-i[data-cur] .stp-a{visibility:hidden}" +
"@container (max-width:479px){.stp-t .stp-i:not([data-cur]){display:none}}" +
".stp-sc{display:flex;align-items:center;gap:6px;margin:0;padding:0;height:20px}" +
".stp-d{flex:none;width:34px;height:2px;border-radius:2px;background:rgba(255,255,255,0.16)}" +
".stp-d[data-was]{background:rgba(255,255,255,0.42)}" +
".stp-d[data-on]{background:" + GOLD + ";box-shadow:0 0 10px rgba(232,190,104,0.45)}" +
".stp-n{margin-left:10px;font-family:Geist,\"Geist Placeholder\",sans-serif;font-size:14px;line-height:1;letter-spacing:0;color:rgba(245,245,245,0.62);white-space:nowrap}" +
".stp-n b{font-weight:500;color:#fff}" +
".stp[data-case] .stp-r{margin-top:8px}" +
".stp-y{margin:8px 0 0;font-family:Geist,\"Geist Placeholder\",sans-serif;font-weight:400;font-size:17px;line-height:1.5;color:#fff}" +
"@media (max-width:1199.98px){.stp-y{font-size:16px}}" +
"@media (max-width:809.98px){.stp-y{color:rgba(255,255,255,0.88)}}"
const ALIAS = {"programme design": "Question", "program design": "Question" }
export default function StepPath(props ) {const names = (props.stages || STAGES)
.split("·")
.map((s) => s.trim())
.filter(Boolean)
const n = typeof props.step === "number" && isFinite(props.step) ? Math.round(props.step) : 1
let cur = n - 1
let rest = ""
const from = (props.from || "").trim()
if (from) {const parts = from.split("·").map((x) => x.trim()).filter(Boolean)
const head = (parts[0] || "").toLowerCase()
const want = (ALIAS[head] || parts[0] || "").toLowerCase()
const k = names.findIndex((x) => x.toLowerCase() === want)
cur = k
rest = parts.slice(1).join(" · ")
}
return (jsx("div", {className: "stp", "data-kk-off": "", "data-case": from ? "" : undefined, style: {...props.style, width: "100%" } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), props.look === "scale" && !from ? (jsx(jsx.F, null, jsx("div", {className: "stp-r stp-m", role: "img", "aria-label": "Step " + (cur + 1) + " of " + names.length + ": " + (names[cur] || "") }, names.map((s, i) => (jsx("span", {key: s, className: "stp-i", "aria-hidden": "true" }, jsx("span", {className: "stp-p", "data-on": i === cur ? "" : undefined, "data-was": i < cur ? "" : undefined }, props.numbered ? jsx("span", {className: "stp-k" }, i + 1) : null, s), i < names.length - 1 ? jsx("span", {className: "stp-a" }, "→") : null)
)), props.count === false ? null : (jsx("span", {className: "stp-n", translate: "no" }, jsx("b", null, cur + 1), " / ", names.length)
)), props.name ? (jsx("div", {className: "stp-r stp-t" }, names.map((s, i) => (jsx("span", {key: s, className: "stp-i", "data-cur": i === cur ? "" : undefined, "aria-hidden": i === cur ? undefined : "true" }, i === cur ? (jsx("span", {className: "stp-p", "data-on": "", role: "heading", "aria-level": 3 }, props.numbered ? jsx("span", {className: "stp-k" }, i + 1) : null, s)
) : (jsx("span", {className: "stp-p" }, props.numbered ? jsx("span", {className: "stp-k" }, i + 1) : null, s)
), i < names.length - 1 ? jsx("span", {className: "stp-a" }, "→") : null)
)))
) : null)
) : (jsx("div", {className: "stp-r", role: "list", "aria-label": "Project steps", "data-full": props.full ? "" : undefined, "data-leg": props.indent ? "" : undefined, style: props.indent ? ({"--stp-ind": props.indent, "--stp-lift": (props.lift || 0) + "px", "--stp-lift2": (props.liftNarrow || 0) + "px" } ) : undefined }, names.map((s, i) => (jsx("span", {key: s, className: "stp-i", role: "listitem", "aria-current": i === cur ? "step" : undefined }, jsx("span", {className: "stp-p", "data-on": i === cur ? "" : undefined }, props.numbered ? (jsx("span", {className: "stp-k", translate: "no" }, i + 1)
) : null, s), i < names.length - 1 ? (jsx("span", {className: "stp-a", "aria-hidden": "true" }, "→")
) : null)
)))
), rest ? jsx("p", {className: "stp-y" }, rest) : null)
)
}
StepPath.defaultProps = {step: 1, stages: STAGES }
