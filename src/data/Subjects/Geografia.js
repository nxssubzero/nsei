export default {
  Id: "geografia",
  Name: "Geografia",
  Icon: "🌍",
  Color: "#0d9488",
  Intro: "Riscos e catástrofes, ambiente e sustentabilidade, desenvolvimento humano.",
  Chapters: [
    {
      Id: "riscos",
      Title: "Riscos e catástrofes",
      Summary: [
        "<b>Riscos naturais</b>: sismos, vulcões, tsunamis, cheias, secas, incêndios. <b>Tecnológicos</b>: acidentes industriais, derrames. <b>Mistos</b>: combinam causas naturais e humanas.",
        "Risco depende do <b>perigo</b>, da <b>vulnerabilidade</b> da população e da capacidade de resposta.",
        "Sismos e vulcões concentram-se nos limites das placas tectónicas; o <b>Anel de Fogo do Pacífico</b> é a zona mais ativa.",
        "Gestão do risco: <b>prevenção</b>, <b>previsão</b>, proteção e mitigação."
      ],
      Sections: [
        {
          Title: "O caso de Portugal",
          Html: `<p>O sismo de 1 de novembro de 1755 destruiu grande parte de Lisboa e provocou um tsunami. Portugal continental tem risco sísmico moderado e elevado risco de <b>incêndios rurais</b> no verão, agravado pelo abandono do interior e pelas alterações climáticas.</p>`
        }
      ],
      Questions: [
        { Text: "Um incêndio causado por uma ponta de cigarro deve ser classificado como risco:", Options: ["natural", "misto", "tecnológico", "inexistente"], Answer: 1, Explain: "Há fator humano e fator natural (vegetação, vento, seca)." },
        { Text: "A zona do planeta com maior atividade sísmica e vulcânica é o:", Options: ["Anel de Fogo do Pacífico", "Mar Mediterrâneo", "Deserto do Sara", "Polo Norte"], Answer: 0, Explain: "Limites de várias placas." },
        { Text: "Um sismo destruiu Lisboa em:", Answer: "1755", Explain: "1 de novembro de 1755." },
        { Text: "Que medida é de prevenção?", Options: ["Construção antissísmica", "Apagar um fogo", "Reconstruir", "Distribuir ajuda depois"], Answer: 0, Explain: "Atua antes do acontecimento." },
        { Text: "A vulnerabilidade de uma população:", Options: ["não influencia o risco", "aumenta o risco quando é elevada", "diminui o perigo", "depende só do clima"], Answer: 1, Explain: "Menos preparação = mais danos." }
      ]
    },
    {
      Id: "ambiente",
      Title: "Ambiente e sustentabilidade",
      Summary: [
        "Problemas: poluição, desflorestação, perda de biodiversidade, escassez de água e <b>aquecimento global</b>.",
        "Efeito de estufa agravado pelas emissões de CO₂ e CH₄, sobretudo da queima de combustíveis fósseis.",
        "<b>Acordo de Paris (2015)</b>: limitar o aquecimento a bem abaixo de 2 °C, procurando 1,5 °C.",
        "<b>Agenda 2030</b>: 17 Objetivos de Desenvolvimento Sustentável (ODS). Regra dos <b>3 R</b>: reduzir, reutilizar, reciclar."
      ],
      Sections: [
        {
          Title: "Desenvolvimento sustentável",
          Html: `<p>É o desenvolvimento que satisfaz as necessidades atuais sem comprometer as das gerações futuras. Exige energias renováveis (solar, eólica, hídrica), mobilidade pública, agricultura sustentável e consumo responsável.</p>`
        }
      ],
      Questions: [
        { Text: "Quantos ODS tem a Agenda 2030?", Answer: "17", Explain: "17 objetivos." },
        { Text: "Qual destas é energia renovável?", Options: ["Carvão", "Petróleo", "Eólica", "Gás natural"], Answer: 2, Explain: "Vento é inesgotável à escala humana." },
        { Text: "O principal gás de efeito de estufa emitido pela atividade humana é o:", Options: ["O₂", "CO₂", "N₂", "He"], Answer: 1, Explain: "Dióxido de carbono." },
        { Text: "Os 3 R significam:", Options: ["Reduzir, reutilizar, reciclar", "Reparar, repor, rever", "Reagir, recusar, repetir", "Rever, reler, recitar"], Answer: 0, Explain: "Hierarquia dos resíduos." },
        { Text: "O Acordo de Paris foi assinado em:", Options: ["1992", "2005", "2015", "2030"], Answer: 2, Explain: "COP21." }
      ]
    },
    {
      Id: "desenvolvimento",
      Title: "Contrastes de desenvolvimento",
      Figure: "Idh",
      Summary: [
        "O <b>IDH</b> combina saúde (esperança de vida), educação e rendimento (RNB per capita). Varia entre 0 e 1.",
        "Indicadores: PIB per capita, taxa de mortalidade infantil, taxa de alfabetização, acesso a água potável e a cuidados de saúde.",
        "Contraste Norte-Sul: países desenvolvidos (Norte) e em desenvolvimento (Sul).",
        "Causas das desigualdades: história colonial, conflitos, dívida, clima, má governação. Consequência: migrações."
      ],
      Sections: [
        {
          Title: "Como ler os indicadores",
          Html: `<p>Um país com IDH muito elevado tem valores acima de 0,800 (como a Noruega, a Suíça e também Portugal). Valores abaixo de 0,550 são considerados IDH baixo. Mortalidade infantil elevada e baixa esperança de vida revelam falta de cuidados de saúde e de saneamento.</p>`
        }
      ],
      Questions: [
        { Text: "Qual das dimensões NÃO faz parte do IDH?", Options: ["Saúde", "Educação", "Rendimento", "Área do país"], Answer: 3, Explain: "O IDH não mede a dimensão territorial." },
        { Text: "O IDH varia entre 0 e:", Answer: "1", Explain: "Quanto mais perto de 1, mais desenvolvido." },
        { Text: "A mortalidade infantil elevada indica:", Options: ["bom acesso à saúde", "carências em saúde e saneamento", "alto rendimento", "clima frio"], Answer: 1, Explain: "É indicador de desenvolvimento." },
        { Text: "O contraste Norte-Sul refere-se a:", Options: ["bússola", "desigualdades de desenvolvimento", "hemisférios de relevo", "fusos horários"], Answer: 1, Explain: "Países ricos e pobres." },
        { Text: "O PIB per capita mede:", Options: ["a riqueza produzida por habitante", "a população", "a esperança de vida", "o analfabetismo"], Answer: 0, Explain: "PIB dividido pela população." }
      ]
    }
  ]
}
