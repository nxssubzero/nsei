export default {
  Id: "ingles",
  Name: "Inglês",
  Icon: "🇬🇧",
  Color: "#0ea5e9",
  Intro: "Tempos verbais, condicionais, voz passiva e discurso indireto, com exemplos em inglês.",
  Chapters: [
    {
      Id: "tenses",
      Title: "Past Simple vs Present Perfect",
      Summary: [
        "<b>Past Simple</b>: ação terminada num momento definido do passado (yesterday, in 2020, ago).",
        "<b>Present Perfect</b> (have/has + past participle): ligação ao presente, experiências, ações sem tempo definido (ever, never, already, yet, since, for).",
        "<b>for</b> + duração; <b>since</b> + ponto de partida.",
        "Particípios irregulares: go–gone, see–seen, write–written, eat–eaten."
      ],
      Sections: [
        {
          Title: "Quando usar cada um",
          Html: `<p>I <b>visited</b> London in 2019. (momento definido)<br>I <b>have visited</b> London twice. (experiência até agora)<br>She <b>has lived</b> here <b>since</b> 2018 / <b>for</b> six years.</p>`
        },
        {
          Title: "Forma negativa e interrogativa",
          Html: `<p>Have you ever <b>eaten</b> sushi? — No, I <b>haven't</b>.<br>He <b>hasn't finished</b> his homework yet.<br>Did you <b>see</b> the film yesterday?</p>`
        }
      ],
      Questions: [
        { Text: "I ___ to Paris last summer.", Options: ["have gone", "went", "have been going", "go"], Answer: 1, Explain: "«Last summer» pede Past Simple." },
        { Text: "She ___ here since 2018.", Options: ["lived", "lives", "has lived", "is living"], Answer: 2, Explain: "«Since» pede Present Perfect." },
        { Text: "Have you ___ sushi?", Options: ["eat", "ate", "eaten", "eating"], Answer: 2, Explain: "Particípio de eat: eaten." },
        { Text: "He has worked here ___ five years.", Options: ["since", "for", "ago", "from"], Answer: 1, Explain: "«For» + período de tempo." },
        { Text: "Escreve o particípio passado de «write».", Answer: "written", Explain: "write – wrote – written." }
      ]
    },
    {
      Id: "conditionals",
      Title: "Conditionals",
      Summary: [
        "<b>Zero</b>: If + present, present (factos): If you heat ice, it melts.",
        "<b>First</b>: If + present, will + verbo (possível no futuro).",
        "<b>Second</b>: If + past simple, would + verbo (improvável ou irreal agora).",
        "<b>Third</b>: If + past perfect, would have + particípio (passado irreal)."
      ],
      Sections: [
        {
          Title: "Exemplos",
          Html: `<ul><li>If it rains, we <b>will stay</b> at home.</li><li>If I <b>were</b> rich, I <b>would travel</b> the world.</li><li>If she <b>had studied</b>, she <b>would have passed</b>.</li></ul>
          <p>No Second Conditional usa-se «were» para todas as pessoas (formal): If I were you…</p>`
        }
      ],
      Questions: [
        { Text: "If it rains tomorrow, we ___ at home.", Options: ["would stay", "will stay", "stayed", "had stayed"], Answer: 1, Explain: "First Conditional." },
        { Text: "If I ___ rich, I would travel the world.", Options: ["am", "was being", "were", "will be"], Answer: 2, Explain: "Second Conditional: were." },
        { Text: "If she had studied, she ___ the test.", Options: ["would pass", "will pass", "would have passed", "passed"], Answer: 2, Explain: "Third Conditional." },
        { Text: "If you heat ice, it ___.", Options: ["melts", "will melt", "would melt", "melted"], Answer: 0, Explain: "Zero Conditional: factos." },
        { Text: "Qual é o tipo de «If I were you, I would apologise»?", Options: ["Zero", "First", "Second", "Third"], Answer: 2, Explain: "Situação irreal no presente." }
      ]
    },
    {
      Id: "passive",
      Title: "Passive Voice",
      Summary: [
        "Forma: <b>to be</b> (no tempo da frase) + <b>past participle</b>.",
        "Usa-se quando importa a ação ou o recebedor, não quem a faz.",
        "O agente aparece com <b>by</b>, se necessário.",
        "Present: is made · Past: was made · Present Perfect: has been made · Future: will be made."
      ],
      Sections: [
        {
          Title: "Da ativa para a passiva",
          Html: `<p>Active: Shakespeare <b>wrote</b> Hamlet.<br>Passive: Hamlet <b>was written</b> by Shakespeare.</p>
          <p>Active: They <b>will build</b> a new school.<br>Passive: A new school <b>will be built</b>.</p>`
        }
      ],
      Questions: [
        { Text: "Hamlet ___ by Shakespeare.", Options: ["wrote", "was written", "is writing", "has wrote"], Answer: 1, Explain: "Past passive." },
        { Text: "English ___ all over the world.", Options: ["speaks", "is spoken", "was spoken", "speaking"], Answer: 1, Explain: "Present passive." },
        { Text: "A new school ___ next year.", Options: ["will build", "is built", "will be built", "was built"], Answer: 2, Explain: "Future passive." },
        { Text: "The homework ___ yet.", Options: ["hasn't been done", "wasn't done", "isn't doing", "hasn't done"], Answer: 0, Explain: "Present Perfect passive." },
        { Text: "Passa para a passiva (3 palavras): They clean the room. → The room ___ ___ ___.", Answer: ["is cleaned by them", "is cleaned"], Explain: "is cleaned by them." }
      ]
    },
    {
      Id: "reported",
      Title: "Reported Speech",
      Summary: [
        "Muda-se o <b>tempo verbal um passo atrás</b>: present → past, past → past perfect, will → would.",
        "Mudam também pronomes e expressões de tempo: today → that day, tomorrow → the next day, here → there.",
        "Verbos: say, tell (+ pessoa), ask.",
        "Perguntas indiretas: sem inversão (He asked where I lived)."
      ],
      Sections: [
        {
          Title: "Exemplos",
          Html: `<p>«I <b>am</b> tired», she said. → She said she <b>was</b> tired.<br>«I <b>will call</b> you tomorrow», he said. → He said he <b>would call</b> me the next day.<br>«Where <b>do</b> you live?» → She asked where I <b>lived</b>.</p>`
        }
      ],
      Questions: [
        { Text: "«I am tired», she said. → She said she ___ tired.", Options: ["is", "was", "were", "will be"], Answer: 1, Explain: "Present → past." },
        { Text: "«I will call you», he said. → He said he ___ call me.", Options: ["will", "would", "can", "did"], Answer: 1, Explain: "will → would." },
        { Text: "«Where do you live?» → She asked where I ___.", Options: ["do live", "live", "lived", "am living"], Answer: 2, Explain: "Sem inversão e tempo recuado." },
        { Text: "In reported speech «tomorrow» becomes:", Options: ["yesterday", "the next day", "today", "the day before"], Answer: 1, Explain: "Tomorrow → the next day." },
        { Text: "She ___ me that she was busy.", Options: ["said", "told", "spoke", "talked"], Answer: 1, Explain: "«Tell» leva complemento de pessoa." }
      ]
    }
  ]
}
