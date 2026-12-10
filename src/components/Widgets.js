import { El } from "../core/Dom.js"
import { SubjectProgress } from "../data/Index.js"
import { Photos } from "../data/Photos.js"

export function Bar(Pct) {
  return El("div", { class: "Bar" }, El("div", { class: "BarFill", style: `width:${Pct}%` }))
}

export function Figure(Item) {
  return El("figure", { class: "Figure" },
    El("div", { class: "FigureArt", html: Item.Svg }),
    El("figcaption", {}, Item.Caption)
  )
}

export function Gallery(Key) {
  const List = Photos[Key] || []
  return List.length && El("div", { class: "Gallery" }, List.map(Item =>
    El("figure", { class: "Photo" },
      El("img", { src: Item.File, alt: Item.Caption, loading: "lazy" }),
      El("figcaption", {}, Item.Caption, " ", El("small", {}, El("a", { href: Item.Source, target: "_blank", rel: "noopener" }, `${Item.Author} · ${Item.License} · Wikimedia Commons`)))
    )
  ))
}

export function Crumbs(...Items) {
  return El("nav", { class: "Crumbs" }, Items.map(Item =>
    Item.Href ? [El("a", { href: Item.Href }, Item.Label), " › "] : El("span", {}, Item.Label)
  ))
}

export function SubjectCard(Subject) {
  const Pct = SubjectProgress(Subject)
  const Art = El("img", { class: "CoverArt", src: `assets/covers/${Subject.Id}.jpg`, alt: "" })
  Art.addEventListener("error", () => Art.remove())
  Art.addEventListener("load", () => Art.parentElement.classList.add("HasArt"))
  return El("a", { class: "SubjectCard", href: "#/disciplina/" + Subject.Id, style: `--Accent:${Subject.Color}` },
    El("div", { class: "Cover" },
      El("strong", { class: "CoverName" }, Subject.Name),
      Art
    ),
    El("div", { class: "CardInfo" },
      El("h3", {}, Subject.Name),
      El("small", {}, `${Subject.Chapters.length} capítulos · ${Pct}%`),
      Bar(Pct)
    )
  )
}
