import { El, Mount, Shuffle } from "../core/Dom.js"
import { Store } from "../core/Store.js"
import { FindSubject } from "../data/Index.js"
import { Crumbs } from "../components/Widgets.js"
import { Quiz } from "../components/Quiz.js"
import { NotFound } from "./NotFound.js"

export function Test(Id) {
  const Item = FindSubject(Id)
  if (!Item) return NotFound()

  const Pool = Item.Chapters.flatMap(C => C.Questions)
  const Count = Math.min(15, Pool.length)
  const Seconds = Count * 90
  let Timer

  const Start = () => {
    const Clock = El("div", { class: "Clock" })
    let Left = Seconds
    const Quest = Quiz(Shuffle(Pool).slice(0, Count), Pct => {
      clearInterval(Timer)
      Store.AddTest({ Subject: Item.Id, Name: Item.Name, Pct, Date: new Date().toISOString() })
    })
    const Tick = () => {
      Clock.textContent = `⏱ ${Math.floor(Left / 60)}:${String(Left % 60).padStart(2, "0")}`
      if (Left-- <= 0) {
        clearInterval(Timer)
        Quest.Check?.()
      }
    }
    Timer = setInterval(Tick, 1000)
    Tick()
    window.addEventListener("hashchange", () => clearInterval(Timer), { once: true })
    Panel.replaceChildren(Clock, Quest)
  }

  const Panel = El("div", { class: "Panel" },
    El("h2", {}, "Teste de " + Item.Name),
    El("p", {}, `${Count} perguntas escolhidas ao acaso entre todos os capítulos. Tens ${Seconds / 60} minutos. Quando terminares, clica em Corrigir.`),
    El("button", { class: "Button", onClick: Start }, "Começar teste")
  )

  Mount(El("div", { style: `--Accent:${Item.Color}` },
    Crumbs({ Label: "Disciplinas", Href: "#/" }, { Label: Item.Name, Href: "#/disciplina/" + Item.Id }, { Label: "Teste" }),
    Panel
  ))
}
