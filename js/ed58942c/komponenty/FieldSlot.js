import { h as jsx } from "../react.js"
export default function FieldSlot(props) {const {place = "fn-slot", style } = props
return jsx("div", {className: place, style: {...style, width: "100%" }, dangerouslySetInnerHTML: {__html: "" } })
}
FieldSlot.displayName = "FieldSlot"
