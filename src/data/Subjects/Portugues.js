export default {
  Id: "portugues",
  Name: "Português",
  Icon: "📚",
  Color: "#e11d48",
  Intro: "Camões, Gil Vicente e gramática: leitura, interpretação e funcionamento da língua.",
  Chapters: [
    {
      Id: "lusiadas",
      Title: "Os Lusíadas, de Luís de Camões",
      Figure: "Lusiadas",
      Summary: [
        "Poema épico publicado em <b>1572</b>, com <b>10 cantos</b>, 1102 estâncias e 8 816 versos decassílabos.",
        "Estrofe: <b>oitava</b> (8 versos), rima ABABABCC.",
        "Estrutura interna: Proposição, Invocação, Dedicatória, Narração e Epílogo.",
        "Quatro planos: viagem de Vasco da Gama, história de Portugal, mitologia e reflexões do poeta."
      ],
      Sections: [
        {
          Title: "Estrutura e planos narrativos",
          Html: `<p>A <b>Proposição</b> (I, 1-3) anuncia o assunto: os feitos dos Portugueses. Na <b>Invocação</b> (I, 4-5) o poeta pede inspiração às Tágides; na <b>Dedicatória</b> (I, 6-18) oferece a obra a D. Sebastião. A <b>Narração</b> vai do canto I (est. 19) ao canto X (est. 144) e o <b>Epílogo</b> fecha o poema com um tom de desencanto.</p>`
        },
        {
          Title: "Episódios importantes",
          Html: `<ul><li><b>Inês de Castro</b> (canto III): amor trágico, morte por razões de Estado.</li>
          <li><b>Velho do Restelo</b> (canto IV): voz crítica contra a ambição dos Descobrimentos.</li>
          <li><b>Adamastor</b> (canto V): o gigante que representa os medos e perigos do mar.</li>
          <li><b>Ilha dos Amores</b> (canto IX): prémio dos navegadores, simbolicamente a recompensa do esforço heroico.</li></ul>`
        }
      ],
      Questions: [
        { Text: "Quantos cantos tem Os Lusíadas?", Answer: "10", Explain: "Dez cantos." },
        { Text: "Qual é o esquema rimático das estâncias?", Options: ["ABBA", "ABABABCC", "AABBCCDD", "ABCABC"], Answer: 1, Explain: "Rima cruzada nos seis primeiros versos e emparelhada nos dois últimos." },
        { Text: "O episódio do gigante Adamastor encontra-se no canto:", Options: ["I", "III", "V", "IX"], Answer: 2, Explain: "Canto V, no Cabo das Tormentas." },
        { Text: "O Velho do Restelo representa:", Options: ["O elogio dos Descobrimentos", "A voz crítica face à expansão", "Um deus do Olimpo", "O rei D. Manuel"], Answer: 1, Explain: "Critica a ganância e o custo humano dos Descobrimentos." },
        { Text: "Quantos versos tem cada estância?", Answer: "8", Explain: "A oitava tem oito versos." }
      ]
    },
    {
      Id: "barca",
      Title: "Auto da Barca do Inferno, de Gil Vicente",
      Summary: [
        "Representado em <b>1517</b>; é uma <b>farsa</b> com sátira de costumes e moralidade.",
        "Lema: <b>«Ridendo castigat mores»</b> (rindo se corrigem os costumes).",
        "Há duas barcas: a do Inferno (Diabo) e a da Glória (Anjo).",
        "Salvam-se o Parvo e os Quatro Cavaleiros; os restantes são condenados."
      ],
      Sections: [
        {
          Title: "As personagens e os pecados",
          Html: `<table><tr><th>Personagem</th><th>Pecado / crítica</th><th>Destino</th></tr>
          <tr><td>Fidalgo</td><td>Soberba, tirania</td><td>Inferno</td></tr>
          <tr><td>Onzeneiro</td><td>Usura, avareza</td><td>Inferno</td></tr>
          <tr><td>Sapateiro</td><td>Roubo ao povo</td><td>Inferno</td></tr>
          <tr><td>Frade</td><td>Hipocrisia, luxúria</td><td>Inferno</td></tr>
          <tr><td>Brísida Vaz</td><td>Feitiçaria, alcovitice</td><td>Inferno</td></tr>
          <tr><td>Judeu</td><td>Crítica à intolerância (não entra na barca)</td><td>Inferno</td></tr>
          <tr><td>Corregedor e Procurador</td><td>Corrupção</td><td>Inferno</td></tr>
          <tr><td>Parvo</td><td>Simplicidade</td><td>Glória</td></tr>
          <tr><td>Quatro Cavaleiros</td><td>Morreram pela fé</td><td>Glória</td></tr></table>`
        },
        {
          Title: "Cómico e linguagem",
          Html: `<p>Gil Vicente recorre ao cómico de linguagem (jogos de palavras e registos de fala), de situação e de caráter. Cada personagem é um <b>tipo social</b>, identificado pelos objetos que traz consigo (por exemplo, o Fidalgo leva um pajem e uma cadeira).</p>`
        }
      ],
      Questions: [
        { Text: "O Onzeneiro é condenado por:", Options: ["Soberba", "Usura (empréstimos com juros abusivos)", "Mentira", "Roubo ao povo"], Answer: 1, Explain: "Onzeneiro é o agiota." },
        { Text: "Quantas barcas há no Auto?", Answer: "2", Explain: "A do Inferno e a da Glória." },
        { Text: "Quem se salva sem ser julgado pelas faltas?", Options: ["Fidalgo", "Frade", "Parvo", "Corregedor"], Answer: 2, Explain: "O Parvo é simples e sem malícia." },
        { Text: "«Ridendo castigat mores» significa:", Options: ["Rindo, castigam-se os costumes", "Orando se salva a alma", "A verdade vence sempre", "Quem ri por último ri melhor"], Answer: 0, Explain: "É o objetivo da sátira vicentina." },
        { Text: "O género do Auto da Barca do Inferno é:", Options: ["Tragédia", "Epopeia", "Farsa / moralidade", "Crónica"], Answer: 2, Explain: "Mistura crítica social com didatismo moral." }
      ]
    },
    {
      Id: "lirica",
      Title: "A lírica camoniana",
      Summary: [
        "<b>Medida velha</b>: redondilhas (5 ou 7 sílabas), tradição popular. <b>Medida nova</b>: decassílabo e soneto, influência italiana.",
        "O soneto tem <b>14 versos</b>: dois quartetos e dois tercetos.",
        "Temas: o amor, a mudança do mundo e o «desconcerto do mundo».",
        "Recursos: antítese, paradoxo, comparação, metáfora."
      ],
      Sections: [
        {
          Title: "Temas principais",
          Html: `<p>Em «Amor é fogo que arde sem se ver» o poeta define o amor por paradoxos: arde sem se ver, dói sem se sentir. Em «Mudam-se os tempos, mudam-se as vontades» reflete sobre a <b>mudança</b> e o seu efeito na vida do eu poético. O <b>desconcerto do mundo</b> é a injustiça de ver os maus prosperar e os bons sofrer.</p>`
        },
        {
          Title: "Métrica",
          Html: `<p>O decassílabo tem 10 sílabas métricas, contadas até à última sílaba tónica do verso. Usa-se a elisão (juntar vogais átonas) e a sinérese quando necessário.</p>`
        }
      ],
      Questions: [
        { Text: "Quantos versos tem um soneto?", Answer: "14", Explain: "2 quartetos e 2 tercetos." },
        { Text: "«Amor é fogo que arde sem se ver» contém sobretudo:", Options: ["Hipérbole", "Paradoxo", "Onomatopeia", "Ironia"], Answer: 1, Explain: "Ideias aparentemente contraditórias que revelam uma verdade." },
        { Text: "O «desconcerto do mundo» refere-se a:", Options: ["O barulho das cidades", "A injustiça entre mérito e sorte", "O fim da guerra", "A beleza da natureza"], Answer: 1, Explain: "Os bons sofrem e os maus triunfam." },
        { Text: "Quantas sílabas métricas tem um decassílabo?", Answer: "10", Explain: "Dez sílabas." },
        { Text: "As redondilhas pertencem à:", Options: ["Medida nova", "Medida velha", "Epopeia", "Prosa"], Answer: 1, Explain: "Tradição peninsular de versos curtos." }
      ]
    },
    {
      Id: "gramatica",
      Title: "Funções sintáticas e orações",
      Summary: [
        "Funções: sujeito, predicado, complemento direto (CD), indireto (CI), oblíquo, modificador e predicativo do sujeito.",
        "O CD substitui-se por <b>o/a/os/as</b>; o CI por <b>lhe/lhes</b>.",
        "Orações coordenadas: copulativas, adversativas, disjuntivas, conclusivas e explicativas.",
        "Orações subordinadas: adverbiais, adjetivas relativas e substantivas completivas."
      ],
      Sections: [
        {
          Title: "Funções sintáticas",
          Html: `<p>«O João ofereceu <b>um livro</b> <b>à Ana</b>»: «um livro» é CD (ofereceu-o) e «à Ana» é CI (ofereceu-lhe um livro).</p>`
        },
        {
          Title: "Coordenação e subordinação",
          Html: `<p>Coordenadas são independentes umas das outras: «Estudei muito, <b>por isso</b> passei» (conclusiva). Nas subordinadas uma oração depende de outra: «Disse <b>que viria</b>» (completiva); «O aluno <b>que estuda</b> passa» (relativa); «Saí <b>quando choveu</b>» (adverbial temporal).</p>`
        }
      ],
      Questions: [
        { Text: "Em «O João ofereceu um livro à Ana», o complemento direto é:", Options: ["O João", "um livro", "à Ana", "ofereceu"], Answer: 1, Explain: "Substitui-se por «o»: ofereceu-o." },
        { Text: "Em «O João ofereceu um livro à Ana», «à Ana» é:", Options: ["Sujeito", "CD", "CI", "Predicativo"], Answer: 2, Explain: "Substitui-se por «lhe»." },
        { Text: "«Estudei muito, por isso passei» contém uma oração coordenada:", Options: ["adversativa", "copulativa", "conclusiva", "disjuntiva"], Answer: 2, Explain: "«Por isso» exprime conclusão." },
        { Text: "«Disse que viria»: «que viria» é uma oração:", Options: ["relativa", "adverbial", "completiva", "coordenada"], Answer: 2, Explain: "Completa o verbo «disse»." },
        { Text: "«O aluno que estuda passa»: «que estuda» é uma oração subordinada:", Options: ["adjetiva relativa", "adverbial causal", "completiva", "coordenada"], Answer: 0, Explain: "Modifica o nome «aluno»." }
      ]
    }
  ]
}
