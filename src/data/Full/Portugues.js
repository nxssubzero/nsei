import { Flow, Table, Mind, Compare, Mk } from "../Diagrams.js"

export default [
  {
    Id: "narrativa",
    Title: "Texto narrativo: categorias da narrativa",
    Summary: [
      "<b>Narrador</b>: presente (participa na história) ou ausente; pode ser omnisciente (sabe tudo) ou ter um ponto de vista limitado.",
      "<b>Personagens</b>: principal, secundária, figurante; caracterização direta ou indireta.",
      "<b>Espaço</b> físico, social e psicológico. <b>Tempo</b> cronológico, histórico e psicológico.",
      "<b>Ação</b>: introdução, desenvolvimento e conclusão. Alterações da ordem: <b>analepse</b> (recuo) e <b>prolepse</b> (antecipação)."
    ],
    Sections: [
      {
        Title: "Como analisar um conto",
        Html: `<ol><li>Quem conta? (narrador participante ou não; 1.ª ou 3.ª pessoa)</li><li>Quem são as personagens e como são caracterizadas?</li><li>Onde e quando decorre a ação?</li><li>Qual é o conflito e como se resolve?</li><li>Que mensagem ou crítica transmite?</li></ol>
        <div class="Box">Modos de representação: <b>narração</b> (contar ações), <b>descrição</b> (pintar com palavras) e <b>diálogo</b> (falas das personagens).</div>`
      },
      {
        Title: "Caracterização das personagens",
        Html: `<p><b>Direta</b>: o narrador ou outra personagem diz como ela é («Era generoso»). <b>Indireta</b>: deduzimos pelas ações e falas («Deu o seu único casaco ao mendigo»).</p>`
      }
    ],
    Drawings: [Mk("As categorias da narrativa.", Mind("Narrativa", [["Narrador", "presente / ausente"], ["Personagens", "principal, secundária"], ["Espaço", "físico, social, psicológico"], ["Tempo", "cronológico, histórico, psicológico"]]))],
    Questions: [
      { Text: "Um narrador que participa na história é:", Options: ["presente", "ausente", "omnisciente sempre", "secundário"], Answer: 0, Explain: "Narra muitas vezes na 1.ª pessoa." },
      { Text: "Um recuo no tempo da narrativa chama-se:", Options: ["prolepse", "analepse", "elipse", "anáfora"], Answer: 1, Explain: "Flashback." },
      { Text: "«Deu o seu único casaco ao mendigo» é uma caracterização:", Options: ["direta", "indireta", "física", "espacial"], Answer: 1, Explain: "Deduz-se pela ação." },
      { Text: "O espaço que revela o ambiente social chama-se espaço:", Answer: "social", Explain: "Ex.: um salão da alta sociedade." },
      { Text: "O narrador que conhece os pensamentos de todas as personagens é:", Options: ["omnisciente", "participante", "testemunha", "ausente sempre"], Answer: 0, Explain: "Sabe tudo." }
    ]
  },
  {
    Id: "dramatico",
    Title: "Texto dramático",
    Summary: [
      "Escrito para ser representado. <b>Texto principal</b>: falas das personagens. <b>Texto secundário</b> (didascálias): indicações de cena, gestos, cenário.",
      "Divisões: <b>atos</b> e <b>cenas</b> (muda a cena quando entra ou sai uma personagem).",
      "Formas de fala: <b>diálogo</b>, <b>monólogo</b> (personagem fala sozinha) e <b>aparte</b> (fala que as outras personagens não ouvem).",
      "Tipos de cómico: de linguagem, de situação e de caráter."
    ],
    Sections: [
      {
        Title: "Exemplo",
        Html: `<p><i>FIDALGO</i> (<i>chegando ao batel infernal, com um pajem que lhe leva um rabo muito comprido e uma cadeira</i>) — As indicações em itálico são didascálias: mostram ao encenador o que deve aparecer em palco.</p>`
      }
    ],
    Drawings: [Mk("Elementos do texto dramático.", Compare("Texto principal", ["falas das personagens", "diálogo", "monólogo", "aparte"], "Texto secundário", ["didascálias", "nome das personagens", "cenário, gestos, tom de voz", "divisão em atos e cenas"]))],
    Questions: [
      { Text: "As didascálias pertencem ao texto:", Options: ["principal", "secundário", "narrativo", "poético"], Answer: 1, Explain: "Indicações cénicas." },
      { Text: "Uma fala que as outras personagens não ouvem é um:", Options: ["monólogo", "aparte", "diálogo", "coro"], Answer: 1, Explain: "Dirigida ao público." },
      { Text: "Muda a cena quando:", Options: ["entra ou sai uma personagem", "acaba a peça", "o público aplaude", "muda o ator"], Answer: 0, Explain: "Divisão do ato." },
      { Text: "Rir de uma personagem pelo seu modo de ser é cómico de:", Options: ["caráter", "linguagem", "situação", "cenário"], Answer: 0, Explain: "Defeitos e manias." },
      { Text: "Quando uma personagem fala sozinha temos um ___.", Answer: "monólogo", Explain: "Fala de uma só personagem." }
    ]
  },
  {
    Id: "formacao-palavras",
    Title: "Formação de palavras e relações semânticas",
    Summary: [
      "<b>Derivação</b>: por <b>prefixação</b> (in+feliz), <b>sufixação</b> (feliz+mente), <b>parassíntese</b> (en+tard+ecer) e não afixal (o abraço, de abraçar).",
      "<b>Composição</b>: morfológica (hidr+o+elétrico) e morfossintática (guarda-chuva, amor-perfeito).",
      "Outros processos: sigla (ONU), acrónimo (Benelux), truncação (foto), empréstimo (futebol).",
      "Relações semânticas: <b>sinonímia</b>, <b>antonímia</b>, <b>hiperonímia/hiponímia</b> (flor/rosa), <b>holonímia/meronímia</b> (corpo/braço)."
    ],
    Sections: [
      {
        Title: "Truques para distinguir",
        Html: `<ul><li>Se tem prefixo <b>e</b> sufixo ao mesmo tempo, e não existe sem um deles, é parassíntese: «entardecer» (não existe «entarde» nem «tardecer»).</li><li>Hiperónimo é o termo geral (animal); hipónimo o específico (cão).</li><li>Holónimo é o todo (casa); merónimo a parte (janela).</li></ul>`
      }
    ],
    Drawings: [Mk("Processos de formação de palavras.", Table(["Processo", "Exemplo"], [["Prefixação", "infeliz, refazer"], ["Sufixação", "felizmente, livraria"], ["Parassíntese", "entardecer, envelhecer"], ["Composição morfológica", "hidroelétrico"], ["Composição morfossintática", "guarda-chuva"], ["Truncação", "foto, bici"]], [190, 190]))],
    Questions: [
      { Text: "«Entardecer» formou-se por:", Options: ["prefixação", "sufixação", "parassíntese", "composição"], Answer: 2, Explain: "Prefixo e sufixo em simultâneo." },
      { Text: "«Guarda-chuva» formou-se por composição:", Options: ["morfológica", "morfossintática", "derivação", "truncação"], Answer: 1, Explain: "Junção de palavras." },
      { Text: "«Flor» em relação a «rosa» é:", Options: ["hipónimo", "hiperónimo", "sinónimo", "merónimo"], Answer: 1, Explain: "Termo mais geral." },
      { Text: "«Janela» em relação a «casa» é:", Options: ["holónimo", "merónimo", "antónimo", "hiperónimo"], Answer: 1, Explain: "Parte do todo." },
      { Text: "«Foto» (de fotografia) é um exemplo de:", Answer: "truncação", Explain: "Redução da palavra." }
    ]
  },
  {
    Id: "classes-palavras",
    Title: "Classes de palavras e pronomes",
    Summary: [
      "Classes variáveis: <b>nome, adjetivo, verbo, determinante, pronome, quantificador</b>. Invariáveis: <b>advérbio, preposição, conjunção, interjeição</b>.",
      "Conjunções <b>coordenativas</b> (e, mas, ou, portanto, pois) e <b>subordinativas</b> (que, quando, porque, embora, se).",
      "Posição do pronome átono: <b>ênclise</b> (dá-me), <b>próclise</b> (não me dá — com negação, alguns advérbios e pronomes relativos) e <b>mesóclise</b> (dar-me-á).",
      "Determinantes acompanham o nome (o livro); pronomes substituem-no (Li-o)."
    ],
    Sections: [
      {
        Title: "Quando usar a próclise",
        Html: `<p>O pronome vai <b>antes</b> do verbo com: palavras negativas (não, nunca), alguns advérbios (já, ainda, também, só), pronomes relativos e conjunções subordinativas. Exemplos: «Não <b>me</b> disseste.» «Já <b>o</b> vi.» «Espero que <b>te</b> divirtas.»</p>
        <p>No futuro e no condicional usa-se a mesóclise: «Dir-te-ei», «Ajudá-lo-ia».</p>`
      }
    ],
    Drawings: [Mk("Colocação do pronome átono.", Table(["Situação", "Exemplo"], [["frase afirmativa simples", "Ele disse-me."], ["com negação", "Ele não me disse."], ["com advérbio (já, também…)", "Já me disse."], ["oração subordinada", "Sei que me disse."], ["futuro / condicional", "Dir-me-á."]], [200, 180]))],
    Questions: [
      { Text: "«Não ___ disseste nada.»", Options: ["disseste-me", "me", "-me-", "mim"], Answer: 1, Explain: "Negação provoca próclise." },
      { Text: "Futuro de «dar» com o pronome «te» (eu):", Options: ["darei-te", "dar-te-ei", "te darei-", "dar-ei-te"], Answer: 1, Explain: "Mesóclise." },
      { Text: "«Embora» é uma conjunção:", Options: ["coordenativa", "subordinativa", "preposição", "advérbio"], Answer: 1, Explain: "Subordinativa concessiva." },
      { Text: "Qual é uma classe invariável?", Options: ["Adjetivo", "Advérbio", "Nome", "Pronome"], Answer: 1, Explain: "Não varia em género nem número." },
      { Text: "Em «Li o livro e adorei-o», «o» em «adorei-o» é um:", Answer: "pronome", Explain: "Substitui «o livro»." }
    ]
  }
]
