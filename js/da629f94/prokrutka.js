const DOEZD = 0.5
const krivaya = (t) => Math.min(1, 1.001 - 2 ** (-10 * t))
const tiho = matchMedia("(prefers-reduced-motion: reduce)")
const koren = document.documentElement

let tekushchee = 0, tsel = 0, ot = 0, proshlo = 0, chas = 0, raf = 0
const predel = () => koren.scrollHeight - innerHeight
const postavit = (y) => scrollTo({ top: y, behavior: "instant" })

function kadr(t) {
    const dt = chas ? (t - chas) / 1000 : 0
    chas = t
    proshlo += dt
    const dolya = Math.min(1, proshlo / DOEZD)
    tekushchee = dolya >= 1 ? tsel : ot + (tsel - ot) * krivaya(dolya)
    postavit(tekushchee)
    raf = dolya >= 1 ? 0 : requestAnimationFrame(kadr)
    if (!raf) koren.classList.remove("edet")
}
export function doehat(y) {
    y = Math.round(Math.max(0, Math.min(predel(), y)))
    if (tiho.matches) return postavit(y)
    if (!raf) tekushchee = scrollY
    tsel = y
    if (tsel === Math.round(tekushchee) && !raf) return
    ot = tekushchee
    proshlo = 0
    chas = 0
    koren.classList.add("edet")
    if (!raf) raf = requestAnimationFrame(kadr)
}
export function vstat() {
    cancelAnimationFrame(raf)
    raf = 0
    koren.classList.remove("edet")
}
const stoit = () => koren.style.overflow === "hidden" || document.body.style.overflow === "hidden" || document.querySelector("[data-prokrutka-stoit]")
const svoya_prokrutka = (put) => {
    for (const el of put) {
        if (el === document.body || el === koren || !(el instanceof Element)) break
        if (el.hasAttribute("data-lenis-prevent") || /auto|scroll/.test(getComputedStyle(el).overflowY)) return true
    }
    return false
}
addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.defaultPrevented || !e.deltaY || tiho.matches) return
    if (!koren.hasAttribute("data-plavno")) return
    if (svoya_prokrutka(e.composedPath())) return
    if (stoit()) return
    e.preventDefault()
    const mnozh = e.deltaMode === 1 ? 100 / 6 : e.deltaMode === 2 ? innerHeight : 1
    doehat((raf ? tsel : scrollY) + e.deltaY * mnozh)
}, { passive: false })
for (const s of ["touchstart", "keydown", "mousedown"]) addEventListener(s, () => raf && vstat(), { passive: true })

export function k_mestu(el) {
    const s = getComputedStyle(el)
    doehat(el.getBoundingClientRect().top + scrollY - (parseFloat(s.scrollMarginTop) || 0) * (el.currentCSSZoom || 1))
}
