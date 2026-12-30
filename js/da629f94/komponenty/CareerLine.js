import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import {useEffect, useRef, useState, } from "../react.js"
import { RenderTarget } from "../sreda.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const GEIST = '"Geist", "Geist Placeholder", sans-serif'
const DEFAULT_ITEMS = [{years: "2010 – 2012", place: "Gazprom Neft · GEOKHI RAS", role: "Production and research internships", note: "", result: "Oilfield production and field mapping; a research internship in 2012.", weight: 1.7 },
{years: "2013 – 2014", place: "Fugro Jason", role: "Geoscientist", note: "", result: "Integrating seismic, well and core data.", weight: 1.2 },
{years: "2014 – 2018", place: "CGG", role: "Petroleum Geoscientist, then Leading Geologist", note: "", result: "Recommendations for 30+ wells across 15+ exploration areas.", weight: 3.2 },
{years: "2018 – 2023",
place: "Arctic Research Centre",
role: "Senior Exploration Geologist",
note: "ExxonMobil–Rosneft Arctic JV programme",
result: "Planned and supervised the first shallow stratigraphic drilling campaign on the Russian Arctic shelf, with a team of 8+ specialists.",
weight: 4,
},
{years: "2023 – present", place: "PetroTrace Services", role: "Senior Geoscientist", note: "", result: "Leading client project teams from 3D seismic interpretation to drilling recommendations.", weight: 2.6 },
]
const slug = (s ) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
function css(accent , stackBelow ) {const narrow = "@container (max-width: " + Math.max(320, stackBelow - 1) + "px)"
return [".cl-root{container-type:inline-size;width:100%;color:#fff;--s3:24px;--s5:17px}",
"@media (max-width:1199.98px){.cl-root{--s3:22px;--s5:16px}}",
"@media (max-width:809.98px){.cl-root{--s3:20px}}",
".cl-list{list-style:none;margin:0;padding:0;display:grid;position:relative}",
".cl-pt{scroll-margin-top:120px;position:relative;padding:0 28px 0 0;min-width:0;display:grid;grid-row:span 6;grid-template-rows:subgrid;align-content:start;transition:opacity .7s ease var(--d),transform .7s ease var(--d)}",
".cl-root[data-shown='0'] .cl-pt{opacity:0;transform:translateY(14px)}",
".cl-pt::before{content:'';position:absolute;left:13px;right:2px;top:35px;height:1px;background:" + accent + ";opacity:var(--o)}",
".cl-pt:last-child::after{content:'';position:absolute;right:2px;top:31px;width:8px;height:8px;border-top:1px solid " + accent + ";border-right:1px solid " + accent + ";transform:rotate(45deg);opacity:.9}",
".cl-yr{font-family:" + GEIST + ";font-size:14px;line-height:24px;height:24px;color:" + accent + ";font-variant-numeric:tabular-nums;white-space:nowrap}",
".cl-dot{width:11px;height:11px;border-radius:50%;border:1.5px solid " + accent + ";background:#000;margin:6px 0 22px;position:relative;z-index:1;box-sizing:border-box}",
".cl-now .cl-dot{background:" + accent + ";box-shadow:0 0 0 5px rgba(110,210,225,.22),0 0 22px rgba(110,210,225,.8)}",
".cl-place{font-family:" + FONT + ";font-size:var(--s3);font-weight:500;line-height:1.22;letter-spacing:-.02em}",
".cl-role{font-family:" + GEIST + ";font-size:14px;line-height:1.45;color:rgba(255,255,255,.62);margin-top:6px}",
".cl-res{font-family:" + GEIST + ";font-size:var(--s5);line-height:1.5;color:rgba(255,255,255,.86);margin-top:16px;max-width:340px}",
".cl-links{display:flex;flex-direction:column;align-items:flex-start;gap:4px;margin-top:8px}",
".cl-links a{display:inline-block;font-family:" + GEIST + ";font-size:14px;line-height:1.45;color:rgb(232, 190, 104);text-decoration:none}",
".cl-sep{display:none}",
narrow + "{",
".cl-list{display:block}",
".cl-pt{display:block;padding:0 0 30px 30px}",
".cl-pt:last-child{padding-bottom:0}",
".cl-pt::before{left:5px;right:auto;top:16px;bottom:-4px;width:1px;height:auto}",
".cl-pt:last-child::before,.cl-pt:last-child::after{display:none}",
".cl-dot{position:absolute;left:0;top:6px;margin:0}",
".cl-yr{height:auto;margin-bottom:4px}",
".cl-res{max-width:none;margin-top:10px}",
".cl-links{display:block}",
".cl-links a{display:inline}",
".cl-sep{display:inline}",
"}",
"@media (prefers-reduced-motion: reduce){.cl-pt{transition:none}}",
].join("\n")
}
export default function CareerLine(props ) {const {accent, stackBelow, style } = props
const list = props.items && props.items.length ? props.items : DEFAULT_ITEMS
const ref = useRef (null)
const [shown, setShown] = useState(true)
const onCanvas = RenderTarget.current() === RenderTarget.canvas
useEffect(() => {if (onCanvas) return
const el = ref.current
if (!el || typeof IntersectionObserver === "undefined") return
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
setShown(false)
const io = new IntersectionObserver((entries) => {for (const e of entries) {if (e.isIntersecting) {setShown(true)
io.disconnect()
}
}
},
{threshold: 0.15 }
)
io.observe(el)
return () => io.disconnect()
}, [onCanvas])
const cols = list.map((it) => "minmax(180px, " + (it.weight > 0 ? it.weight : 1) + "fr)").join(" ")
const n = list.length
return (jsx("div", {ref: ref, className: "cl-root", "data-shown": shown ? "1" : "0", style: {...style, height: "auto" } }, jsx("style", {dangerouslySetInnerHTML: {__html: css(accent, stackBelow) } }), jsx("ol", {className: "cl-list", "aria-label": "Career line", style: {gridTemplateColumns: cols } }, list.map((it, i) => (jsx("li", {key: i, id: "cl-" + slug(it.place), className: "cl-pt" + (i === n - 1 ? " cl-now" : ""), style: {["--o" ]: String(0.3 + (0.6 * i) / Math.max(1, n - 1)), ["--d" ]: i * 0.12 + "s" } }, jsx("div", {className: "cl-yr" }, it.years), jsx("div", {className: "cl-dot" }), jsx("div", {className: "cl-place" }, it.place), jsx("div", {className: "cl-role" }, /Geoscientist|Geologist/.test(it.role) ? jsx("span", {translate: "no", className: "notranslate" }, it.role) : it.role, it.note ? jsx("br") : null, it.note), jsx("div", {className: "cl-res" }, it.result), it.link || it.link2 ? (jsx("div", {className: "cl-links" }, [[it.link, it.linkLabel],
[it.link2, it.linkLabel2],
]
.filter(([h]) => h)
.map(([h, l], k) => [k ? jsx("span", {key: "s" + k, className: "cl-sep" }, "\u2002") : null,
jsx("a", {key: k, href: h, ...(vneshnij(h) ? {target: "_blank", rel: "noopener" } : {}) }, l || "See more", "\u00a0→"),
]))
) : null)
))))
)
}
CareerLine.defaultProps = {items: DEFAULT_ITEMS,
accent: "rgb(176, 223, 230)",
stackBelow: 900,
}
