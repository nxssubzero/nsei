export default {
  tenses: {
    Sections: [{
      Title: "Palavras-chave de tempo",
      Html: `<table><tr><th>Past Simple</th><th>Present Perfect</th></tr>
      <tr><td>yesterday, last week, in 2010, ago, when</td><td>ever, never, already, yet, just, so far, since, for</td></tr></table>
      <p>I have <b>just</b> finished. · She has <b>never</b> been to Spain. · We saw him two days <b>ago</b>.</p>`
    }],
    Questions: [
      { Text: "I have never ___ a horse.", Options: ["ride", "rode", "ridden", "riding"], Answer: 2, Explain: "ride – rode – ridden." },
      { Text: "When ___ you last see him?", Options: ["have", "did", "do", "were"], Answer: 1, Explain: "«Last» + Past Simple." },
      { Text: "They ___ just arrived.", Options: ["have", "has", "did", "are"], Answer: 0, Explain: "They + have + participle." },
      { Text: "Past Simple de «go»:", Answer: "went", Explain: "go – went – gone." }
    ]
  },
  conditionals: {
    Sections: [{
      Title: "Unless e when",
      Html: `<p><b>Unless</b> = if … not. Unless you hurry, you will miss the bus = If you don't hurry, you will miss the bus.</p>
      <p>I <b>wish</b> / If only + past simple exprime desejo irreal: I wish I had more time.</p>`
    }],
    Questions: [
      { Text: "Unless you hurry, you ___ the bus.", Options: ["miss", "will miss", "missed", "would have missed"], Answer: 1, Explain: "First Conditional." },
      { Text: "If I had known, I ___ told you.", Options: ["would have", "will", "would", "had"], Answer: 0, Explain: "Third Conditional." },
      { Text: "«Unless» significa:", Options: ["if", "if not", "because", "while"], Answer: 1, Explain: "Unless = if not." },
      { Text: "If water reaches 100 °C, it ___.", Answer: ["boils", "boil"], Explain: "Zero Conditional." }
    ]
  },
  passive: {
    Sections: [{
      Title: "Passiva em vários tempos",
      Html: `<table><tr><th>Tempo</th><th>Exemplo</th></tr><tr><td>Present Simple</td><td>The car is washed.</td></tr><tr><td>Past Simple</td><td>The car was washed.</td></tr><tr><td>Present Perfect</td><td>The car has been washed.</td></tr><tr><td>Future</td><td>The car will be washed.</td></tr><tr><td>Modal</td><td>The car must be washed.</td></tr></table>`
    }],
    Questions: [
      { Text: "The window ___ broken yesterday.", Options: ["is", "was", "has", "will be"], Answer: 1, Explain: "Past passive." },
      { Text: "The letter ___ by Tom tomorrow.", Options: ["will be written", "is written", "was written", "writes"], Answer: 0, Explain: "Future passive." },
      { Text: "«The room has been cleaned» está no:", Options: ["Present Perfect passive", "Past Simple passive", "Future passive", "Present Simple ativo"], Answer: 0, Explain: "has been + participle." },
      { Text: "Particípio passado de «break»:", Answer: "broken", Explain: "break – broke – broken." }
    ]
  },
  reported: {
    Sections: [{
      Title: "Reporting verbs e ordens",
      Html: `<p>Ordens e pedidos: «Don't be late», she said → She told me <b>not to be</b> late. · «Open the door» → He asked me <b>to open</b> the door.</p>
      <p>Outros verbos: suggest, promise, advise, warn, admit. «I'll help» → He promised to help.</p>`
    }],
    Questions: [
      { Text: "«I can swim», he said → He said he ___ swim.", Options: ["can", "could", "would", "should"], Answer: 1, Explain: "can → could." },
      { Text: "«Don't be late!», she said → She told me ___ be late.", Options: ["don't", "not to", "to not", "no"], Answer: 1, Explain: "told + pessoa + not to + infinitivo." },
      { Text: "«I have finished» → He said he ___ finished.", Options: ["has", "had", "have", "was"], Answer: 1, Explain: "Present perfect → past perfect." },
      { Text: "«Here» em discurso indireto passa a:", Answer: "there", Explain: "here → there." }
    ]
  }
}
