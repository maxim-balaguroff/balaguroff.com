import { h as jsx } from "../react.js"
import { razmer } from "../fayly.js"
import { vneshnij } from "../sreda.js"
import {Fragment, useEffect, useRef, useState, } from "../react.js"
import {SoundVideo } from "./SoundVideo.js"
import {createPortal } from "../react.js"
import { Link, RenderTarget } from "../sreda.js"
const FONT = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const SERIF = '"Playfair Display", "Times New Roman", serif'
const BTN = '"Geist", "Geist Placeholder", sans-serif'
const place = (c ) => {const t = String(c || ""); const k = t.indexOf(" · Photo:"); return k > 0 ? t.slice(0, k) : t }
const credit = (c ) => {const t = String(c || ""); const k = t.indexOf(" · Photo:"); return k > 0 ? t.slice(k + 3) : "" }
const ext = (u ) => vneshnij(u || "")
const pending = (u ) => !u || u.charAt(0) === "#"
const mid = (u ) => razmer(u, 1024)
const small = (u ) => razmer(u, 512)
const two = (n ) => (n < 10 ? "0" + n : String(n))
const chipOf = (t ) => {const s = String(t || "").replace(/^Open\s+/i, ""); return s.charAt(0).toUpperCase() + s.slice(1) }
const lines = (t ) => String(t || "").split("\n").map((s) => s.trim()).filter(Boolean)
const REVIEW = "decision-review"
const DL = "Download the\u00a0proposal (PDF,\u00a02\u00a0pages)"
const DLNOTE = "Five minutes to\u00a0read. You can forward it to\u00a0the\u00a0person who makes the\u00a0decision"
const CALL = "The first call is\u00a0free and takes up to 20\u00a0minutes. It\u00a0shows whether this work makes sense for\u00a0your\u00a0case"
const CALLNB = "The first call takes up to 20\u00a0minutes. It\u00a0shows whether this work makes sense for\u00a0your\u00a0case"
const GRAIN = "url(data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>").replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29") + ")"
const secs = (t ) => {const m = String(t || "").match(/(\d+)\s*sec/i)
return m ? Math.max(1, parseInt(m[1], 10)) : 40
}
const mmss = (x ) => Math.floor(x / 60) + ":" + two(x % 60)
const TrackPrev = () => (jsx("svg", {viewBox: "0 0 16 16", "aria-hidden": "true" }, jsx("rect", {x: "2", y: "3", width: "2", height: "10" }), jsx("path", {d: "M14 3v10L5 8z" }))
)
const TrackNext = () => (jsx("svg", {viewBox: "0 0 16 16", "aria-hidden": "true" }, jsx("rect", {x: "12", y: "3", width: "2", height: "10" }), jsx("path", {d: "M2 3v10l9-5z" }))
)
function Out({href, className, children } ) {if (!href) return null
if (ext(href)) return jsx("a", {className: className, href: href, target: "_blank", rel: "noopener" }, children)
if (href.includes("?")) return jsx("a", {className: className, href: href.replace(/^\.\//, "/") }, children)
return (jsx(Link, {href: href.replace(/^\.\//, "/") }, jsx("a", {className: className }, children))
)
}
function ToolName({label, keep } ) {const t = String(label || "")
const k = t.indexOf(" · ")
if (k < 0 || !/^(open )?tool \d/i.test(t)) return jsx(jsx.F, null, t)
return (jsx(jsx.F, null, keep ? jsx("span", {className: "nw" }, t.slice(0, k)) : t.slice(0, k), jsx("span", {translate: "no" }, (keep ? "\u00a0" : " ") + t.slice(k + 1)))
)
}
function serial(i ) {return "S" + two(i + 1)
}
function Clip({src, poster, label, title, on, seen, onOpen, onClose } ) {if (!src) return null
const ready = src.charAt(0) !== "#"
if (on)
return (jsx("div", {className: "cl" }, jsx(SoundVideo, {key: src, src: src, poster: poster }), jsx("button", {type: "button", className: "clc", onClick: onClose }, "Close the video"))
)
return (jsx("div", {className: "cl" }, jsx("button", {type: "button", className: "clb", "aria-label": "Watch the video: " + title, onClick: () => ready && onOpen() }, jsx("span", {className: "clt", style: poster ? {backgroundImage: "url(" + poster + ")" } : undefined }), jsx("span", null, jsx("span", {className: "clw" }, jsx("svg", {className: "cli", width: "18", height: "18", viewBox: "0 0 34 34", "aria-hidden": "true" }, jsx("circle", {cx: "17", cy: "17", r: "15.5", fill: "none", stroke: "currentColor", strokeWidth: "2" }), jsx("path", {d: "M13.5 10.5l10 6.5-10 6.5z", fill: "currentColor" })), seen ? "Watch again" : label || "Watch 40 seconds"), jsx("span", {className: "cln" }, seen ? "Watched above. With sound" : "With sound"))))
)
}
const Chev = ({back } ) => (jsx("svg", {width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true" }, jsx("path", {d: back ? "M8.5 3L4.5 7l4 4" : "M5.5 3l4 4-4 4", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }))
)
const CSS = `
.X p{margin:0}
.X {--s2:40px;--s4:20px;--s5:17px}
@media (max-width:1199.98px){.X {--s2:36px;--s4:19px;--s5:16px}}
@media (max-width:809.98px){.X {--s2:30px;--s4:18px}}
.X .hh{font-size:var(--s2);line-height:1.12;letter-spacing:-.03em;font-family:NAMEF;font-weight:400}
.X .ss{margin-top:10px;font-size:var(--s5);line-height:1.5;color:rgba(200,203,216,.8)}
.X .gr{display:grid;grid-template-columns:repeat(COLS,minmax(0,1fr));gap:24px;margin-top:36px}
.X .cd{position:relative;display:flex;flex-direction:column;min-height:MINHpx;padding:24px 24px 18px;border-radius:8px;background-color:rgb(14,16,20);background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.09);cursor:pointer;outline:none;transition:box-shadow .25s ease}
.X .cd:hover,.X .cd:focus-visible{box-shadow:inset 0 0 0 1px rgba(232,190,104,.5)}
.X .cd.on{box-shadow:inset 0 0 0 1.5px GOLD}
.X .kk{font-size:12px;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(240,242,248,.78);font-weight:500}
.X .kk{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.X .kt{min-width:0}
.X .sn{flex:none;font-size:12px;letter-spacing:.08em;color:rgba(240,242,248,.6);font-variant-numeric:tabular-nums}
.X .qq{margin-top:14px;font-family:SERIF_;font-weight:700;font-size:QSZpx;line-height:1.14;letter-spacing:-.005em;color:GOLD;text-shadow:0 1px 14px rgba(0,0,0,.55)}
.X .ln{margin-top:14px;font-size:var(--s5);line-height:1.5;color:rgba(255,255,255,.94);text-shadow:0 1px 10px rgba(0,0,0,.6)}
.X .ft{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-top:auto;padding-top:20px;color:rgba(255,255,255,.7)}
.X .cp{font-size:14px;line-height:1.45;color:rgba(235,238,245,.66)}
.X .ft svg{flex:none;margin-bottom:3px;transition:transform .3s ease}
.X .cd.on .ft svg{transform:rotate(180deg);color:GOLD}
.X .pn{grid-column:1 / -1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px 48px;padding:28px 30px 26px;border-radius:8px;background:rgb(20,21,26);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09);animation:KF_IN .35s ease}
@keyframes KF_IN{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.X .pq{font-size:14px;line-height:1.45;color:rgba(200,203,216,.66)}
.X .pd{margin-top:8px;font-size:var(--s4);line-height:1.45}
.X .ph{margin-top:20px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:rgba(176,223,230,.9);font-weight:500;line-height:1.3}
.X .pb .ph:first-child{margin-top:0}
.X .pn ul{margin:10px 0 0;padding:0;list-style:none}
.X .pn li{position:relative;padding-left:16px;font-size:var(--s5);line-height:1.5;color:rgba(232,234,242,.9)}
.X .pn li + li{margin-top:8px}
.X .pn li:before{content:"";position:absolute;left:0;top:.62em;width:5px;height:5px;border-radius:5px;background:rgba(176,223,230,.8)}
.X .ps{margin-top:10px;font-size:var(--s5);line-height:1.5;color:rgba(232,234,242,.9)}
.X .pt{margin-top:12px;text-wrap:balance}
.X .ps.th{margin-top:18px}
.X .tool{font-size:var(--s5);color:#fff;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;text-decoration-color:rgba(176,223,230,.7);line-height:1.5}
.X .tool:hover{color:rgb(176,223,230)}
.X .cl{margin-top:16px;max-width:520px}
.X .clb{display:flex;align-items:center;gap:14px;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;text-align:left;appearance:none}
.X .clt{position:relative;flex:none;display:block;width:152px;aspect-ratio:16/9;border-radius:8px;background-color:rgb(14,16,20);background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);transition:box-shadow .2s}
.X .clb:hover .clt,.X .clb:focus-visible .clt{box-shadow:inset 0 0 0 1px rgba(176,223,230,.8)}
.X .cli{flex:none}
.X .clw{display:flex;align-items:center;gap:8px;font-size:var(--s5);color:rgba(255,255,255,.94);line-height:1.5}
.X .cln{display:block;margin-top:4px;font-size:14px;color:rgba(200,203,216,.7);line-height:1.45}
.X .cl video{display:block;width:100%;aspect-ratio:16/9;border-radius:6px;background:#000;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.X .clc{margin:8px 0 0;padding:0;border:0;background:none;font:inherit;font-size:14px;color:rgba(200,203,216,.75);cursor:pointer;appearance:none;line-height:1.45}
.X .clc:hover{color:#fff}
.X .stg{margin-top:18px;font-size:14px;color:rgba(200,203,216,.7);line-height:1.45}
.X .br{margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,.08)}
.X .br p{font-size:var(--s5);line-height:1.5;color:rgba(232,234,242,.9)}
.X .brl{display:inline-block;margin-top:8px;font-size:var(--s5);color:#fff;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;text-decoration-color:rgba(255,255,255,.35);line-height:1.5}
.X .brl:hover{text-decoration-color:#fff}
.X .pn{position:relative}
.X .br.al{position:absolute;left:30px;bottom:26px;width:calc(50% - 54px);margin-top:0}
.X .br.al p{text-wrap:balance}
.X .acts{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px;margin-top:20px}
.X .btn,.X .btn2{display:inline-flex;align-items:center;padding:10px 20px;border-radius:999px;font-family:BTNF;font-size:var(--s5);font-weight:500;text-decoration:none;min-height:44px;box-sizing:border-box;line-height:1.3}
.X .btn{background:#fff;color:#0c0c0e}
.X .btn2{background:rgba(255,255,255,.04);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}
.X .btn[aria-disabled],.X .btn2[aria-disabled]{cursor:default}
.X .write{text-wrap:balance;font-size:var(--s5);color:GOLD;text-decoration:none;line-height:1.5;font-weight:500}
.X .write:hover{text-decoration:underline;text-underline-offset:4px}
.X .acts .nt,.X .acts .fc{flex:0 0 100%;margin:0;font-size:var(--s5);line-height:1.5;text-wrap:balance}
.X .acts .nt{margin-top:-2px;color:rgba(200,203,216,.7)}
.X .acts .fc{margin:8px 0 -6px;color:rgba(232,234,242,.9)}
.X .pv-acts.dl .pv-b2{flex:0 0 100%}
.X .pc{margin-top:18px;font-size:14px;line-height:1.45;color:rgba(200,203,216,.62)}
.X .crd{margin-top:20px;font-size:14px;color:rgba(200,203,216,.68)}
.X .crd summary{display:inline-flex;align-items:center;gap:8px;min-height:32px;cursor:pointer;list-style:none}
.X .crd summary::-webkit-details-marker{display:none}
.X .crd summary:after{content:"";width:6px;height:6px;margin-top:-3px;border-right:1.4px solid currentColor;border-bottom:1.4px solid currentColor;transform:rotate(45deg);transition:transform .25s ease}
.X .crd[open] summary:after{margin-top:3px;transform:rotate(-135deg)}
.X .crd summary:hover{color:#fff}
.X .crl{display:grid;gap:6px;margin:8px 0 0;padding:0;list-style:none}
.X .crl li{padding-left:0;font-size:14px;line-height:1.45;color:rgba(200,203,216,.68)}
.X .pv-steps{display:flex;border-top:1px solid rgba(255,255,255,.09);border-bottom:1px solid rgba(255,255,255,.09)}
.X .hh ~ .pv-steps,.X .ss ~ .pv-steps{margin-top:30px}
.X .pv-steps p{flex:1 1 0;min-width:0;padding:16px 22px 16px 0;font-size:var(--s5);line-height:1.5;color:rgba(200,203,216,.75)}
.X .pv-steps p + p{padding-left:22px;border-left:1px solid rgba(255,255,255,.09)}
.X .pv-steps b{display:block;margin-bottom:3px;font-weight:500;color:#fff}
.X .pvw{position:relative}
.X .pv-steps + .pvw,.X .hh ~ .pvw,.X .ss ~ .pvw{margin-top:40px}
.X .pv-ak{position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;scroll-margin-top:148px}
.X .pv-hint{display:flex;justify-content:space-between;gap:16px;margin-bottom:14px;font-size:12px;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(200,203,216,.62);font-weight:500}
.X .pv{position:relative;border-radius:8px;background:rgb(18,19,24);overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.X .pv:after{content:"";position:absolute;inset:0;z-index:5;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);pointer-events:none}
.X .pv-sg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);min-height:440px}
.X .pv-tx{display:flex;flex-direction:column;min-width:0;padding:34px 38px 30px}
.X .pv-top{display:flex;align-items:center;justify-content:space-between;gap:16px}
.X .pv-kl,.X .pv-live,.X .pv-stl{display:grid;min-width:0}
.X .pv-kl > *,.X .pv-live > *,.X .pv-stl > *{grid-area:1 / 1;min-width:0;visibility:hidden}
.X .pv-kl > .on,.X .pv-live > .on,.X .pv-stl > .on{visibility:visible}
.X .pv-k{font-size:12px;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(240,242,248,.72);font-weight:500}
.X .pv-ctl{display:flex;flex:none;align-items:center;gap:10px;font-size:14px;color:rgba(200,203,216,.62);font-variant-numeric:tabular-nums}
.X .pv-ctl b{font-weight:500;color:#fff}
.X .pv-ctl button{display:flex;align-items:center;justify-content:center;width:34px;height:34px;margin:0;padding:0;border:0;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);color:#fff;cursor:pointer;appearance:none;transition:background .2s,box-shadow .2s}
.X .pv-ctl button:hover,.X .pv-ctl button:focus-visible{outline:none;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.32)}
.X .pv-live > .on{animation:KF_PV .4s ease}
@keyframes KF_PV{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.X .pv-q{margin-top:22px;font-family:SERIF_;font-weight:700;font-size:40px;line-height:1.08;letter-spacing:-.005em;color:GOLD}
.X .pv-ln{max-width:520px;margin-top:14px;font-size:var(--s5);line-height:1.5;color:rgba(232,233,238,.95)}
.X .pv-ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.X .pv-c{padding:6px 12px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.11);font-size:14px;line-height:1.3;color:rgba(200,203,216,.82)}
.X .pv-acts{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;margin-top:auto;padding-top:26px}
.X .pv-b1{display:inline-flex;align-items:center;height:44px;margin:0;padding:0 22px;border:0;border-radius:999px;background:#fff;color:#0c0c0e;font-family:BTNF;font-size:var(--s5);font-weight:500;white-space:nowrap;cursor:pointer;appearance:none;transition:background .2s}
.X .pv-b1:hover{background:rgb(226,228,236)}
.X .pv-b2{font-size:var(--s5);color:GOLD;text-decoration:none;white-space:nowrap;font-weight:500}
.X .pv-b2:hover{text-decoration:underline;text-underline-offset:4px}
.X .pv-stl{margin-top:14px}
.X .pv-st{font-size:14px;line-height:1.45;color:rgba(200,203,216,.62)}
.X .pv-pic{position:relative;min-height:300px;overflow:hidden;background:rgb(14,16,20)}
.X .pv-ly{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity .5s ease}
.X .pv-ly.on{opacity:1}
.X .pv-pic:after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgb(18,19,24) 0%,rgba(18,19,24,.35) 35%,rgba(18,19,24,0) 70%)}
.X .pv-w{position:absolute;left:26px;bottom:24px;z-index:2;display:flex;align-items:center;gap:10px;margin:0;padding:8px 16px 8px 8px;border:0;border-radius:999px;background:rgba(10,11,14,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);color:#fff;font:inherit;font-size:14px;line-height:1.2;text-align:left;cursor:pointer;appearance:none;transition:background .2s,box-shadow .2s}
.X .pv-w:hover,.X .pv-w:focus-visible{outline:none;background:rgba(10,11,14,.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.34)}
.X .pv-w i{display:flex;flex:none;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#fff}
.X .pv-w i:after{content:"";margin-left:2px;border-left:8px solid #0c0c0e;border-top:5px solid transparent;border-bottom:5px solid transparent}
.X .pv-w small{font-size:14px;color:rgba(200,203,216,.75)}
.X .pv-cap{position:absolute;right:22px;bottom:26px;z-index:2;max-width:calc(100% - 326px);font-size:14px;line-height:1.45;text-align:right;color:rgba(235,238,245,.72);text-shadow:0 1px 8px rgba(0,0,0,.7)}
.X .pv-vd{position:absolute;inset:0;z-index:3;background:#000}
.X .pv-vd video{display:block;width:100%;height:100%;object-fit:contain;background:#000}
.X .pv-vx{position:absolute;top:12px;right:12px;z-index:4;margin:0;padding:6px 12px;border:0;border-radius:999px;background:rgba(10,11,14,.72);color:#fff;font:inherit;font-size:14px;cursor:pointer;appearance:none}
.X .pv-vx:hover{background:rgba(10,11,14,.9)}
.X .pv-strip{position:relative;display:grid;grid-template-columns:repeat(NITEMS,minmax(0,1fr));gap:12px;margin:0;padding:20px 22px 0;list-style:none;border-top:1px solid rgba(255,255,255,.09)}
.X .pv-strip li{min-width:0}
.X .pv-ep{display:block;width:100%;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;opacity:.55;transition:opacity .25s;appearance:none}
.X .pv-ep:hover,.X .pv-ep.on,.X .pv-ep:focus-visible{opacity:1;outline:none}
.X .pv-th{display:block;height:74px;border-radius:6px;background-color:rgb(14,16,20);background-size:cover;background-position:center;filter:saturate(.7);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);transition:filter .25s,box-shadow .25s}
.X .pv-ep:focus-visible .pv-th{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)}
.X .pv-ep.on .pv-th{filter:none;box-shadow:inset 0 0 0 1.5px GOLD}
.X .pv-en{display:block;margin-top:9px;font-size:12px;line-height:1.3;letter-spacing:.08em;color:rgba(200,203,216,.62);font-variant-numeric:tabular-nums;font-weight:500}
.X .pv-ep.on .pv-en{color:GOLD}
.X .pv-et{display:block;margin-top:3px;font-size:14px;line-height:1.35;text-wrap:balance;color:#fff}
.X .pv-bar{position:relative;height:2px;margin:18px 22px 22px;background:rgba(255,255,255,.09)}
.X .pv-bar i{position:absolute;top:0;height:2px;background:GOLD;transition:left .35s ease,width .35s ease}
.X .pv-deep{margin-top:20px}
@container (max-width: 1023px){
 .X .pv-sg{grid-template-columns:minmax(0,1fr) minmax(0,.82fr);min-height:420px}
 .X .pv-tx{padding:28px 28px 26px}
 .X .pv-q{font-size:34px}
 .X .pv-pic:after{background:linear-gradient(90deg,rgb(18,19,24) 0%,rgba(18,19,24,.3) 25%,rgba(18,19,24,0) 55%)}
 .X .pv-strip{display:flex;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity}
 .X .pv-strip::-webkit-scrollbar{display:none}
 .X .pv-strip li{flex:0 0 140px;scroll-snap-align:center}
 .X .pv-w{left:18px;bottom:18px}
 .X .pv-cap{top:18px;right:18px;bottom:auto;max-width:70%}
}
@container (max-width: 899px){
 .X .pn{grid-template-columns:minmax(0,1fr);padding:24px 22px 22px}
 .X .br.al{position:static;width:auto;margin-top:18px}
 .X .pb .ph:first-child{margin-top:20px}
 .X .btn,.X .btn2{white-space:normal;height:auto;min-height:44px;padding:10px 20px}
}
@container (max-width: 699px){
 .X .pv-steps{flex-direction:column}
 .X .pv-steps p,.X .pv-steps p + p{padding:12px 0;border-left:0}
 .X .pv-steps p + p{border-top:1px solid rgba(255,255,255,.09)}
 .X .pv-steps + .pvw{margin-top:28px}
 .X .pv{border-radius:8px}
 .X .pv-sg{grid-template-columns:minmax(0,1fr);min-height:0}
 .X .pv-pic{order:-1;height:210px;min-height:0}
 .X .pv-pic:after{background:linear-gradient(0deg,rgb(18,19,24) 0%,rgba(18,19,24,0) 60%)}
 .X .pv-tx{padding:18px 20px 22px}
 .X .pv-q{margin-top:18px;font-size:28px}
 .X .pv-acts{gap:12px 16px;padding-top:22px}
 .X .pv-b2{white-space:normal;text-wrap:balance}
 .X .pv-strip{gap:10px;padding:16px 16px 0}
 .X .pv-strip li{flex:0 0 128px}
 .X .pv-bar{margin:14px 16px 16px}
 .X .pv-w{left:14px;bottom:14px}
 .X .pv-cap{top:12px;right:14px;max-width:62%}
}
@container (max-width: 639px){
 .X .gr{gap:16px;margin-top:24px}
 .X .write{white-space:normal}
}
.X .pv-steps.stp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:20px 0 16px}
.X .stp-i{min-width:0}
.X .stp-h{display:flex;align-items:center;gap:14px;padding-right:16px}
.X .stp-p{flex:none;display:inline-block;height:32px;line-height:30px;padding:0 15px;border-radius:17px;border:1px solid rgba(255,255,255,.26);font-size:15px;color:#f2f2f2;white-space:nowrap;box-sizing:border-box}
.X .stp-n{color:#8f9298}
.X .stp-g .stp-p{border-color:GOLD}
.X .stp-l{position:relative;flex:1 1 auto;min-width:28px;height:12px;color:#6f7379}
.X .stp-l:before{content:"";position:absolute;left:0;right:2px;top:5.5px;height:1px;background:rgba(255,255,255,.16)}
.X .stp-l svg{position:absolute;right:0;top:0;display:block}
.X .stp-l.stp-w{color:rgba(232,190,104,.85)}
.X .stp-l.stp-w:before{background:linear-gradient(90deg,rgba(255,255,255,.16),rgba(232,190,104,.75))}
.X .pv-steps.stp p{margin:12px 0 0;padding:0 22px 0 0;border:0;font-size:var(--s5);line-height:1.5;color:rgba(200,203,216,.75)}
@container (max-width: 699px){
 .X .pv-steps.stp{display:flex;flex-direction:column;padding:18px 0 16px}
 .X .stp-h{display:block;padding:0}
 .X .stp-l{display:none}
 .X .pv-steps.stp p{margin-top:10px;padding:0}
 .X .stp-i + .stp-i{position:relative;padding-top:46px}
 .X .stp-i + .stp-i:before{content:"";position:absolute;left:16px;top:10px;width:1px;height:26px;background:rgba(255,255,255,.16)}
 .X .stp-i + .stp-i:after{content:"";position:absolute;left:13px;top:27.5px;width:6px;height:6px;border-right:1.3px solid #6f7379;border-bottom:1.3px solid #6f7379;transform:rotate(45deg)}
 .X .stp-i.stp-g:before{background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(232,190,104,.75))}
 .X .stp-i.stp-g:after{border-color:rgba(232,190,104,.85)}
}
.X .pvs{display:none}
@container (max-width: 699px){
 .X .pvw.sw .pv{display:none}
 .X .pvw.sw .pv-hint span + span{display:none}
 .X .pvw.sw .pvs{display:block}
 .X .pvs-tr{display:flex;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
 .X .pvs-tr::-webkit-scrollbar{display:none}
 .X .pvs-tr:after{content:"";flex:0 0 18px}
 .X .pvs-c{position:relative;flex:0 0 calc(100% - 28px);display:flex;flex-direction:column;min-width:0;border-radius:8px;background:rgb(18,19,24);overflow:hidden;scroll-snap-align:start;scroll-snap-stop:always;transition:opacity .3s}
 .X .pvs-c:not(.on){opacity:.5}
 .X .pvs-c:after{content:"";position:absolute;inset:0;z-index:5;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);pointer-events:none}
 .X .pvs-pic{position:relative;flex:none;height:200px;background-color:rgb(14,16,20);background-size:cover;background-position:center}
 .X .pvs-pic:after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(0deg,rgb(18,19,24) 0%,rgba(18,19,24,0) 60%)}
 .X .pvs-tx{display:flex;flex:1 1 auto;flex-direction:column;padding:16px 18px 20px}
 .X .pvs-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
 .X .pvs-n{flex:none;font-size:14px;color:rgba(200,203,216,.62);font-variant-numeric:tabular-nums}
 .X .pvs-n b{font-weight:500;color:#fff}
 .X .pvs .pv-q{margin-top:14px;font-size:26px}
 .X .pvs .pv-acts{padding-top:20px}
 .X .pvs .pv-st{margin-top:12px}
 .X .pvs-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}
 .X .pvs-nav button{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);color:#fff;cursor:pointer;appearance:none}
 .X .pvs-nav button:focus-visible{outline:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)}
 .X .pvs-dots{display:flex;gap:10px}
 .X .pvs-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.22);transition:background .25s}
 .X .pvs-dots i.on{background:GOLD}
}
.X .paf{display:none}
@container (max-width: 699px){
 .X .pvw.af .pv-hint{display:none}
 .X .pvw.af .paf{display:block}
 .X .af-hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0;font-size:12px;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:#8b9099;font-weight:500}
 .X .af-hd > span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
 .X .af-hd b{flex:none;font-size:14px;font-weight:500;letter-spacing:0;text-transform:none;color:#fff;font-variant-numeric:tabular-nums}
 .X .af-hd b span{font-weight:500;color:#6d727b}
 .X .af-seg{display:flex;gap:4px;margin-top:9px}
 .X .af-seg i{flex:1 1 0;height:3px;border-radius:2px;background:rgba(255,255,255,.16);transition:background .3s}
 .X .af-seg i.dn{background:rgba(232,190,104,.45)}
 .X .af-seg i.on{background:GOLD}
 .X .af-tr{display:flex;gap:12px;margin:13px -20px 0;padding:0 20px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-padding:0 20px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
 .X .af-tr::-webkit-scrollbar{display:none}
 .X .af-end{flex:0 0 14px}
 .X .af-c{position:relative;flex:0 0 calc(100% - 24px);box-sizing:border-box;display:flex;flex-direction:column;min-width:0;min-height:clamp(480px,calc(100vh - 222px),640px);min-height:clamp(480px,calc(100svh - 222px),640px);border:1px solid rgba(255,255,255,.08);border-radius:8px;background:#0e0f13;overflow:hidden;scroll-snap-align:start;scroll-snap-stop:always;transition:opacity .3s}
 .X .af-c:not(.on){opacity:.55}
 .X .af-po{position:relative;flex:1 1 auto;display:flex;flex-direction:column;box-sizing:border-box;min-height:208px;padding-top:54px;overflow:hidden}
 .X .af-bg{position:absolute;inset:-2px;background-color:rgb(14,16,20);background-size:cover;background-position:50% 45%;filter:contrast(1.06) saturate(1.05)}
 .X .af-gr{position:absolute;inset:0;background-image:GRAIN_URI;background-size:160px 160px;opacity:.16;mix-blend-mode:overlay;pointer-events:none}
 .X .af-vg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(130% 95% at 50% 38%,rgba(0,0,0,0) 52%,rgba(0,0,0,.5)),linear-gradient(180deg,rgba(0,0,0,.38) 0%,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 58%,rgba(14,15,19,.9) 86%,#0e0f13 97%)}
 .X .af-chip{position:absolute;left:14px;top:14px;z-index:2;box-sizing:border-box;max-width:calc(100% - 28px);margin:0;padding:7px 11px;border-radius:999px;background:rgba(0,0,0,.4);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:12px;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:#ecebe8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500}
 .X .af-pb{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px;box-sizing:border-box;width:max-content;max-width:calc(100% - 24px);margin:auto;padding:0;border:0;background:none;color:#fff;font:inherit;cursor:pointer;appearance:none;-webkit-tap-highlight-color:transparent}
 .X .af-pb i{display:flex;align-items:center;justify-content:center;width:66px;height:66px;border-radius:50%;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7),0 8px 30px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:background .2s}
 .X .af-pb svg{display:block;margin-left:5px}
 .X .af-pb:hover i,.X .af-pb:focus-visible i{background:rgba(255,255,255,.26)}
 .X .af-pb:focus-visible{outline:none}
 .X .af-pl{display:block;font-size:14px;font-weight:500;line-height:1.3;text-align:center;text-shadow:0 1px 8px rgba(0,0,0,.7)}
 .X .af-pl em{font-style:normal;color:rgba(255,255,255,.68)}
 .X .af-sc{position:relative;z-index:2;display:flex;align-items:center;gap:9px;margin:0 16px 12px;font-size:12px;font-weight:500;line-height:1;color:rgba(255,255,255,.7);font-variant-numeric:tabular-nums}
 .X .af-sc i{position:relative;flex:1 1 auto;height:2px;border-radius:1px;background:rgba(255,255,255,.22)}
 .X .af-sc b{position:absolute;left:-1px;top:-3px;width:8px;height:8px;border-radius:50%;background:GOLD}
 .X .af-tx{position:relative;flex:none;padding:8px 20px 20px}
 .X .af-q{margin:0 0 10px;font-family:SERIF_;font-size:32px;font-weight:700;line-height:1.07;letter-spacing:-.005em;color:GOLD}
 .X .af-ln{margin:0 0 12px;font-size:var(--s5);line-height:1.5;color:rgba(255,255,255,.86)}
 .X .af-cr{margin:0 0 16px;font-size:14px;line-height:1.5;color:rgba(255,255,255,.62)}
 .X .af-cr i{font-style:normal;color:GOLD}
 .X .af-cr .nw{white-space:nowrap}
 .X .af-cta{display:inline-flex;align-items:center;box-sizing:border-box;min-height:44px;margin:0;padding:12px 22px;border:0;border-radius:999px;background:#fff;color:#0c0c0e;font-family:BTNF;font-size:var(--s5);font-weight:500;line-height:1.2;text-align:left;cursor:pointer;appearance:none;transition:background .2s}
 .X .af-cta:hover{background:rgb(226,228,236)}
 .X .af-cta:focus:not(:focus-visible){outline:none}
 .X .af-cta:focus-visible{outline:2px solid rgba(255,255,255,.85);outline-offset:3px}
 .X .af-lk{display:block;width:fit-content;text-wrap:balance;margin-top:12px;font-size:var(--s5);line-height:1.5;color:GOLD;text-decoration:none;font-weight:500}
 .X .af-lk:hover{text-decoration:underline;text-underline-offset:4px}
 .X .af-dl{display:block;width:fit-content;margin-top:10px;padding:4px 0;font-size:var(--s5);line-height:1.5;color:#fff;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;text-decoration-color:rgba(255,255,255,.45)}
 .X .af-lk:after{content:"\\00a0\\2192";content:"\\00a0\\2192"/""}
 .X .af-st{margin:10px 0 0;font-size:14px;line-height:1.45;color:rgba(200,203,216,.62)}
 .X .af-dk{display:flex;align-items:center;gap:8px;box-sizing:border-box;height:64px;margin-top:12px;padding:0 10px;border:1px solid rgba(255,255,255,.09);border-radius:8px;background:#131418}
 .X .af-nx{display:flex;flex:1 1 auto;align-items:center;gap:11px;min-width:0;height:100%;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;appearance:none}
 .X .af-th{flex:none;width:44px;height:44px;border-radius:6px;background-color:rgb(14,16,20);background-size:cover;background-position:50% 45%}
 .X .af-t{display:block;flex:1 1 auto;min-width:0}
 .X .af-t b{display:block;margin-bottom:2px;font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:GOLD;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .X .af-t > span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;font-size:14px;line-height:1.3;color:#fff;overflow:hidden}
 .X .af-bt{display:flex;flex:none;align-items:center;justify-content:center;width:38px;height:38px;margin:0;padding:0;border:0;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);color:#fff;cursor:pointer;appearance:none}
 .X .af-bt svg{width:16px;height:16px;fill:currentColor}
 .X .af-bt:focus-visible,.X .af-nx:focus-visible{outline:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)}
}
.X .af-sh{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;justify-content:flex-end}
.X .af-dim{position:absolute;inset:0;background:rgba(0,0,0,.62);touch-action:none;animation:KF_FD .25s ease}
.X .af-box{position:relative;display:flex;flex-direction:column;max-height:calc(100% - 96px);border-radius:8px 8px 0 0;background:#15161a;box-shadow:0 -1px 0 rgba(255,255,255,.08),0 -20px 60px rgba(0,0,0,.5);animation:KF_SU .32s cubic-bezier(.2,.8,.2,1)}
.X .af-gb{flex:none;width:40px;height:4px;margin:12px auto 0;border-radius:2px;background:rgba(255,255,255,.25);touch-action:none}
.X .af-x{position:absolute;top:12px;right:14px;z-index:2;display:flex;align-items:center;justify-content:center;width:40px;height:40px;margin:0;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;cursor:pointer;appearance:none}
.X .af-x:focus-visible{outline:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)}
.X .af-bd{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px 22px calc(28px + env(safe-area-inset-bottom))}
.X .af-k{margin:0 52px 8px 0;font-size:12px;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:GOLD;font-weight:500}
.X .af-sh .pn{display:block;padding:0;border-radius:0;background:none;box-shadow:none;animation:none}
.X .af-sh .pq{font-family:SERIF_;font-size:22px;font-weight:700;line-height:1.12;letter-spacing:0;color:GOLD}
.X .af-sh .pd{margin-top:12px;font-size:var(--s5);line-height:1.5}
.X .af-sh .pb .ph:first-child{margin-top:20px}
.X .af-sh .tool{display:inline-block;box-sizing:border-box;min-height:42px;padding:12px 16px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(232,190,104,.6);color:GOLD;font-size:var(--s5);line-height:1.3;text-decoration:none}
.X .af-sh .btn,.X .af-sh .btn2{height:auto;min-height:44px;padding:10px 20px;white-space:normal;text-wrap:balance}
.X .af-sh .write{white-space:normal}
.X .af-sh .br.al{position:static;width:auto;margin-top:18px}
@keyframes KF_SU{from{transform:translateY(100%)}to{transform:none}}
@keyframes KF_FD{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){.X .af-box,.X .af-dim{animation:none}.X .af-c,.X .af-seg i{transition:none}}
@media (prefers-reduced-motion: reduce){.X .pn,.X .pv-live > .on{animation:none}.X .pvs-c,.X .pvs-dots i{transition:none}.X .pv-ly,.X .pv-bar i,.X .pv-ep,.X .pv-th{transition:none}}
`
const topicHref = (href, key, from = "") => {const h = href || "./contact"; return /[?#]/.test(h) ? h : h + "?topic=" + key + (from ? "&from=" + from : "") }
const sid = (i ) => (i >= 0 ? serial(i).toLowerCase() : "")
export default function ProposalCards(props ) {const {heading, sub, columns, contact, accent, items, preview, mode, startWith, steps, stepPills, hintLeft, hintRight, firstStep, bridge, bridgeLink, phoneSwipe, phoneAfisha, moreCredits, style } = props
const extraCredits = String(moreCredits || "").split("\n").map((t) => t.trim()).filter(Boolean)
const creditLine = (t ) => {const out = []
const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g
const txt = (x ) => x.replace(/ ·(?= )/g, " \u2060·")
let last = 0
let m
let n = 0
while ((m = re.exec(t))) {if (m.index > last) out.push(txt(t.slice(last, m.index)))
out.push(jsx("a", {key: "l" + n++, href: m[2], target: "_blank", rel: "noopener noreferrer", style: {color: "inherit", textDecoration: "underline", textUnderlineOffset: 2 } }, m[1])
)
last = m.index + m[0].length
}
if (last < t.length) out.push(txt(t.slice(last)))
return out
}
const list = (items || []).filter((i) => i && i.anchor && i.question)
const n = list.length
const still = RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export || RenderTarget.current() === RenderTarget.thumbnail
const player = mode === "player"
const [open, setOpen] = useState (still ? preview || "" : "")
const startAt = Math.max(0, list.findIndex((i) => i.anchor === (still && preview ? preview : startWith || "")))
const [cur, setCur] = useState (-1)
const [rest, setRest] = useState (still)
useEffect(() => {if (rest) return
let t = 0
const all = () => setRest(true)
const later = () => {t = window.setTimeout(all, 600)
}
if (document.readyState === "complete") later()
else window.addEventListener("load", later, {once: true })
window.addEventListener("pointerdown", all, {once: true, passive: true })
return () => {window.clearTimeout(t)
window.removeEventListener("load", later)
window.removeEventListener("pointerdown", all)
}
}, [rest])
const [deep, setDeep] = useState (still && !!preview)
const [vid, setVid] = useState(false)
const [pclip, setPclip] = useState("")
const [seenTop, setSeenTop] = useState ({})
const watchTop = (anchor ) => {setPclip("")
setSeenTop((s) => (s[anchor] ? s : {...s, [anchor]: true }))
setVid(true)
}
const stripRef = useRef (null)
const deepRef = useRef (null)
const trackRef = useRef (null)
const swipe = player && !!phoneSwipe
const afisha = swipe && !!phoneAfisha
const rootRef = useRef (null)
const shutRef = useRef (null)
const backTo = useRef (null)
const [narrow, setNarrow] = useState(false)
const sheet = afisha && narrow && !still
useEffect(() => {if (!deep) setPclip("")
}, [deep])
useEffect(() => {if (!afisha || still) return
const el = rootRef.current
if (!el) return
const check = () => setNarrow(el.offsetWidth > 0 && el.offsetWidth <= 699)
check()
if (typeof ResizeObserver === "undefined") {window.addEventListener("resize", check)
return () => window.removeEventListener("resize", check)
}
const ro = new ResizeObserver(check)
ro.observe(el)
return () => ro.disconnect()
}, [afisha, still])
useEffect(() => {if (!afisha || still) return
const root = rootRef.current
if (!root) return
const clean = /[​-‍⁠﻿]/g
const norm = (x ) => String(x || "").replace(clean, "").replace(/\s+/g, "")
const rows = (el ) => {const cs = getComputedStyle(el)
const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.07
return Math.max(1, Math.round(el.offsetHeight / lh))
}
let sig = ""
const run = (force ) => {const qs = Array.from(root.querySelectorAll(".af-q"))
if (!qs.length || !qs[0].offsetWidth) return
const h = document.documentElement
const marked = h.classList.contains("translated-ltr") || h.classList.contains("translated-rtl") || !/^en/i.test(h.lang || "en") || (window ).__siteTranslated === true
const now = marked || qs.some((q, i) => !!list[i] && norm(q.textContent) !== norm(list[i].question))
const sg = (now ? "1" : "0") + "|" + root.offsetWidth + "|" + qs.map((q) => norm(q.textContent)).join("|")
if (sg === sig && !force) return
sig = sg
qs.forEach((q, i) => {q.style.removeProperty("font-size")
const box = q.parentElement
if (!now || !list[i] || !box) return
const c = document.createElement("p")
c.className = "af-q notranslate"
c.setAttribute("translate", "no")
c.setAttribute("aria-hidden", "true")
c.textContent = list[i].question
c.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;width:" + q.offsetWidth + "px"
box.appendChild(c)
const want = rows(c)
box.removeChild(c)
let fs = parseFloat(getComputedStyle(q).fontSize)
while (rows(q) > want && fs - 1 >= 26) {fs -= 1
q.style.setProperty("font-size", fs + "px")
}
})
}
const again = () => run(true)
run(true)
const t = window.setInterval(() => run(), 900)
window.addEventListener("resize", again)
window.addEventListener("site-translation", again)
const fonts = (document ).fonts
if (fonts && fonts.ready) fonts.ready.then(again).catch(() => {})
if (fonts && fonts.addEventListener) fonts.addEventListener("loadingdone", again)
return () => {window.clearInterval(t)
window.removeEventListener("resize", again)
window.removeEventListener("site-translation", again)
if (fonts && fonts.removeEventListener) fonts.removeEventListener("loadingdone", again)
}
}, [afisha, still, list.map((i) => i.question).join("|")])
const sheetOpen = sheet && deep && n > 0
useEffect(() => {if (!sheetOpen) return
const b = shutRef.current
if (b) b.focus({preventScroll: true })
const onEsc = (e ) => {if (e.key === "Escape") setDeep(false)
}
window.addEventListener("keydown", onEsc)
return () => {window.removeEventListener("keydown", onEsc)
const r = backTo.current
if (r && r.isConnected) r.focus({preventScroll: true })
}
}, [sheetOpen])
const cols = Math.max(1, Math.min(4, columns || 4))
const id = (player ? "pv" : "pc") + cols
const ci = cur >= 0 && cur < n ? cur : startAt
const pic = (k ) => rest || k === ci || k === (ci + 1) % n
const go = (k ) => {if (!n) return
setCur(((k % n) + n) % n)
setVid(false)
}
useEffect(() => {if (still) return
const byHash = (to , wait = 450) => {const h = (typeof to === "string" ? to : location.hash || "").slice(1).toLowerCase()
const k = list.findIndex((i) => i.anchor === h)
const row = h === REVIEW
if (!h || (k < 0 && !row)) return false
if (row) {if (document.querySelector(".af-sh")) setDeep(false)
} else if (player) {setCur(k)
setVid(false)
} else setOpen(h)
setTimeout(() => {const all = Array.from(document.querySelectorAll(row ? '[id^="' + REVIEW + '"]' : player ? "[data-player]" : '[data-card="' + h + '"]'))
const el = all.find((x) => x.getBoundingClientRect().height > 0)
if (!el) return
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
window.scrollTo({top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 148 * (el.currentCSSZoom || 1)), behavior: calm ? "auto" : "smooth" })
}, wait)
return true
}
const byLink = (e ) => {if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
const t = e.target
const a = t && t.closest ? (t.closest('a[href*="#"]') ) : null
if (!a || a.target === "_blank" || a.getAttribute("aria-disabled") === "true") return
if (a.pathname.replace(/\/$/, "") !== location.pathname.replace(/\/$/, "") || !byHash(a.hash, 60)) return
e.preventDefault()
e.stopPropagation()
}
byHash()
window.addEventListener("hashchange", byHash)
document.addEventListener("click", byLink, true)
return () => {window.removeEventListener("hashchange", byHash)
document.removeEventListener("click", byLink, true)
}
}, [still, player, list.map((i) => i.anchor).join()])
useEffect(() => {if (!player || still) return
const s = stripRef.current
if (!s || s.scrollWidth <= s.clientWidth + 2) return
const t = s.children[ci]
if (!t) return
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
s.scrollTo({left: Math.max(0, t.offsetLeft - (s.clientWidth - t.offsetWidth) / 2), behavior: calm ? "auto" : "smooth" })
}, [ci, player, still])
const ciRef = useRef(ci)
ciRef.current = ci
const placed = useRef(false)
const tick = useRef(0)
const steer = useRef(-1)
const steerT = useRef(0)
const freeTrack = () => {steer.current = -1
}
const slideAt = (k ) => {const tr = trackRef.current
if (!tr || !tr.children.length) return 0
const a = tr.children[0]
const b = tr.children[Math.max(0, Math.min(n - 1, k))]
return b.offsetLeft - a.offsetLeft
}
const inView = () => {const tr = trackRef.current
if (!tr || tr.children.length < 2) return 0
const step = (tr.children[1] ).offsetLeft - (tr.children[0] ).offsetLeft
return step > 0 ? Math.max(0, Math.min(n - 1, Math.round(tr.scrollLeft / step))) : 0
}
const settle = () => {const k = steer.current
steer.current = -1
const tr = trackRef.current
if (k < 0 || !tr || inView() === k) return
tr.scrollTo({left: slideAt(k), behavior: "auto" })
}
useEffect(() => {if (!swipe) return
const tr = trackRef.current
if (!tr || !tr.offsetWidth) return
if (placed.current && inView() === ci) {if (steer.current >= 0 && steer.current !== ci) {window.clearTimeout(steerT.current)
steer.current = -1
tr.scrollTo({left: slideAt(ci), behavior: "auto" })
}
return
}
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
steer.current = ci
window.clearTimeout(steerT.current)
steerT.current = window.setTimeout(settle, 1200)
tr.scrollTo({left: slideAt(ci), behavior: placed.current && !calm ? "smooth" : "auto" })
placed.current = true
}, [ci, swipe])
useEffect(() => {if (!swipe) return
const tr = trackRef.current
if (!tr || typeof ResizeObserver === "undefined") return
let w = 0
const ro = new ResizeObserver(() => {if (!tr.offsetWidth || tr.offsetWidth === w) return
w = tr.offsetWidth
tr.scrollTo({left: slideAt(ciRef.current), behavior: "auto" })
placed.current = true
})
ro.observe(tr)
return () => ro.disconnect()
}, [swipe])
const onTrack = () => {if (tick.current) return
tick.current = window.requestAnimationFrame(() => {tick.current = 0
const k = inView()
if (steer.current >= 0) {if (k === steer.current) steer.current = -1
return
}
if (k !== ciRef.current) {setCur(k)
setVid(false)
}
})
}
const flipDeep = () => {const nx = !deep
setDeep(nx)
if (!nx || still || sheet) return
setTimeout(() => {const el = deepRef.current
if (!el) return
const r = el.getBoundingClientRect()
const vh = window.innerHeight
if (r.top < vh * 0.72) return
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
window.scrollBy({top: r.top - vh * 0.42, behavior: calm ? "auto" : "smooth" })
}, 60)
}
const openStep = (i , el ) => {backTo.current = el
if (i !== ci) {setCur(i)
setVid(false)
}
if (sheet) {setDeep(true)
return
}
if (!deep) flipDeep()
}
const onKey = (e ) => {if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
const tag = (e.target && e.target.tagName) || ""
if (tag === "VIDEO" || tag === "INPUT" || tag === "TEXTAREA") return
e.preventDefault()
const j = (((ci + (e.key === "ArrowLeft" ? -1 : 1)) % n) + n) % n
go(j)
const s = stripRef.current
if (s && s.contains(e.target)) {setTimeout(() => {const b = s.querySelectorAll("button")[j]
if (b) b.focus({preventScroll: true })
}, 0)
}
}
const active = list.findIndex((i) => i.anchor === open)
const rowEnd = active < 0 ? -1 : Math.min(n - 1, Math.floor(active / cols) * cols + cols - 1)
const it = player ? (deep && n ? list[ci] : null) : active >= 0 ? list[active] : null
const itIdx = player ? ci : active
const panel = it ? (jsx("div", {className: "pn", id: "panel-" + it.anchor, key: "panel" }, jsx("div", {className: "pa" }, jsx("p", {className: "pq" }, it.question), jsx("p", {className: "pd" }, it.decision), jsx("p", {className: "ph" }, /workshop/i.test(it.kicker || "") ? "What you get from the workshop" : /field notebook/i.test(it.kicker || "") ? "What the first field days will give" : "What you get from the pilot project"), jsx("ul", null, lines(it.gets).map((g, i) => (jsx("li", {key: i }, g)
)))), jsx("div", {className: "pb" }, jsx("p", {className: "ph" }, "A first step that takes one hour"), lines(it.step).map((s, i) => (jsx("p", {className: "ps", key: i }, s)
)), it.toolLink ? (jsx("p", {className: "pt", key: "t-" + it.anchor }, jsx(Out, {className: "tool", href: it.toolLink }, jsx(ToolName, {label: it.toolLabel }), "\u00a0\u2060", ext(it.toolLink) ? "↗" : "→"))
) : null, jsx(Clip, {key: it.anchor, src: it.clip, poster: it.clipPoster, label: it.clipLabel, title: it.toolLabel, on: pclip === it.anchor, seen: !!seenTop[it.anchor], onOpen: () => {setVid(false); setPclip(it.anchor) }, onClose: () => setPclip("") }), it.then ? jsx("p", {className: "ps th", key: "n-" + it.anchor }, it.then) : null, it.then && it.thenLink ? (jsx("p", {className: "pt", key: "m-" + it.anchor }, jsx(Out, {className: "tool", href: it.thenLink }, jsx(ToolName, {label: it.thenLabel || "" }), "\u00a0\u2060", ext(it.thenLink) ? "↗" : "→"))
) : null, it.stage ? jsx("p", {className: "stg" }, it.stage) : null, bridge && !it.noBridge ? (jsx("div", {className: "br" }, jsx("p", null, bridge), jsx(Out, {className: "brl", href: topicHref(contact, "result", sid(itIdx)) }, bridgeLink || "Send the result of the first step \u2060→"))
) : null, jsx("div", {className: "acts" }, it.pdf ? (jsx("a", {className: "btn", ...(pending(it.pdf) ? {"aria-disabled": true, onClick: (e) => e.preventDefault(), href: "#" + it.anchor } : {href: it.pdf, target: "_blank", rel: "noopener" }) }, DL)
) : null, it.pdf ? jsx("p", {className: "nt" }, DLNOTE) : null, it.sample ? (jsx("a", {className: "btn2", ...(pending(it.sample) ? {"aria-disabled": true, onClick: (e) => e.preventDefault(), href: "#" + it.anchor } : {href: it.sample, target: "_blank", rel: "noopener" }) }, "See a sample of the result (PDF)")
) : null, jsx("p", {className: "fc", key: "fc-" + it.anchor }, /field notebook/i.test(it.kicker || "") ? CALLNB : CALL), jsx(Out, {className: "write", href: topicHref(contact, "project", sid(itIdx)) }, "Write one line about the decision ahead", " \u2060→")), it.also && it.alsoLink ? (jsx("div", {className: "br al", key: "a-" + it.anchor }, jsx("p", null, it.also), jsx("a", {className: "brl", href: it.alsoLink }, (it.alsoLabel || "") + "\u00a0\u2060→"))
) : null, credit(it.caption) ? jsx("p", {className: "pc" }, credit(it.caption)) : null))
) : null
const cells = []
if (!player)
list.forEach((c, i) => {const on = i === active
const flip = () => setOpen(on ? "" : c.anchor)
cells.push(jsx("div", {key: c.anchor, id: c.anchor, "data-card": c.anchor, className: "cd" + (on ? " on" : ""), role: "button", tabIndex: 0, "aria-expanded": on, "aria-controls": "panel-" + c.anchor, onClick: flip, onKeyDown: (e) => {if (e.key === "Enter" || e.key === " ") {e.preventDefault()
flip()
}
}, style: {backgroundImage: "linear-gradient(180deg, rgba(4, 8, 12, 0.42) 0%, rgba(4, 8, 12, 0.3) 38%, rgba(4, 8, 12, 0.86) 100%), url(" + c.image + ")" } }, jsx("p", {className: "kk" }, jsx("span", {className: "kt" }, c.kicker), jsx("span", {className: "sn", translate: "no" }, serial(i))), jsx("p", {className: "qq" }, c.question), jsx("p", {className: "ln" }, c.line), jsx("span", {className: "ft" }, jsx("span", {className: "cp" }, place(c.caption)), jsx("svg", {width: "12", height: "8", viewBox: "0 0 12 8", "aria-hidden": "true" }, jsx("path", {d: "M1 1.5l5 5 5-5", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }))))
)
if (i === rowEnd && panel) cells.push(panel)
})
const pi = n ? list[ci] : null
const stepRows = lines(steps)
const view =
player && pi ? (jsx(jsx.F, null, stepRows.length ? (jsx("div", {className: stepPills ? "pv-steps stp" : "pv-steps" }, stepRows.map((s, i) => {const k = s.indexOf("|")
if (stepPills) {const lab = k > 0 ? s.slice(0, k).trim() : ""
const m = lab.match(/^(\S+)\s*·\s*(.+)$/)
const last = i === stepRows.length - 1
return (jsx("div", {key: i, className: last ? "stp-i stp-g" : "stp-i" }, jsx("div", {className: "stp-h" }, jsx("span", {className: "stp-p" }, m ? (jsx(jsx.F, null, jsx("span", {className: "stp-n" }, m[1]), " · " + m[2])
) : (lab
)), last ? null : (jsx("span", {className: i === stepRows.length - 2 ? "stp-l stp-w" : "stp-l", "aria-hidden": "true" }, jsx("svg", {viewBox: "0 0 8 12", width: "8", height: "12" }, jsx("path", {d: "M1.5 1 L6.5 6 L1.5 11", fill: "none", stroke: "currentColor", strokeWidth: "1.3" })))
)), jsx("p", null, (k > 0 ? s.slice(k + 1) : s).split("|").map((t, j) => jsx("span", {key: j, style: {display: "block" } }, t.trim()))))
)
}
return (jsx("p", {key: i }, k > 0 ? (jsx(jsx.F, null, jsx("b", null, s.slice(0, k)), s.slice(k + 1))
) : (s
))
)
}))
) : null, jsx("div", {className: swipe ? (afisha ? "pvw sw af" : "pvw sw") : "pvw", "data-player": "", onKeyDown: onKey }, list.map((c) => (jsx("span", {key: c.anchor, id: c.anchor, className: "pv-ak", "aria-hidden": "true" })
)), hintLeft || hintRight ? (jsx("p", {className: "pv-hint" }, jsx("span", null, hintLeft), jsx("span", null, hintRight))
) : null, jsx("div", {className: "pv" }, jsx("div", {className: "pv-sg" }, jsx("div", {className: "pv-tx" }, jsx("div", {className: "pv-top" }, jsx("div", {className: "pv-kl" }, list.map((c, i) => (jsx("p", {key: c.anchor, className: "pv-k" + (i === ci ? " on" : ""), "aria-hidden": i !== ci }, c.kicker)
))), jsx("div", {className: "pv-ctl" }, jsx("button", {type: "button", "aria-label": "Previous question", onClick: () => go(ci - 1) }, jsx(Chev, {back: true })), jsx("span", {translate: "no" }, jsx("b", null, serial(ci)), " / ", two(n)), jsx("button", {type: "button", "aria-label": "Next question", onClick: () => go(ci + 1) }, jsx(Chev)))), jsx("div", {className: "pv-live", "aria-live": "polite" }, list.map((c, i) => {const tchip = c.toolChip || chipOf(c.toolLabel)
return (jsx("div", {key: c.anchor, className: i === ci ? "on" : "", "aria-hidden": i !== ci }, jsx("p", {className: "pv-q" }, c.question), jsx("p", {className: "pv-ln" }, c.line), jsx("p", {className: "pv-ch" }, lines(c.facts).map((f, j) => (jsx("span", {key: j, className: "pv-c" }, f)
)), firstStep ? jsx("span", {className: "pv-c" }, firstStep) : null, tchip ? jsx("span", {className: "pv-c" }, jsx(ToolName, {label: tchip })) : null))
)
})), jsx("div", {className: "pv-acts" + (pending(pi.pdf) ? "" : " dl") }, jsx("button", {type: "button", className: "pv-b1", "aria-expanded": deep, "aria-controls": "panel-" + pi.anchor, onClick: flipDeep }, deep ? "Close the first step" : "Open the first step"), pending(pi.pdf) ? null : jsx("a", {className: "btn2", key: "d-" + pi.anchor, href: pi.pdf, target: "_blank", rel: "noopener" }, DL), jsx(Out, {className: "pv-b2", href: topicHref(contact, "project", sid(ci)) }, "Write one line about the decision ahead", " \u2060→")), jsx("div", {className: "pv-stl" }, list.map((c, i) => (jsx("p", {key: c.anchor, className: "pv-st" + (i === ci ? " on" : ""), "aria-hidden": i !== ci }, c.stage)
)))), jsx("div", {className: "pv-pic" }, list.map((c, i) => (jsx("span", {key: c.anchor, className: "pv-ly" + (i === ci ? " on" : ""), style: pic(i) ? {backgroundImage: "url(" + c.image + ")" } : undefined })
)), vid && pi.clip && !swipe ? (jsx("div", {className: "pv-vd" }, jsx(SoundVideo, {key: pi.anchor, src: pi.clip, poster: pi.clipPoster }), jsx("button", {type: "button", className: "pv-vx", onClick: () => setVid(false) }, "Close the video"))
) : (jsx(jsx.F, null, pi.clip ? (jsx("button", {type: "button", className: "pv-w", onClick: () => !pending(pi.clip || "") && watchTop(pi.anchor) }, jsx("i", {"aria-hidden": "true" }), jsx("span", null, pi.clipLabel || "Watch 40 seconds", " \u2060", jsx("small", null, "· With sound")))
) : null, jsx("p", {className: "pv-cap" }, place(pi.caption)))
))), jsx("ul", {className: "pv-strip", "data-kk-off": "", ref: stripRef, "aria-label": hintLeft || "Questions" }, list.map((c, i) => (jsx("li", {key: c.anchor }, jsx("button", {type: "button", className: "pv-ep" + (i === ci ? " on" : ""), "aria-current": i === ci ? "true" : undefined, onClick: () => go(i) }, jsx("span", {className: "pv-th", style: {backgroundImage: "url(" + small(c.image) + ")" } }), jsx("span", {className: "pv-en", translate: "no" }, serial(i)), jsx("span", {className: "pv-et" }, c.short || c.question)))
))), jsx("div", {className: "pv-bar", "aria-hidden": "true" }, jsx("i", {style: {left: (ci * 100) / n + "%", width: 100 / n + "%" } }))), swipe && !afisha ? (jsx("div", {className: "pvs" }, jsx("div", {className: "pvs-tr", ref: trackRef, onScroll: onTrack, onTouchStart: freeTrack, onPointerDown: freeTrack, onWheel: freeTrack }, list.map((c, i) => {const tchip = c.toolChip || chipOf(c.toolLabel)
const on = i === ci
return (jsx("div", {key: c.anchor, className: on ? "pvs-c on" : "pvs-c", role: "group", "aria-label": serial(i) + " · " + (c.short || c.question) }, jsx("div", {className: "pvs-pic", style: {backgroundImage: "url(" + mid(c.image) + ")" } }, vid && on && c.clip ? (jsx("div", {className: "pv-vd" }, jsx(SoundVideo, {key: c.anchor, src: c.clip, poster: c.clipPoster }), jsx("button", {type: "button", className: "pv-vx", onClick: () => setVid(false) }, "Close the video"))
) : (jsx(jsx.F, null, c.clip ? (jsx("button", {type: "button", className: "pv-w", onClick: () => {if (pending(c.clip || "")) return; if (!on) setCur(i); watchTop(c.anchor) } }, jsx("i", {"aria-hidden": "true" }), jsx("span", null, c.clipLabel || "Watch 40 seconds", " \u2060", jsx("small", null, "· With sound")))
) : null, jsx("p", {className: "pv-cap" }, place(c.caption)))
)), jsx("div", {className: "pvs-tx" }, jsx("div", {className: "pvs-top" }, jsx("p", {className: "pv-k" }, c.kicker), jsx("span", {className: "pvs-n", translate: "no" }, jsx("b", null, serial(i)), " / ", two(n))), jsx("p", {className: "pv-q" }, c.question), jsx("p", {className: "pv-ln" }, c.line), jsx("p", {className: "pv-ch" }, lines(c.facts).map((f, j) => (jsx("span", {key: j, className: "pv-c" }, f)
)), firstStep ? jsx("span", {className: "pv-c" }, firstStep) : null, tchip ? jsx("span", {className: "pv-c" }, jsx(ToolName, {label: tchip })) : null), jsx("div", {className: "pv-acts" + (pending(c.pdf) ? "" : " dl") }, jsx("button", {type: "button", className: "pv-b1", "aria-expanded": on && deep, "aria-controls": "panel-" + c.anchor, onClick: () => {if (on) {flipDeep(); return } setCur(i); setVid(false); if (!deep) flipDeep() } }, on && deep ? "Close the first step" : "Open the first step"), pending(c.pdf) ? null : jsx("a", {className: "btn2", href: c.pdf, target: "_blank", rel: "noopener" }, DL), jsx(Out, {className: "pv-b2", href: topicHref(contact, "project", sid(i)) }, "Write one line about the decision ahead", " \u2060→")), c.stage ? jsx("p", {className: "pv-st" }, c.stage) : null))
)
})), jsx("div", {className: "pvs-nav" }, jsx("button", {type: "button", "aria-label": "Previous question", onClick: () => go(ci - 1) }, jsx(Chev, {back: true })), jsx("span", {className: "pvs-dots", "aria-hidden": "true" }, list.map((c, i) => (jsx("i", {key: c.anchor, className: i === ci ? "on" : "" })
))), jsx("button", {type: "button", "aria-label": "Next question", onClick: () => go(ci + 1) }, jsx(Chev))))
) : null, afisha ? (jsx("div", {className: "paf" }, jsx("p", {className: "af-hd" }, jsx("span", null, hintLeft || "Eight questions"), jsx("b", {translate: "no" }, serial(ci), " ", jsx("span", null, "/ ", two(n)))), jsx("div", {className: "af-seg", "aria-hidden": "true" }, list.map((c, i) => (jsx("i", {key: c.anchor, className: i === ci ? "on" : i < ci ? "dn" : "" })
))), jsx("div", {className: "af-tr", ref: trackRef, onScroll: onTrack, onTouchStart: freeTrack, onPointerDown: freeTrack, onWheel: freeTrack }, list.map((c, i) => {const on = i === ci
const tchip = c.toolChip || chipOf(c.toolLabel)
const cr = lines(c.facts)
if (firstStep) cr.push(firstStep)
if (tchip) cr.push(jsx(ToolName, {label: tchip, keep: true }))
return (jsx("div", {key: c.anchor, className: on ? "af-c on" : "af-c", role: "group", "aria-label": serial(i) + " · " + (c.short || c.question) }, jsx("div", {className: "af-po" }, jsx("span", {className: "af-bg", style: pic(i) ? {backgroundImage: "url(" + mid(c.image) + ")" } : undefined }), jsx("span", {className: "af-gr" }), jsx("span", {className: "af-vg" }), vid && on && c.clip ? (jsx("div", {className: "pv-vd" }, jsx(SoundVideo, {key: c.anchor, src: c.clip, poster: c.clipPoster }), jsx("button", {type: "button", className: "pv-vx", onClick: () => setVid(false) }, "Close the video"))
) : (jsx(jsx.F, null, jsx("p", {className: "af-chip" }, c.kicker), c.clip ? (jsx("button", {type: "button", className: "af-pb", onClick: () => {if (pending(c.clip || "")) return; if (!on) setCur(i); watchTop(c.anchor) } }, jsx("i", {"aria-hidden": "true" }, jsx("svg", {width: "19", height: "22", viewBox: "0 0 19 22" }, jsx("path", {d: "M0 0L19 11L0 22z", fill: "#fff" }))), jsx("span", {className: "af-pl" }, c.clipLabel || "Watch 40 seconds", " ⁠", jsx("em", null, "· With sound")))
) : null, c.clip ? (jsx("p", {className: "af-sc", translate: "no", "aria-hidden": "true" }, jsx("span", null, "0:00"), jsx("i", null, jsx("b")), jsx("span", null, mmss(secs(c.clipLabel))))
) : null)
)), jsx("div", {className: "af-tx" }, jsx("p", {className: "af-q" }, c.question), jsx("p", {className: "af-ln" }, c.line), cr.length ? (jsx("p", {className: "af-cr" }, cr.map((x, j) => (jsx(Fragment, {key: j }, j ? (jsx(jsx.F, null, jsx("i", {"aria-hidden": "true", translate: "no" }, "\u00a0·"), " ")
) : null, jsx("span", {className: typeof x === "string" && x.length < 17 ? "nw" : undefined }, x))
)))
) : null, jsx("button", {type: "button", className: "af-cta", "aria-expanded": on && deep, "aria-controls": "panel-" + c.anchor, onClick: (e) => openStep(i, e.currentTarget) }, "Open the first step"), pending(c.pdf) ? null : jsx("a", {className: "af-dl", href: c.pdf, target: "_blank", rel: "noopener" }, DL), jsx(Out, {className: "af-lk", href: topicHref(contact, "project", sid(i)) }, "Write one line about the decision ahead"), c.stage ? jsx("p", {className: "af-st" }, c.stage) : null))
)
}), jsx("i", {className: "af-end", "aria-hidden": "true" })), n ? (jsx("div", {className: "af-dk" }, jsx("button", {type: "button", className: "af-nx", onClick: () => go(ci + 1) }, jsx("span", {className: "af-th", style: {backgroundImage: "url(" + small(list[(ci + 1) % n].image) + ")" } }), jsx("span", {className: "af-t" }, jsx("b", null, "Up next"), jsx("span", {key: ci }, jsx("span", {translate: "no" }, serial((ci + 1) % n)), " · " + (list[(ci + 1) % n].short || list[(ci + 1) % n].question)))), jsx("button", {type: "button", className: "af-bt", "aria-label": "Previous question", onClick: () => go(ci - 1) }, jsx(TrackPrev)), jsx("button", {type: "button", className: "af-bt", "aria-label": "Next question", onClick: () => go(ci + 1) }, jsx(TrackNext)))
) : null)
) : null), panel && !sheet ? (jsx("div", {className: "pv-deep", ref: deepRef }, panel)
) : null, panel && sheet && typeof document !== "undefined"
? createPortal(jsx("div", {className: id, style: {fontFamily: BTN, color: "#fff" } }, jsx("div", {className: "af-sh", role: "dialog", "aria-modal": "true", "aria-label": pi.question }, jsx("div", {className: "af-dim", onClick: () => setDeep(false) }), jsx("div", {className: "af-box" }, jsx("span", {className: "af-gb", "aria-hidden": "true" }), jsx("button", {type: "button", className: "af-x", ref: shutRef, "aria-label": "Close the first step", onClick: () => setDeep(false) }, jsx("svg", {width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true" }, jsx("path", {d: "M3 3l10 10M13 3L3 13", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }))), jsx("div", {className: "af-bd", "data-lenis-prevent": "" }, jsx("p", {className: "af-k" }, jsx("span", {translate: "no" }, serial(ci) + " / " + two(n) + " · "), pi.kicker), panel)))),
document.body
)
: null)
) : null
const css = CSS.split(".X ").join("." + id + " ")
.split("KF_").join(id + "_")
.split("GOLD").join(accent || "rgb(232, 190, 104)")
.split("SERIF_").join(SERIF)
.split("BTNF").join(BTN)
.split("NAMEF").join(FONT)
.split("NITEMS").join(String(Math.max(1, n)))
.split("COLS").join(String(cols))
.split("MINH").join(String(cols >= 4 ? 300 : cols === 2 ? 260 : 236))
.split("QSZ").join(String(cols >= 4 ? 23 : 25))
.split("GRAIN_URI").join(GRAIN)
return (jsx("div", {className: id, ref: rootRef, style: {...style, width: "100%", containerType: "inline-size", fontFamily: BTN, color: "#fff" } }, jsx("style", {dangerouslySetInnerHTML: {__html: css } }), heading ? jsx("p", {className: "hh" }, heading) : null, sub ? jsx("p", {className: "ss" }, sub) : null, player ? view : jsx("div", {className: "gr" }, cells), list.some((i) => credit(i.caption)) || extraCredits.length ? (jsx("details", {className: "crd" }, jsx("summary", null, "Photo credits"), jsx("ul", {className: "crl" }, list.filter((i) => credit(i.caption)).map((i) => (jsx("li", {key: i.anchor }, String(i.caption).replace(/ ·(?= )/g, " \u2060·"))
)), extraCredits.map((t, k) => (jsx("li", {key: "x" + k }, creditLine(t))
))))
) : null)
)
}
ProposalCards.displayName = "ProposalCards"
ProposalCards.defaultProps = {heading: "Eight questions. Each has a first step",
sub: "",
columns: 4,
contact: "./contact",
accent: "rgb(232, 190, 104)",
items: [],
preview: "",
mode: "grid",
startWith: "",
steps: "",
stepPills: false,
hintLeft: "",
hintRight: "",
firstStep: "First step: about one hour",
bridge: "",
bridgeLink: "Send the result of the first step \u2060→",
phoneSwipe: false,
phoneAfisha: false,
moreCredits: "",
}
const inPlayer = (p ) => p.mode !== "player"
