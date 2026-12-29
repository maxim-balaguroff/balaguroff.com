import { cloneElement, isValidElement, Children } from "./react.js"
import { adres } from "./mesto.js"

export function Link({ href, openInNewTab, children }) {
    const a = Children.only(children)
    if (!isValidElement(a) || !href) return a
    const snaruzhi = /^(https?:)?\/\//.test(href)
    const polya = { href: adres(href) }
    if (openInNewTab || (openInNewTab === undefined && snaruzhi)) Object.assign(polya, { target: "_blank", rel: "noopener" })
    return cloneElement(a, polya)
}

export const vneshnij = (u) => /^(https?:|file:|(\.\.\/)*assets\/)/i.test(u || "")

export const RenderTarget = {
    canvas: "CANVAS",
    export: "EXPORT",
    thumbnail: "THUMBNAIL",
    preview: "PREVIEW",
    current: () => "PREVIEW",
    hasRestrictions: () => false,
}
