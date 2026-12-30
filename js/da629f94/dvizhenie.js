import { shirina, pri_smene } from "./shirina.js"

const myagko = "cubic-bezier(.22,1,.36,1)"
const pruzhina = "linear(0,.011 1.7%,.045 3.6%,.114 6.2%,.276 11.2%,.456 16.7%,.576 20.9%,.674 25.1%,.756 29.5%,.824 34.3%,.881 39.7%,.926 46.2%,.96 54.3%,.984 65.7%,.997 85.7%,1)"
const VIDY = {
    podem: { sek: 0.7, krivaya: myagko, dolya: 0.2 },
    podem_pozzhe: { sek: 0.7, zhdat: 1.2, krivaya: myagko, dolya: 0.2 },
    podpis: { sek: 1, krivaya: pruzhina, dolya: 0.5 },
    kartinka: { sek: 0.9, zhdat: 0.1, krivaya: myagko, dolya: 0.25 },
    otdalenie: { sek: 1.2, krivaya: myagko, dolya: 0.2 },
    shapka: { sek: 1.3, zhdat: 0.5, srazu: true },
    spisok: { sek: 0.8, zhdat: 0.8, srazu: true },
    kontakt: { sek: 0.7, srazu: true },
}
const koren = document.documentElement
const umeet_linear = typeof CSS !== "undefined" && CSS.supports("transition-timing-function", "linear(0,1)")
const vid = (el) => VIDY[el.getAttribute("data-dvizh-" + shirina(true))]
export const zhurnal = { zhdut: 0, prishlo: 0, doshlo: 0 }
window.__dvizhenie = zhurnal

function igrat(el, v) {
    if (el.classList.contains("prishlo")) return
    const s = getComputedStyle(el)
    const ot = { opacity: s.opacity, transform: s.transform }
    el.classList.add("prishlo")
    zhurnal.prishlo++
    const kuda = getComputedStyle(el)
    const x = el.animate([ot, { opacity: kuda.opacity, transform: kuda.transform }], {
        duration: v.sek * 1000,
        delay: (v.zhdat || 0) * 1000,
        easing: v.krivaya[0] === "l" && !umeet_linear ? myagko : v.krivaya,
        fill: "backwards",
    })
    const konec = () => {
        if (el.classList.contains("doshlo")) return
        el.classList.add("doshlo")
        zhurnal.doshlo++
    }
    x.onfinish = x.oncancel = konec
}

const porogi = Array.from({ length: 100 }, (_, i) => i / 100)
const glaz = new IntersectionObserver((zapisi) => {
    for (const z of zapisi) {
        const v = vid(z.target)
        if (!v) continue
        const h = Math.min(z.boundingClientRect.height, innerHeight)
        if (!z.isIntersecting || (h && z.intersectionRect.height / h < v.dolya)) continue
        glaz.unobserve(z.target)
        igrat(z.target, v)
    }
}, { threshold: porogi })

export function dvizhenie(gde = document) {
    if (!koren.classList.contains("dvizhenie")) return
    zhurnal.zhdut = 0
    for (const el of gde.querySelectorAll("[data-dvizh-k],[data-dvizh-p],[data-dvizh-t]")) {
        if (el.classList.contains("prishlo") || el.classList.contains("doshlo")) continue
        const v = vid(el)
        if (!v) continue
        zhurnal.zhdut++
        if (!v.srazu) glaz.observe(el)
        else {
            zhurnal.prishlo++
            setTimeout(() => {
                el.classList.add("prishlo", "doshlo")
                zhurnal.doshlo++
            }, ((v.zhdat || 0) + v.sek) * 1000 + 100)
        }
    }
}
pri_smene(() => dvizhenie())
