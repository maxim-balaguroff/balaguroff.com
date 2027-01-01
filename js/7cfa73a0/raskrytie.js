import { pri_smene } from "./shirina.js"

const hod = (t) => 1 - (50 * Math.exp(-10 * t) - 10 * Math.exp(-50 * t)) / 40
const SEK = 0.8, KADROV = 40
const tiho = matchMedia("(prefers-reduced-motion: reduce)")
const edut = new WeakMap()

const shapka = (r) => r.querySelector('[data-raskryv="shapka"]')
const ryady = () => document.querySelectorAll('[data-raskryv="ryad"]')

function postavit(r, otkryt, srazu) {
    if (r.classList.contains("otkryt") === otkryt) return
    const bylo = r.getBoundingClientRect().height / (r.currentCSSZoom || 1)
    const idyot = edut.get(r)
    if (idyot) idyot.cancel()
    if (otkryt) r.style.setProperty("--raskryt", /^rgba/.test(getComputedStyle(r).backgroundColor) ? "rgba(255,255,255,.07)" : "rgb(0,0,0)")
    r.classList.toggle("otkryt", otkryt)
    shapka(r).setAttribute("aria-expanded", otkryt)
    const stalo = r.getBoundingClientRect().height / (r.currentCSSZoom || 1)
    if (srazu || tiho.matches || Math.abs(stalo - bylo) < 1) return
    const kadry = Array.from({ length: KADROV + 1 }, (_, i) => ({ height: bylo + (stalo - bylo) * (i === KADROV ? 1 : hod((SEK * i) / KADROV)) + "px" }))
    const x = r.animate(kadry, { duration: SEK * 1000 })
    edut.set(r, x)
    x.onfinish = x.oncancel = () => edut.get(r) === x && edut.delete(r)
}

function nazhali(r) {
    const otkryt = !r.classList.contains("otkryt")
    for (const x of ryady()) if (x !== r) postavit(x, false)
    postavit(r, otkryt)
}

export function raskrytie() {
    for (const r of ryady()) {
        const s = shapka(r)
        if (!s || s.hasAttribute("aria-expanded")) continue
        r.removeAttribute("tabindex")
        s.tabIndex = 0
        s.setAttribute("role", "button")
        s.setAttribute("aria-expanded", r.classList.contains("otkryt"))
        s.addEventListener("click", () => nazhali(r))
        s.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return
            e.preventDefault()
            nazhali(r)
        })
    }
}
pri_smene(() => {
    raskrytie()
    for (const r of ryady()) postavit(r, false, true)
})
