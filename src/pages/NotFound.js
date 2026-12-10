import { El, Mount } from "../core/Dom.js"

export function NotFound() {
  Mount(El("div", { class: "Panel" },
    El("h1", {}, "Página não encontrada"),
    El("a", { class: "Button", href: "#/" }, "Voltar ao início")
  ))
}
