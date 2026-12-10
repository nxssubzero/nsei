import { El, Mount } from "../core/Dom.js"
import { Subjects } from "../data/Index.js"

const Plain = Html => Html.replace(/<[^>]+>/g, " ").toLowerCase()

export function Search(Text) {
  const Term = Text.toLowerCase()
  const Hits = Subjects.flatMap(S => S.Chapters
    .filter(C => Plain([C.Title, ...C.Summary, ...C.Sections.map(X => X.Title + X.Html)].join(" ")).includes(Term))
    .map(C => ({ S, C })))

  Mount(El("div", {},
    El("h1", { class: "Title" }, `Resultados para “${Text}”`),
    Hits.length
      ? El("div", { class: "ChapterList" }, Hits.map(({ S, C }) =>
          El("a", { class: "ChapterItem", href: `#/disciplina/${S.Id}/${C.Id}`, style: `--Accent:${S.Color}` },
            El("span", { class: "Num" }, S.Icon),
            El("div", {}, El("h3", {}, C.Title), El("p", {}, S.Name))
          )))
      : El("p", {}, "Nada encontrado. Experimenta outra palavra.")
  ))
}
