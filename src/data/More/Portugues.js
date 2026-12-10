export default [
  {
    Id: "figuras",
    Title: "Recursos expressivos",
    Summary: [
      "<b>Comparação</b> (com «como»), <b>metáfora</b> (identificação direta), <b>personificação</b> (atribuir ações humanas a seres não humanos).",
      "<b>Hipérbole</b> (exagero), <b>ironia</b> (dizer o contrário do que se pensa), <b>antítese</b> (oposição de ideias).",
      "<b>Anáfora</b> (repetição no início de versos/frases), <b>aliteração</b> (repetição de sons consonânticos), <b>enumeração</b>."
    ],
    Sections: [{
      Title: "Exemplos",
      Html: `<ul><li>«Ele é forte <b>como</b> um touro» → comparação.</li><li>«O tempo é um rio» → metáfora.</li><li>«O vento sussurrava» → personificação.</li><li>«Já te disse mil vezes!» → hipérbole.</li><li>«O <b>r</b>ato <b>r</b>oeu a <b>r</b>oupa do <b>r</b>ei de <b>R</b>oma» → aliteração.</li></ul>`
    }],
    Questions: [
      { Text: "«Cansei-me de esperar mil anos» é uma:", Options: ["comparação", "hipérbole", "aliteração", "antítese"], Answer: 1, Explain: "Exagero expressivo." },
      { Text: "«O tempo é um rio» é uma:", Options: ["metáfora", "comparação", "ironia", "anáfora"], Answer: 0, Explain: "Sem conetor comparativo." },
      { Text: "«O vento sussurrava» é uma:", Options: ["personificação", "hipérbole", "enumeração", "pergunta retórica"], Answer: 0, Explain: "O vento «sussurra» como uma pessoa." },
      { Text: "«Forte como um touro» é uma:", Options: ["metáfora", "comparação", "ironia", "aliteração"], Answer: 1, Explain: "Usa «como»." },
      { Text: "A repetição de sons consonânticos chama-se:", Options: ["anáfora", "aliteração", "antítese", "metonímia"], Answer: 1, Explain: "Ex.: «O rato roeu…»." }
    ]
  },
  {
    Id: "opiniao",
    Title: "Texto de opinião e escrita",
    Summary: [
      "Estrutura: <b>introdução</b> (apresenta o tema e a tese), <b>desenvolvimento</b> (argumentos e exemplos) e <b>conclusão</b>.",
      "Argumentos: factos, dados, exemplos, argumento de autoridade.",
      "Conectores: em primeiro lugar, além disso, no entanto, portanto, em conclusão."
    ],
    Sections: [{
      Title: "Como escrever",
      Html: `<p>1) Define a tua <b>tese</b> (posição). 2) Escreve pelo menos dois <b>argumentos</b> com exemplos. 3) Usa conectores para ligar as ideias. 4) Conclui reforçando a tese. Revê a ortografia, a pontuação e a coerência.</p>
      <div class="Box">Tese: «O uso do telemóvel nas aulas deve ser limitado.» Argumento: prejudica a atenção. Exemplo: um aluno que consulta mensagens perde a explicação.</div>`
    }],
    Questions: [
      { Text: "A tese de um texto de opinião é:", Options: ["a posição defendida", "o título", "o último parágrafo", "uma citação"], Answer: 0, Explain: "É a ideia central que se defende." },
      { Text: "«No entanto» é um conetor de:", Options: ["adição", "oposição", "conclusão", "causa"], Answer: 1, Explain: "Introduz uma ideia contrária." },
      { Text: "«Em conclusão» introduz:", Options: ["a introdução", "um argumento", "o fecho do texto", "uma pergunta"], Answer: 2, Explain: "Conetor conclusivo." },
      { Text: "Qual é um bom argumento?", Options: ["«Porque sim»", "Um dado ou exemplo concreto", "Um insulto", "Uma repetição da tese"], Answer: 1, Explain: "Os argumentos devem ser fundamentados." },
      { Text: "A parte do texto onde se apresentam os argumentos chama-se:", Answer: "desenvolvimento", Explain: "Entre a introdução e a conclusão." }
    ]
  }
]
