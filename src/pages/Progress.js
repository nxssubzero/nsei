import { El, Mount } from "../core/Dom.js"
import { Store } from "../core/Store.js"
import { Subjects, SubjectProgress, TotalProgress } from "../data/Index.js"
import { Bar } from "../components/Widgets.js"

export function Progress() {
  const State = Store.Get()
  const Total = TotalProgress()

  Mount(El("div", {},
    El("h1", { class: "Title" }, "O meu progresso"),
    El("div", { class: "Panel" },
      El("strong", { class: "Big" }, Total.Pct + "%"),
      Bar(Total.Pct),
      El("small", {}, `${Total.Done} de ${Total.Total} capítulos concluídos`)
    ),
    El("h2", { class: "Title" }, "Por disciplina"),
    El("div", { class: "Panel" }, Subjects.map(S => {
      const Pct = SubjectProgress(S)
      return El("a", { class: "ProgressRow", href: "#/disciplina/" + S.Id },
        El("span", {}, S.Icon + " " + S.Name), Bar(Pct), El("b", {}, Pct + "%"))
    })),
    El("h2", { class: "Title" }, "Últimos testes"),
    El("div", { class: "Panel" }, State.Tests.length
      ? El("table", { class: "Table" },
          El("tr", {}, El("th", {}, "Disciplina"), El("th", {}, "Data"), El("th", {}, "Nota")),
          State.Tests.map(T => El("tr", {},
            El("td", {}, T.Name),
            El("td", {}, new Date(T.Date).toLocaleString("pt-PT")),
            El("td", {}, T.Pct + "%")
          )))
      : El("p", {}, "Ainda não fizeste nenhum teste.")),
    El("button", {
      class: "Button Danger",
      onClick: () => {
        if (confirm("Apagar todo o progresso guardado neste dispositivo?")) {
          Store.Reset()
          Progress()
        }
      }
    }, "Apagar progresso")
  ))
}
