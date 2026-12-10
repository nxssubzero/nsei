import { El } from "../core/Dom.js"
import { Figures } from "../data/Figures.js"
import { SubjectProgress } from "../data/Index.js"
import { Photos } from "../data/Photos.js"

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
      El("span", { class: "CoverNine" }, "9"),
      El("span", { class: "CoverIcon" }, Subject.Icon),
      El("strong", { class: "CoverName" }, Subject.Name),
      Art,
      El("svg", { class: "CoverWave", viewBox: "0 0 200 40", html: '<path d="M0 20 Q25 0 50 20 T100 20 T150 20 T200 20 V40 H0Z" fill="rgba(255,255,255,.22)"/><path d="M0 28 Q25 10 50 28 T100 28 T150 28 T200 28 V40 H0Z" fill="rgba(255,255,255,.35)"/>' })
    ),
    El("div", { class: "CardInfo" },
      El("small", {}, `${Subject.Chapters.length} capítulos · ${Pct}% concluído`),
      Bar(Pct)
    )
  )
}
