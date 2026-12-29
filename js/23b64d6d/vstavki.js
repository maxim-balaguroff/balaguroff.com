function razobrat(doc) {
    const mesta = new Map()
    for (const koren of [doc.head, doc.body]) {
        let tut = null, otkryta = null
        for (const n of koren.childNodes) {
            if (n.nodeType !== 8) continue
            const m = /^ (\/?)(vstavki|vstavka) ([\w-]+)( vsegda)? $/.exec(n.data)
            if (!m) continue
            if (m[2] === "vstavki") mesta.set(m[3], (tut = { nachalo: n, vstavki: new Map() }))
            else if (!m[1]) tut && tut.vstavki.set(m[3], (otkryta = { ot: n, po: null, vsegda: !!m[4] }))
            else if (otkryta) otkryta.po = n
        }
    }
    return mesta
}
function mezhdu(x) {
    const o = []
    for (let n = x.ot.nextSibling; n && n !== x.po; n = n.nextSibling) o.push(n)
    return o
}
const skript = (n) => n.nodeName === "SCRIPT" && (!n.type || /javascript|module/.test(n.type))
function zhivoj(n) {
    if (!skript(n)) return document.importNode(n, true)
    const s = document.createElement("script")
    for (const a of n.attributes) s.setAttribute(a.name, a.value)
    s.textContent = n.textContent
    return s
}

export function smenit_vstavki(d) {
    const tut = razobrat(document)
    for (const [mesto, novoe] of razobrat(d)) {
        const m = tut.get(mesto)
        if (!m) continue
        let posle = m.nachalo
        for (const [imya, x] of novoe.vstavki) {
            const est = m.vstavki.get(imya)
            if (est) {
                posle = est.po
                if (!x.vsegda) continue
                for (const n of mezhdu(est)) if (!skript(n)) n.remove()
                for (const n of mezhdu(x)) est.po.before(zhivoj(n))
                continue
            }
            const ot = document.createComment(x.ot.data), po = document.createComment(x.po.data)
            posle.after(ot, po)
            for (const n of mezhdu(x)) po.before(zhivoj(n))
            posle = po
        }
    }
}
