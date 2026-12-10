import { Flow, Table, Mind, Compare, Mk } from "../Diagrams.js"

export default [
  {
    Id: "seguranca-rodoviaria",
    Title: "Forças, movimentos e segurança rodoviária",
    Summary: [
      "<b>Distância de paragem = distância de reação + distância de travagem</b>.",
      "O tempo de reação de um condutor atento é cerca de 0,7 a 1 s; aumenta com álcool, cansaço e telemóvel.",
      "A distância de travagem aumenta com a velocidade, o piso molhado e os pneus gastos.",
      "Cinto, airbag e capacete aumentam o tempo de colisão e a área de contacto, reduzindo a força e a pressão sobre o corpo."
    ],
    Sections: [
      {
        Title: "Calcular a distância de reação",
        Html: `<p>A 20 m/s (72 km/h), com 1 s de tempo de reação, o carro percorre <b>20 m</b> antes de o condutor começar a travar. Se o condutor estiver ao telemóvel e demorar 2 s, percorre 40 m.</p>
        <div class="Box">Durante o tempo de reação o carro mantém a velocidade (MRU): d = v × t.</div>`
      },
      {
        Title: "Porque protege o cinto?",
        Html: `<p>Numa colisão, por <b>inércia</b>, o corpo continua em movimento. O cinto segura-o e distribui a força por uma área maior; o airbag prolonga o tempo da paragem. Assim a força sobre o corpo é menor.</p>`
      }
    ],
    Drawings: [Mk("Fases da paragem de um veículo.", Flow(["Obstáculo surge", "Tempo de reação: o carro mantém a velocidade (distância de reação)", "Travagem: a velocidade diminui até zero (distância de travagem)", "Distância de paragem = reação + travagem"]))],
    Questions: [
      { Text: "A 20 m/s, com tempo de reação de 1 s, qual é a distância de reação (m)?", Answer: "20", Explain: "d = v × t = 20 × 1." },
      { Text: "Distância de paragem =", Options: ["reação + travagem", "só travagem", "velocidade × massa", "reação − travagem"], Answer: 0, Explain: "Soma das duas fases." },
      { Text: "O que aumenta o tempo de reação?", Options: ["Usar o telemóvel", "Estar atento", "Dormir bem", "Pneus novos"], Answer: 0, Explain: "Distrações e álcool." },
      { Text: "O piso molhado aumenta a distância de:", Options: ["travagem", "reação", "nenhuma", "visibilidade"], Answer: 0, Explain: "Menos atrito." },
      { Text: "O cinto de segurança atua contra os efeitos da:", Options: ["inércia", "impulsão", "eletricidade", "pressão atmosférica"], Answer: 0, Explain: "O corpo tende a continuar em movimento." }
    ]
  },
  {
    Id: "impulsao",
    Title: "Forças e fluidos: impulsão",
    Summary: [
      "<b>Impulsão</b>: força vertical, de baixo para cima, exercida por um fluido sobre um corpo nele mergulhado.",
      "<b>Lei de Arquimedes</b>: a impulsão é igual ao peso do volume de fluido deslocado: <b>I = ρ<sub>fluido</sub> × V<sub>imerso</sub> × g</b>.",
      "<b>Peso aparente = Peso real − Impulsão</b>.",
      "Um corpo flutua se I = P com parte imersa; afunda se P &gt; I quando totalmente imerso."
    ],
    Sections: [
      {
        Title: "Exemplo de cálculo",
        Html: `<p>Um objeto de 2 L (0,002 m³) totalmente mergulhado em água (ρ = 1000 kg/m³, g = 10 N/kg): I = 1000 × 0,002 × 10 = <b>20 N</b>. Se o objeto pesar 50 N, o peso aparente é 50 − 20 = <b>30 N</b>.</p>`
      },
      {
        Title: "Fatores de que depende",
        Html: `<p>A impulsão depende da <b>massa volúmica do fluido</b> e do <b>volume imerso</b>. Não depende da massa do corpo. Por isso é mais fácil flutuar no mar (água salgada, mais densa) do que numa piscina.</p>`
      }
    ],
    Drawings: [Mk("Afunda ou flutua?", Compare("Flutua", ["massa volúmica do corpo menor que a do fluido", "I = P com parte imersa", "ex.: madeira, gelo"], "Afunda", ["massa volúmica do corpo maior que a do fluido", "P > I totalmente imerso", "ex.: pedra, ferro"]))],
    Questions: [
      { Text: "Corpo de 0,002 m³ totalmente em água (ρ = 1000 kg/m³, g = 10). Impulsão (N)?", Answer: "20", Explain: "1000 × 0,002 × 10." },
      { Text: "Peso real 50 N e impulsão 20 N. Peso aparente (N)?", Answer: "30", Explain: "50 − 20." },
      { Text: "A impulsão NÃO depende da:", Options: ["massa do corpo", "massa volúmica do fluido", "volume imerso", "gravidade"], Answer: 0, Explain: "Depende do fluido deslocado." },
      { Text: "Flutua-se mais facilmente em:", Options: ["água salgada", "água doce", "álcool", "ar"], Answer: 0, Explain: "Maior massa volúmica." },
      { Text: "A impulsão tem sentido:", Options: ["de baixo para cima", "de cima para baixo", "horizontal", "variável"], Answer: 0, Explain: "Vertical, para cima." }
    ]
  },
  {
    Id: "efeitos-corrente",
    Title: "Efeitos da corrente e energia elétrica",
    Summary: [
      "Efeitos da corrente: <b>térmico</b> (aquecedor, torradeira), <b>químico</b> (eletrólise, carregar baterias) e <b>magnético</b> (eletroíman, motor).",
      "Corrente <b>contínua</b> (pilhas, sentido constante) e <b>alternada</b> (rede: 230 V, 50 Hz).",
      "Energia: <b>E = P × t</b>. Em casa mede-se em kWh no contador.",
      "Segurança: não mexer em fichas com as mãos molhadas; o disjuntor e o fio de terra protegem as pessoas."
    ],
    Sections: [
      {
        Title: "Poupar energia",
        Html: `<p>Uma lâmpada LED de 10 W dá a mesma luz que uma incandescente de 60 W. Ligada 5 h/dia durante 30 dias: LED gasta 10 × 150 = 1,5 kWh; incandescente gasta 9 kWh. A <b>classe energética</b> (A a G) indica a eficiência dos eletrodomésticos.</p>`
      },
      {
        Title: "Componentes eletrónicos",
        Html: `<p><b>Resistência</b> (limita a corrente), <b>díodo</b> e <b>LED</b> (só deixam passar corrente num sentido), <b>interruptor</b>, <b>fusível</b>. O efeito de Joule é o aquecimento de um condutor percorrido por corrente.</p>`
      }
    ],
    Drawings: [Mk("Os três efeitos da corrente elétrica.", Mind("Corrente elétrica", [["Térmico", "aquecedor, ferro, torradeira"], ["Químico", "eletrólise, baterias"], ["Magnético", "eletroíman, motor, campainha"]]))],
    Questions: [
      { Text: "Uma torradeira usa sobretudo o efeito:", Options: ["térmico", "químico", "magnético", "luminoso"], Answer: 0, Explain: "Efeito Joule." },
      { Text: "A tensão da rede em Portugal é de (V):", Answer: "230", Explain: "Corrente alternada, 50 Hz." },
      { Text: "Um LED de 10 W ligado 150 h gasta quantos kWh?", Answer: ["1,5", "1.5"], Explain: "0,01 kW × 150 h." },
      { Text: "As pilhas fornecem corrente:", Options: ["contínua", "alternada", "trifásica", "nenhuma"], Answer: 0, Explain: "Sentido constante." },
      { Text: "Um eletroíman funciona graças ao efeito:", Options: ["magnético", "térmico", "químico", "sonoro"], Answer: 0, Explain: "Corrente cria campo magnético." }
    ]
  },
  {
    Id: "estrutura-atomica",
    Title: "Estrutura atómica e isótopos",
    Summary: [
      "O átomo tem um <b>núcleo</b> (protões + e neutrões) e uma <b>nuvem eletrónica</b> (eletrões −).",
      "<b>Número atómico (Z)</b> = n.º de protões. <b>Número de massa (A)</b> = protões + neutrões.",
      "<b>Isótopos</b>: átomos do mesmo elemento (mesmo Z) com diferente número de neutrões (A diferente). Ex.: carbono-12 e carbono-14.",
      "Distribuição eletrónica (até Z = 20): 2 eletrões no 1.º nível, até 8 no 2.º, até 8 no 3.º. Os eletrões do último nível são os de <b>valência</b>."
    ],
    Sections: [
      {
        Title: "Exemplos de distribuição eletrónica",
        Html: `<table><tr><th>Elemento</th><th>Z</th><th>Distribuição</th><th>Valência</th></tr>
        <tr><td>Oxigénio (O)</td><td>8</td><td>2 · 6</td><td>6</td></tr>
        <tr><td>Sódio (Na)</td><td>11</td><td>2 · 8 · 1</td><td>1</td></tr>
        <tr><td>Cloro (Cl)</td><td>17</td><td>2 · 8 · 7</td><td>7</td></tr>
        <tr><td>Cálcio (Ca)</td><td>20</td><td>2 · 8 · 8 · 2</td><td>2</td></tr></table>`
      },
      {
        Title: "Iões",
        Html: `<p>Um átomo que <b>perde</b> eletrões fica com carga positiva (<b>catião</b>, ex.: Na⁺, Ca²⁺). Um que <b>ganha</b> eletrões fica negativo (<b>anião</b>, ex.: Cl⁻, O²⁻). Os átomos tendem a ficar com 8 eletrões de valência (regra do octeto).</p>`
      }
    ],
    Drawings: [Mk("Partículas do átomo.", Table(["Partícula", "Carga", "Onde está"], [["Protão", "positiva (+)", "núcleo"], ["Neutrão", "sem carga", "núcleo"], ["Eletrão", "negativa (−)", "nuvem eletrónica"]], [120, 120, 140]))],
    Questions: [
      { Text: "Z indica o número de:", Options: ["protões", "neutrões", "nucleões", "moléculas"], Answer: 0, Explain: "Número atómico." },
      { Text: "Isótopos têm o mesmo número de:", Options: ["protões", "neutrões", "massa", "camadas sempre diferentes"], Answer: 0, Explain: "Mesmo elemento, A diferente." },
      { Text: "Distribuição eletrónica do cloro (Z = 17):", Options: ["2 · 8 · 7", "2 · 7 · 8", "8 · 8 · 1", "2 · 15"], Answer: 0, Explain: "2 + 8 + 7 = 17." },
      { Text: "O cálcio (2 · 8 · 8 · 2) tem quantos eletrões de valência?", Answer: "2", Explain: "Último nível." },
      { Text: "O ião Cl⁻ formou-se porque o átomo:", Options: ["ganhou 1 eletrão", "perdeu 1 eletrão", "ganhou 1 protão", "perdeu 1 neutrão"], Answer: 0, Explain: "Fica com carga negativa." }
    ]
  },
  {
    Id: "propriedades-tp",
    Title: "Propriedades dos materiais e Tabela Periódica",
    Summary: [
      "A Tabela Periódica organiza os elementos por <b>número atómico crescente</b> em <b>18 grupos</b> (colunas) e <b>7 períodos</b> (linhas).",
      "O <b>período</b> indica o número de níveis de energia ocupados; o <b>grupo</b> relaciona-se com os eletrões de valência.",
      "<b>Metais</b>: brilho, bons condutores, maleáveis, sólidos (exceto o mercúrio). <b>Não metais</b>: maus condutores, quebradiços quando sólidos.",
      "Os metais alcalinos (grupo 1) reagem violentamente com água formando soluções básicas (hidróxidos)."
    ],
    Sections: [
      {
        Title: "Famílias importantes",
        Html: `<ul><li><b>Grupo 1 – Metais alcalinos</b> (Li, Na, K): 1 eletrão de valência; muito reativos; guardam-se em petróleo.</li>
        <li><b>Grupo 2 – Metais alcalinoterrosos</b> (Mg, Ca): 2 eletrões de valência.</li>
        <li><b>Grupo 17 – Halogéneos</b> (F, Cl, Br, I): 7 eletrões de valência; formam aniões −1.</li>
        <li><b>Grupo 18 – Gases nobres</b> (He, Ne, Ar): muito estáveis, quase não reagem.</li></ul>
        <p>A reatividade dos metais alcalinos <b>aumenta</b> ao descer no grupo; a dos halogéneos <b>diminui</b>.</p>`
      }
    ],
    Drawings: [Mk("Metais e não metais.", Compare("Metais", ["brilho metálico", "bons condutores de calor e eletricidade", "maleáveis e dúcteis", "formam catiões"], "Não metais", ["sem brilho", "maus condutores (exceto grafite)", "quebradiços", "formam aniões"]))],
    Questions: [
      { Text: "Quantos grupos tem a Tabela Periódica?", Answer: "18", Explain: "Colunas." },
      { Text: "Um elemento com distribuição 2 · 8 · 1 está no período:", Options: ["1", "2", "3", "11"], Answer: 2, Explain: "Ocupa 3 níveis." },
      { Text: "Os gases nobres são:", Options: ["muito reativos", "muito estáveis", "metais", "líquidos"], Answer: 1, Explain: "Última camada completa." },
      { Text: "Qual é o único metal líquido à temperatura ambiente?", Answer: ["mercúrio", "Hg"], Explain: "Hg." },
      { Text: "Metal alcalino + água origina uma solução:", Options: ["ácida", "básica", "neutra", "salina sempre"], Answer: 1, Explain: "Forma-se um hidróxido." }
    ]
  },
  {
    Id: "ligacoes",
    Title: "Ligação química e substâncias",
    Summary: [
      "<b>Ligação covalente</b>: partilha de pares de eletrões entre não metais. Pode ser simples (H₂), dupla (O₂) ou tripla (N₂).",
      "<b>Ligação iónica</b>: atração entre iões de carga oposta (metal + não metal) numa rede cristalina (NaCl).",
      "<b>Ligação metálica</b>: catiões num «mar» de eletrões livres — explica a condutividade dos metais.",
      "Hidrocarbonetos (C e H): <b>alcanos</b> (só ligações simples, ex.: metano CH₄) e <b>alcenos</b> (com ligação dupla, ex.: eteno C₂H₄)."
    ],
    Sections: [
      {
        Title: "Substâncias moleculares e covalentes",
        Html: `<p>Substâncias <b>moleculares</b> (H₂O, CO₂, O₂) são formadas por moléculas e têm geralmente pontos de fusão baixos. Substâncias <b>covalentes</b> de rede (diamante, grafite) formam redes gigantes: o diamante é muito duro, a grafite conduz a corrente.</p>`
      },
      {
        Title: "Escrever fórmulas de compostos iónicos",
        Html: `<p>A carga total tem de ser zero: Na⁺ e Cl⁻ → NaCl; Ca²⁺ e Cl⁻ → CaCl₂; Mg²⁺ e O²⁻ → MgO.</p>`
      }
    ],
    Drawings: [Mk("Tipos de ligação química.", Table(["Ligação", "Entre", "Exemplo"], [["Covalente", "não metais (partilha)", "H₂O, O₂, CH₄"], ["Iónica", "metal + não metal (iões)", "NaCl, CaCl₂"], ["Metálica", "átomos de metais", "cobre, ferro"]], [100, 160, 120]))],
    Questions: [
      { Text: "Na molécula de N₂ a ligação é:", Options: ["simples", "dupla", "tripla", "iónica"], Answer: 2, Explain: "Três pares partilhados." },
      { Text: "Fórmula do composto formado por Ca²⁺ e Cl⁻:", Options: ["CaCl", "CaCl₂", "Ca₂Cl", "Ca₂Cl₃"], Answer: 1, Explain: "Um Ca²⁺ para dois Cl⁻." },
      { Text: "O metano (CH₄) é um:", Options: ["alcano", "alceno", "sal", "metal"], Answer: 0, Explain: "Só ligações simples." },
      { Text: "A boa condutividade dos metais explica-se pelos:", Options: ["eletrões livres", "neutrões", "iões negativos", "protões móveis"], Answer: 0, Explain: "Mar de eletrões." },
      { Text: "Qual é uma substância covalente de rede?", Options: ["Diamante", "Água", "Oxigénio", "Sal de cozinha"], Answer: 0, Explain: "Rede gigante de carbono." }
    ]
  }
]
