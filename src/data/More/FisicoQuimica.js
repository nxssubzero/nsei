export default [
  {
    Id: "acidos",
    Title: "Ácidos, bases e pH",
    Summary: [
      "Escala de pH de 0 a 14: <b>pH &lt; 7 ácido</b>, <b>pH = 7 neutro</b>, <b>pH &gt; 7 básico</b>.",
      "Indicadores (papel de tornesol, indicador universal) mudam de cor com o pH.",
      "Ácido + base → sal + água (neutralização). Exemplos: HCl (ácido), NaOH (base), vinagre (ácido), sabão (básico)."
    ],
    Sections: [{
      Title: "Exemplos do quotidiano",
      Html: `<table><tr><th>Substância</th><th>pH aproximado</th></tr><tr><td>Sumo de limão</td><td>2</td></tr><tr><td>Água pura</td><td>7</td></tr><tr><td>Bicarbonato de sódio</td><td>9</td></tr><tr><td>Lixívia</td><td>12</td></tr></table>
      <p>HCl + NaOH → NaCl + H₂O é uma reação de neutralização.</p>`
    }],
    Questions: [
      { Text: "Uma solução com pH 3 é:", Options: ["ácida", "neutra", "básica", "salina"], Answer: 0, Explain: "pH &lt; 7." },
      { Text: "A água pura tem pH:", Answer: "7", Explain: "Neutra." },
      { Text: "Uma solução com pH 10 é:", Options: ["ácida", "neutra", "básica", "pura"], Answer: 2, Explain: "pH &gt; 7." },
      { Text: "Ácido + base origina:", Options: ["sal + água", "só água", "só gás", "metal"], Answer: 0, Explain: "Neutralização." },
      { Text: "O vinagre é:", Options: ["ácido", "básico", "neutro", "um sal"], Answer: 0, Explain: "Contém ácido acético." }
    ]
  },
  {
    Id: "energia",
    Title: "Energia cinética e potencial",
    Summary: [
      "<b>Energia cinética: Ec = ½ m v²</b> (J). <b>Energia potencial gravítica: Ep = m g h</b> (J).",
      "Energia mecânica: <b>Em = Ec + Ep</b>; conserva-se se não houver atrito.",
      "<b>Potência: P = E / t</b> (W = J/s)."
    ],
    Sections: [{
      Title: "Exemplos",
      Html: `<p>m = 2 kg, v = 3 m/s → Ec = ½ × 2 × 3² = <b>9 J</b>. m = 2 kg a 5 m de altura (g = 10) → Ep = 2 × 10 × 5 = <b>100 J</b>.</p>
      <p>Numa queda sem atrito, a energia potencial transforma-se em cinética.</p>`
    }],
    Questions: [
      { Text: "Qual é a Ec de um corpo de 2 kg com v = 3 m/s? (J)", Answer: "9", Explain: "½ × 2 × 9." },
      { Text: "Qual é a Ep de 2 kg a 5 m (g = 10)? (J)", Answer: "100", Explain: "2 × 10 × 5." },
      { Text: "A unidade de energia no SI é o:", Options: ["watt", "joule", "newton", "pascal"], Answer: 1, Explain: "Joule (J)." },
      { Text: "600 J de energia em 10 s correspondem a uma potência de (W):", Answer: "60", Explain: "600 ÷ 10." },
      { Text: "Numa queda sem atrito:", Options: ["Ep → Ec", "Ec → Ep", "a energia desaparece", "a massa aumenta"], Answer: 0, Explain: "Conservação da energia mecânica." }
    ]
  }
]
