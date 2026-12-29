import { mesto } from "./mesto.js"
const FAYLY = {
 "assets/68fVae2icnqBqyFtF7DT3LmfM.mp4": "rolik/68fVae2icnqBqyFtF7DT3LmfM.mp4",
 "assets/Vm7nd0hboWGp9pNRx3prQ5QHxyI.mp4": "rolik/Vm7nd0hboWGp9pNRx3prQ5QHxyI.mp4",
 "images/DySHCaIzcCKcxAthGwTRZy2g.jpg": "img/DySHCaIzcCKcxAthGwTRZy2g.jpg",
 "images/Xd75kndSKoLqWBDGWaG8XhWATOU.png": "img/Xd75kndSKoLqWBDGWaG8XhWATOU.png",
 "images/a585mccAEztLQgsblOAVYA59bGo.jpg": "img/a585mccAEztLQgsblOAVYA59bGo.jpg"
}
const RAZMERY = {
 "img/1aJEeoJbefxqFvtUmpOXWjFpo.avif": {
  "1024": "img/1aJEeoJbefxqFvtUmpOXWjFpo-1024.avif",
  "512": "img/1aJEeoJbefxqFvtUmpOXWjFpo-512.avif"
 },
 "img/Ftt4qr1IXGNNWJFDHnEnq5kKI.avif": {
  "1024": "img/Ftt4qr1IXGNNWJFDHnEnq5kKI-1024.avif",
  "512": "img/Ftt4qr1IXGNNWJFDHnEnq5kKI-512.avif"
 },
 "img/Om9GVveL9cQxuvNPQ6ekQuDQ5X4.avif": {
  "1024": "img/Om9GVveL9cQxuvNPQ6ekQuDQ5X4-1024.avif",
  "512": "img/Om9GVveL9cQxuvNPQ6ekQuDQ5X4-512.avif"
 },
 "img/VOfek97I0cJeMzRgkwiNLLypk.avif": {
  "1024": "img/VOfek97I0cJeMzRgkwiNLLypk-1024.avif",
  "512": "img/VOfek97I0cJeMzRgkwiNLLypk-512.avif"
 },
 "img/dpGOL80hLMRl0YuotVoRvh2jdA.avif": {
  "1024": "img/dpGOL80hLMRl0YuotVoRvh2jdA-1024.avif",
  "512": "img/dpGOL80hLMRl0YuotVoRvh2jdA-512.avif"
 },
 "img/qv1c3VA6a4aapKBWfDIWgT4gjs.avif": {
  "1024": "img/qv1c3VA6a4aapKBWfDIWgT4gjs-1024.avif",
  "512": "img/qv1c3VA6a4aapKBWfDIWgT4gjs-512.avif"
 },
 "img/stC8bELseIGaX6oURdonjH3bo2g.avif": {
  "1024": "img/stC8bELseIGaX6oURdonjH3bo2g-1024.avif",
  "512": "img/stC8bELseIGaX6oURdonjH3bo2g-512.avif"
 },
 "img/tWWaosIOWmdu9yBZNi6WIQJFvA0.avif": {
  "1024": "img/tWWaosIOWmdu9yBZNi6WIQJFvA0-1024.avif",
  "512": "img/tWWaosIOWmdu9yBZNi6WIQJFvA0-512.avif"
 }
}
const assets = (i) => mesto.koren + "assets/" + i
export const fayl = (u) => assets(FAYLY[u])
export const razmer = (u, sh) => {
    const r = RAZMERY[String(u || "").split("assets/").pop()]
    return r && r[sh] ? assets(r[sh]) : u
}
