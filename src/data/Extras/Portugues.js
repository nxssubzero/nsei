export default {
  lusiadas: {
    Sections: [{
      Title: "Os cantos, um a um (em resumo)",
      Html: `<ul><li><b>I</b> – Concílio dos deuses: Vénus protege os Portugueses, Baco opõe-se.</li>
      <li><b>II e III</b> – Mombaça e Melinde; Vasco da Gama narra a História de Portugal ao rei de Melinde (incluindo Inês de Castro).</li>
      <li><b>IV</b> – Aljubarrota, a revolução de 1383-85 e o Velho do Restelo.</li>
      <li><b>V</b> – Adamastor e o escorbuto. <b>VI</b> – Tempestade, Baco no fundo do mar e chegada à Índia.</li>
      <li><b>IX e X</b> – Ilha dos Amores, Máquina do Mundo e profecia de Tétis.</li></ul>
      <p>A chegada a Calecute dá-se em 1498. O poeta intervém com reflexões, sobretudo no fim de cada canto.</p>`
    }],
    Questions: [
      { Text: "Qual dos deuses protege os Portugueses?", Options: ["Baco", "Marte", "Vénus", "Neptuno"], Answer: 2, Explain: "Vénus é aliada dos Portugueses; Baco é o opositor." },
      { Text: "O episódio de Inês de Castro encontra-se no canto:", Options: ["I", "III", "VI", "X"], Answer: 1, Explain: "Canto III." },
      { Text: "Em que ano chegou Vasco da Gama a Calecute?", Answer: "1498", Explain: "Chegada à Índia pelo mar." },
      { Text: "A Máquina do Mundo é mostrada a Vasco da Gama no canto:", Options: ["V", "VII", "IX", "X"], Answer: 3, Explain: "Por Tétis, na Ilha dos Amores." }
    ]
  },
  barca: {
    Sections: [{
      Title: "Estrutura e linguagem",
      Html: `<p>O Auto tem <b>espaço</b> simbólico (um cais com duas barcas), <b>tempo</b> que se prolonga no momento da morte das personagens e <b>ação</b> contínua, em fila de julgamentos. Usa registos de língua diferentes: o Fidalgo fala com arrogância, o Parvo com simplicidade, o Frade em tom pretensioso, o Anjo com solenidade.</p>
      <p>Recursos: ironia, sarcasmo, trocadilhos, e alusões objetos-símbolo (a cadeira do Fidalgo, o dinheiro do Onzeneiro, as formas do Sapateiro, a moça Florença do Frade, a corda do Enforcado).</p>`
    }],
    Questions: [
      { Text: "Brísida Vaz é:", Options: ["uma rainha", "uma alcoviteira e feiticeira", "uma freira", "uma juíza"], Answer: 1, Explain: "Representa a alcovitice e a superstição." },
      { Text: "O Frade traz consigo:", Options: ["Um livro de contas", "Uma espada e Florença", "Um cavalo", "Uma barca"], Answer: 1, Explain: "Crítica à hipocrisia do clero." },
      { Text: "Os Quatro Cavaleiros salvam-se porque:", Options: ["pagaram", "morreram em nome da fé", "enganaram o Diabo", "são nobres"], Answer: 1, Explain: "Combateram pela fé cristã." },
      { Text: "O Sapateiro é condenado por:", Options: ["roubar o povo", "ser preguiçoso", "ser feiticeiro", "mentir ao Anjo"], Answer: 0, Explain: "Enganava os clientes." },
      { Text: "O Fidalgo é criticado por:", Options: ["avareza", "soberba e tirania", "feitiçaria", "ignorância"], Answer: 1, Explain: "Ostentação e abuso de poder." }
    ]
  },
  lirica: {
    Sections: [{
      Title: "Rima e tema da mudança",
      Html: `<p>No soneto camoniano o esquema típico é <b>ABBA ABBA CDC DCD</b>. Em «Mudam-se os tempos, mudam-se as vontades», o poeta mostra que tudo muda, até o «desconcerto» e a esperança, e que ele próprio já não é quem foi. A mudança traz-lhe saudade e desengano.</p>
      <p>Cuidado: «Amor é fogo que arde sem se ver» é uma <b>metáfora</b> (amor = fogo) e usa vários paradoxos.</p>`
    }],
    Questions: [
      { Text: "O tema central de «Mudam-se os tempos, mudam-se as vontades» é:", Options: ["A mudança", "A guerra", "A religião", "A natureza"], Answer: 0, Explain: "Tudo se transforma." },
      { Text: "Quantos versos tem cada quarteto?", Answer: "4", Explain: "Quarteto = quatro versos." },
      { Text: "O esquema rimático dos quartetos de um soneto clássico é:", Options: ["ABAB", "ABBA", "AABB", "ABCD"], Answer: 1, Explain: "Rima interpolada ou emparelhada, comum nos quartetos camonianos." },
      { Text: "«Amor é fogo» é uma:", Options: ["metáfora", "comparação", "aliteração", "interrogação retórica"], Answer: 0, Explain: "Identifica amor com fogo sem «como»." }
    ]
  },
  gramatica: {
    Sections: [{
      Title: "Predicativo, voz passiva e discurso indireto",
      Html: `<p><b>Predicativo do sujeito</b>: «A Ana é <b>simpática</b>». <b>Voz passiva</b>: «O livro foi lido <b>pela Ana</b>» (complemento agente da passiva).</p>
      <p><b>Discurso direto</b>: «Estou cansado», disse o Rui. <b>Indireto</b>: O Rui disse que estava cansado (mudam o tempo verbal e os deíticos).</p>`
    }],
    Questions: [
      { Text: "«A Ana é simpática»: «simpática» desempenha a função de:", Options: ["CD", "predicativo do sujeito", "sujeito", "modificador"], Answer: 1, Explain: "Atribui uma propriedade ao sujeito." },
      { Text: "«Quando chegou, saí»: «Quando chegou» é oração:", Options: ["relativa", "completiva", "subordinada adverbial temporal", "coordenada conclusiva"], Answer: 2, Explain: "Indica o tempo." },
      { Text: "«Ou estudas ou desistes» contém coordenação:", Options: ["adversativa", "disjuntiva", "copulativa", "explicativa"], Answer: 1, Explain: "Alternativa." },
      { Text: "Em «O livro foi lido pela Ana», «pela Ana» é:", Options: ["sujeito", "complemento agente da passiva", "CI", "predicativo"], Answer: 1, Explain: "Quem pratica a ação na passiva." }
    ]
  }
}
