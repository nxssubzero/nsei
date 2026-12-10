export default [
  {
    Id: "mapas",
    Title: "Mapas, escalas e coordenadas",
    Summary: [
      "<b>Escala numérica</b> 1:50 000 → 1 cm no mapa = 50 000 cm = 500 m no terreno.",
      "<b>Latitude</b>: distância ao Equador (0° a 90° N ou S). <b>Longitude</b>: distância ao meridiano de Greenwich (0° a 180° E ou O).",
      "Quanto maior o denominador, menor a escala (menos pormenor)."
    ],
    Sections: [{
      Title: "Calcular distâncias",
      Html: `<p>Num mapa à escala 1:50 000, 4 cm representam 4 × 500 m = <b>2 km</b>. Portugal continental situa-se aproximadamente entre as latitudes 37° N e 42° N e as longitudes 6° O e 9,5° O.</p>`
    }],
    Questions: [
      { Text: "Na escala 1:50 000, 1 cm no mapa corresponde a (m):", Answer: "500", Explain: "50 000 cm = 500 m." },
      { Text: "Na escala 1:50 000, 4 cm no mapa são quantos km?", Answer: "2", Explain: "4 × 500 m = 2000 m." },
      { Text: "O Equador tem latitude:", Options: ["0°", "45°", "90°", "180°"], Answer: 0, Explain: "Divide a Terra em hemisférios." },
      { Text: "O meridiano de referência passa por:", Options: ["Greenwich", "Lisboa", "Paris", "Nova Iorque"], Answer: 0, Explain: "Longitude 0°." },
      { Text: "Qual escala mostra mais pormenor?", Options: ["1:10 000", "1:100 000", "1:1 000 000", "1:5 000 000"], Answer: 0, Explain: "Menor denominador." }
    ]
  },
  {
    Id: "saude",
    Title: "Saúde e desenvolvimento",
    Summary: [
      "<b>Epidemia</b>: surto numa região; <b>pandemia</b>: espalha-se por vários continentes (ex.: COVID-19, 2020).",
      "Indicadores: esperança de vida, mortalidade infantil, médicos por mil habitantes.",
      "Em Portugal, o <b>Serviço Nacional de Saúde</b> (SNS) foi criado em 1979."
    ],
    Sections: [{
      Title: "Desigualdades na saúde",
      Html: `<p>Os países menos desenvolvidos têm menos acesso a água potável, saneamento, vacinas e médicos, por isso têm menor esperança de vida e doenças evitáveis. A cooperação internacional (OMS) apoia programas de vacinação e de combate a epidemias.</p>`
    }],
    Questions: [
      { Text: "Uma doença espalhada por vários continentes é uma:", Options: ["endemia", "epidemia", "pandemia", "alergia"], Answer: 2, Explain: "Ex.: COVID-19." },
      { Text: "O SNS foi criado em:", Options: ["1910", "1974", "1979", "1986"], Answer: 2, Explain: "Serviço Nacional de Saúde." },
      { Text: "A sigla OMS significa Organização Mundial da ___.", Answer: ["saúde", "Saúde"], Explain: "Organização Mundial da Saúde." },
      { Text: "Qual indicador de saúde mede os óbitos de crianças com menos de 1 ano?", Options: ["Mortalidade infantil", "PIB", "IDH", "Natalidade"], Answer: 0, Explain: "Muito sensível ao desenvolvimento." },
      { Text: "O acesso a água potável contribui para:", Options: ["menos doenças", "mais poluição", "mais secas", "menos vacinas"], Answer: 0, Explain: "Previne doenças de origem hídrica." }
    ]
  }
]
