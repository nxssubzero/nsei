import { El, Mount } from "../core/Dom.js"
import { Store } from "../core/Store.js"
import { FindSubject, ChapterKey } from "../data/Index.js"
import { Crumbs } from "../components/Widgets.js"
import { NotFound } from "./NotFound.js"

export function Subject(Id) {
  const Item = FindSubject(Id)
  if (!Item) return NotFound()
  const State = Store.Get()

  Mount(El("div", { style: `--Accent:${Item.Color}` },
    Crumbs({ Label: "Disciplinas", Href: "#/" }, { Label: Item.Name }),
    El("section", { class: "SubjectHead" },
      El("img", { src: `assets/covers/${Item.Id}.jpg`, alt: "" }),
      El("div", {},
        El("h1", {}, Item.Name),
        El("p", {}, Item.Intro),
        El("a", { class: "Button", href: "#/teste/" + Item.Id }, "Fazer teste")
      )
    ),
    El("h2", { class: "Title" }, "Capítulos", El("small", {}, Item.Chapters.length)),
    El("div", { class: "ChapterList" }, Item.Chapters.map((Chap, I) => {
      const Key = ChapterKey(Item, Chap)
      const Score = State.Scores[Key]
      return El("a", { class: "ChapterItem", href: `#/disciplina/${Item.Id}/${Chap.Id}` },
        El("span", { class: "Num" + (State.Done[Key] ? " Done" : "") }, State.Done[Key] ? "✓" : String(I + 1).padStart(2, "0")),
        El("div", {},
          El("h3", {}, Chap.Title),
          El("p", { html: Chap.Summary[0] })
        ),
        El("small", {}, Score != null ? `Melhor: ${Score}%` : `${Chap.Questions.length} exercícios`)
      )
    }))
  ))
}
