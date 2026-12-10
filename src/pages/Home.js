import { El, Mount } from "../core/Dom.js"
import { Subjects, TotalProgress } from "../data/Index.js"
import { Bar, SubjectCard } from "../components/Widgets.js"

export function Home() {
  const Total = TotalProgress()
  const Chapters = Subjects.reduce((Sum, S) => Sum + S.Chapters.length, 0)
  const Questions = Subjects.reduce((Sum, S) => Sum + S.Chapters.reduce((N, C) => N + C.Questions.length, 0), 0)

  Mount(El("div", {},
    El("section", { class: "Hero" },
      El("div", {},
        El("h1", {}, "Estuda o 9.º ano ", El("span", {}, "ao teu ritmo")),
        El("p", {}, "Resumos, explicações, exercícios corrigidos e testes de todas as disciplinas, organizados por capítulo."),
        El("div", { class: "Stats" },
          El("div", {}, El("b", {}, Subjects.length), "disciplinas"),
          El("div", {}, El("b", {}, Chapters), "capítulos"),
          El("div", {}, El("b", {}, Questions), "exercícios")
        )
      ),
      El("div", { class: "HeroCard" },
        El("h3", {}, "O teu progresso"),
        El("strong", { class: "Big" }, Total.Pct + "%"),
        Bar(Total.Pct),
        El("small", {}, `${Total.Done} de ${Total.Total} capítulos concluídos`),
        El("a", { class: "Button", href: "#/progresso" }, "Ver detalhes")
      )
    ),
    El("h2", { class: "Title" }, "Disciplinas"),
    El("div", { class: "SubjectGrid" }, Subjects.map(SubjectCard))
  ))
}
