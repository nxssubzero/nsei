import { Timeline, Mind, Compare, Mk } from "../Diagrams.js"

export default [
  {
    Id: "primeira-republica",
    Title: "A 1.ª República em Portugal (1910-1926)",
    Summary: [
      "Causas da queda da monarquia: crise financeira, <b>Ultimato inglês</b> (1890), Regicídio (1908) e propaganda republicana.",
      "Reformas: Lei da Separação do Estado e da Igreja (1911), registo civil, divórcio, laicização e alargamento do ensino.",
      "Constituição de 1911: regime parlamentar; o Presidente era eleito pelo Congresso.",
      "Grande instabilidade: cerca de 45 governos em 16 anos, greves, participação na Grande Guerra e crise económica → golpe de 28 de maio de 1926."
    ],
    Sections: [
      {
        Title: "Porque falhou a 1.ª República?",
        Html: `<ul><li>Divisões entre partidos republicanos e governos de curta duração.</li><li>Conflito com a Igreja e com setores conservadores.</li><li>Custos da Primeira Guerra Mundial: inflação, fome, mortos.</li><li>Agitação social (greves e atentados).</li></ul>
        <p>A ditadura de Sidónio Pais (1917-1918) mostrou a fragilidade do regime.</p>`
      }
    ],
    Drawings: [Mk("Da monarquia à ditadura.", Timeline([["1890", "Ultimato inglês"], ["1908", "Regicídio: morte de D. Carlos"], ["1910", "5 de Outubro: República"], ["1911", "Constituição; Lei da Separação"], ["1916", "Entrada na Grande Guerra"], ["1926", "Golpe de 28 de maio"]]))],
    Questions: [
      { Text: "O Regicídio ocorreu em:", Answer: "1908", Explain: "Morte do rei D. Carlos e do príncipe herdeiro." },
      { Text: "A Lei da Separação (1911) separou:", Options: ["o Estado e a Igreja", "Portugal e Espanha", "o rei e o povo", "o exército e a marinha"], Answer: 0, Explain: "Laicização do Estado." },
      { Text: "Uma característica da 1.ª República foi:", Options: ["grande instabilidade governativa", "partido único", "censura total", "monarquia absoluta"], Answer: 0, Explain: "Cerca de 45 governos." },
      { Text: "A 1.ª República terminou com o golpe de:", Options: ["25 de abril de 1974", "28 de maio de 1926", "5 de outubro de 1910", "1 de dezembro de 1640"], Answer: 1, Explain: "Início da ditadura militar." },
      { Text: "O Ultimato inglês foi em:", Options: ["1890", "1910", "1914", "1926"], Answer: 0, Explain: "Por causa do Mapa Cor-de-Rosa." }
    ]
  },
  {
    Id: "descolonizacao",
    Title: "Descolonização e Terceiro Mundo",
    Summary: [
      "Após 1945, as colónias da Ásia e de África lutam pela independência (nacionalismos, apoio da ONU, enfraquecimento europeu).",
      "<b>Índia</b> (1947): independência com <b>Gandhi</b> e a resistência não violenta. Muitos países africanos tornam-se independentes nos anos 60.",
      "<b>Conferência de Bandung</b> (1955) e Movimento dos Não Alinhados: países que recusam os dois blocos — o <b>Terceiro Mundo</b>.",
      "Portugal manteve as colónias: <b>Guerra Colonial</b> (1961-1974). Independências: Guiné-Bissau (1973/74), Moçambique, Cabo Verde, São Tomé e Príncipe e Angola (1975). Timor-Leste foi invadido pela Indonésia (1975) e tornou-se independente em 2002."
    ],
    Sections: [
      {
        Title: "Formas de chegar à independência",
        Html: `<p><b>Negociada</b> e pacífica (ex.: Índia, muitas colónias britânicas) ou através de <b>luta armada</b> (ex.: Argélia contra a França, colónias portuguesas). Depois da independência, muitos países enfrentaram pobreza, guerras civis e dependência económica (neocolonialismo).</p>`
      }
    ],
    Drawings: [Mk("Datas da descolonização.", Timeline([["1947", "Independência da Índia"], ["1955", "Conferência de Bandung"], ["1960", "«Ano de África»: 17 países independentes"], ["1961", "Início da Guerra Colonial portuguesa"], ["1975", "Independência de Angola e Moçambique"], ["2002", "Independência de Timor-Leste"]]))],
    Questions: [
      { Text: "A Índia tornou-se independente em:", Answer: "1947", Explain: "Do Reino Unido." },
      { Text: "Gandhi defendia a resistência:", Options: ["armada", "não violenta", "nuclear", "económica apenas"], Answer: 1, Explain: "Desobediência civil pacífica." },
      { Text: "Os países que recusaram alinhar com EUA ou URSS formaram o:", Options: ["Movimento dos Não Alinhados", "Pacto de Varsóvia", "NATO", "Plano Marshall"], Answer: 0, Explain: "Após Bandung." },
      { Text: "Angola tornou-se independente em:", Options: ["1961", "1974", "1975", "1986"], Answer: 2, Explain: "11 de novembro de 1975." },
      { Text: "Timor-Leste tornou-se independente em:", Options: ["1975", "1999", "2002", "2010"], Answer: 2, Explain: "Após ocupação indonésia." }
    ]
  },
  {
    Id: "democracia",
    Title: "Portugal democrático",
    Summary: [
      "Após o 25 de Abril: <b>PREC</b> (Processo Revolucionário em Curso), nacionalizações e reforma agrária; tensão que termina a <b>25 de novembro de 1975</b>.",
      "<b>25 de abril de 1975</b>: primeiras eleições livres com sufrágio universal (Assembleia Constituinte).",
      "<b>Constituição de 1976</b>: democracia, direitos fundamentais, poder local eleito.",
      "Integração europeia (CEE em 1986, euro em 1999/2002) e modernização do país: SNS (1979), alargamento da escolaridade, Expo 98."
    ],
    Sections: [
      {
        Title: "As conquistas da democracia",
        Html: `<p>Liberdade de expressão e de associação, eleições livres, fim da censura e da polícia política, direito à greve, igualdade entre homens e mulheres, acesso universal à saúde e à educação.</p>`
      }
    ],
    Drawings: [Mk("A construção da democracia.", Timeline([["1974", "25 de Abril"], ["1975", "Eleições para a Constituinte; 25 de Novembro"], ["1976", "Constituição; primeiras autárquicas"], ["1979", "Serviço Nacional de Saúde"], ["1986", "Adesão à CEE"], ["1998", "Expo 98 em Lisboa"]]))],
    Questions: [
      { Text: "As primeiras eleições livres realizaram-se em:", Options: ["1974", "1975", "1976", "1986"], Answer: 1, Explain: "25 de abril de 1975." },
      { Text: "A Constituição democrática foi aprovada em:", Answer: "1976", Explain: "2 de abril de 1976." },
      { Text: "PREC significa Processo Revolucionário em ___.", Answer: ["curso", "Curso"], Explain: "1974-1975." },
      { Text: "O SNS foi criado em:", Options: ["1974", "1979", "1986", "1998"], Answer: 1, Explain: "Serviço Nacional de Saúde." },
      { Text: "Qual é uma conquista da democracia?", Options: ["Fim da censura", "Partido único", "PIDE", "Guerra Colonial"], Answer: 0, Explain: "Liberdade de expressão." }
    ]
  },
  {
    Id: "mundo-atual",
    Title: "O mundo depois da Guerra Fria",
    Summary: [
      "<b>1991</b>: fim da URSS. Os EUA tornam-se a única superpotência; depois surgem novas potências (China, Índia).",
      "<b>Globalização</b>: circulação mundial de mercadorias, capitais, pessoas e informação; papel das multinacionais e da Internet.",
      "Novos desafios: terrorismo (11 de setembro de 2001), crise financeira de 2008, alterações climáticas, migrações, pandemia de COVID-19 (2020).",
      "Revolução digital: World Wide Web (1991), smartphones, redes sociais."
    ],
    Sections: [
      {
        Title: "Vantagens e problemas da globalização",
        Html: `<p><b>Vantagens</b>: mais comércio, acesso a produtos e informação, intercâmbio cultural. <b>Problemas</b>: desigualdades entre países, deslocalização de empresas, crises que se espalham rapidamente, impacto ambiental.</p>`
      }
    ],
    Drawings: [Mk("Globalização: vantagens e problemas.", Compare("Vantagens", ["mais comércio e escolha", "circulação de informação", "intercâmbio cultural", "cooperação internacional"], "Problemas", ["desigualdades", "crises globais", "perda de identidade cultural", "impacto ambiental"]))],
    Questions: [
      { Text: "A URSS desapareceu em:", Answer: "1991", Explain: "Dezembro de 1991." },
      { Text: "Os atentados contra as Torres Gémeas ocorreram em:", Options: ["1991", "2001", "2008", "2020"], Answer: 1, Explain: "11 de setembro." },
      { Text: "A globalização é:", Options: ["a interdependência mundial", "o isolamento dos países", "o fim do comércio", "uma guerra"], Answer: 0, Explain: "Ligações à escala mundial." },
      { Text: "A pandemia de COVID-19 começou a espalhar-se pelo mundo em:", Options: ["2008", "2015", "2020", "2022"], Answer: 2, Explain: "Declarada pandemia em março de 2020." },
      { Text: "Qual é um problema da globalização?", Options: ["Aumento das desigualdades", "Mais informação", "Mais escolha", "Cooperação"], Answer: 0, Explain: "Benefícios mal distribuídos." }
    ]
  }
]
