export default [
  {
    Id: "quotidien",
    Title: "L'école et les repas",
    Summary: [
      "Matières: les maths, le français, l'histoire, la géographie, la physique-chimie, les SVT, l'anglais.",
      "Repas: <b>le petit-déjeuner</b>, <b>le déjeuner</b>, <b>le dîner</b>.",
      "Artigos partitivos: <b>du</b> (masc.), <b>de la</b> (fem.), <b>de l'</b> (vogal), <b>des</b> (plural). Na negativa: <b>pas de</b>."
    ],
    Sections: [{
      Title: "Exemplos",
      Html: `<p>Je prends <b>du</b> pain et <b>de la</b> confiture au petit-déjeuner. Je ne mange <b>pas de</b> viande. J'ai cours de maths à huit heures.</p>`
    }],
    Questions: [
      { Text: "Je mange ___ pain.", Options: ["du", "de la", "des", "de l'"], Answer: 0, Explain: "Pain é masculino." },
      { Text: "Je bois ___ eau.", Options: ["du", "de l'", "des", "de la le"], Answer: 1, Explain: "Eau começa por vogal." },
      { Text: "Je ne mange pas ___ viande.", Options: ["de", "de la", "du", "des"], Answer: 0, Explain: "Negativa: pas de." },
      { Text: "O «petit-déjeuner» é a refeição da:", Options: ["manhã", "noite", "tarde", "madrugada"], Answer: 0, Explain: "Pequeno-almoço." },
      { Text: "«Les maths» é a disciplina de:", Answer: ["matemática", "Matemática"], Explain: "Matemática." }
    ]
  },
  {
    Id: "pronominaux",
    Title: "Verbes pronominaux et impératif",
    Summary: [
      "Verbos pronominais: <b>se lever</b>: je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent.",
      "No passé composé usam <b>être</b>: Elle s'est levée tôt.",
      "<b>Impératif</b>: manger → mange! mangeons! mangez! Negativo: Ne mange pas!"
    ],
    Sections: [{
      Title: "Rotina diária",
      Html: `<p>Je <b>me lève</b> à sept heures, je <b>me lave</b>, je <b>m'habille</b> et je <b>me couche</b> à dix heures. Impératif: <b>Dépêche-toi</b> ! <b>Ne te couche pas</b> tard !</p>`
    }],
    Questions: [
      { Text: "Nous ___ levons à sept heures.", Options: ["nous", "me", "se", "vous"], Answer: 0, Explain: "Nous nous levons." },
      { Text: "Elle s'est ___ tôt. (lever)", Options: ["levé", "levée", "lever", "levés"], Answer: 1, Explain: "Concorda com o sujeito feminino." },
      { Text: "Impératif de «manger» (tu):", Answer: "mange", Explain: "Sem -s na 2.ª pessoa do singular." },
      { Text: "Impératif negativo de «tu te couches»:", Options: ["Ne te couche pas!", "Couche-toi pas!", "Ne couche-toi!", "Tu ne couches!"], Answer: 0, Explain: "Ne + pronome + verbo + pas." },
      { Text: "Je ___ lave le matin.", Answer: "me", Explain: "Je me lave." }
    ]
  }
]
