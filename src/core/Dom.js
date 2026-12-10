export function El(Tag, Props = {}, ...Kids) {
  const Node = document.createElement(Tag)
  for (const [Key, Value] of Object.entries(Props)) {
    if (Key.startsWith("on")) Node.addEventListener(Key.slice(2).toLowerCase(), Value)
    else if (Key === "html") Node.innerHTML = Value
    else if (Key === "class") Node.className = Value
    else if (Key === "style") Node.style.cssText = Value
    else Node.setAttribute(Key, Value)
  }
  Node.append(...Kids.flat(Infinity).filter(Kid => Kid != null && Kid !== false))
  return Node
}

export function Mount(Node) {
  document.getElementById("App").replaceChildren(Node)
}

export function Shuffle(List) {
  const Copy = [...List]
  for (let I = Copy.length - 1; I > 0; I--) {
    const J = Math.floor(Math.random() * (I + 1))
    ;[Copy[I], Copy[J]] = [Copy[J], Copy[I]]
  }
  return Copy
}
