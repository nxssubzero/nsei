import { El, Mount } from "../core/Dom.js"
import { Store } from "../core/Store.js"
import { FindSubject, ChapterKey } from "../data/Index.js"
import { Figures } from "../data/Figures.js"
import { Diagrams } from "../data/Diagrams.js"
import { Crumbs, Figure, Gallery } from "../components/Widgets.js"
import { Quiz } from "../components/Quiz.js"
import { NotFound } from "./NotFound.js"

export function Chapter(SubjectId, ChapterId) {
  const Item = FindSubject(SubjectId)
  const Index = Item?.Chapters.findIndex(C => C.Id === ChapterId)
  if (!Item || Index < 0) return NotFound()
  const Chap = Item.Chapters[Index]
  const Key = ChapterKey(Item, Chap)

  const Drawings = [...(Chap.Figure ? [Figures[Chap.Figure]] : []), ...(Diagrams[Key] || []), ...(Chap.Drawings || [])]

  const Panels = {
    Resumo: () => El("div", {},
      El("ul", { class: "Summary" }, Chap.Summary.map(Line => El("li", { html: Line }))),
      Drawings[0] && Figure(Drawings[0]),
      Gallery(Key)
    ),
    Explicação: () => El("div", { class: "Prose" },
      Drawings.map(Figure),
      Chap.Sections.map(Sec => El("article", {}, El("h3", {}, Sec.Title), El("div", { html: Sec.Html })))
    ),
    Exercícios: () => Quiz(Chap.Questions, Pct => Store.Score(Key, Pct))
  }

  const Body = El("div", { class: "Panel" })
  const Tabs = El("div", { class: "Tabs" })
  const Show = Name => {
    Tabs.querySelectorAll("button").forEach(B => B.classList.toggle("Active", B.textContent === Name))
    Body.replaceChildren(Panels[Name]())
  }
  Object.keys(Panels).forEach(Name => Tabs.append(El("button", { onClick: () => Show(Name) }, Name)))

  const Mark = El("button", {
    class: "Button Ghost",
    onClick: () => {
      Store.Done(Key)
      Mark.textContent = "✓ Concluído"
    }
  }, Store.Get().Done[Key] ? "✓ Concluído" : "Marcar como concluído")

  const Prev = Item.Chapters[Index - 1]
  const Next = Item.Chapters[Index + 1]

  Mount(El("div", { style: `--Accent:${Item.Color}` },
    Crumbs({ Label: "Disciplinas", Href: "#/" }, { Label: Item.Name, Href: "#/disciplina/" + Item.Id }, { Label: Chap.Title }),
    El("h1", { class: "ChapterTitle" }, Chap.Title),
    Tabs,
    Body,
    El("div", { class: "ChapterFoot" },
      Prev ? El("a", { class: "Button Ghost", href: `#/disciplina/${Item.Id}/${Prev.Id}` }, "← " + Prev.Title) : El("span"),
      Mark,
      Next ? El("a", { class: "Button", href: `#/disciplina/${Item.Id}/${Next.Id}` }, Next.Title + " →") : El("a", { class: "Button", href: "#/teste/" + Item.Id }, "Fazer teste →")
    )
  ))
  Show("Resumo")
}
