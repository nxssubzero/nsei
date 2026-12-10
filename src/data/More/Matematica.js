export default [
  {
    Id: "circunferencia",
    Title: "Circunferência: ângulos e arcos",
    Summary: [
      "<b>Ângulo ao centro</b>: o vértice é o centro; a sua amplitude é igual à do arco compreendido.",
      "<b>Ângulo inscrito</b>: o vértice está na circunferência; mede <b>metade</b> do arco compreendido.",
      "Um ângulo inscrito numa semicircunferência é <b>reto</b> (90°). Ângulos inscritos no mesmo arco são iguais.",
      "A tangente é perpendicular ao raio no ponto de tangência."
    ],
    Sections: [{
      Title: "Calcular amplitudes",
      Html: `<p>Se um arco AB mede 80°, o ângulo ao centro correspondente mede 80° e o ângulo inscrito mede 40°. Se um ângulo inscrito mede 35°, o arco compreendido mede 70°.</p>
      <div class="Box">Um triângulo inscrito com um lado igual ao diâmetro é sempre retângulo.</div>`
    }],
    Questions: [
      { Text: "Um arco mede 80°. Quanto mede o ângulo inscrito correspondente (°)?", Answer: "40", Explain: "Metade do arco." },
      { Text: "Um ângulo inscrito mede 35°. O arco compreendido mede (°):", Answer: "70", Explain: "Dobro do ângulo inscrito." },
      { Text: "Um ângulo inscrito numa semicircunferência mede:", Options: ["45°", "60°", "90°", "180°"], Answer: 2, Explain: "O arco é de 180°." },
      { Text: "Um ângulo ao centro de 110° corresponde a um ângulo inscrito de (°):", Answer: "55", Explain: "110 ÷ 2." },
      { Text: "A tangente a uma circunferência é ___ ao raio no ponto de tangência.", Options: ["paralela", "perpendicular", "igual", "oposta"], Answer: 1, Explain: "Forma 90°." }
    ]
  },
  {
    Id: "probabilidades",
    Title: "Probabilidades",
    Summary: [
      "<b>Regra de Laplace</b>: P = n.º de casos favoráveis / n.º de casos possíveis (casos equiprováveis).",
      "A probabilidade está sempre entre 0 (impossível) e 1 (certo).",
      "Acontecimento contrário: <b>P(não A) = 1 − P(A)</b>. A soma das probabilidades de todos os casos é 1."
    ],
    Sections: [{
      Title: "Exemplos",
      Html: `<p>Num dado de 6 faces, P(número par) = 3/6 = 1/2. Numa caixa com 3 bolas azuis e 2 vermelhas, P(azul) = 3/5 e P(não azul) = 2/5.</p>
      <p>Lançando duas moedas há 4 casos possíveis: CC, CK, KC, KK (C = cara, K = coroa).</p>`
    }],
    Questions: [
      { Text: "Lança-se um dado. P(sair número par) =", Options: ["1/6", "1/3", "1/2", "2/3"], Answer: 2, Explain: "3 casos favoráveis em 6." },
      { Text: "Numa caixa há 3 bolas azuis e 2 vermelhas. P(azul) =", Options: ["2/5", "3/5", "3/2", "1/5"], Answer: 1, Explain: "3 em 5." },
      { Text: "Se P(A) = 0,3, quanto vale P(não A)?", Answer: ["0,7", "0.7"], Explain: "1 − 0,3." },
      { Text: "Quantos casos possíveis há ao lançar duas moedas?", Answer: "4", Explain: "2 × 2." },
      { Text: "A probabilidade de um acontecimento impossível é:", Answer: "0", Explain: "Nunca acontece." }
    ]
  }
]
