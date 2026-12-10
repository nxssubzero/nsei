import { El } from "../core/Dom.js"

const Clean = Text => String(Text ?? "").toLowerCase().replace(/\s/g, "").replace(",", ".")

function IsRight(Q, Value) {
  if (Q.Options) return Value === Q.Answer
  return [].concat(Q.Answer).map(Clean).includes(Clean(Value))
}

export function Quiz(Questions, OnFinish) {
  const Picked = {}
  const Result = El("div", { class: "QuizResult" })

  const Cards = Questions.map((Q, I) => {
    const Labels = Q.Options?.map((Opt, N) =>
      El("label", { class: "Option" },
        El("input", { type: "radio", name: "Q" + I, onChange: () => (Picked[I] = N) }),
        El("span", { html: Opt })
      )
    )
    const Body = Labels
      ? El("div", { class: "Options" }, Labels)
      : El("input", { class: "TextAnswer", type: "text", placeholder: "Escreve a resposta", onInput: E => (Picked[I] = E.target.value) })
    const Feedback = El("div", { class: "Feedback" })
    const Card = El("section", { class: "Question" },
      El("p", { class: "QText", html: `<b>${I + 1}.</b> ${Q.Text}` }),
      Body,
      Feedback
    )
    return { Q, Labels, Body, Feedback, Card }
  })

  const Check = () => {
    let Right = 0
    Cards.forEach(({ Q, Labels, Body, Feedback, Card }, I) => {
      const Ok = IsRight(Q, Picked[I])
      if (Ok) Right++
      Card.classList.add(Ok ? "Right" : "Wrong")
      Body.querySelectorAll("input").forEach(In => (In.disabled = true))
      Labels?.forEach((Label, N) => {
        if (N === Q.Answer) Label.classList.add("Correct")
        else if (N === Picked[I]) Label.classList.add("Incorrect")
      })
      const Correct = Q.Options ? Q.Options[Q.Answer] : [].concat(Q.Answer)[0]
      Feedback.innerHTML = `<strong>${Ok ? "Certo!" : "Errado."}</strong> ${Ok ? "" : "Resposta correta: " + Correct + ". "}${Q.Explain || ""}`
    })
    const Pct = Math.round((Right / Cards.length) * 100)
    const Msg = Pct >= 90 ? "Excelente!" : Pct >= 50 ? "Bom trabalho, continua." : "Revê a matéria e tenta de novo."
    Result.replaceChildren(
      El("strong", {}, `${Right} de ${Cards.length} certas (${Pct}%)`),
      El("span", {}, " · " + Msg),
      El("button", { class: "Button Ghost", onClick: () => Root.replaceWith(Quiz(Questions, OnFinish)) }, "Refazer")
    )
    Submit.remove()
    Root.append(Result)
    Result.scrollIntoView({ behavior: "smooth", block: "center" })
    OnFinish?.(Pct, Right)
  }

  const Submit = El("button", { class: "Button", onClick: Check }, "Corrigir")
  const Root = El("div", { class: "Quiz" }, Cards.map(C => C.Card), Submit)
  Root.Check = Check
  return Root
}
