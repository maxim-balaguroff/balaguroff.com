const TOLKO = /(?:^|\s)tolko-([kpt]+)(?=\s|$)/
const vynuto = new Map()
const slushayut = new Set()

const koren_ = document.documentElement
const perelom = () => +koren_.getAttribute("data-perelom") || 1200
export const shirina = (glavnoe = true) => {
    const w = window.innerWidth
    return w < 810 ? "t" : w < (glavnoe ? perelom() : 1200) ? "p" : "k"
}
export const v_glavnom = (el) => !!el.closest("#main")

const nuzhen = (el, glavnoe) => {
    const m = TOLKO.exec(el.getAttribute("class") || "")
    return !m || m[1].includes(shirina(glavnoe))
}

export function rasstavit(koren = document.body) {
    for (const [metka, x] of vynuto) {
        if (!metka.isConnected) vynuto.delete(metka)
        else if (nuzhen(x.el, x.glavnoe)) {
            metka.replaceWith(x.el)
            vynuto.delete(metka)
        }
    }
    for (const el of koren.querySelectorAll('[class*="tolko-"]')) {
        if (!el.isConnected) continue
        const glavnoe = v_glavnom(el)
        if (nuzhen(el, glavnoe)) continue
        const metka = document.createComment("")
        el.replaceWith(metka)
        vynuto.set(metka, { el, glavnoe })
    }
}

export function zabyt_vne() {
    for (const [metka, x] of vynuto)
        if (!x.glavnoe) {
            metka.remove()
            vynuto.delete(metka)
        }
}

export const pri_smene = (f) => (slushayut.add(f), () => slushayut.delete(f))

export const otmetit_shirinu = () => koren_.setAttribute("data-shir", shirina(true))

let bylo = ""
const vid = () => shirina(true) + shirina(false)
addEventListener("resize", () => {
    const stalo = vid()
    if (stalo === bylo) return
    bylo = stalo
    otmetit_shirinu()
    rasstavit()
    slushayut.forEach((f) => f())
})
export const nachat = () => {
    bylo = vid()
    otmetit_shirinu()
    rasstavit()
}
