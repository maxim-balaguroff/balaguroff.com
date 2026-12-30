import { h as jsx } from "../react.js"
import { vneshnij } from "../sreda.js"
import { Link, RenderTarget } from "../sreda.js"
import {useEffect, useState, } from "../react.js"
const SANS = 'Geist, "Geist Placeholder", sans-serif'
const HEAD = '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif'
const LINE = "var(--token-5c45dc6d-20c4-42dd-b89b-92183ad9c130, rgba(255, 255, 255, 0.14))"
const GOLD = "rgb(232, 190, 104)"
const RG = (n ) => "https://www.researchgate.net/publication/" + n
const DOI = (d ) => "https://doi.org/" + d
const TOOL = (p ) => "https://maxim-balaguroff.github.io/how-sure/" + p
const keep = (s ) => (typeof s === "string" ? s.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2").replace(/ ([–—]) /g, " \u2060$1 ") : s)
const REL_IFEDC25 = [{lead: "On this site: project", to: [["Seismic Reliability under Igneous Intrusions and Salt", "./cases/seismic-reliability"]] },
{lead: "Open-access tools:", to: [["12", TOOL("12-is-the-high-real/is-the-high-real.html")], ["05", TOOL("05-fault-timing/fault-timing.html")]] },
]
const REL_KARA = [{lead: "On this site: project", to: [["Integrated Probabilistic Target Ranking", "./cases/target-ranking"]] },
{lead: "Open-access tool:", to: [["03", TOOL("03-shallow-wells-plan/shallow-wells-plan.html")]] },
]
const EXT_EN = "ResearchGate (author's extended version, English)"
const KARA_AU = "Malyshev N.A., Verzhbitskii V.E., Skaryatin M.V., *Balagurov M.D.*"
const GROUPS = [{name: "Journal articles",
works: [{key: "a1", y: 2022, au: "*Balagurov M.D.*", t: "Lower Vendian sandstones on the southwestern slope of Nepsky Arch (Eastern Siberia): reservoir properties and depositional settings", v: "Oil and Gas Geology (Geologiya nefti i gaza), 2022, No. 6, pp. 57–65 (in Russian)", doi: "10.31087/0016-7894-2022-6-57-65", rg: "367123571", rgLabel: EXT_EN },
{key: "a2", y: 2022, au: "*Balagurov M.D.*", t: "Lower Vendian deposits in south-western slope of Nepsky Arch (Eastern Siberia): lithology and depositional settings", v: "Oil and Gas Geology (Geologiya nefti i gaza), 2022, No. 5, pp. 51–61 (in Russian)", doi: "10.31087/0016-7894-2022-5-51-61", rg: "365395707", sum: "418352980" },
{key: "a3", y: 2023, au: KARA_AU, more: "and 10 co-authors", t: "Stratigraphic Drilling in the Northern Kara Sea: First Case and Preliminary Results", v: "Russian Geology and Geophysics, 2023, vol. 64, no. 3, pp. 257–269", doi: "10.2113/RGG20224459", rg: "366679213", rel: REL_KARA },
{key: "a4", y: 2023, au: KARA_AU, more: "and 10 co-authors", t: "Stratigraphic Drilling in the Northern Kara Sea: First Case and Preliminary Results", v: "Geologiya i Geofizika, 2023, vol. 64, no. 3, pp. 311–326 (Russian edition of the previous article)", doi: "10.15372/GiG2022131", rg: "363279696", rel: REL_KARA },
{key: "a5", y: 2020, au: "*Balagurov M.D.*", t: "Salting zones of Low Vendian terrigenous reservoirs rocks in the south-west of the Nepa arch in Eastern Siberia", v: "Oil Industry (Neftyanoe khozyaystvo), 2020, No. 2, pp. 18–21 (in Russian)", doi: "10.24887/0028-2448-2020-2-18-21", rg: "339949831", sum: "418380872" },
],
},
{name: "Book chapters",
works: [{key: "b1", y: 2026, au: "*Balagurov M.D.*, Sharafutdinov T.R., Nedostupov A.Z., Khafizov R.A.", t: "Integrated Geophysical Interpretation for Geological Modeling of a Structurally Complex Region Influenced by Salt Tectonics and Magmatism (Eastern Siberia, Russia)", v: "In: Proceedings of the International Field Exploration and Development Conference 2025 (IFEDC 2025). Springer Series in Geomechanics and Geoengineering. Springer, Singapore, 2026, pp. 1036–1043", doi: "10.1007/978-981-95-9869-4_83", rg: "415259814", rgLabel: EXT_EN, rel: REL_IFEDC25 },
{key: "b2", y: 2025, au: "*Balagurov M.D.*, Sharafutdinov T.R., Nedostupov A.Z., Khafizov R.A.", t: "Exploring Lithology and Reservoir Properties of Vendian Sandstones in East Siberia, Russia", v: "In: Lin J. (ed.) Proceedings of the International Field Exploration and Development Conference 2024 (IFEDC 2024). Springer Series in Geomechanics and Geoengineering. Springer, Singapore, 2025, pp. 3–10", doi: "10.1007/978-981-96-2363-1_1", rg: "392255828", rgLabel: EXT_EN },
],
},
{name: "Book",
works: [{key: "d1", y: 2023, au: "", more: "Member of the team of authors", t: "Rediscovering the Arctic. 10 years of exploring the unique region", v: "Moscow: PJSC Rosneft Oil Company, 2023. 240 p. ISBN 978-5-6043256-8-1. Russian edition: Otkryvaya Arktiku zanovo. 10 let izucheniya unikalnogo regiona. Moscow: Pressto, 2022. 240 p. ISBN 978-5-6043256-6-7", rg: "418214270" },
],
},
{name: "Conference abstracts",
works: [{key: "c01", y: 2026, au: "Gavrin M.V., *Balagurov M.D.*, Ivanova O.V., Shepelev A.A.", t: "Facies and tectonic control of reservoir distribution in the Vendian terrigenous horizons of the north-eastern slope of the Nepa Arch (East Siberia)", v: "Geomodel 2026, 28th conference, Gelendzhik, 7–10 September 2026, pp. 33–38 (in Russian)" },
{key: "c02", y: 2024, au: "*Balagurov M.D.*, Nedostupov A.Z.", t: "Comprehensive Lithological Studies of the Vendian Sandstones of the Nepa Arch", v: "BaikalGeo'24, Irkutsk, 17–21 June 2024 (in Russian)", rg: "418211566" },
{key: "c03", y: 2022, au: "*Balagurov M.D.*", t: "Complex Lithological Studies of the Lower Vendian Sandstones of the Nepa Arch in East Siberia", v: "Geomodel 2022, Gelendzhik, 5–8 September 2022, pp. 456–459 (in Russian). EDN WVYUTB", rg: "418211839", sum: "418481179" },
{key: "c04", y: 2021, au: "*Balagurov M.D.*", t: "Lithology and Reservoir Properties Nepskiy Vendian Deposits of the South-Western Border of the Nepa Arch", v: "Geomodel 2021, EAGE, Gelendzhik, September 2021, pp. 1–4", doi: "10.3997/2214-4609.202157084", rg: "354504254", sum: "418493751" },
{key: "c05", y: 2020, au: "*Balagurov M.D.*", t: "Lithological Composition and Depositional Environments of Lower Vendian Sediments on the Southwest Slope of the Nepa Arch", v: "GeoBaikal 2020, EAGE, Irkutsk, 5–9 October 2020, pp. 1–6", doi: "10.3997/2214-4609.202052040", rg: "348533075", sum: "418425492" },
{key: "c06", y: 2019, au: "*Balagurov M.D.*, Vorobyev R.V.", t: "Lithology and reservoir properties of terrigenous deposits of the Nepa Formation, Nepa Arch", v: "New Ideas in Oil and Gas Geology – 2019, Lomonosov Moscow State University, Moscow, 23–24 May 2019 (in Russian)", rg: "418213846", sum: "418481446" },
{key: "c07", y: 2019, au: "*Balagurov M.D.*", t: "Features of the Structure and Mineral Composition of the Deposits of the Lower Pep [Nepa] Horizon in the Vendian Section of the Southwestern Slope of the Nepa Arch", v: "Geomodel 2019, EAGE, Gelendzhik, 9–13 September 2019, pp. 1–5", doi: "10.3997/2214-4609.201950129", rg: "342196929", sum: "418425011" },
{key: "c08", y: 2019, au: "Konyukhov A.I., *Balagurov M.D.*", t: "Structure and mineral composition of the Lower Nepa super-horizon deposits in the Vendian section of the south-western slope of the Nepa Arch", v: "IX All-Russian Lithological Meeting “Lithology of Sedimentary Complexes of Eurasia and Shelf Areas”, Kazan, 30 September – 4 October 2019, pp. 199–200 (in Russian)", rg: "418211749", sum: "418481106" },
{key: "c09", y: 2018, au: "Agramakova Y., Glebov A., Nikolaev A., Iliin S., *Balagurov M.*, Ostankov A., Vorobev V.", t: "Stochastic Geological Modeling Without Loss of Seismic Content", v: "Saint Petersburg 2018, EAGE, 9–12 April 2018", doi: "10.3997/2214-4609.201800188", rg: "326309336" },
{key: "c10", y: 2018, au: "*Balagurov M.*, Gabova M.", t: "Identification of Perspective Hydrocarbon Deposits in the Vendian Sedimentary Cover Nepa - Botuoba Anteclise Based on Seismic Inversions", v: "GeoBaikal 2018, EAGE, Irkutsk, 11–17 August 2018, pp. 1–5", doi: "10.3997/2214-4609.201802082", rg: "327713650", sum: "418426075" },
{key: "c11", y: 2017, au: "*Balagurov M.D.*", t: "Prediction of oil and gas prospects in the subsalt Vendian terrigenous interval of the Nepa Arch, Nepa-Botuoba Anteclise, from seismic and well-log data", v: "New Ideas in Oil and Gas Geology – 2017, Lomonosov Moscow State University, Moscow, 25–26 May 2017, pp. 30–35 (in Russian)", rg: "418214355", sum: "418480897" },
{key: "c12", y: 2015, au: "*Balagurov M.D.*", t: "Lithological and petrophysical characteristics and petroleum-generation potential of the oil-bearing complexes of the continental shelf of south-eastern Vietnam", v: "Geology of Seas and Oceans: XXI International Scientific Conference (School) on Marine Geology, Moscow, 16–20 November 2015, vol. 5. Moscow: GEOS (in Russian)", rg: "418214105" },
{key: "c13", y: 2015, au: "*Balagurov M.D.*", t: "Building complex low-frequency models for seismic inversion", v: "CGG Technology Forum, Moscow, 15 April 2015 (in Russian)" },
{key: "c14", y: 2010, au: "*Balagurov M.D.*", t: "Temperature regime of oil and gas formation", v: "V International Scientific Conference of Students, Postgraduates and Young Scientists “Young Scientists – to Earth Sciences”, Moscow, 2010 (in Russian)" },
],
},
]
const BY_KEY = {}
GROUPS.forEach((g) => g.works.forEach((w) => (BY_KEY[w.key] = w)))
const SELECTED = [{label: "Springer Nature · Scopus\u2060-\u2060indexed\u00a0book\u00a0series, 2026", title: "Integrated Geophysical Interpretation for Geological Modeling of a Structurally Complex Region Influenced by Salt Tectonics and Magmatism (Eastern Siberia, Russia)", key: "b1" },
{label: "Springer Nature · Scopus\u2060-\u2060indexed\u00a0book\u00a0series, 2025", title: "Exploring Lithology and Reservoir Properties of Vendian Sandstones in East Siberia, Russia", key: "b2" },
{label: "Oil and Gas Geology, 2022", title: "Lower Vendian sandstones on the southwestern slope of Nepsky Arch (Eastern Siberia): reservoir properties and depositional settings", key: "a1" },
{label: "Russian Geology and Geophysics · 2023 · English edition", title: "Stratigraphic Drilling in the Northern Kara Sea: First Case and Preliminary Results", key: "a3" },
{label: "Book (co-author), 2023", title: "Rediscovering the Arctic. 10 Years of Exploring the Unique Region. PJSC Rosneft Oil Company, 2023, ISBN 978-5-6043256-8-1; Russian edition 2022, ISBN 978-5-6043256-6-7", key: "d1" },
]
const TOOLS_ROW = {label: "Open-access tools · DOI",
title: "Ten open-access tools on GitHub. They share one DOI: 10.5281/zenodo.24242389",
href: "https://github.com/maxim-balaguroff/how-sure",
links: [["GitHub", "https://github.com/maxim-balaguroff/how-sure"], ["DOI", "https://doi.org/10.5281/zenodo.24242389"]] ,
}
const PROFILES = [{name: "ResearchGate", href: "https://www.researchgate.net/profile/Maxim-Balagurov-2", icon: "rg" },
{name: "ORCID", href: "https://orcid.org/0000-0002-3640-2293", icon: "orcid" },
{name: "GitHub", href: "https://github.com/maxim-balaguroff", icon: "gh" },
]
const PATHS = {gh: {box: "0 0 16 16", d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" },
orcid: {box: "0 0 24 24", d: "M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z" },
rg: {box: "0 0 24 24", d: "M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.123 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .077.53h-.005a3.334 3.334 0 0 0 .113.438c.245.743.65 1.303 1.214 1.68.565.376 1.256.564 2.075.564.8 0 1.536-.213 2.105-.603.57-.39.94-.916 1.175-1.65.076-.235.135-.558.177-.93a10.9 10.9 0 0 0 .043-1.207v-.82c0-.095-.047-.142-.14-.142h-3.064c-.094 0-.14.047-.14.141v.956c0 .094.046.14.14.14h1.666c.056 0 .084.03.084.086 0 .36 0 .62-.036.865-.038.244-.1.447-.147.606-.108.385-.348.664-.638.876-.29.212-.738.35-1.227.35-.545 0-.901-.15-1.21-.353-.306-.203-.517-.454-.67-.915a3.136 3.136 0 0 1-.147-.762 17.366 17.367 0 0 1-.034-.656c-.01-.26-.014-.572-.014-.939a26.401 26.403 0 0 1 .014-.938 15.821 15.822 0 0 1 .035-.656 3.19 3.19 0 0 1 .148-.76 1.89 1.89 0 0 1 .742-1.01c.344-.244.593-.352 1.137-.352.508 0 .815.096 1.144.303.33.207.528.492.764.925.047.094.111.118.198.07l1.044-.43c.075-.048.09-.115.042-.199a3.549 3.549 0 0 0-.466-.742 3 3 0 0 0-.679-.607 3.313 3.313 0 0 0-.903-.41A4.068 4.068 0 0 0 19.586 0zM8.217 5.836c-1.69 0-3.036.086-4.297.086-1.146 0-2.291 0-3.007-.029v.831l1.088.2c.744.144 1.174.488 1.174 2.264v11.288c0 1.777-.43 2.12-1.174 2.263l-1.088.2v.832c.773-.029 2.12-.086 3.465-.086 1.29 0 2.951.057 3.667.086v-.831l-1.49-.2c-.773-.115-1.174-.487-1.174-2.264v-4.784c.688.057 1.29.057 2.206.057 1.748 3.123 3.41 5.472 4.355 6.56.86 1.032 2.177 1.691 3.839 1.691.487 0 1.003-.086 1.318-.23v-.744c-1.031 0-2.063-.716-2.808-1.518-1.26-1.376-2.95-3.582-4.355-6.074 2.32-.545 4.04-2.722 4.04-4.9 0-3.208-2.492-4.698-5.758-4.698zm-.515 1.29c2.406 0 3.839 1.26 3.839 3.552 0 2.263-1.547 3.782-4.097 3.782-.974 0-1.404-.03-2.063-.086v-7.19c.66-.059 1.547-.059 2.32-.059z" },
}
function Mark({icon, size } ) {const p = PATHS[icon]
return (jsx("svg", {className: "mk", width: size, height: size, viewBox: p.box, fill: "currentColor", "aria-hidden": "true" }, jsx("path", {d: p.d }))
)
}
function linksOf(w ) {const out = []
if (w.doi) out.push(["DOI", DOI(w.doi)])
if (w.rg) out.push([w.rgLabel || "ResearchGate", RG(w.rg)])
if (w.sum) out.push(["English summary", RG(w.sum)])
return out
}
const primaryOf = (w ) => (w.doi ? DOI(w.doi) : w.rg ? RG(w.rg) : "")
const BRAND = /^(DOI|GitHub|ResearchGate)$/
function Go({href, className, children, label } ) {if (vneshnij(href))
return (jsx("a", {className: className, href: href, target: "_blank", rel: "noopener", "aria-label": label }, children)
)
if (href.includes("?")) return jsx("a", {className: className, href: href.replace(/^\.\//, "/") }, children)
return (jsx(Link, {href: href.replace(/^\.\//, "/") }, jsx("a", {className: className }, children))
)
}
function Links({links, gh } ) {if (!links.length) return null
return (jsx("span", {className: "ln" }, links.map(([label, href], i) => (jsx("span", {key: href + i, className: "li" }, i > 0 ? jsx("span", {className: "sep", "aria-hidden": "true" }, "·") : null, jsx(Go, {className: label === "GitHub" ? "q ghb" : "q", href: href }, gh && label === "GitHub" ? jsx(Mark, {icon: "gh", size: 14 }) : null, label.indexOf("ResearchGate (") === 0 ? (jsx(jsx.F, null, jsx("span", {translate: "no" }, "ResearchGate"), label.slice(12))
) : BRAND.test(label) ? (jsx("span", {translate: "no" }, label)
) : (label
)))
)))
)
}
function RelLine({rel } ) {if (!rel || !rel.length) return null
return (jsx("span", {className: "rl" }, rel.map((r, i) => (jsx("span", {key: i, className: "ri" }, r.lead, " ", r.to.map(([t, href], j) => (jsx("span", {key: href }, j > 0 ? " and " : null, jsx(Go, {className: "q", href: href }, t))
)), i < rel.length - 1 ? ". " : "")
)))
)
}
function Authors({w } ) {const parts = w.au ? w.au.split("*") : []
return (jsx("span", {className: "au" }, parts.length ? (jsx("span", {translate: "no" }, parts.map((s, i) => (i % 2 ? jsx("b", {key: i }, s) : jsx("span", {key: i }, s))))
) : null, w.more ? (parts.length ? " " + w.more : w.more) : null)
)
}
export default function Publications(props) {const {style } = props
const nail = props.nail || "22 publications"
const count = props.count || "7 journal articles and book chapters, 14 conference abstracts, 1 book."
const label = props.label || "Selected publications"
const joinHead = props.joinHead || "Joint research?"
const joinLine = props.joinLine || "Open to international research collaboration. Write one line about the topic and the data you work with"
const joinLink = props.joinLink || "Write about joint research"
const joinHref = props.joinHref || "./contact"
const more = props.more || "All 22 publications"
const less = props.less || "Hide the full list"
const canvas = RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.export
const [open, setOpen] = useState(!!(canvas && props.preview))
useEffect(() => {if (canvas) return
const go = () => {if (window.location.hash !== "#publications") return
setOpen(true)
window.setTimeout(() => {const el = document.getElementById("publications")
if (el) window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 140 * (el.currentCSSZoom || 1), behavior: "smooth" })
}, 120)
}
go()
window.addEventListener("hashchange", go)
return () => window.removeEventListener("hashchange", go)
}, [])
useEffect(() => {if (canvas && props.preview !== undefined) setOpen(!!props.preview)
}, [props.preview])
return (jsx("div", {className: "pbx", style: {...style, width: "100%", containerType: "inline-size", fontFamily: SANS, color: "#fff" } }, jsx("style", {dangerouslySetInnerHTML: {__html: `
.pbx p{margin:0}
.pbx a{color:inherit}
.pbx{--s2:40px;--s3:24px;--s5:17px}
@media (max-width:1199.98px){.pbx{--s2:36px;--s3:22px;--s5:16px}}
@media (max-width:809.98px){.pbx{--s2:30px;--s3:20px}}
.pbx .nail{margin:0;font:400 var(--s2)/1.12 ${HEAD};letter-spacing:-.03em;color:var(--token-0db4cee0-ede2-4555-beac-72031fa90552, rgb(224, 241, 242))}
.pbx .cnt{font-size:var(--s5);line-height:1.5;color:rgba(255,255,255,.66);margin:12px 0 0;max-width:760px}
.pbx .lbl{margin:48px 0 14px;font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(200,203,216,.66)}
.pbx .jr{margin-top:96px;max-width:880px}
.pbx .jh{margin:0;font:400 var(--s2)/1.12 ${HEAD};letter-spacing:-.03em;color:var(--token-0db4cee0-ede2-4555-beac-72031fa90552, rgb(224, 241, 242))}
.pbx .jl{margin-top:16px;font-size:var(--s5);line-height:1.5;color:rgba(255,255,255,.7)}
.pbx .jlk{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-top:16px;font-size:var(--s5);font-weight:500;color:${GOLD};text-decoration:none}
.pbx .jlk .jar{display:inline-block;transition:transform .2s ease}
.pbx .jlk:hover .jar,.pbx .jlk:focus-visible .jar{transform:translateX(4px)}
.pbx .rows{display:flex;flex-direction:column;isolation:isolate}
.pbx .row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);column-gap:13px;padding:10px 12px;border:1px solid ${LINE};background:#000}
.pbx .row + .row{margin-top:-1px}
.pbx .pri{display:contents;text-decoration:none}
.pbx .lb{grid-column:1;grid-row:1 / span 3;font-size:var(--s5);line-height:1.5;color:${GOLD};align-self:center}
.pbx .tt{grid-column:2;font-size:var(--s5);line-height:1.5;color:#fff;text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px;transition:text-decoration-color .2s ease}
.pbx .pri:hover .tt,.pbx .pri:focus-visible .tt{text-decoration-color:rgba(255,255,255,.55)}
.pbx .ar{display:none}
.pbx .ln,.pbx .rl{grid-column:2;display:block;font-size:14px;line-height:1.45;color:rgba(255,255,255,.6);margin-top:6px}
.pbx .rl{margin-top:2px}
.pbx .li{white-space:nowrap}
.pbx .sep{margin:0 8px;color:rgba(255,255,255,.32)}
.pbx .q{color:rgba(255,255,255,.74);text-decoration:underline;text-decoration-color:rgba(255,255,255,.24);text-underline-offset:3px;transition:color .2s ease,text-decoration-color .2s ease;white-space:normal}
.pbx .q:hover,.pbx .q:focus-visible{color:#fff;text-decoration-color:rgba(255,255,255,.7)}
.pbx .q .mk{display:inline-block;vertical-align:-2px;margin-right:6px;opacity:.9}
.pbx .more{margin-top:32px;display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 22px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgb(20,21,26);color:rgba(255,255,255,.92);font:500 var(--s5)/1 ${SANS};cursor:pointer;transition:border-color .2s ease}
.pbx .more:hover,.pbx .more:focus-visible{border-color:rgba(255,255,255,.42)}
.pbx .chev{display:block;transition:transform .3s ease;opacity:.8}
.pbx .more[aria-expanded="true"] .chev{transform:rotate(180deg)}
.pbx .all{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s ease}
.pbx .all.on{grid-template-rows:1fr}
.pbx .all > .in{overflow:hidden;min-height:0}
.pbx .grp{margin-top:40px;isolation:isolate}
.pbx .gh{font:500 var(--s3)/1.22 ${HEAD};letter-spacing:-.02em;color:#fff;margin:0 0 14px}
.pbx .gh .n{color:rgba(255,255,255,.6);margin-left:10px;font:400 var(--s5)/1 ${SANS};letter-spacing:0}
.pbx .it{display:grid;grid-template-columns:72px minmax(0,1fr);column-gap:16px;padding:18px 0;border-top:1px solid ${LINE}}
.pbx .grp .it:last-child{border-bottom:1px solid ${LINE}}
.pbx .yr{font-size:14px;line-height:calc(var(--s5)*1.5);color:rgba(255,255,255,.6)}
.pbx .bd{display:flex;flex-direction:column;gap:4px;min-width:0}
.pbx .t2{font-size:var(--s5);font-weight:500;line-height:1.5;color:#fff;text-wrap:pretty}
.pbx a.t2{text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px;transition:text-decoration-color .2s ease}
.pbx a.t2:hover,.pbx a.t2:focus-visible{text-decoration-color:rgba(255,255,255,.55)}
.pbx .vn,.pbx .au{font-size:14px;line-height:1.45;color:rgba(255,255,255,.6)}
.pbx .au b{font-weight:500;color:rgba(255,255,255,.86)}
.pbx .bd .ln,.pbx .bd .rl{margin-top:2px}
.pbx .pf{margin-top:40px;display:grid;grid-template-columns:repeat(3,200px);gap:12px}
.pbx .pfl{display:flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgb(20,21,26);color:rgba(255,255,255,.92);font:500 var(--s5)/1 ${SANS};text-decoration:none;transition:border-color .2s ease}
.pbx .pfl:hover,.pbx .pfl:focus-visible{border-color:rgba(255,255,255,.42)}
.pbx .pfl .mk{opacity:.92}
.pbx .q.ghb{transition:color .25s ease,text-decoration-color .25s ease}
.pbx .pfl.ghb{transition:color .25s ease,border-color .25s ease,background .25s ease,box-shadow .25s ease}
.pbx .ghb .mk{transition:opacity .25s ease}
.pbx .q.ghb:hover,.pbx .q.ghb:focus-visible{color:${GOLD};text-decoration-color:rgba(232,190,104,.7)}
.pbx .pfl.ghb:hover,.pbx .pfl.ghb:focus-visible{color:${GOLD};border-color:${GOLD};background:color-mix(in srgb, ${GOLD} 14%, rgb(20,21,26));box-shadow:0 0 22px color-mix(in srgb, ${GOLD} 45%, transparent)}
.pbx .ghb:hover .mk,.pbx .ghb:focus-visible .mk{opacity:1}
@container (max-width: 1000px){
 .pbx .lbl{margin-top:40px}
 .pbx .jr{margin-top:80px}
 .pbx .rows{gap:16px}
 .pbx .row{display:block;padding:28px 24px 24px;border:none;border-radius:8px;background:rgb(20,21,26)}
 .pbx .row + .row{margin-top:0}
 .pbx .pri{display:flex;flex-direction:column;gap:12px;position:relative;padding-right:22px}
 .pbx .lb{font-size:14px;line-height:1.45;align-self:auto}
 .pbx .tt{font:500 var(--s3)/1.22 ${HEAD};letter-spacing:-.02em;color:rgba(255,255,255,.92)}
 .pbx .ar{display:block;position:absolute;top:0;right:0;font-size:14px;line-height:1.45;color:rgba(255,255,255,.7)}
 .pbx .ln{margin-top:14px}
 .pbx .rl{margin-top:4px}
 .pbx .it{grid-template-columns:minmax(0,1fr);row-gap:6px;padding:16px 0}
 .pbx .yr{line-height:1.45}
 .pbx .t2{color:rgba(255,255,255,.92)}
}
@container (max-width: 560px){
 .pbx .lbl{margin-top:32px}
 .pbx .jr{margin-top:64px}
 .pbx .pf{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
 .pbx .pfl{flex-direction:column;height:84px;gap:8px;border-radius:8px;padding:0 2px;font-size:14px}
 .pbx .more{width:100%;justify-content:center}
 .pbx .rows{display:grid;grid-auto-rows:1fr}
 .pbx .rows .row{position:sticky;top:calc(84px + 16px * var(--i, 0));display:flex;flex-direction:column}
 .pbx .rows .row::after,.pbx .grp .it::after{content:"";position:absolute;inset:0;border:1px solid rgba(255,255,255,.09);border-radius:inherit;pointer-events:none}
 .pbx .all > .in{overflow:clip}
 .pbx .grp{display:flex;flex-direction:column;gap:12px}
 .pbx .grp .gh{margin-bottom:4px}
 .pbx .grp .it{position:sticky;top:calc(84px + 16px * min(var(--i, 0), 4) + 1px * max(var(--i, 0) - 4, 0));display:flex;flex-direction:column;gap:8px;padding:22px 20px 20px;border:none;border-radius:8px;background:rgb(20,21,26)}
 .pbx .grp .it:last-child{border-bottom:none}
 .pbx .grp .it .bd{flex:1 1 auto}
 .pbx .grp .it .bd > .ln{margin-top:8px}
}
@container (max-width: 330px){
 .pbx .pfl{font-size:12px}
}
` } }), jsx("h2", {className: "nail" }, nail), count ? jsx("p", {className: "cnt" }, count) : null, jsx("p", {className: "lbl" }, label), jsx("div", {className: "rows" }, SELECTED.map((s, i) => {const w = BY_KEY[s.key]
const href = primaryOf(w)
return (jsx("div", {className: "row", key: s.key, style: {zIndex: i + 1, ["--i" ]: i } }, jsx(Go, {className: "pri", href: href }, jsx("span", {className: "lb" }, s.label), jsx("span", {className: "tt" }, s.title), jsx("span", {className: "ar", "aria-hidden": "true" }, "↗")), jsx(Links, {links: linksOf(w) }), jsx(RelLine, {rel: w.rel }))
)
}), jsx("div", {className: "row", style: {zIndex: SELECTED.length + 1, ["--i" ]: SELECTED.length } }, jsx(Go, {className: "pri", href: TOOLS_ROW.href }, jsx("span", {className: "lb" }, TOOLS_ROW.label), jsx("span", {className: "tt" }, TOOLS_ROW.title), jsx("span", {className: "ar", "aria-hidden": "true" }, "↗")), jsx(Links, {links: TOOLS_ROW.links, gh: true }))), jsx("button", {type: "button", className: "more", "aria-expanded": open, "aria-controls": "publications", onClick: () => setOpen(!open) }, open ? less : more, jsx("svg", {className: "chev", width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true" }, jsx("path", {d: "M2 4.25 6 8.25l4-4", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }))), jsx("div", {id: "publications", className: "all" + (open ? " on" : "") }, jsx("div", {className: "in", ...(open ? {} : ({inert: "" } )) }, GROUPS.map((g) => (jsx("div", {className: "grp", key: g.name }, jsx("h3", {className: "gh" }, g.name, jsx("span", {className: "n" }, g.works.length)), g.works.map((w, i) => {const href = primaryOf(w)
const hide = w.key === "c01"
return (jsx("div", {className: "it", key: w.key, style: {zIndex: i + 1, ["--i" ]: i } }, jsx("span", {className: "yr" }, w.y), jsx("span", {className: "bd" }, href && !hide ? (jsx("a", {className: "t2", href: href, target: "_blank", rel: "noopener" }, keep(w.t))
) : (jsx("span", {className: "t2" }, keep(w.t))
), jsx(Authors, {w: w }), jsx("span", {className: "vn" }, keep(w.v)), hide ? null : jsx(Links, {links: linksOf(w) }), jsx(RelLine, {rel: w.rel })))
)
}))
)))), jsx("div", {className: "pf" }, PROFILES.map((p) => (jsx("a", {key: p.name, className: p.icon === "gh" ? "pfl ghb" : "pfl", href: p.href, target: "_blank", rel: "noopener" }, jsx(Mark, {icon: p.icon, size: 20 }), jsx("span", {translate: "no" }, p.name))
))), joinHead ? (jsx("div", {className: "jr", id: "joint-research", style: {scrollMarginTop: 110 } }, jsx("h2", {className: "jh" }, joinHead), joinLine ? jsx("p", {className: "jl" }, joinLine) : null, jsx(Go, {className: "jlk", href: joinHref }, joinLink, jsx("span", {className: "jar", "aria-hidden": "true" }, "→")))
) : null)
)
}
