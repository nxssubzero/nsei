import { El } from "../core/Dom.js"
import { Go } from "../core/Router.js"
import { Store } from "../core/Store.js"

export function Header() {
  const Input = El("input", { class: "SearchInput", type: "search", placeholder: "Pesquisar matéria…", "aria-label": "Pesquisar" })
  const Form = El("form", {
    class: "SearchForm",
    onSubmit: E => {
      E.preventDefault()
      const Text = Input.value.trim()
      if (Text) Go("/pesquisa/" + encodeURIComponent(Text))
    }
  }, Input)

  const Theme = El("button", { class: "IconButton", title: "Alternar tema", "aria-label": "Alternar tema" })
  const Paint = () => (Theme.textContent = Store.Get().Theme === "dark" ? "☀" : "☾")
  Theme.addEventListener("click", () => {
    Store.Theme(Store.Get().Theme === "dark" ? "light" : "dark")
    Paint()
  })
  Paint()

  return El("header", { class: "Header" },
    El("div", { class: "HeaderInner Container" },
      El("a", { class: "Brand", href: "#/" }, El("span", { class: "BrandMark" }, "9"), El("span", {}, El("b", {}, "estuda"), "nove")),
      Form,
      El("nav", { class: "Nav" },
        El("a", { href: "#/" }, "Disciplinas"),
        El("a", { href: "#/progresso" }, "O meu progresso")
      ),
      Theme
    )
  )
}
