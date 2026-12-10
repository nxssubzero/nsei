export default [
  {
    Id: "imunitario",
    Title: "Sistema imunitário e vacinação",
    Summary: [
      "Barreiras: pele, mucosas, lágrimas, ácido do estômago. Defesa interna: glóbulos brancos.",
      "Os <b>linfócitos B</b> produzem <b>anticorpos</b>; a reação é específica do agente (antigénio).",
      "<b>Vacinas</b> estimulam a produção de anticorpos e criam memória imunológica. Os antibióticos atuam contra bactérias, não contra vírus."
    ],
    Sections: [{
      Title: "Vacinação",
      Html: `<p>O Plano Nacional de Vacinação em Portugal é gratuito e universal. Quanto mais pessoas vacinadas, maior a <b>imunidade de grupo</b>, que protege quem não pode ser vacinado.</p>`
    }],
    Questions: [
      { Text: "Os anticorpos são produzidos por:", Options: ["linfócitos B", "glóbulos vermelhos", "plaquetas", "neurónios"], Answer: 0, Explain: "Células do sistema imunitário." },
      { Text: "Uma vacina cria:", Options: ["memória imunológica", "um antibiótico", "uma doença grave", "sangue novo"], Answer: 0, Explain: "O corpo reconhece o agente mais depressa." },
      { Text: "Os antibióticos combatem:", Options: ["bactérias", "vírus", "ambos igualmente", "alergias"], Answer: 0, Explain: "Não funcionam contra vírus." },
      { Text: "Qual é uma barreira externa do organismo?", Options: ["Pele", "Fígado", "Coração", "Pulmões"], Answer: 0, Explain: "Primeira linha de defesa." },
      { Text: "A imunidade de grupo ocorre quando:", Options: ["muitas pessoas estão imunizadas", "ninguém adoece", "só um doente existe", "há muitos mosquitos"], Answer: 0, Explain: "Protege também os não vacinados." }
    ]
  },
  {
    Id: "coordenacao",
    Title: "Sistema nervoso e sistema hormonal",
    Summary: [
      "<b>Sistema nervoso central</b>: encéfalo e medula espinal. Os <b>neurónios</b> conduzem impulsos nervosos.",
      "O <b>ato reflexo</b> é rápido e involuntário (ex.: afastar a mão de algo quente).",
      "O sistema hormonal usa hormonas transportadas pelo sangue: <b>insulina</b> (pâncreas) regula a glicemia; a hipófise coordena outras glândulas."
    ],
    Sections: [{
      Title: "Mensagens rápidas e mensagens lentas",
      Html: `<p>O sistema nervoso responde em milissegundos; o sistema hormonal tem respostas mais lentas e duradouras. Na diabetes, o organismo não produz ou não responde bem à insulina e a glicose fica elevada no sangue.</p>`
    }],
    Questions: [
      { Text: "O sistema nervoso central é formado por:", Options: ["encéfalo e medula espinal", "coração e pulmões", "músculos e ossos", "fígado e rins"], Answer: 0, Explain: "Centros de integração." },
      { Text: "A insulina é produzida pelo:", Options: ["fígado", "pâncreas", "estômago", "rim"], Answer: 1, Explain: "Regula a glicemia." },
      { Text: "Um ato reflexo é:", Options: ["rápido e involuntário", "lento e pensado", "sempre hormonal", "só noturno"], Answer: 0, Explain: "Passa pela medula." },
      { Text: "A unidade funcional do sistema nervoso é o:", Answer: "neurónio", Explain: "Célula nervosa." },
      { Text: "As hormonas são transportadas pelo:", Options: ["sangue", "ar", "ossos", "suor"], Answer: 0, Explain: "Circulação sanguínea." }
    ]
  }
]
