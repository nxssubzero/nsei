export default {
  Id: "cidadania",
  Name: "Cidadania e Desenvolvimento",
  Icon: "🤝",
  Color: "#db2777",
  Intro: "Direitos humanos, igualdade e participação democrática.",
  Chapters: [
    {
      Id: "direitos",
      Title: "Direitos Humanos e igualdade",
      Summary: [
        "<b>Declaração Universal dos Direitos Humanos</b>: aprovada pela ONU em 1948, com 30 artigos.",
        "Os direitos humanos são universais, inalienáveis e indivisíveis.",
        "<b>Convenção sobre os Direitos da Criança</b> (1989): direito à saúde, educação, proteção e participação.",
        "Igualdade e não discriminação: ninguém pode ser prejudicado por género, origem, religião, deficiência ou orientação."
      ],
      Sections: [
        {
          Title: "Em Portugal",
          Html: `<p>A Constituição da República Portuguesa (1976) consagra direitos, liberdades e garantias. Existe a Comissão para a Cidadania e a Igualdade de Género e vários mecanismos contra a discriminação e o bullying.</p>`
        }
      ],
      Questions: [
        { Text: "A Declaração Universal dos Direitos Humanos foi aprovada em:", Answer: "1948", Explain: "10 de dezembro de 1948." },
        { Text: "Quantos artigos tem a DUDH?", Options: ["10", "20", "30", "50"], Answer: 2, Explain: "Trinta artigos." },
        { Text: "Os direitos humanos são:", Options: ["só para adultos", "universais", "só para cidadãos ricos", "temporários"], Answer: 1, Explain: "Aplicam-se a todas as pessoas." },
        { Text: "A Convenção dos Direitos da Criança é de:", Options: ["1948", "1976", "1989", "2015"], Answer: 2, Explain: "ONU, 1989." },
        { Text: "Discriminar alguém pela sua origem é:", Options: ["permitido", "uma violação da igualdade", "normal", "obrigatório"], Answer: 1, Explain: "A Constituição proíbe-o." }
      ]
    },
    {
      Id: "participacao",
      Title: "Participação cívica e democracia",
      Summary: [
        "Órgãos de soberania: <b>Presidente da República, Assembleia da República, Governo e Tribunais</b>.",
        "Em Portugal pode votar-se a partir dos <b>18 anos</b>. O voto é universal, direto, secreto e periódico.",
        "Participação cívica: voto, voluntariado, associações, petições, debate público.",
        "Deveres: respeitar a lei, pagar impostos, proteger o ambiente e o património."
      ],
      Sections: [
        {
          Title: "Poderes",
          Html: `<p>A Assembleia da República faz as leis; o Governo conduz a política geral do país; os tribunais administram a justiça; o Presidente representa o Estado e garante o regular funcionamento das instituições.</p>`
        }
      ],
      Questions: [
        { Text: "A partir de que idade se pode votar em Portugal?", Answer: "18", Explain: "Maioridade eleitoral." },
        { Text: "Qual órgão faz as leis?", Options: ["Governo", "Assembleia da República", "Tribunais", "Autarquias"], Answer: 1, Explain: "É o parlamento." },
        { Text: "Qual NÃO é órgão de soberania?", Options: ["Presidente da República", "Governo", "Tribunais", "Junta de Freguesia"], Answer: 3, Explain: "É um órgão do poder local." },
        { Text: "O voto em Portugal é:", Options: ["secreto", "público", "obrigatório por lei penal", "só para homens"], Answer: 0, Explain: "Garante a liberdade de escolha." },
        { Text: "O voluntariado é uma forma de:", Options: ["participação cívica", "evasão fiscal", "discriminação", "propaganda"], Answer: 0, Explain: "Contribui para a comunidade." }
      ]
    }
  ]
}
