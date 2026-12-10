export default {
  hereditariedade: {
    Sections: [{
      Title: "Outros cruzamentos e hereditariedade ligada ao sexo",
      Html: `<ul><li>AA × aa → 100% Aa (F1 uniforme, 1.ª lei).</li><li>Aa × aa → 50% Aa e 50% aa.</li></ul>
      <p>Os genes do <b>daltonismo</b> e da hemofilia estão no cromossoma X; por isso, são mais frequentes nos homens (XY), que só têm um X. Os gâmetas têm metade dos cromossomas: 23.</p>`
    }],
    Questions: [
      { Text: "AA × aa origina:", Options: ["100% Aa", "50% AA", "25% aa", "100% AA"], Answer: 0, Explain: "Todos heterozigóticos." },
      { Text: "Aa × aa origina que percentagem de aa?", Answer: "50", Explain: "Metade dos descendentes." },
      { Text: "Quantos cromossomas tem um gâmete humano?", Answer: "23", Explain: "Metade do total." },
      { Text: "O daltonismo é mais comum nos homens porque o gene está no cromossoma:", Options: ["Y", "X", "21", "mitocôndrias"], Answer: 1, Explain: "Os homens têm só um X." },
      { Text: "Um carácter recessivo manifesta-se quando o indivíduo é:", Options: ["Aa", "AA", "aa", "nunca"], Answer: 2, Explain: "Precisa de dois alelos recessivos." }
    ]
  },
  adn: {
    Sections: [{
      Title: "Aplicações e ética",
      Html: `<p>A tecnologia do ADN permite <b>testes de paternidade</b>, identificação em investigação criminal, diagnóstico de doenças hereditárias e produção de medicamentos (insulina por bactérias). A ovelha <b>Dolly</b> (1996) foi o primeiro mamífero clonado de uma célula adulta.</p>
      <p>As aplicações levantam questões éticas: privacidade genética, alimentos transgénicos e clonagem humana.</p>`
    }],
    Questions: [
      { Text: "A transcrição produz:", Options: ["ADN", "ARN mensageiro", "uma proteína", "um lípido"], Answer: 1, Explain: "ADN → ARNm." },
      { Text: "Quantas bases formam um codão?", Answer: "3", Explain: "Tripleto." },
      { Text: "A ovelha Dolly foi clonada em:", Options: ["1966", "1996", "2006", "1896"], Answer: 1, Explain: "Primeiro mamífero clonado de célula adulta." },
      { Text: "Uma mutação é:", Options: ["um erro de leitura", "uma alteração no material genético", "um tipo de célula", "uma doença contagiosa"], Answer: 1, Explain: "Alteração na sequência do ADN." },
      { Text: "A replicação do ADN ocorre:", Options: ["antes da divisão celular", "só no sangue", "só nos gâmetas", "depois da morte"], Answer: 0, Explain: "Cada célula-filha recebe uma cópia." }
    ]
  },
  evolucao: {
    Sections: [{
      Title: "Darwin, adaptação e fósseis",
      Html: `<p>Charles Darwin viajou no Beagle (1831-36) e observou a variação das espécies, por exemplo os tentilhões das Galápagos. Publicou <b>«A Origem das Espécies»</b> em 1859. <b>Adaptação</b> é uma característica que aumenta a probabilidade de sobreviver e reproduzir-se. Os <b>fósseis</b> são restos ou vestígios de seres vivos preservados nas rochas. A <b>especiação</b> é a formação de novas espécies.</p>`
    }],
    Questions: [
      { Text: "Em que ano foi publicada «A Origem das Espécies»?", Answer: "1859", Explain: "Obra de Darwin." },
      { Text: "Fósseis são:", Options: ["restos de seres vivos preservados nas rochas", "rochas vulcânicas", "minerais", "sementes modernas"], Answer: 0, Explain: "Prova direta do passado." },
      { Text: "A especiação é:", Options: ["a extinção de uma espécie", "a formação de novas espécies", "um tipo de fóssil", "um tipo de mutação"], Answer: 1, Explain: "Surgem espécies novas por isolamento e seleção." },
      { Text: "Uma característica que favorece a sobrevivência chama-se:", Options: ["adaptação", "doença", "mutilação", "hábito"], Answer: 0, Explain: "É selecionada naturalmente." }
    ]
  },
  reproducao: {
    Sections: [{
      Title: "Ciclo menstrual, gravidez e prevenção",
      Html: `<p>A menstruação dura em geral entre 3 e 7 dias e marca o início do ciclo. Após a fecundação, o embrião fixa-se no útero (nidação); a <b>placenta</b> permite trocas de nutrientes e gases entre mãe e feto, sem mistura de sangues.</p>
      <p>Principais ISTs: VIH/SIDA, HPV (há vacina), clamídia, sífilis. A prevenção passa por preservativo, vacinação, testes regulares e diálogo.</p>`
    }],
    Questions: [
      { Text: "A função da placenta é:", Options: ["produzir óvulos", "permitir trocas entre mãe e feto", "produzir esperma", "alimentar a mãe"], Answer: 1, Explain: "Trocas de nutrientes e gases." },
      { Text: "Existe vacina para o vírus:", Options: ["VIH", "HPV", "herpes", "nenhum"], Answer: 1, Explain: "Vacina contra o HPV, no PNV." },
      { Text: "A menstruação dura habitualmente:", Options: ["1 hora", "3 a 7 dias", "2 meses", "28 dias"], Answer: 1, Explain: "Cerca de uma semana." },
      { Text: "A fixação do embrião no útero chama-se:", Options: ["ovulação", "nidação", "menopausa", "transcrição"], Answer: 1, Explain: "Nidação." }
    ]
  }
}
