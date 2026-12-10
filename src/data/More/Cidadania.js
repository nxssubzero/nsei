export default [
  {
    Id: "consumo",
    Title: "Consumo responsável e ambiente",
    Summary: [
      "<b>Pegada ecológica</b>: impacto de uma pessoa no ambiente (energia, alimentação, transporte).",
      "<b>Economia circular</b>: reduzir, reutilizar, reparar e reciclar em vez de «produzir, usar e deitar fora».",
      "<b>ODS 12</b>: produção e consumo sustentáveis. Compra o que precisas e verifica rótulos e selos de qualidade."
    ],
    Sections: [{
      Title: "Escolhas diárias",
      Html: `<p>Reduzir o desperdício alimentar, usar transportes públicos ou bicicleta, poupar água e energia e escolher produtos duráveis são atitudes simples que diminuem a pegada ecológica.</p>`
    }],
    Questions: [
      { Text: "A pegada ecológica mede:", Options: ["o impacto no ambiente", "o tamanho do pé", "a velocidade", "a idade"], Answer: 0, Explain: "Recursos usados e resíduos produzidos." },
      { Text: "A economia circular privilegia:", Options: ["reutilizar e reciclar", "deitar fora", "comprar mais", "produzir sem limite"], Answer: 0, Explain: "Prolonga a vida dos produtos." },
      { Text: "O ODS 12 refere-se a:", Options: ["consumo e produção sustentáveis", "fome zero", "igualdade de género", "paz"], Answer: 0, Explain: "Objetivo 12 da Agenda 2030." },
      { Text: "Qual é uma atitude de consumo responsável?", Options: ["Reduzir o desperdício alimentar", "Deixar luzes acesas", "Usar plástico descartável sempre", "Comprar por impulso"], Answer: 0, Explain: "Evita gastos e lixo." },
      { Text: "Os 3 R são: reduzir, reutilizar e ___.", Answer: "reciclar", Explain: "Hierarquia dos resíduos." }
    ]
  },
  {
    Id: "bemestar",
    Title: "Saúde mental e bem-estar",
    Summary: [
      "Os adolescentes devem dormir entre <b>8 e 10 horas</b> por noite.",
      "Stress e ansiedade são reações normais, mas devem ser geridas: exercício, respiração, conversar, hobbies.",
      "Pedir ajuda é um sinal de força. Em Portugal, <b>SNS 24: 808 24 24 24</b>; emergência: 112."
    ],
    Sections: [{
      Title: "Cuida de ti",
      Html: `<p>Mantém rotinas de sono, alimenta-te bem, move-te e limita o tempo de ecrã. Fala com família, amigos, professores ou psicólogo da escola quando algo te preocupar. Respeita o bem-estar dos outros e combate o bullying.</p>`
    }],
    Questions: [
      { Text: "Quantas horas de sono se recomendam a um adolescente?", Options: ["4 a 5", "8 a 10", "12 a 14", "2 a 3"], Answer: 1, Explain: "Necessário para o crescimento e a memória." },
      { Text: "Qual é o número da linha SNS 24?", Options: ["808 24 24 24", "112", "800 21 90 90", "1820"], Answer: 0, Explain: "Aconselhamento de saúde 24 h." },
      { Text: "Pedir ajuda quando nos sentimos mal é:", Options: ["um sinal de força", "uma fraqueza", "proibido", "inútil"], Answer: 0, Explain: "Procura de apoio é saudável." },
      { Text: "Uma boa forma de gerir o stress é:", Options: ["fazer exercício e conversar", "isolar-se", "dormir pouco", "ignorar sempre"], Answer: 0, Explain: "Estratégias saudáveis." },
      { Text: "Em emergência liga ___.", Answer: "112", Explain: "Número europeu." }
    ]
  }
]
