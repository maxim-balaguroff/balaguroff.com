import { adres, mesto } from "./mesto.js"
import { pri_nazhatii, ozhivit, usypit, zanovo } from "./ostrova.js"
import { k_mestu, vstat } from "./prokrutka.js"
import { otmetit_shirinu, pri_smene, rasstavit, zabyt_vne } from "./shirina.js"
import { smenit_vstavki } from "./vstavki.js"

const stranicy = new Map()
const bez_yakorya = (u) => u.origin + u.pathname + u.search
const nasha = (u) => u.origin === location.origin && u.href.startsWith(mesto.koren) && !/\.(pdf|mp3|mp4|png|jpe?g|webp|avif|svg|zip|xml|txt)$/i.test(u.pathname)

function ne_najdeno(gde) {
    const put = "/" + gde.slice(mesto.koren.length).split(/[?#]/)[0], m = /^\/([a-z]{2,3})\//.exec(put), Y = globalThis.__yazyk
    return m && Y.vse.includes(m[1]) && put !== "/" + m[1] + "/404" + mesto.hvost ? adres("/404", m[1]) : null
}

function vzyat(adres) {
    if (!stranicy.has(adres)) {
        const x = fetch(adres, { credentials: "same-origin" }).then((r) => {
            if (!(r.ok || r.status === 404) || !/text\/html/.test(r.headers.get("content-type") || "")) throw new Error(r.status + " " + adres)
            const svoya = r.status === 404 ? ne_najdeno(adres) : null
            return svoya ? fetch(svoya, { credentials: "same-origin" }).then((q) => (q.ok ? q.text() : r.text()), () => r.text()) : r.text()
        })
        x.catch(() => stranicy.delete(adres))
        stranicy.set(adres, x)
    }
    return stranicy.get(adres)
}

function polnye_adresa(koren) {
    for (const [sel, pole] of [["a[href]", "href"], ["img[src]", "src"], ["video[src]", "src"], ["video[poster]", "poster"], ["source[src]", "src"]]) {
        for (const el of koren.querySelectorAll(sel)) {
            const v = el.getAttribute(pole)
            if (v && !/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(v)) el.setAttribute(pole, new URL(v, document.baseURI).href)
        }
    }
    for (const el of koren.querySelectorAll("img[srcset],source[srcset]")) el.setAttribute("srcset", el.getAttribute("srcset").split(/,\s+/).map((x) => { const [u, w] = x.trim().split(/\s+/); return new URL(u, document.baseURI).href + (w ? " " + w : "") }).join(", "))
}
for (const el of document.body.children) if (el.id !== "main") polnye_adresa(el)

const stil = (l) => l.getAttribute("href").replace(/^(\.\.\/|\.\/)+/, "").split("?")[0]
async function stili(novyj, baza) {
    const bylo = [...document.head.querySelectorAll('link[rel="stylesheet"]')]
    const nado = [...novyj.head.querySelectorAll('link[rel="stylesheet"]')]
    const est = new Map(bylo.map((l) => [stil(l).replace(mesto.koren, ""), l]))
    const zhdat = []
    for (const l of nado) {
        const k = stil(l)
        if (est.has(k)) {
            est.delete(k)
            continue
        }
        const x = document.createElement("link")
        x.rel = "stylesheet"
        if (l.hasAttribute("data-yazyk-stil")) {
            x.setAttribute("data-yazyk-stil", "")
            x.media = "not all"
        }
        x.href = new URL(l.getAttribute("href"), baza).href
        zhdat.push(new Promise((ok) => (x.onload = x.onerror = ok)))
        const konec = [...document.head.childNodes].find((n) => n.nodeType === 8 && n.data === " vstavki golova-konec ")
        konec ? konec.before(x) : document.head.append(x)
    }
    await Promise.all(zhdat)
    return () => {
        for (const l of document.head.querySelectorAll('link[data-yazyk-stil][media="not all"]')) l.media = "all"
        est.forEach((l) => l.remove())
    }
}
for (const l of document.head.querySelectorAll('link[rel="stylesheet"],link[rel*="icon"]')) l.href = l.href

const h = document.documentElement, Y = globalThis.__yazyk
const yazyk = (doc) => doc.documentElement.getAttribute("data-yazyk") || ""
const slovari = new Map()
function slovar(kod) {
    if (!kod || Y.slovari[kod]) return Promise.resolve()
    if (!slovari.has(kod)) slovari.set(kod, new Promise((ok, net) => {
        const s = document.createElement("script")
        s.src = new URL("./yazyk/" + kod + ".js", import.meta.url).href
        s.onload = ok
        s.onerror = () => (slovari.delete(kod), s.remove(), net(new Error("нет словаря " + kod)))
        document.head.append(s)
    }))
    return slovari.get(kod)
}
const bukvy = (s) => new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.style + " " + f.weight + ' 16px "' + f.family.replace(/["']/g, "") + '"')).forEach((f) => document.fonts.load(f, s).catch(() => {}))
const shrifty = () => (void h.offsetHeight, Promise.race([document.fonts.ready, pauza(900)]))
export function peremerit() {
    Y.zagolovok(!!window.__siteTranslated)
    for (const x of ["pageshow", "resize"]) dispatchEvent(new Event(x))
}

const na_yazyke = (kod) => adres(__put("/" + location.href.slice(mesto.koren.length).split(/[?#]/)[0].replace(/\.html$/, "").replace(/(^|\/)index$/, "")), Y.vse.includes(kod) ? kod : "")

function smenit_yazyk(d, do_, posle) {
    const dobavil_kod = [...document.body.children].filter((x) => x.id !== "main" && !x.hasAttribute("data-obshchee") && !/^(SCRIPT|STYLE|NOSCRIPT|IFRAME)$/.test(x.nodeName))
    const net = new Set(Y.net)
    for (const x of dobavil_kod) Y.slova_vnutri(x, __en)
    Y.vklyuchit(yazyk(d))
    for (const x of dobavil_kod) Y.slova_vnutri(x, __t)
    Y.net = net
    h.lang = d.documentElement.lang
    h.setAttribute("data-yazyk", yazyk(d))
    h.classList.toggle("is-translated", !!yazyk(d))
    zabyt_vne()
    for (const x of document.querySelectorAll("body > [data-obshchee]")) {
        usypit(x)
        x.remove()
    }
    const m = document.getElementById("main")
    m.before(...do_.map((x) => document.adoptNode(x)))
    m.after(...posle.map((x) => document.adoptNode(x)))
    for (const x of [...do_, ...posle]) polnye_adresa(x)
}

const tret = () => innerHeight * 0.35
const deti = (el) => [...el.children].filter((x) => !/^(SCRIPT|STYLE|NOSCRIPT)$/.test(x.nodeName) && !x.hasAttribute("data-px"))
function gde_chitayut() {
    let el = document.getElementById("main"), n = 0
    if (scrollY < 40) return { put: [] }
    if (el.getBoundingClientRect().bottom < tret()) return { niz: h.scrollHeight - scrollY }
    const put = []
    while (el) {
        const r = el.getBoundingClientRect()
        put.push([n, (tret() - r.top) / (r.height || 1)])
        const sp = deti(el)
        n = sp.findIndex((x) => { const q = x.getBoundingClientRect(); return q.height && q.top <= tret() && q.bottom > tret() })
        el = sp[n]
    }
    return { put }
}
function postavit(m) {
    if (m.niz) return scrollTo({ top: h.scrollHeight - m.niz, behavior: "instant" })
    if (!m.put.length) return scrollTo({ top: 0, behavior: "instant" })
    let el = document.getElementById("main"), dolya = m.put[0][1]
    for (const [n, d] of m.put.slice(1)) {
        const x = deti(el)[n]
        if (!x || !x.getClientRects().length) break
        el = x
        dolya = d
    }
    const r = el.getBoundingClientRect()
    scrollBy({ top: r.top + dolya * r.height - tret(), behavior: "instant" })
}
let dvigal = 0
for (const x of ["wheel", "touchmove", "keydown", "pointerdown"]) addEventListener(x, () => (dvigal = performance.now()), { passive: true, capture: true })
function derzhat(delo, ya = nomer, nachalo = performance.now(), raz = 0) {
    if (raz < 6) setTimeout(() => {
        if (ya !== nomer || dvigal > nachalo) return
        delo()
        derzhat(delo, ya, nachalo, raz + 1)
    }, raz ? 80 + 80 * raz : 40)
}
const SAM = /^(k\d+|decision-review|tools-[a-d]|publications|field-model)$/
export function uderzhat(nachalo = 0) {
    const imya = location.hash.slice(1)
    let el = null
    try {
        el = imya && !SAM.test(imya) && document.getElementById(decodeURIComponent(imya))
    } catch (e) {}
    if (!el || !el.getClientRects().length) return
    const sdvig = () => el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0) * (el.currentCSSZoom || 1)
    if (scrollY && Math.abs(sdvig()) > 4) return
    let y = scrollY, m = y + sdvig(), srok = performance.now() + 4000
    const sverit = () => {
        const d = sdvig(), n = scrollY + d
        if (!el.isConnected || dvigal > nachalo || (Math.abs(n - m) < 2 && Math.abs(scrollY - y) > 1)) return
        if (Math.abs(n - m) >= 2) srok = performance.now() + 4000
        if (Math.abs(d) > 4) scrollBy({ top: d, behavior: "instant" })
        y = scrollY
        m = n
        if (performance.now() < srok || !h.hasAttribute("data-gotovo")) setTimeout(sverit, 200)
    }
    sverit()
}
const verh = () => { const m = document.getElementById("main"); return m ? Math.round(m.getBoundingClientRect().top + scrollY) : 0 }
function v_istoriyu(kak, sost, kuda_) {
    try {
        history[kak](sost, "", kuda_)
        return true
    } catch (e) {
        return false
    }
}
function zapomnit() {
    const s = history.state, y = scrollY, v = verh()
    if (!s || s.y !== y || s.v !== v) v_istoriyu("replaceState", { ...s, y, v })
}
const kuda = (s) => (s && s.y ? Math.max(0, s.y + verh() - (s.v === undefined ? verh() : s.v)) : 0)
export function na_prezhnee() {
    const s = history.state
    if (!s || !s.y) return false
    const nazad = () => scrollTo({ top: kuda(s), behavior: "instant" })
    nazad()
    derzhat(nazad)
    addEventListener("ostrova-gotovy", () => dvigal || derzhat(nazad), { once: true })
    return true
}
const raskryvayut = () => [...document.querySelectorAll("#main [aria-expanded],#main details>summary")]
const raskryt = (el) => (el.nodeName === "SUMMARY" ? el.parentElement.open : el.getAttribute("aria-expanded") === "true")

const pauza = (ms) => new Promise((ok) => setTimeout(ok, ms))
async function otkryt(delo) {
    if (document.hidden || matchMedia("(prefers-reduced-motion:reduce)").matches) return delo()
    if (!document.startViewTransition) {
        const a = document.body.animate({ opacity: [1, 0] }, { duration: 180, fill: "forwards" })
        await a.finished
        await delo()
        document.body.animate({ opacity: [0, 1] }, { duration: 320 })
        a.cancel()
        return
    }
    const cherta = document.createElement("div"), raf = window.requestAnimationFrame, caf = window.cancelAnimationFrame
    cherta.className = "yazyk-cherta"
    h.classList.add("smena-yazyka")
    const p = document.startViewTransition(async () => {
        window.requestAnimationFrame = (f) => 1e9 + setTimeout(() => f(performance.now()), 4)
        window.cancelAnimationFrame = (n) => (n > 1e9 ? clearTimeout(n - 1e9) : caf.call(window, n))
        try {
            await delo()
        } finally {
            window.requestAnimationFrame = raf
            window.cancelAnimationFrame = caf
        }
        document.body.append(cherta)
    })
    const vsyo = () => {
        cherta.remove()
        h.classList.remove("smena-yazyka")
    }
    p.ready.catch(() => {})
    p.finished.then(vsyo, vsyo)
    await p.updateCallbackDone
}

let nomer = 0
async function smenit(u, polozhenie) {
    const ya = ++nomer
    let tekst
    try {
        tekst = await vzyat(bez_yakorya(u))
    } catch (e) {
        location.href = u.href
        return
    }
    if (ya !== nomer) return
    const d = new DOMParser().parseFromString(tekst, "text/html")
    for (const n of d.querySelectorAll("noscript")) n.textContent = n.innerHTML
    const m = d.getElementById("main")
    if (!m || !d.querySelector('script[type="module"]')) {
        location.href = u.href
        return
    }
    for (const s of m.querySelectorAll("script:not([type])")) s.remove()
    const ubrat_stili = await stili(d, u.href), drugoj = yazyk(d) !== yazyk(document)
    if (drugoj) try {
        await slovar(yazyk(d))
    } catch (e) {
        location.href = u.href
        return
    }
    if (ya !== nomer) return
    const delo = () => (ya === nomer ? postavit_stranicu(u, polozhenie, d, m, ubrat_stili, drugoj) : null)
    if (drugoj && polozhenie === null) await otkryt(delo)
    else await delo()
}

async function postavit_stranicu(u, polozhenie, d, m, ubrat_stili, drugoj) {
    const chitayut = drugoj && polozhenie === null && !document.body.classList.contains("str-404") ? gde_chitayut() : null, bylo = chitayut && raskryvayut().map(raskryt)
    const nazad = polozhenie && polozhenie.y ? () => scrollTo({ top: kuda(polozhenie), behavior: "instant" }) : null
    const klavishej = document.activeElement && document.activeElement.hasAttribute("data-yazyk-ssylka")
    if (polozhenie === null && !v_istoriyu("pushState", { y: 0 }, u.href)) return void (location.href = u.href)
    vstat()
    const obshchie = [...d.querySelectorAll("body > [data-obshchee]")], do_ = obshchie.filter((x) => x.compareDocumentPosition(m) & 4)
    const staryj = document.getElementById("main")
    usypit(staryj)
    staryj.replaceWith(document.adoptNode(m))
    for (const v of m.querySelectorAll("video,audio")) try { v.load() } catch (e) {}
    if (drugoj) smenit_yazyk(d, do_, obshchie.filter((x) => !do_.includes(x)))
    const p1 = document.querySelector("[data-podval]"), p2 = d.querySelector("[data-podval]")
    const drugoj_podval = p1 && p2 && p1.dataset.podval !== p2.dataset.podval
    if (drugoj_podval) {
        usypit(p1)
        p1.replaceWith(document.adoptNode(p2))
        polnye_adresa(p2)
    }
    if (drugoj_podval || drugoj) {
        const n1 = document.querySelector('script[data-nastrojki="obshchee"]'), n2 = d.querySelector('script[data-nastrojki="obshchee"]')
        if (n1 && n2) n1.replaceWith(document.adoptNode(n2))
    }
    for (const s of document.querySelectorAll('script[data-nastrojki="stranica"]')) s.remove()
    for (const s of d.querySelectorAll('script[data-nastrojki="stranica"]')) document.body.append(document.adoptNode(s))
    ubrat_stili()
    document.body.className = [...document.body.classList].filter((k) => !/^(str|perelom)-/.test(k)).concat([...d.body.classList]).join(" ")
    h.setAttribute("data-perelom", d.documentElement.getAttribute("data-perelom") || "1200")
    h.toggleAttribute("data-plavno", d.documentElement.hasAttribute("data-plavno"))
    otmetit_shirinu()
    document.title = d.title
    for (const s of ['link[rel="canonical"]', 'meta[name="description"]', 'meta[name="robots"]', 'meta[property="og:url"]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:image"]', 'meta[property="og:locale"]', 'meta[name="twitter:title"]', 'meta[name="twitter:description"]', 'meta[name="twitter:image"]']) {
        const a = document.head.querySelector(s), b = d.head.querySelector(s)
        if (a && b) a.replaceWith(document.adoptNode(b))
        else if (b) document.head.append(document.adoptNode(b))
        else if (a) a.remove()
    }
    for (const a of document.head.querySelectorAll('link[rel="alternate"][hreflang]')) a.remove()
    document.head.append(...[...d.head.querySelectorAll('link[rel="alternate"][hreflang]')].map((x) => document.adoptNode(x)))
    otmetit()
    Y.zagolovok()
    const tsel = u.hash && document.getElementById(decodeURIComponent(u.hash.slice(1)))
    if (nazad) nazad()
    else if (chitayut) {
        rasstavit()
        postavit(chitayut)
    } else if (tsel) {
        tsel.scrollIntoView({ behavior: "instant" })
        uderzhat(performance.now())
    } else scrollTo({ top: 0, behavior: "instant" })
    smenit_vstavki(d)
    if (drugoj) await shrifty()
    zanovo()
    const zhivo = ozhivit(document.body)
    dispatchEvent(new CustomEvent("stranica-smenilas", { detail: { adres: u.pathname } }))
    if (klavishej) ([...document.querySelectorAll("[data-yazyk-ssylka]")].find((x) => x.getClientRects().length) || document.body).focus({ preventScroll: true })
    await zhivo
    if (nazad) {
        nazad()
        derzhat(nazad)
    }
    if (!drugoj && !Y.kod) return
    await pauza(120)
    await shrifty()
    peremerit()
    if (!chitayut) return
    const stalo = raskryvayut()
    if (stalo.length === bylo.length) stalo.forEach((el, i) => bylo[i] && !raskryt(el) && el.click())
    postavit(chitayut)
    derzhat(() => postavit(chitayut))
}

const put = (u) => u.pathname.replace(/\.html$/, "").replace(/\/(index)?$/, "")
export function otmetit() {
    const tut = put(location)
    for (const a of document.querySelectorAll("body > :not(#main) a[href]")) {
        const na = a.getAttribute("data-yazyk-ssylka")
        if (na) {
            if (!document.body.classList.contains("str-404")) a.href = na_yazyke(na)
            continue
        }
        const u = new URL(a.href, location.href)
        if (u.origin === location.origin && !u.hash && put(u) === tut) a.setAttribute("aria-current", "page")
        else a.removeAttribute("aria-current")
    }
}
pri_smene(otmetit)

history.scrollRestoration = "manual"
let zapis = 0
addEventListener("scroll", () => {
    clearTimeout(zapis)
    zapis = setTimeout(zapomnit, 120)
}, { passive: true })
let adres_seychas = bez_yakorya(new URL(location.href))

const ssylka = (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null
    const a = e.target.closest && e.target.closest("a[href]")
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return null
    const u = new URL(a.href, location.href)
    if (!nasha(u)) return null
    if (a.hasAttribute("data-yazyk-ssylka")) u.hash = location.hash
    return u
}
const na_etoj = (u) => bez_yakorya(u) === bez_yakorya(new URL(location.href))
function perejti(u) {
    clearTimeout(zapis)
    zapomnit()
    adres_seychas = bez_yakorya(u)
    smenit(u, null)
}
pri_nazhatii((e) => {
    const u = ssylka(e)
    if (!u || na_etoj(u)) return
    e.preventDefault()
    perejti(u)
})
document.addEventListener("click", (e) => {
    const u = ssylka(e)
    if (!u) return
    e.preventDefault()
    if (!na_etoj(u)) return perejti(u)
    const el = u.hash && document.getElementById(decodeURIComponent(u.hash.slice(1)))
    if (el) {
        if (location.hash !== u.hash) v_istoriyu("pushState", { y: scrollY, v: verh() }, u.hash)
        k_mestu(el)
    } else if (!u.hash) scrollTo({ top: 0, behavior: "smooth" })
})
window.__perejti = (adres) => {
    const u = new URL(adres, location.href)
    if (nasha(u) && !na_etoj(u)) perejti(u)
    else location.assign(u.href)
}
addEventListener("popstate", (e) => {
    clearTimeout(zapis)
    const u = new URL(location.href)
    if (bez_yakorya(u) === adres_seychas) {
        const el = u.hash && document.getElementById(decodeURIComponent(u.hash.slice(1)))
        scrollTo({ top: el && !e.state ? el.getBoundingClientRect().top + scrollY : kuda(e.state), behavior: "instant" })
        return
    }
    adres_seychas = bez_yakorya(u)
    smenit(u, e.state || {})
})
const zaranee = (e) => {
    const a = e.target.closest && e.target.closest("a[href]")
    if (!a || a.target === "_blank" || a.hasAttribute("data-yazyk-vybor")) return
    const u = new URL(a.href, location.href)
    const stranica = nasha(u) && bez_yakorya(u) !== bez_yakorya(new URL(location.href)) ? vzyat(bez_yakorya(u)) : null
    if (stranica) stranica.catch(() => {})
    const na = a.getAttribute("data-yazyk-ssylka")
    if (na) Promise.all([stranica, Y.vse.includes(na) ? slovar(na) : null]).then(() => bukvy(a.getAttribute("aria-label") || a.textContent)).catch(() => {})
}
document.addEventListener("pointerover", zaranee, { passive: true })
document.addEventListener("touchstart", zaranee, { passive: true })
otmetit()
