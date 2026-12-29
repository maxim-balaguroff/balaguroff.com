import * as M from "./biblioteki/react-18.3.1.js"
import { adres } from "./mesto.js"

M.I()
M.o()
M.n()
const React = M.x
export const createPortal = M.i
export const flushSync = M.a
export const createRoot = M.r
export const hydrateRoot = M.t

export default React
export const {
    Children, Component, Fragment, Suspense, cloneElement, createContext, createElement, forwardRef, isValidElement, memo, startTransition,
    useCallback, useContext, useDeferredValue, useEffect, useId, useImperativeHandle, useInsertionEffect, useLayoutEffect, useMemo, useReducer, useRef, useState,
    useSyncExternalStore, useTransition,
} = React

const SLOVA_POLEJ = ["alt", "title", "aria-label", "placeholder"]
const perevod = (x) => (typeof x === "string" ? globalThis.__t(x) : Array.isArray(x) ? x.map(perevod) : x)
const po_angliyski = (x) => (typeof x === "string" ? globalThis.__en(x) : Array.isArray(x) ? x.map(po_angliyski).join("") : !x || typeof x !== "object" ? "" : x.type === "br" ? "\n" : po_angliyski(x.props && x.props.children))

export function h(teg, polya, ...deti) {
    if (teg === "a" && polya && typeof polya.href === "string" && polya.href[0] === "/") polya = { ...polya, href: adres(polya.href) }
    if (globalThis.__yazyk.kod && (typeof teg === "string" || teg === Fragment) && teg !== "style" && teg !== "script") {
        if (polya) for (const k of SLOVA_POLEJ) if (typeof polya[k] === "string") polya = { ...polya, [k]: globalThis.__t(polya[k]) }
        if (teg === "h1") polya = { ...polya, "data-en": po_angliyski(deti) }
        deti = deti.map(perevod)
    }
    return createElement(teg, polya, ...deti)
}
h.F = Fragment
