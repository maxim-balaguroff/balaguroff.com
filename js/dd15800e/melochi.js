import { pri_smene } from "./shirina.js"

const POKAZ = 40, SLEDUYUSHCHIJ = "Approach"
const pogasshie = new WeakSet()
function strelka() {
    for (const el of document.querySelectorAll("[data-vniz]:not(.hero-cue)")) {
        el.setAttribute("role", "button")
        el.setAttribute("tabindex", "0")
        el.setAttribute("aria-label", __t("Scroll to the next section"))
        el.classList.add("hero-cue")
        const vniz = () => {
            const b = [...document.querySelectorAll('[data-sloj="' + SLEDUYUSHCHIJ + '"]')].find((x) => x.getBoundingClientRect().height > 0)
            if (!b) return
            const tiho = matchMedia("(prefers-reduced-motion: reduce)").matches
            scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + scrollY - 24 * (b.currentCSSZoom || 1)), behavior: tiho ? "auto" : "smooth" })
        }
        el.addEventListener("click", vniz)
        el.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return
            e.preventDefault()
            vniz()
        })
    }
    pogasit()
}
function pogasit() {
    if (scrollY < POKAZ) return
    for (const el of document.querySelectorAll("[data-vniz].hero-cue")) {
        if (pogasshie.has(el)) continue
        pogasshie.add(el)
        el.classList.add("is-hidden")
        el.setAttribute("tabindex", "-1")
    }
}
addEventListener("scroll", pogasit, { passive: true })

const ZARANEE = ':is([data-sloj="Work"],[data-sloj="Digital Geology"]) [data-sloj="Image"] img[loading="lazy"]'
function kartinki() {
    const potom = () => setTimeout(() => document.querySelectorAll("#main " + ZARANEE).forEach((x) => (x.loading = "eager")), 1500)
    if (document.readyState === "complete") potom()
    else addEventListener("load", potom, { once: true })
}

function god() {
    for (const el of document.querySelectorAll("[data-god]")) {
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
        for (let t = w.nextNode(); t; t = w.nextNode()) {
            const stalo = t.data.replace(/(\d{4}\s*[-–]\s*)\d{4}/, "$1" + new Date().getFullYear())
            if (stalo !== t.data) t.data = stalo
        }
    }
}

addEventListener("toggle", (e) => {
    const h = document.documentElement
    if (h.hasAttribute("data-yazyk") && innerWidth < 810 && e.target.closest && e.target.closest(".as-stk")) dispatchEvent(new CustomEvent("site-translation", { detail: { on: !!h.dataset.yazyk } }))
}, true)

export function melochi() {
    strelka()
    kartinki()
    god()
}
pri_smene(strelka)
