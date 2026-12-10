export default {
  Id: "ciencias-naturais",
  Name: "Ciências Naturais",
  Icon: "🧬",
  Color: "#16a34a",
  Intro: "Hereditariedade, ADN, evolução e reprodução humana.",
  Chapters: [
    {
      Id: "hereditariedade",
      Title: "Hereditariedade e leis de Mendel",
      Figure: "Punnett",
      Summary: [
        "<b>Gene</b>: segmento de ADN que determina uma característica; <b>alelos</b> são as variantes do gene.",
        "<b>Genótipo</b> é o conjunto de alelos; <b>fenótipo</b> é a característica observável.",
        "Indivíduos <b>homozigóticos</b> (AA, aa) e <b>heterozigóticos</b> (Aa). Aa mostra o fenótipo dominante.",
        "1.ª lei de Mendel: cada indivíduo tem dois alelos que se separam na formação dos gâmetas."
      ],
      Sections: [
        {
          Title: "Cruzamento monoíbrido",
          Html: `<p>Cruzando dois heterozigóticos (Aa × Aa) obtém-se 25% AA, 50% Aa e 25% aa. Em termos de fenótipo: 75% dominante e 25% recessivo (proporção 3:1).</p>`
        },
        {
          Title: "Genética humana",
          Html: `<p>A espécie humana tem 46 cromossomas (23 pares). O sexo é determinado pelo par sexual: XX nas mulheres e XY nos homens, e é o gâmeta masculino que determina o sexo do bebé.</p>`
        }
      ],
      Questions: [
        { Text: "Qual é a proporção fenotípica do cruzamento Aa × Aa?", Options: ["1:1", "3:1", "1:2:1", "4:0"], Answer: 1, Explain: "3 dominante : 1 recessivo." },
        { Text: "Um indivíduo Aa diz-se:", Options: ["homozigótico dominante", "homozigótico recessivo", "heterozigótico", "mutante"], Answer: 2, Explain: "Tem dois alelos diferentes." },
        { Text: "Quantos cromossomas tem uma célula humana normal (não gâmeta)?", Answer: "46", Explain: "23 pares." },
        { Text: "O sexo do bebé é determinado pelo gâmeta:", Options: ["feminino", "masculino", "ambos igualmente", "nenhum"], Answer: 1, Explain: "O espermatozoide transporta X ou Y." },
        { Text: "O fenótipo é:", Options: ["o conjunto de alelos", "a característica observável", "o número de cromossomas", "um tipo de célula"], Answer: 1, Explain: "Resulta do genótipo e do ambiente." }
      ]
    },
    {
      Id: "adn",
      Title: "ADN, síntese proteica e biotecnologia",
      Figure: "Dna",
      Summary: [
        "O ADN é uma dupla hélice de <b>nucleótidos</b> (fosfato, desoxirribose e uma base: A, T, C ou G).",
        "Emparelhamento: <b>A–T</b> e <b>C–G</b>.",
        "Síntese proteica: <b>transcrição</b> (ADN → ARNm, no núcleo) e <b>tradução</b> (ARNm → proteína, nos ribossomas).",
        "Biotecnologia: OGM, clonagem, terapia génica, produção de insulina. Levanta questões éticas."
      ],
      Sections: [
        {
          Title: "Do gene à proteína",
          Html: `<p>Cada gene contém a informação para uma proteína. Na transcrição, a cadeia de ADN é copiada para ARN mensageiro, que sai do núcleo e é «lido» nos ribossomas: cada três bases (codão) determina um aminoácido. Mutações são alterações no ADN, podem ser neutras, prejudiciais ou vantajosas.</p>`
        }
      ],
      Questions: [
        { Text: "Qual é a base que emparelha com a timina (T)?", Options: ["Citosina", "Guanina", "Adenina", "Uracilo"], Answer: 2, Explain: "A–T e C–G." },
        { Text: "A tradução ocorre:", Options: ["no núcleo", "nos ribossomas", "na membrana", "nas mitocôndrias"], Answer: 1, Explain: "Os ribossomas leem o ARNm." },
        { Text: "O açúcar do ADN é a:", Options: ["glicose", "ribose", "desoxirribose", "frutose"], Answer: 2, Explain: "Daí «ácido desoxirribonucleico»." },
        { Text: "Um OGM é um organismo:", Options: ["morto", "geneticamente modificado", "sempre selvagem", "clonado em laboratório apenas"], Answer: 1, Explain: "Foi-lhe alterado o material genético." },
        { Text: "Se uma cadeia de ADN é ATGC, a cadeia complementar é:", Answer: "TACG", Explain: "A–T, T–A, G–C, C–G." }
      ]
    },
    {
      Id: "evolucao",
      Title: "Evolução das espécies",
      Summary: [
        "<b>Lamarck</b> defendia a transmissão de caracteres adquiridos (hoje rejeitada).",
        "<b>Darwin</b> propôs a <b>seleção natural</b>: os mais adaptados sobrevivem e reproduzem-se mais.",
        "Há variabilidade entre indivíduos, luta pela sobrevivência e hereditariedade.",
        "Provas da evolução: fósseis, anatomia comparada e ADN."
      ],
      Sections: [
        {
          Title: "Exemplo: o pescoço da girafa",
          Html: `<p>Lamarck: esticar o pescoço faria o pescoço crescer e transmitir-se. Darwin: havia girafas de pescoço maior e menor; as de pescoço maior alcançaram mais alimento, sobreviveram e deixaram mais descendentes.</p>`
        }
      ],
      Questions: [
        { Text: "O mecanismo proposto por Darwin chama-se:", Options: ["uso e desuso", "seleção natural", "mutação dirigida", "geração espontânea"], Answer: 1, Explain: "Sobrevivência diferencial dos mais aptos." },
        { Text: "Qual destas é uma prova da evolução?", Options: ["Fósseis", "Horóscopos", "Fases da Lua", "Marés"], Answer: 0, Explain: "Os fósseis documentam mudanças ao longo do tempo." },
        { Text: "A hereditariedade é importante porque:", Options: ["permite que as vantagens passem aos descendentes", "elimina a variabilidade", "impede mutações", "evita a morte"], Answer: 0, Explain: "Só o que é hereditário se acumula." },
        { Text: "Quem defendia a herança dos caracteres adquiridos?", Options: ["Darwin", "Mendel", "Lamarck", "Pasteur"], Answer: 2, Explain: "Ideia de Lamarck." },
        { Text: "Uma espécie que desaparece totalmente diz-se:", Answer: ["extinta", "extinção"], Explain: "Extinção." }
      ]
    },
    {
      Id: "reproducao",
      Title: "Reprodução e sexualidade humana",
      Summary: [
        "Gâmetas: espermatozoide (testículos) e óvulo (ovários).",
        "Ciclo menstrual médio de <b>28 dias</b>; ovulação perto do 14.º dia.",
        "A fecundação ocorre normalmente nas <b>trompas de Falópio</b>; a gestação dura cerca de <b>40 semanas</b>.",
        "O preservativo é o único método que previne a gravidez e as infeções sexualmente transmissíveis."
      ],
      Sections: [
        {
          Title: "Puberdade e saúde",
          Html: `<p>Na puberdade, hormonas sexuais provocam alterações físicas e emocionais. Uma sexualidade saudável envolve conhecimento, respeito, consentimento e acesso a cuidados de saúde. Métodos contracetivos incluem pílula, implante, DIU e preservativo.</p>`
        }
      ],
      Questions: [
        { Text: "A fecundação ocorre normalmente:", Options: ["no útero", "nas trompas de Falópio", "na vagina", "nos ovários"], Answer: 1, Explain: "No terço superior das trompas." },
        { Text: "Em média, a gestação dura (semanas):", Answer: "40", Explain: "Cerca de nove meses." },
        { Text: "O único método que previne também ISTs é:", Options: ["pílula", "preservativo", "DIU", "implante"], Answer: 1, Explain: "Barreira física." },
        { Text: "Os espermatozoides são produzidos:", Options: ["nos ovários", "na próstata", "nos testículos", "no útero"], Answer: 2, Explain: "Nos túbulos seminíferos." },
        { Text: "A ovulação ocorre aproximadamente no dia ___ de um ciclo de 28 dias.", Answer: "14", Explain: "A meio do ciclo." }
      ]
    }
  ]
}
