const v_brauzere = typeof document !== "undefined"

export const mesto = {
    koren: v_brauzere ? new URL(document.documentElement.getAttribute("data-koren") || "./", location.href).href : "",
    hvost: v_brauzere ? document.documentElement.getAttribute("data-hvost") || "" : "",
}

export function adres(u, kod) {
    if (typeof u !== "string" || u[0] !== "/" || u[1] === "/") return u
    const m = /^\/([^?#]*)(.*)$/.exec(globalThis.__yazyk.adres(u, kod))
    const put = m[1].replace(/\/$/, "")
    return (mesto.koren + (put ? put + mesto.hvost : mesto.hvost ? "index" + mesto.hvost : "") || "./") + m[2]
}

export const s_faylami = (t) => t.replaceAll("{{assets}}/", mesto.koren + "assets/")
