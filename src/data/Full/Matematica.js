import { Flow, Table, Compare, Mk } from "../Diagrams.js"

const Box = `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="20" y1="110" x2="380" y2="110" stroke="#334155" stroke-width="2"/>
  ${[2, 4, 6, 8, 10, 12, 14, 16, 18].map((N, I) => `<line x1="${40 + I * 40}" y1="106" x2="${40 + I * 40}" y2="114" stroke="#334155"/><text x="${40 + I * 40}" y="130" font-size="11" text-anchor="middle">${N}</text>`).join("")}
  <line x1="60" y1="60" x2="120" y2="60" stroke="#4f46e5" stroke-width="3"/><line x1="280" y1="60" x2="340" y2="60" stroke="#4f46e5" stroke-width="3"/>
  <line x1="60" y1="45" x2="60" y2="75" stroke="#4f46e5" stroke-width="3"/><line x1="340" y1="45" x2="340" y2="75" stroke="#4f46e5" stroke-width="3"/>
  <rect x="120" y="35" width="160" height="50" fill="rgba(79,70,229,.18)" stroke="#4f46e5" stroke-width="3"/><line x1="200" y1="35" x2="200" y2="85" stroke="#e11d48" stroke-width="3"/>
  <text x="60" y="28" font-size="11" text-anchor="middle">mín 3</text><text x="120" y="28" font-size="11" text-anchor="middle">Q1 = 6</text><text x="200" y="28" font-size="11" text-anchor="middle">Q2 = 10</text><text x="280" y="28" font-size="11" text-anchor="middle">Q3 = 14</text><text x="340" y="28" font-size="11" text-anchor="middle">máx 17</text>
  <text x="200" y="148" font-size="11.5" text-anchor="middle">Amplitude interquartil = Q3 − Q1 = 8</text>
</svg>`

export default [
  {
    Id: "numeros-reais",
    Title: "Números reais",
    Summary: [
      "<b>Números racionais (ℚ)</b>: podem escrever-se como fração; dízima finita ou infinita periódica (0,25; 0,333…).",
      "<b>Números irracionais</b>: dízima infinita <b>não periódica</b> (√2 = 1,4142…, π = 3,1415…).",
      "<b>ℝ = ℚ ∪ irracionais</b>. A cada ponto da reta corresponde um número real.",
      "<b>Raiz cúbica</b>: ∛27 = 3 porque 3³ = 27; ∛(−8) = −2."
    ],
    Sections: [
      {
        Title: "Como saber se é racional",
        Html: `<p>√9 = 3 é racional (9 é quadrado perfeito). √5 é irracional. 0,(3) = 1/3 é racional. π é irracional.</p>
        <div class="Box"><b>Representar √2 na reta:</b> desenha um quadrado de lado 1; a diagonal mede √2 (Pitágoras). Com o compasso, transporta essa medida para a reta a partir de 0.</div>`
      },
      {
        Title: "Comparar e aproximar",
        Html: `<p>Para comparar √10 e 3,2: 3,2² = 10,24 &gt; 10, logo √10 &lt; 3,2. Aproximação de √10 às décimas: 3,1 (3,1² = 9,61 e 3,2² = 10,24).</p>`
      }
    ],
    Drawings: [Mk("Conjuntos de números.", Table(["Conjunto", "Exemplos"], [["Naturais ℕ", "1, 2, 3, …"], ["Inteiros ℤ", "−2, 0, 5"], ["Racionais ℚ", "1/2, −0,75, 0,(3)"], ["Irracionais", "√2, √5, π"], ["Reais ℝ", "todos os anteriores"]], [140, 240]))],
    Questions: [
      { Text: "Qual é irracional?", Options: ["√9", "0,(3)", "√7", "−4/5"], Answer: 2, Explain: "7 não é quadrado perfeito." },
      { Text: "Calcula ∛64.", Answer: "4", Explain: "4³ = 64." },
      { Text: "Calcula ∛(−27).", Answer: "-3", Explain: "(−3)³ = −27." },
      { Text: "Uma dízima infinita não periódica representa um número:", Options: ["irracional", "natural", "inteiro", "racional"], Answer: 0, Explain: "Ex.: π." },
      { Text: "Entre que inteiros consecutivos está √30?", Options: ["4 e 5", "5 e 6", "6 e 7", "29 e 31"], Answer: 1, Explain: "25 < 30 < 36." },
      { Text: "A diagonal de um quadrado de lado 1 mede:", Options: ["1", "2", "√2", "π"], Answer: 2, Explain: "Teorema de Pitágoras." }
    ]
  },
  {
    Id: "estatistica",
    Title: "Estatística: quartis e diagramas de extremos e quartis",
    Summary: [
      "A <b>mediana (Q2)</b> divide os dados ordenados ao meio.",
      "<b>Q1</b> é a mediana da metade inferior; <b>Q3</b> é a mediana da metade superior.",
      "<b>Amplitude interquartil = Q3 − Q1</b> (50% centrais dos dados). Amplitude = máximo − mínimo.",
      "O <b>diagrama de extremos e quartis</b> mostra mínimo, Q1, Q2, Q3 e máximo."
    ],
    Sections: [
      {
        Title: "Passo a passo",
        Html: `<p>Dados: 3, 5, 6, 8, 10, 11, 14, 15, 17 (9 valores, já ordenados).</p>
        <ol><li>Mediana: valor do meio → <b>10</b>.</li><li>Metade inferior: 3, 5, 6, 8 → Q1 = (5 + 6)/2 = <b>5,5</b>.</li><li>Metade superior: 11, 14, 15, 17 → Q3 = (14 + 15)/2 = <b>14,5</b>.</li><li>Amplitude interquartil = 14,5 − 5,5 = <b>9</b>.</li></ol>`
      },
      {
        Title: "Histogramas",
        Html: `<p>Num histograma os dados contínuos agrupam-se em <b>classes</b> (intervalos de igual amplitude, ex.: [150, 160[ cm) e as barras ficam encostadas umas às outras.</p>`
      }
    ],
    Drawings: [Mk("Diagrama de extremos e quartis (exemplo).", Box)],
    Questions: [
      { Text: "Mediana de 2, 4, 7, 9, 12:", Answer: "7", Explain: "Valor central." },
      { Text: "Mediana de 2, 4, 6, 8:", Answer: "5", Explain: "(4 + 6)/2." },
      { Text: "Q1 = 6 e Q3 = 14. Amplitude interquartil:", Answer: "8", Explain: "14 − 6." },
      { Text: "Entre Q1 e Q3 estão cerca de:", Options: ["25% dos dados", "50% dos dados", "75% dos dados", "100% dos dados"], Answer: 1, Explain: "Os 50% centrais." },
      { Text: "Num histograma as barras:", Options: ["ficam encostadas", "ficam separadas", "são circulares", "não têm altura"], Answer: 0, Explain: "Classes contínuas." }
    ]
  },
  {
    Id: "solidos",
    Title: "Áreas e volumes de sólidos",
    Summary: [
      "<b>Prisma e cilindro</b>: V = área da base × altura. Cilindro: <b>V = π r² h</b>.",
      "<b>Pirâmide e cone</b>: V = ⅓ × área da base × altura. Cone: <b>V = ⅓ π r² h</b>.",
      "<b>Esfera</b>: <b>V = 4/3 π r³</b> e área da superfície esférica <b>A = 4 π r²</b>.",
      "Área lateral do cilindro: 2 π r h. 1 dm³ = 1 L."
    ],
    Sections: [
      {
        Title: "Exemplos resolvidos",
        Html: `<p>Cilindro com r = 3 cm e h = 10 cm: V = π × 9 × 10 ≈ <b>282,7 cm³</b>.</p>
        <p>Cone com a mesma base e altura: V = 282,7 ÷ 3 ≈ <b>94,2 cm³</b> (um terço do cilindro).</p>
        <p>Esfera com r = 3 cm: V = 4/3 × π × 27 ≈ <b>113,1 cm³</b>.</p>`
      }
    ],
    Drawings: [Mk("Fórmulas dos volumes.", Table(["Sólido", "Volume"], [["Prisma", "Ab × h"], ["Cilindro", "π r² h"], ["Pirâmide", "⅓ Ab × h"], ["Cone", "⅓ π r² h"], ["Esfera", "4/3 π r³"]], [160, 220]))],
    Questions: [
      { Text: "Volume de um cubo de aresta 4 cm (cm³):", Answer: "64", Explain: "4³." },
      { Text: "Um cone tem ___ do volume do cilindro com a mesma base e altura.", Options: ["metade", "um terço", "o dobro", "o mesmo"], Answer: 1, Explain: "V = ⅓ π r² h." },
      { Text: "A fórmula do volume da esfera é:", Options: ["4 π r²", "4/3 π r³", "π r² h", "2 π r"], Answer: 1, Explain: "4 π r² é a área." },
      { Text: "Pirâmide de base 9 cm² e altura 5 cm. Volume (cm³)?", Answer: "15", Explain: "⅓ × 9 × 5." },
      { Text: "1 dm³ equivale a:", Options: ["1 L", "1 mL", "10 L", "1 m³"], Answer: 0, Explain: "Um litro." }
    ]
  },
  {
    Id: "lugares-geometricos",
    Title: "Lugares geométricos e pontos notáveis do triângulo",
    Summary: [
      "<b>Mediatriz</b> de [AB]: pontos equidistantes de A e de B (reta perpendicular no ponto médio).",
      "<b>Bissetriz</b> de um ângulo: pontos equidistantes dos dois lados do ângulo.",
      "<b>Circunferência</b>: pontos a igual distância do centro; <b>círculo</b> inclui o interior.",
      "Num triângulo: <b>circuncentro</b> (mediatrizes, centro da circunferência circunscrita), <b>incentro</b> (bissetrizes, centro da inscrita), <b>baricentro</b> (medianas) e <b>ortocentro</b> (alturas)."
    ],
    Sections: [
      {
        Title: "Aplicação",
        Html: `<p>Três aldeias querem construir um poço à mesma distância de todas: o local é o <b>circuncentro</b> do triângulo formado pelas aldeias (interseção das mediatrizes).</p>`
      }
    ],
    Drawings: [Mk("Pontos notáveis do triângulo.", Table(["Ponto", "Interseção das", "Propriedade"], [["Circuncentro", "mediatrizes", "equidistante dos vértices"], ["Incentro", "bissetrizes", "equidistante dos lados"], ["Baricentro", "medianas", "centro de massa"], ["Ortocentro", "alturas", "—"]], [110, 110, 160]))],
    Questions: [
      { Text: "O conjunto dos pontos equidistantes de A e B é a:", Options: ["mediatriz", "bissetriz", "mediana", "altura"], Answer: 0, Explain: "Perpendicular no ponto médio." },
      { Text: "O incentro é a interseção das:", Options: ["bissetrizes", "mediatrizes", "alturas", "medianas"], Answer: 0, Explain: "Centro da circunferência inscrita." },
      { Text: "Para ficar à mesma distância de três aldeias usa-se o:", Options: ["circuncentro", "incentro", "baricentro", "ortocentro"], Answer: 0, Explain: "Mediatrizes." },
      { Text: "O baricentro é a interseção das:", Options: ["medianas", "alturas", "bissetrizes", "diagonais"], Answer: 0, Explain: "Centro de massa." },
      { Text: "A bissetriz é o lugar dos pontos equidistantes:", Options: ["dos lados de um ângulo", "de dois pontos", "do centro", "das bases"], Answer: 0, Explain: "Divide o ângulo ao meio." }
    ]
  }
]
