const SOSTOYANIYA = ["idyot", "otpravleno", "oshibka"]

export function forma() {
    for (const f of document.querySelectorAll("#main form:not([data-zhivaya])")) {
        const kn = f.querySelector('button[type="submit"]')
        const nadpis = kn && kn.querySelector("p")
        if (!nadpis) continue
        f.setAttribute("data-zhivaya", "")
        const slovo = nadpis.textContent
        let sost = ""
        nadpis.setAttribute("role", "status")
        const stalo = (s) => {
            sost = s
            for (const k of SOSTOYANIYA) kn.classList.toggle(k, k === s)
            f.setAttribute("aria-busy", s === "idyot")
            nadpis.textContent = (s && f.getAttribute("data-" + s)) || slovo
        }
        f.addEventListener("submit", async (e) => {
            e.preventDefault()
            if (sost === "idyot" || sost === "otpravleno" || f.hasAttribute("data-bez-adresa")) return
            const robot = [...f.querySelectorAll('input[aria-hidden="true"]')].some((x) => x.value)
            const telo = new FormData(f)
            for (const x of f.querySelectorAll('input[aria-hidden="true"]')) telo.delete(x.name)
            for (const [k, v] of new URLSearchParams(f.getAttribute("data-dop-polya") || "")) telo.set(k, v)
            stalo("idyot")
            try {
                const r = robot ? { ok: true } : await fetch(f.action, { method: "POST", body: telo, headers: { Accept: "application/json" } })
                stalo(r.ok ? "otpravleno" : "oshibka")
            } catch (x) {
                stalo("oshibka")
            }
        })
        const pravka = () => sost && sost !== "idyot" && stalo("")
        f.addEventListener("input", pravka)
        f.addEventListener("change", pravka)
    }
}
