import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import * as React from "../react.js"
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
const CSS = ".ae{container-type:inline-size;width:100%;font-family:" + FONT + ";text-align:center;--s5:17px}@media (max-width:1199.98px){.ae{--s5:16px}}" +
".ae .in{max-width:820px;margin:0 auto;display:flex;flex-direction:column;align-items:center}" +
".ae .top{margin:0;font-size:var(--s5);line-height:1.5;color:" + GREY + "}" +
".ae .h{margin:16px 0 0;font-family:" + FG + ";font-size:60px;line-height:1.05;font-weight:400;color:" + W + ";letter-spacing:-.03em}" +
".ae .p{margin:18px 0 0;max-width:640px;font-size:19px;line-height:1.45;color:rgb(208,210,214)}" +
".ae .act{margin-top:32px;display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;box-sizing:border-box;border:1px solid " + GOLD + ";border-radius:999px;color:" + GOLD + ";font-size:18px;text-decoration:none;transition:background .2s}" +
".ae .act:hover{background:rgba(232,190,104,.08)}" +
".ae .doors{margin-top:72px;width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px;text-align:left}" +
".ae .door{display:block;border-top:1px solid rgba(255,255,255,.18);padding-top:16px;text-decoration:none;color:inherit}" +
".ae .dl{font-size:12px;line-height:1.4;letter-spacing:.09em;text-transform:uppercase;color:rgb(154,156,161)}" +
".ae .dt{margin-top:9px;font-size:19px;line-height:1.35;color:" + W + "}.ae .door:hover .dt{color:#fff;text-decoration:underline}" +
".ae .more{margin-top:46px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px 40px}" +
".ae .more a{font-size:15.5px;line-height:1.4;color:rgb(201,203,207);text-decoration:none}.ae .more a:hover{color:#fff}" +
".ae a:focus-visible{outline:1px solid rgba(255,255,255,.5);outline-offset:4px;border-radius:2px}" +
"@container (max-width:699px){.ae .h{font-size:34px}.ae .p{font-size:15px;margin-top:14px}.ae .act{width:100%;min-height:46px;font-size:16px;margin-top:24px}" +
".ae .doors{grid-template-columns:1fr;gap:22px;margin-top:40px}.ae .dl{font-size:11px}.ae .dt{font-size:16px}.ae .more{flex-direction:column;gap:10px;margin-top:30px}.ae .more a{font-size:13.5px}}" +
".ae .bb{position:relative;flex:none;width:min(var(--cw),var(--cv));height:var(--bh);margin:0 0 20px;text-align:left}" +
".ae .bb .bv{position:absolute;left:var(--vx);top:var(--vy);width:var(--fw);height:var(--fh);max-width:none;display:block;mix-blend-mode:screen;pointer-events:none}" +
".ae .bb .bv.po{display:none}" +
".ae .bb .bl{position:absolute;left:var(--tl);top:var(--tt);width:var(--tw);max-width:calc(100% - var(--tl))}" +
".ae .bb .bt{margin:0;font-size:var(--s5);line-height:1.5;color:rgba(245,245,245,.72)}" +
".ae .bb .bbtn{display:inline-flex;align-items:center;justify-content:center;gap:10px;margin-top:22px;padding:15px 28px;box-sizing:border-box;border:1px solid " + GOLD + ";border-radius:999px;background:rgba(232,190,104,.04);color:" + GOLD + ";font-size:var(--s5);font-weight:500;line-height:1.2;text-decoration:none;animation:aeGlow 8s ease-in-out infinite;transition:background .2s}" +
".ae .bb .bbtn:hover{background:rgba(232,190,104,.08)}" +
".ae .bb.full .bbtn{width:100%;padding:14px 22px}" +
".ae .bb .bbs{display:inline-flex;flex-direction:column;align-items:stretch;gap:12px;margin-top:22px}.ae .bb .bbs .bbtn{margin-top:0}.ae .bb.full .bbs{display:flex}" +
".ae .bb .bbtn2{display:inline-flex;align-items:center;justify-content:center;padding:15px 26px;box-sizing:border-box;border:1px solid rgba(245,245,245,.28);border-radius:999px;color:rgba(245,245,245,.86);font-size:var(--s5);font-weight:500;line-height:1.2;text-decoration:none;transition:border-color .2s,color .2s}" +
".ae .bb .bbtn2:hover{border-color:rgba(245,245,245,.5);color:#fff}.ae .bb .bbtn2:focus-visible{outline:1px solid rgba(255,255,255,.6);outline-offset:3px}" +
".ae .bb.full .bbtn2{width:100%;padding:14px 22px}" +
"@keyframes aeGlow{0%,100%{box-shadow:0 0 14px rgba(232,190,104,.10)}50%{box-shadow:0 0 24px rgba(232,190,104,.22)}}" +
""
function SignVideo({src, poster, label }) {const ref = React.useRef (null)
React.useEffect(() => {const v = ref.current
if (!v || !src) return
v.muted = true
if (typeof IntersectionObserver === "undefined") {v.src = src
const p = v.play && v.play()
if (p && (p ).catch) (p ).catch(() => {})
return
}
let seen = false
const play = () => {if (!seen || !v.paused) return
const p = v.play()
if (p && (p ).catch) (p ).catch(() => {})
}
const near = new IntersectionObserver((list) => {if (!list.some((e) => e.isIntersecting)) return
near.disconnect()
v.preload = "auto"
v.src = src
},
{rootMargin: "1200px 0px" }
)
const view = new IntersectionObserver((list) => {seen = list[list.length - 1].isIntersecting
if (seen) play()
else if (!v.paused) v.pause()
},
{threshold: 0.05 }
)
v.addEventListener("canplay", play)
near.observe(v)
view.observe(v)
return () => {near.disconnect()
view.disconnect()
v.removeEventListener("canplay", play)
}
}, [src])
return (jsx(jsx.F, null, jsx("video", {ref: ref, className: "bv", poster: poster || undefined, muted: true, loop: true, playsInline: true, preload: "none", role: "img", "aria-label": label }), poster ? jsx("img", {className: "bv po", src: poster, alt: label }) : null)
)
}
export default function AboutEnd(props) {const doors = (props.doors || []).filter((d) => d && d.title && d.link)
const more = (props.more || []).filter((d) => d && d.title && d.link)
const b = props.sign || {}
if (b.video) {const vars = {"--cw": (b.colW ?? 1180) + "px", "--cv": (b.colVW ?? 92) + "vw", "--bh": (b.blockH ?? 600) + "px",
"--vx": (b.plateLeft ?? 10) - (b.plateX ?? 200) + "px", "--vy": (b.plateTop ?? 60) - (b.plateY ?? 180) + "px",
"--fw": (b.frameW ?? 1080) + "px", "--fh": (b.frameH ?? 642) + "px",
"--tl": (b.textLeft ?? 24) + "px", "--tt": (b.textTop ?? 392) + "px", "--tw": (b.textW ?? 520) + "px", "--tf": (b.textSize ?? 17.5) + "px",
}
return (jsx("div", {className: "ae", style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("div", {className: "in" }, props.top ? jsx("p", {className: "top" }, props.top) : null, jsx("div", {className: "bb" + (b.fullButton ? " full" : ""), style: vars }, jsx(SignVideo, {src: b.video, poster: b.poster, label: b.label || "Hiring a geologist? Better call Max" }), jsx("div", {className: "bl" }, props.line ? jsx("p", {className: "bt" }, String(props.line).split("\n").map((t, i) => jsx(React.Fragment, {key: i }, i ? jsx("br") : null, t))) : null, jsx("div", {className: "bbs" }, props.actionLabel && props.actionLink ? jsx("a", {className: "bbtn", href: props.actionLink, ...ext(props.actionLink) }, props.actionLabel) : null, props.action2Label && props.action2Link ? jsx("a", {className: "bbtn2", href: props.action2Link, ...ext(props.action2Link) }, props.action2Label) : null)))))
)
}
return (jsx("div", {className: "ae", style: {...props.style } }, jsx("style", {dangerouslySetInnerHTML: {__html: CSS } }), jsx("div", {className: "in" }, props.top ? jsx("p", {className: "top" }, props.top) : null, props.heading ? jsx("h2", {className: "h" }, props.heading) : null, props.line ? jsx("p", {className: "p" }, props.line) : null, props.actionLabel && props.actionLink ? jsx("a", {className: "act", href: props.actionLink, ...ext(props.actionLink) }, props.actionLabel) : null, doors.length ? (jsx("div", {className: "doors" }, doors.map((d, i) => (jsx("a", {className: "door", key: i, href: d.link, ...ext(d.link) }, d.label ? jsx("div", {className: "dl" }, d.label) : null, jsx("div", {className: "dt" }, d.title))
)))
) : null, more.length ? jsx("div", {className: "more" }, more.map((d, i) => jsx("a", {key: i, href: d.link, ...ext(d.link) }, d.title))) : null))
)
}
AboutEnd.displayName = "About end"
