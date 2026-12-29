const OTKRYT = "yazyk-otkryt"
let bylo = 0

function zakryt(vernut) {
    const p = document.querySelector("." + OTKRYT)
    if (!p) return
    p.classList.remove(OTKRYT)
    const k = p.querySelector("[data-yazyk-vybor]")
    k.setAttribute("aria-expanded", "false")
    if (vernut) k.focus({ preventScroll: true })
}
addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-yazyk-vybor]")
    if (!k) return zakryt()
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    const p = k.closest('[data-sloj="Nav pill"]')
    p.classList.add(OTKRYT)
    k.setAttribute("aria-expanded", "true")
    bylo = scrollY
    if (!e.detail) p.querySelector(".yazyk-spisok a").focus({ preventScroll: true })
}, true)
addEventListener("keydown", (e) => {
    if (e.key === "Escape") zakryt(true)
    else if (e.key === " " && e.target.closest && e.target.closest("[data-yazyk-vybor]")) {
        e.preventDefault()
        e.target.closest("[data-yazyk-vybor]").click()
    }
})
addEventListener("scroll", () => Math.abs(scrollY - bylo) > 24 && zakryt(), { passive: true })
