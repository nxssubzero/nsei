import { Table, Compare, Mk } from "../Diagrams.js"

export default [
  {
    Id: "future",
    Title: "Future forms",
    Summary: [
      "<b>will</b> + verbo: previsões e decisões no momento («I'll help you»).",
      "<b>be going to</b> + verbo: planos e previsões com evidência («Look at the clouds! It's going to rain»).",
      "<b>Present Continuous</b>: compromissos marcados («I'm meeting Tom at 5»).",
      "<b>Future Continuous</b> (will be + -ing): ação em curso num momento do futuro («This time tomorrow I'll be flying»)."
    ],
    Sections: [{ Title: "Exemplos", Html: `<p>A: The phone's ringing. B: <b>I'll get</b> it! (decisão no momento)<br>We<b>'re going to</b> visit Paris next summer. (plano)<br>I<b>'m having</b> dinner with my grandparents tonight. (combinado)</p>` }],
    Drawings: [Mk("Qual futuro usar?", Table(["Forma", "Uso", "Exemplo"], [["will", "decisão rápida, previsão", "I'll call you"], ["going to", "plano, evidência", "It's going to rain"], ["Present Cont.", "compromisso marcado", "I'm leaving at 6"], ["Future Cont.", "ação em curso no futuro", "I'll be studying"]], [90, 140, 150]))],
    Questions: [
      { Text: "Look at those clouds! It ___ rain.", Options: ["will", "is going to", "rains", "is raining"], Answer: 1, Explain: "Previsão com evidência." },
      { Text: "«I'm thirsty.» «Wait, I ___ get you some water.»", Options: ["'ll", "'m going to", "am getting", "get"], Answer: 0, Explain: "Decisão no momento." },
      { Text: "I ___ the dentist at 4 pm tomorrow. It's booked.", Options: ["see", "am seeing", "will be see", "saw"], Answer: 1, Explain: "Compromisso marcado." },
      { Text: "This time tomorrow I ___ on the beach.", Options: ["will lie", "will be lying", "lie", "am lie"], Answer: 1, Explain: "Future Continuous." },
      { Text: "Completa: We ___ going to travel to Spain.", Answer: "are", Explain: "We are going to…" }
    ]
  },
  {
    Id: "gerund-infinitive",
    Title: "Gerund and infinitive",
    Summary: [
      "Depois de <b>enjoy, finish, avoid, mind, keep, suggest</b> → verbo em <b>-ing</b>.",
      "Depois de <b>want, decide, hope, plan, promise, need</b> → <b>to + infinitivo</b>.",
      "Depois de preposições usa-se sempre <b>-ing</b>: «good at swimming», «interested in learning».",
      "Mudança de sentido: <b>stop doing</b> (deixar de fazer) vs <b>stop to do</b> (parar para fazer); <b>remember doing</b> vs <b>remember to do</b>."
    ],
    Sections: [{ Title: "Exemplos", Html: `<p>I <b>enjoy reading</b>. She <b>decided to leave</b>. He's <b>good at drawing</b>. I <b>stopped smoking</b> (deixei de fumar). I <b>stopped to smoke</b> (parei para fumar).</p>` }],
    Drawings: [Mk("-ing ou to?", Compare("+ -ing", ["enjoy", "finish", "avoid", "mind", "after prepositions"], "+ to", ["want", "decide", "hope", "plan", "promise"]))],
    Questions: [
      { Text: "I enjoy ___ to music.", Options: ["listen", "to listen", "listening", "listened"], Answer: 2, Explain: "enjoy + -ing." },
      { Text: "She decided ___ a new phone.", Options: ["buying", "to buy", "buy", "bought"], Answer: 1, Explain: "decide + to." },
      { Text: "He's interested in ___ French.", Options: ["learn", "to learn", "learning", "learned"], Answer: 2, Explain: "Preposição + -ing." },
      { Text: "«I stopped eating sweets» significa:", Options: ["deixei de comer doces", "parei para comer doces", "comi doces", "vou comer doces"], Answer: 0, Explain: "stop + -ing." },
      { Text: "Remember ___ (lock) the door when you leave!", Answer: "to lock", Explain: "Lembrar-se de fazer algo no futuro." }
    ]
  },
  {
    Id: "phrasal",
    Title: "Phrasal verbs and question tags",
    Summary: [
      "Phrasal verbs = verbo + partícula com novo significado: <b>look after</b> (cuidar), <b>give up</b> (desistir), <b>find out</b> (descobrir), <b>turn on/off</b> (ligar/desligar), <b>get up</b> (levantar-se), <b>look forward to</b> (aguardar com expectativa).",
      "<b>Question tags</b> confirmam informação: frase afirmativa → tag negativa; frase negativa → tag afirmativa.",
      "O tag usa o auxiliar da frase: «You <b>are</b> tired, <b>aren't</b> you?» «She <b>can</b> swim, <b>can't</b> she?»",
      "Sem auxiliar, usa-se do/does/did: «He plays football, <b>doesn't</b> he?»"
    ],
    Sections: [{ Title: "Exemplos", Html: `<p>I <b>gave up</b> chocolate. Can you <b>look after</b> my dog? <b>Turn off</b> the lights, please.</p><p>It's cold, <b>isn't it</b>? You didn't call, <b>did you</b>? Let's go, <b>shall we</b>? I'm late, <b>aren't I</b>?</p>` }],
    Drawings: [Mk("Phrasal verbs frequentes.", Table(["Phrasal verb", "Significado"], [["look after", "cuidar de"], ["give up", "desistir"], ["find out", "descobrir"], ["turn on / off", "ligar / desligar"], ["get on with", "dar-se bem com"], ["look forward to", "aguardar ansiosamente"]], [180, 200]))],
    Questions: [
      { Text: "«Give up» significa:", Options: ["desistir", "dar", "subir", "acordar"], Answer: 0, Explain: "To stop trying." },
      { Text: "She can swim, ___?", Options: ["can she", "can't she", "doesn't she", "isn't she"], Answer: 1, Explain: "Afirmativa → tag negativa." },
      { Text: "He plays tennis, ___?", Options: ["doesn't he", "isn't he", "don't he", "didn't he"], Answer: 0, Explain: "Present simple: does." },
      { Text: "You didn't call, ___?", Options: ["did you", "didn't you", "do you", "were you"], Answer: 0, Explain: "Negativa → tag afirmativa." },
      { Text: "Can you ___ my cat while I'm away? (cuidar)", Options: ["look after", "look for", "look up", "look out"], Answer: 0, Explain: "Look after = cuidar." }
    ]
  },
  {
    Id: "writing",
    Title: "Writing: linkers and texts",
    Summary: [
      "Adição: <b>and, also, moreover, in addition</b>. Contraste: <b>but, however, although, on the other hand</b>.",
      "Causa/consequência: <b>because, so, therefore, as a result</b>. Sequência: <b>first, then, finally</b>.",
      "Email informal: Hi / Dear… → texto → Best wishes / Love. Formal: Dear Sir or Madam → Yours faithfully.",
      "Opinion essay: introdução com opinião (In my opinion…), 2 parágrafos de argumentos, conclusão (To sum up…)."
    ],
    Sections: [{ Title: "Exemplo de opinião", Html: `<p><b>In my opinion</b>, students should use less screen time. <b>Firstly</b>, it affects sleep. <b>Moreover</b>, it reduces concentration. <b>However</b>, technology can help us learn. <b>To sum up</b>, we need balance.</p>` }],
    Drawings: [Mk("Linkers por função.", Table(["Função", "Linkers"], [["Adição", "moreover, in addition, also"], ["Contraste", "however, although, but"], ["Causa", "because, since, as"], ["Consequência", "so, therefore, as a result"], ["Conclusão", "to sum up, in conclusion"]], [120, 260]))],
    Questions: [
      { Text: "«However» exprime:", Options: ["contraste", "adição", "causa", "tempo"], Answer: 0, Explain: "No entanto." },
      { Text: "«Therefore» exprime:", Options: ["consequência", "contraste", "exemplo", "lugar"], Answer: 0, Explain: "Por isso." },
      { Text: "Para terminar um email formal que começa por «Dear Sir or Madam» usa-se:", Options: ["Yours faithfully", "Love", "See ya", "Cheers"], Answer: 0, Explain: "Formal, destinatário desconhecido." },
      { Text: "___ it was raining, we went out.", Options: ["Although", "Because", "So", "Moreover"], Answer: 0, Explain: "Concessão." },
      { Text: "Linker para concluir: «To sum ___»", Answer: "up", Explain: "To sum up." }
    ]
  }
]
