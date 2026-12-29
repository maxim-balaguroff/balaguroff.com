import { nachat } from "./shirina.js"
import { ozhivit } from "./ostrova.js"
import { dvizhenie } from "./dvizhenie.js"
import { raskrytie } from "./raskrytie.js"
import { melochi } from "./melochi.js"
import { forma } from "./forma.js"
import "./prokrutka.js"
import "./kursor.js"
import "./vybor_yazyka.js"
import { na_prezhnee, peremerit, uderzhat } from "./perehody.js"

const stranica = () => {
    raskrytie()
    melochi()
    forma()
    dvizhenie()
}
nachat()
stranica()
if (!na_prezhnee()) uderzhat()
addEventListener("stranica-smenilas", stranica)
ozhivit(document.body).then(() => {
    document.documentElement.setAttribute("data-gotovo", "")
    dispatchEvent(new Event("ostrova-gotovy"))
    if (!document.documentElement.dataset.yazyk) return
    const podognal = new Promise((ok) => (window.__siteTranslated ? ok() : (addEventListener("site-translation", ok, { once: true }), setTimeout(ok, 1500))))
    Promise.all([document.fonts.ready, podognal]).then(peremerit)
})
