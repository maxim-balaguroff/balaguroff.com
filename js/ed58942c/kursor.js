const SLOVO = { go: "Go", view: "View Case Study" }
const CSS = `
.kursor-nash,.kursor-nash *{cursor:none!important}
.kursor{position:fixed;top:0;left:0;z-index:13;pointer-events:none;mix-blend-mode:difference;opacity:0;transition:opacity .2s linear;will-change:transform}
.kursor.viden{opacity:1}
.kursor.net{display:none}
.kursor>b{position:absolute;left:0;top:0;width:20px;height:20px;border-radius:200px;background:rgb(255,255,255);translate:-50% -50%;transition:width var(--pruzhina),height var(--pruzhina)}
.kursor.zhmut>b{width:16px;height:16px}
.kursor.button>b{width:35px;height:29px}.kursor.button.zhmut>b{width:28px;height:28px}
.kursor.go>b{width:29px;height:29px}.kursor.view>b{width:29px;height:40px}
.kursor>i{position:absolute;left:4px;top:0;translate:0 -50%;padding:5px 12px;border-radius:19px;background:rgba(255,255,255,.2);font:400 1rem/1.2 var(--shrift-tekst);letter-spacing:-.04em;color:rgb(255,255,255);white-space:pre;opacity:0;transition:opacity var(--pruzhina),left var(--pruzhina)}
.kursor.go>i,.kursor.view>i{left:20.5px;opacity:1}.kursor.view>i{background:rgba(255,255,255,.4)}
.kursor{--pruzhina:.34s cubic-bezier(.2,.75,.25,1)}
@media (prefers-reduced-motion:reduce){.kursor{--pruzhina:.01s linear}}`

let nachat = () => {
    nachat = () => {}
    const st = document.createElement("style")
    st.textContent = CSS
    document.head.append(st)
    const k = document.createElement("div")
    k.className = "kursor"
    k.setAttribute("aria-hidden", "true")
    k.innerHTML = "<b></b><i></i>"
    document.body.append(k)
    const slovo = k.lastChild
    let x = 0, y = 0, raf = 0, vid = ""
    const opredelit = () => {
        const el = document.elementFromPoint(x, y)
        const s = el && el.closest("[data-kursor],#main,[data-obshchee]")
        const v = s ? s.getAttribute("data-kursor") || "regular" : "net"
        if (v === vid) return
        k.classList.remove(vid || "regular")
        k.classList.add((vid = v))
        if (SLOVO[v]) slovo.textContent = __t(SLOVO[v])
    }
    const kadr = () => {
        raf = 0
        k.style.transform = "translate(" + x + "px," + y + "px)"
        opredelit()
        document.body.classList.toggle("kursor-nash", vid !== "net")
    }
    new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(kadr) }).observe(document.body, { childList: true })
    addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return
        x = e.clientX
        y = e.clientY
        k.classList.add("viden")
        if (!raf) raf = requestAnimationFrame(kadr)
    })
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(kadr) }, { passive: true })
    const zhat = (da) => (e) => e.pointerType !== "touch" && k.classList.toggle("zhmut", da)
    document.addEventListener("pointerdown", zhat(true))
    document.addEventListener("pointerup", zhat(false))
    const spryatat = () => k.classList.remove("viden")
    document.addEventListener("mouseleave", spryatat)
    addEventListener("blur", spryatat)
}
if (matchMedia("(any-hover: hover)").matches) nachat()
else {
    const zhdat = (e) => {
        if (e.pointerType !== "mouse") return
        removeEventListener("pointermove", zhdat, true)
        setTimeout(nachat)
    }
    addEventListener("pointermove", zhdat, true)
}
