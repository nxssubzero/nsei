import { El } from "../core/Dom.js"
import { Figures } from "../data/Figures.js"
import { SubjectProgress } from "../data/Index.js"

export function Bar(Pct) {
  return El("div", { class: "Bar" }, El("div", { class: "BarFill", style: `width:${Pct}%` }))
}

export function Figure(Name) {
  const Item = Figures[Name]
  return El("figure", { class: "Figure" },
    El("div", { class: "FigureArt", html: Item.Svg }),
    El("figcaption", {}, Item.Caption)
  )
}

export function Crumbs(...Items) {
  return El("nav", { class: "Crumbs" }, Items.map(Item =>
    Item.Href ? [El("a", { href: Item.Href }, Item.Label), " › "] : El("span", {}, Item.Label)
  ))
}

export function SubjectCard(Subject) {
  const Pct = SubjectProgress(Subject)
  return El("a", { class: "SubjectCard", href: "#/disciplina/" + Subject.Id, style: `--Accent:${Subject.Color}` },
    El("div", { class: "SubjectIcon" }, Subject.Icon),
    El("h3", {}, Subject.Name),
    El("p", {}, `${Subject.Chapters.length} capítulos`),
    Bar(Pct),
    El("small", {}, Pct + "% concluído")
  )
}
