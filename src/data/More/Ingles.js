export default [
  {
    Id: "modals",
    Title: "Modal verbs",
    Summary: [
      "Os modais (can, could, may, might, must, should, will, would) são seguidos do <b>infinitivo sem to</b> e não levam -s na 3.ª pessoa.",
      "<b>can</b> capacidade/permissão · <b>should</b> conselho · <b>must</b> obrigação ou dedução forte · <b>might/may</b> possibilidade.",
      "<b>mustn't</b> = é proibido · <b>don't have to</b> = não é necessário."
    ],
    Sections: [{
      Title: "Exemplos",
      Html: `<p>You <b>should</b> study more. (conselho) · You <b>must</b> wear a seat belt. · You <b>mustn't</b> smoke here. · You <b>don't have to</b> come early. · It <b>might</b> rain later.</p>`
    }],
    Questions: [
      { Text: "You ___ park here. It's forbidden.", Options: ["don't have to", "mustn't", "might", "can"], Answer: 1, Explain: "Mustn't = proibido." },
      { Text: "You ___ come early. It starts at ten.", Options: ["mustn't", "don't have to", "must", "might not to"], Answer: 1, Explain: "Não é necessário." },
      { Text: "You look tired. You ___ go to bed.", Options: ["should", "mustn't", "can't", "would to"], Answer: 0, Explain: "Conselho." },
      { Text: "She can ___ the piano.", Options: ["plays", "to play", "play", "playing"], Answer: 2, Explain: "Infinitivo sem to." },
      { Text: "It's cloudy. It ___ rain.", Options: ["might", "must to", "don't", "shoulds"], Answer: 0, Explain: "Possibilidade." }
    ]
  },
  {
    Id: "relative",
    Title: "Relative clauses",
    Summary: [
      "<b>who</b> para pessoas, <b>which</b> para coisas, <b>that</b> para ambos (defining), <b>whose</b> indica posse, <b>where</b> para lugares.",
      "Defining clauses (essenciais) não levam vírgulas; non-defining (extra) levam vírgulas e não usam that.",
      "Quantifiers: much (incontáveis), many (contáveis), a few / a little, some / any."
    ],
    Sections: [{
      Title: "Exemplos",
      Html: `<p>The girl <b>who</b> lives next door is my friend. · This is the book <b>which</b> I told you about. · That's the boy <b>whose</b> bike was stolen. · This is the town <b>where</b> I was born.</p>
      <p>How <b>many</b> books? How <b>much</b> water?</p>`
    }],
    Questions: [
      { Text: "The man ___ lives next door is a doctor.", Options: ["which", "who", "where", "whose"], Answer: 1, Explain: "Pessoa." },
      { Text: "This is the book ___ I told you about.", Options: ["who", "where", "which", "whose"], Answer: 2, Explain: "Coisa." },
      { Text: "That is the boy ___ bike was stolen.", Options: ["who", "which", "whose", "where"], Answer: 2, Explain: "Posse." },
      { Text: "How ___ water do you drink a day?", Options: ["many", "much", "few", "a"], Answer: 1, Explain: "Water é incontável." },
      { Text: "This is the town ___ I was born.", Answer: "where", Explain: "Lugar." }
    ]
  }
]
