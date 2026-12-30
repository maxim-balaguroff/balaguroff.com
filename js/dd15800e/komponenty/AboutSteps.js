import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import {useEffect, useRef } from "../react.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Geist", "Geist Placeholder", sans-serif'
const FG = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const W = "rgb(245, 245, 245)"
const GREY = "rgb(141, 144, 150)"
const GOLD = "rgb(232, 190, 104)"
const RANGE = 420
const ext = (h ) => (vneshnij(h || "") ? {target: "_blank", rel: "noopener" } : {})
const tool = (s ) => {const p = String(s || "").split("\n").map((x) => x.trim()).filter(Boolean); return p.length > 1 ? {cap: p[0], name: p.slice(1).join(" ") } : {cap: "", name: p[0] || "" } }
const paras = (s ) => String(s || "").split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)
const pad2 = (n ) => (n < 10 ? "0" : "") + n
const num = (v , d ) => (typeof v === "number" && isFinite(v) ? v : d)
const DET = ".D summary{display:inline-flex;align-items:center;gap:8px;min-height:28px;cursor:pointer;list-style:none;font-family:" + FONT + ";font-size:14px;letter-spacing:.01em;color:" + GREY + ";transition:color .2s}" +
".D summary::-webkit-details-marker{display:none}.D summary::marker{content:''}" +
".D summary:after{content:'';width:6px;height:6px;margin-top:-3px;border-right:1.4px solid currentColor;border-bottom:1.4px solid currentColor;transform:rotate(45deg);transition:transform .25s ease}" +
".D[open] summary:after{margin-top:3px;transform:rotate(-135deg)}.D summary:hover{color:#fff}" +
".D summary:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:4px;border-radius:2px}" +
".D .b p{margin:0}.D .b p+p{margin-top:.6em}.D .b{padding-top:6px}" +
"@media (prefers-reduced-motion: reduce){.D summary,.D summary:after{transition:none}}"
const CSS = ".as{container-type:inline-size;width:100%;font-family:" + FONT + ";--s4:20px;--s5:17px}@media (max-width:1199.98px){.as{--s4:19px;--s5:16px}}@media (max-width:809.98px){.as{--s4:18px}}" +
".as .lead{margin:0 0 32px;max-width:860px;font-size:var(--s4);line-height:1.45;color:" + W + "}" +
".as .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;align-items:stretch}" +
".as .c{background:rgb(20,21,26);border:1px solid rgba(255,255,255,.09);border-radius:8px;padding:20px;display:flex;flex-direction:column}" +
".as .n{font-size:44px;line-height:1;font-weight:300;color:" + W + "}" +
".as .t{margin-top:14px;font-size:26px;line-height:1.1;color:rgba(245,245,245,.78)}" +
".as .tg{display:flex;margin:0}" +
".as .tgp{box-sizing:border-box;height:40px;line-height:38px;padding:0 17px;border-radius:999px;border:1px solid " + GOLD + ";box-shadow:0 0 0 5px rgba(232,190,104,.09);color:#fff;font-family:" + FG + ";font-size:20px;font-weight:500;letter-spacing:-.01em;white-space:nowrap}" +
".as .tg + .s{margin-top:18px}" +
".as .s{margin-top:16px;font-size:var(--s5);line-height:1.5;color:" + W + "}" +
".as .D{margin-top:10px}.as .D .b{font-size:var(--s5);line-height:1.5;color:rgba(245,245,245,.68)}" +
".as .kw{margin-top:auto;padding-top:24px}" +
".as .k{display:block;font-size:14px;line-height:1.45;color:rgba(245,245,245,.62);text-decoration:none}" +
".as .k .kn{font-size:var(--s5);line-height:1.5;color:" + GOLD + "}.as .k:hover .kn,.as .k:focus-visible .kn{text-decoration:underline;text-underline-offset:3px}" +
DET.split(".D").join(".as .D") +
"@container (max-width:699px){.as .lead{margin-bottom:24px}.as .g{grid-template-columns:1fr;gap:12px}.as .c{padding:24px}.as .n{font-size:38px}.as .t{font-size:22px}}" +
".as .ol{display:grid;grid-template-columns:minmax(0,1fr);grid-auto-rows:1fr;gap:20px;width:100%;margin:0;padding:0;list-style:none}" +
".as .li{margin:0;padding:0;min-width:0}" +
".as .ol .c{position:relative;min-height:100%;box-sizing:border-box;border-radius:8px;overflow:hidden;background:rgb(18,18,20);border:1px solid rgba(255,255,255,.08);" +
"box-shadow:0 -14px 34px rgba(0,0,0,.55);transform-origin:50% 0;will-change:transform;padding:20px 22px 22px}" +
".as .bd{align-self:flex-start;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.06);font-size:12px;line-height:1.2;letter-spacing:.1em;color:rgba(235,235,238,.7);font-variant-numeric:tabular-nums}" +
".as .bd b{font-weight:500;color:" + GOLD + "}" +
".as .ol .t{margin-top:18px;font-family:" + FG + ";font-size:32px;line-height:1.05;letter-spacing:-.02em;color:#fff}" +
".as .ol .s{margin-top:12px;font-size:var(--s5);line-height:1.5;color:" + W + "}" +
".as .ol .kw{padding-top:22px}.as .ol .k{padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}" +
".as .sh{position:absolute;top:0;left:0;right:0;bottom:0;background:#000;opacity:0;pointer-events:none}"
export default function AboutSteps(props) {const steps = (props.steps || []).filter((s) => s && s.title)
const stack = !!props.stack
const top = num(props.top, 84)
const step = num(props.step, 16)
const items = useRef ([])
const boxes = useRef ([])
const shades = useRef ([])
const count = steps.length
useEffect(() => {if (!stack) return
const target = RenderTarget.current()
if (target === RenderTarget.canvas || target === RenderTarget.thumbnail || target === RenderTarget.export) return
let frame = 0
const update = () => {frame = 0
for (let i = 0; i < count; i++) {const box = boxes.current[i]
if (!box) continue
const next = items.current[i + 1]
let p = 0
if (next) {const gap = next.getBoundingClientRect().top - (top + step * (i + 1))
p = Math.max(0, Math.min(1, 1 - gap / RANGE))
}
box.style.transform = p > 0 ? "scale(" + (1 - 0.06 * p).toFixed(4) + ")" : ""
const sh = shades.current[i]
if (sh) sh.style.opacity = (0.5 * p).toFixed(3)
}
}
const onScroll = () => {if (!frame) frame = requestAnimationFrame(update)
}
update()
window.addEventListener("scroll", onScroll, {passive: true })
window.addEventListener("resize", onScroll)
return () => {window.removeEventListener("scroll", onScroll)
window.removeEventListener("resize", onScroll)
cancelAnimationFrame(frame)
}
}, [stack, count, top, step])
const body = (s, i) => (jsx(jsx.F, null, props.tagTitle !== false ? (jsx("div", {className: "tg", role: "heading", "aria-level": 3 }, jsx("span", {className: "tgp" }, s.title))
) : (jsx(jsx.F, null, stack ? (jsx("span", {className: "bd notranslate", translate: "no" }, jsx("b", null, pad2(i + 1)), " / ", pad2(count))
) : (jsx("div", {className: "n" }, s.num || String(i + 1))
), jsx("div", {className: "t" }, s.title))
), s.line ? jsx("div", {className: "s" }, s.line) : null, paras(s.details).length ? (jsx("details", {className: "D", ...(props.previewOpen && (RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export) ? {open: true } : {}) }, jsx("summary", null, props.label || "Details"), jsx("div", {className: "b" }, paras(s.details).map((p, j) => jsx("p", {key: j }, p))))
) : null, s.link && s.linkLabel ? (jsx("div", {className: "kw" }, jsx("a", {className: "k", href: s.link, ...ext(s.link) }, tool(s.linkLabel).cap ? jsx(jsx.F, null, jsx("span", {className: "kc" }, tool(s.linkLabel).cap), jsx("br")) : null, jsx("span", {className: "kn" }, tool(s.linkLabel).name)))
) : null)
)
return (jsx("div", {className: "as", style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), props.lead ? jsx("p", {className: "lead" }, props.lead) : null, stack ? (jsx("ol", {className: "ol" }, steps.map((s, i) => (jsx("li", {className: "li as-stk", key: i, ref: (el) => {items.current[i] = el
}, style: {position: "sticky", top: top + step * i, zIndex: i + 1 } }, jsx("div", {className: "c", ref: (el) => {boxes.current[i] = el
} }, body(s, i), jsx("div", {className: "sh", "aria-hidden": "true", ref: (el) => {shades.current[i] = el
} })))
)))
) : (jsx("div", {className: "g" }, steps.map((s, i) => (jsx("div", {className: "c", key: i }, body(s, i))
)))
))
)
}
AboutSteps.displayName = "About steps"
