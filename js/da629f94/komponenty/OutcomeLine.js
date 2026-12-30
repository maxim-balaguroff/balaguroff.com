import { h as jsx } from "../react.js"
export default function OutcomeLine({text, size, color }) {if (!text) return null
return (jsx("p", {style: {margin: 0, width: "100%", fontFamily: '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif', fontWeight: 500, fontSize: size, lineHeight: 1.22, letterSpacing: "-0.02em", color } }, text)
)
}
