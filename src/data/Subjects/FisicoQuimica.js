export default {
  Id: "fisico-quimica",
  Name: "Físico-Química",
  Icon: "⚗️",
  Color: "#f97316",
  Intro: "Movimentos, forças, eletricidade e a estrutura da matéria.",
  Chapters: [
    {
      Id: "movimentos",
      Title: "Movimentos: velocidade e aceleração",
      Summary: [
        "<b>Velocidade média = distância percorrida / tempo</b> (m/s ou km/h; 1 m/s = 3,6 km/h).",
        "<b>Aceleração média = variação da velocidade / tempo</b> (m/s²).",
        "Movimento retilíneo uniforme (MRU): velocidade constante, aceleração nula.",
        "Movimento uniformemente acelerado: a velocidade aumenta de forma constante com o tempo."
      ],
      Sections: [
        {
          Title: "Exemplos de cálculo",
          Html: `<p>Um carro percorre 120 km em 2 h: v = 120/2 = <b>60 km/h</b>.</p>
          <p>Um ciclista passa de 0 a 20 m/s em 4 s: a = 20/4 = <b>5 m/s²</b>.</p>
          <p>Num gráfico posição-tempo de um MRU obtém-se uma reta; num gráfico velocidade-tempo a área sob a reta é a distância percorrida.</p>`
        }
      ],
      Questions: [
        { Text: "Um carro percorre 120 km em 2 h. A velocidade média é:", Options: ["30 km/h", "60 km/h", "120 km/h", "240 km/h"], Answer: 1, Explain: "120 ÷ 2 = 60." },
        { Text: "Uma bola passa de 0 a 20 m/s em 4 s. Qual é a aceleração (m/s²)?", Answer: "5", Explain: "20 ÷ 4 = 5." },
        { Text: "Percorrem-se 100 m em 20 s. Qual é a velocidade média (m/s)?", Answer: "5", Explain: "100 ÷ 20 = 5." },
        { Text: "No MRU a aceleração é:", Options: ["positiva", "negativa", "nula", "infinita"], Answer: 2, Explain: "A velocidade é constante." },
        { Text: "36 km/h equivalem a:", Options: ["10 m/s", "36 m/s", "100 m/s", "3,6 m/s"], Answer: 0, Explain: "36 ÷ 3,6 = 10." }
      ]
    },
    {
      Id: "forcas",
      Title: "Forças e fluidos",
      Summary: [
        "<b>2.ª Lei de Newton: F = m × a</b> (força em newton, massa em kg).",
        "<b>3.ª Lei</b> (ação-reação): as forças aparecem sempre aos pares, em corpos diferentes, com a mesma intensidade e sentidos opostos.",
        "<b>Peso: P = m × g</b> (g ≈ 10 N/kg, ou 9,8 N/kg à superfície da Terra).",
        "<b>Pressão: p = F / A</b> (pascal, Pa). Impulsão: força vertical, de baixo para cima, exercida por um fluido (Lei de Arquimedes)."
      ],
      Sections: [
        {
          Title: "Newton em ação",
          Html: `<p>Um corpo de 2 kg com aceleração de 3 m/s² sofre uma força resultante de 2 × 3 = <b>6 N</b>. Um corpo de 5 kg pesa 5 × 10 = <b>50 N</b> (a massa não varia, o peso depende do planeta).</p>`
        },
        {
          Title: "Pressão e impulsão",
          Html: `<p>Uma força de 100 N sobre 2 m² produz p = 100 / 2 = 50 Pa. Um corpo flutua quando o peso é igual à impulsão, o que acontece se a sua massa volúmica for menor do que a do fluido.</p>`
        }
      ],
      Questions: [
        { Text: "Qual é a força resultante num corpo de 2 kg com aceleração de 3 m/s²? (N)", Answer: "6", Explain: "F = 2 × 3." },
        { Text: "Qual é o peso de um corpo de 5 kg (g = 10 N/kg)? (N)", Answer: "50", Explain: "P = 5 × 10." },
        { Text: "Uma força de 100 N atua sobre 2 m². A pressão é:", Options: ["25 Pa", "50 Pa", "200 Pa", "98 Pa"], Answer: 1, Explain: "p = F/A." },
        { Text: "Um objeto flutua num líquido quando:", Options: ["é mais denso", "tem massa volúmica menor que a do líquido", "é muito grande", "está frio"], Answer: 1, Explain: "A impulsão equilibra o peso." },
        { Text: "O par ação-reação:", Options: ["atua no mesmo corpo", "atua em corpos diferentes", "tem intensidades diferentes", "anula-se sempre"], Answer: 1, Explain: "Atuam em corpos diferentes, por isso não se anulam." }
      ]
    },
    {
      Id: "eletricidade",
      Title: "Eletricidade",
      Figure: "Circuito",
      Summary: [
        "Corrente elétrica (I, ampere) mede-se com um <b>amperímetro em série</b>; tensão (U, volt) com um <b>voltímetro em paralelo</b>.",
        "<b>Lei de Ohm: U = R × I</b> (R em ohm, Ω).",
        "<b>Potência: P = U × I</b> (watt). <b>Energia: E = P × t</b> (kWh, quando P em kW e t em h).",
        "Em série a corrente é igual em todos os recetores; em paralelo a tensão é igual."
      ],
      Sections: [
        {
          Title: "Cálculos",
          Html: `<p>U = 12 V e R = 4 Ω → I = 12/4 = <b>3 A</b>. Um aparelho de 230 V e 2 A tem P = 460 W. Se funcionar 3 h com 2 kW gasta 6 kWh e, a 0,20 € por kWh, custa 1,20 €.</p>`
        }
      ],
      Questions: [
        { Text: "U = 12 V e R = 4 Ω. Qual é a corrente (A)?", Answer: "3", Explain: "I = U/R." },
        { Text: "Um aparelho de 230 V atravessado por 2 A tem potência:", Options: ["115 W", "232 W", "460 W", "920 W"], Answer: 2, Explain: "P = U × I." },
        { Text: "Um aparelho de 2 kW funciona 3 h. Qual é a energia (kWh)?", Answer: "6", Explain: "E = 2 × 3." },
        { Text: "O amperímetro liga-se:", Options: ["em série", "em paralelo", "à terra", "indiferentemente"], Answer: 0, Explain: "Tem de ser atravessado pela corrente a medir." },
        { Text: "A unidade de resistência elétrica é:", Options: ["volt", "ohm", "watt", "ampere"], Answer: 1, Explain: "Ohm (Ω)." }
      ]
    },
    {
      Id: "quimica",
      Title: "Átomos, ligações e reações químicas",
      Summary: [
        "Átomo: Z = nº de protões (= nº de eletrões, se neutro); A = protões + neutrões.",
        "Tabela Periódica: 18 grupos e 7 períodos; os elementos do mesmo grupo têm propriedades semelhantes e igual nº de eletrões de valência.",
        "Ligação <b>iónica</b> (metal + não metal, transferência de eletrões), <b>covalente</b> (não metais, partilha) e <b>metálica</b>.",
        "<b>Lei de Lavoisier</b>: a massa total mantém-se numa reação; as equações têm de estar acertadas."
      ],
      Sections: [
        {
          Title: "Exemplos",
          Html: `<p>NaCl é iónico (Na transfere um eletrão ao Cl). H₂O é covalente. Os elementos do grupo 17 têm 7 eletrões de valência e tendem a captar um eletrão.</p>
          <div class="Box">2 H₂ + O₂ → 2 H₂O (equação acertada: 4 H e 2 O de cada lado)</div>`
        }
      ],
      Questions: [
        { Text: "Um átomo com Z = 8 e A = 16 tem quantos neutrões?", Answer: "8", Explain: "A − Z = 16 − 8." },
        { Text: "Os elementos do grupo 17 têm quantos eletrões de valência?", Options: ["1", "5", "7", "8"], Answer: 2, Explain: "Grupos 13 a 18: nº de valência = grupo − 10." },
        { Text: "O cloreto de sódio (NaCl) é um composto:", Options: ["covalente", "iónico", "metálico", "molecular"], Answer: 1, Explain: "Metal + não metal." },
        { Text: "A água (H₂O) forma-se por ligação:", Options: ["iónica", "metálica", "covalente", "nuclear"], Answer: 2, Explain: "Partilha de eletrões entre não metais." },
        { Text: "Que coeficiente falta? ___ H₂ + O₂ → 2 H₂O", Answer: "2", Explain: "É preciso 4 H de cada lado." }
      ]
    }
  ]
}
