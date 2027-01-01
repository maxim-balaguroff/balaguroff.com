const POLYA = {
    WorkLine: new Set(["lead", "cardsLead", "sub", "ask", "tally", "proposal", "action", "group", "step", "title", "short", "note", "stage", "clipLabel", "origin", "origin2", "nextStep", "nextLabel", "nextLabel2", "nextLabel3"]),
}
const gotovo = new WeakMap()

export function svojstva(imya, x) {
    const kod = globalThis.__yazyk.kod, polya = POLYA[imya]
    if (!kod || !polya) return x
    const est = gotovo.get(x)
    if (est && est[0] === kod) return est[1]
    const po = (y, k) => {
        if (typeof y === "string") return polya.has(k) ? globalThis.__t(y) : y
        if (Array.isArray(y)) return y.map((z) => po(z, k))
        return y && typeof y === "object" ? Object.fromEntries(Object.entries(y).map(([n, z]) => [n, po(z, n)])) : y
    }
    const o = po(x, "")
    gotovo.set(x, [kod, o])
    return o
}
