import { h, createRoot, hydrateRoot } from "./react.js"
import { s_faylami } from "./mesto.js"
import { shirina, v_glavnom, rasstavit, pri_smene } from "./shirina.js"
import { svojstva } from "./slova_polej.js"

const zhivye = new Map()
const moduli = new Map()
export const zhurnal = { ozhilo: 0, ne_soshlos: [], bedy: [] }
window.__ostrova = zhurnal

let po_nazhatiyu = null
export const pri_nazhatii = (f) => (po_nazhatiyu = f)
const nazhatie = (e) => po_nazhatiyu && po_nazhatiyu(e)

const variant = (el, varianty) => {
    const w = shirina(v_glavnom(el))
    return Object.entries(varianty).find(([sh]) => sh.includes(w))
}

function vklyuchit(el, imya, varianty) {
    const K = moduli.get(imya)
    const v = variant(el, varianty)
    if (!K || !v) return
    const id = el.getAttribute("data-ostrov")
    let mesto = el
    const obertki = [...el.children].filter((x) => x.hasAttribute("data-sh"))
    if (obertki.length) {
        mesto = obertki.find((x) => x.getAttribute("data-sh") === v[0]) || obertki[0]
        mesto.className = "variant"
        el.replaceChildren(mesto)
    }
    const nastr = {
        identifierPrefix: id + v[0] + "-",
        onRecoverableError: (e) => zhurnal.ne_soshlos.push(id + " " + imya + ": " + (e && e.message)),
    }
    const uzel = h(K, svojstva(imya, v[1]))
    let koren
    if (el.hasAttribute("data-napechatano")) {
        el.removeAttribute("data-napechatano")
        koren = hydrateRoot(mesto, uzel, nastr)
    } else {
        koren = createRoot(mesto, nastr)
        koren.render(uzel)
    }
    mesto.addEventListener("click", nazhatie)
    zhivye.set(el, { koren, K, varianty, imya, klyuch: v[0] })
    zhurnal.ozhilo++
}

function ubrat(el) {
    const x = zhivye.get(el)
    if (!x) return
    zhivye.delete(el)
    x.koren.unmount()
}

const spiski = new WeakMap()

export async function ozhivit(koren = document.body) {
    const dannye = {}
    for (const s of document.querySelectorAll("script[data-nastrojki]")) Object.assign(dannye, JSON.parse(s_faylami(s.textContent)))
    const imena = [...new Set(Object.values(dannye).map((x) => x[0]))].filter((x) => !moduli.has(x))
    await Promise.all(imena.map((x) => import("./komponenty/" + x + ".js").then((m) => moduli.set(x, m.default), (e) => zhurnal.bedy.push(x + ": " + e.message))))
    rasstavit(koren)
    for (const el of koren.querySelectorAll("[data-ostrov]")) {
        const d = dannye[el.getAttribute("data-ostrov")]
        if (!d || zhivye.has(el)) continue
        spiski.set(el, d)
        vklyuchit(el, d[0], d[1])
    }
}

let raz = 0
export function zanovo() {
    raz++
    for (const [el, x] of zhivye) {
        if (v_glavnom(el) || x.imya === "LinePlayer") continue
        const v = variant(el, x.varianty)
        if (v) x.koren.render(h(x.K, { ...svojstva(x.imya, v[1]), key: (x.raz = raz) }))
    }
}

export function usypit(koren) {
    for (const el of [...zhivye.keys()]) if (koren.contains(el) || !el.isConnected) ubrat(el)
}

pri_smene(() => {
    for (const [el, x] of [...zhivye]) {
        if (!el.isConnected) {
            ubrat(el)
            continue
        }
        const v = variant(el, x.varianty)
        if (!v) ubrat(el)
        else if (v[0] !== x.klyuch) {
            x.klyuch = v[0]
            x.koren.render(h(x.K, x.raz ? { ...svojstva(x.imya, v[1]), key: x.raz } : svojstva(x.imya, v[1])))
        }
    }
    for (const el of document.querySelectorAll("[data-ostrov]")) {
        if (zhivye.has(el)) continue
        const d = spiski.get(el) || nayti_dannye(el)
        if (d) {
            spiski.set(el, d)
            vklyuchit(el, d[0], d[1])
        }
    }
})
function nayti_dannye(el) {
    const id = el.getAttribute("data-ostrov")
    for (const s of document.querySelectorAll("script[data-nastrojki]")) {
        const d = JSON.parse(s_faylami(s.textContent))[id]
        if (d) return d
    }
    return null
}
