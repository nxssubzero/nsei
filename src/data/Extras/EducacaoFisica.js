export default {
  aptidao: {
    Sections: [{
      Title: "Plano de treino e hábitos saudáveis",
      Html: `<p>Um plano simples: aquecimento (10 min), parte fundamental (20-30 min), retorno à calma e alongamentos (20-30 s por posição). Bebe água antes, durante e depois. Os jovens devem fazer pelo menos <b>60 minutos de atividade física moderada a intensa por dia</b> (OMS). O <b>IMC</b> = massa (kg) / altura² (m²) é um indicador geral do peso.</p>`
    }],
    Questions: [
      { Text: "Quantos minutos de atividade diária recomenda a OMS aos jovens?", Answer: "60", Explain: "Pelo menos 60 minutos." },
      { Text: "O IMC calcula-se dividindo a massa pela:", Options: ["idade", "altura ao quadrado", "FC máxima", "distância"], Answer: 1, Explain: "kg/m²." },
      { Text: "Um alongamento mantém-se normalmente durante:", Options: ["2 s", "20 a 30 s", "5 min", "1 h"], Answer: 1, Explain: "Tempo mínimo para efeito." },
      { Text: "Deves hidratar-te:", Options: ["apenas depois", "antes, durante e depois do exercício", "nunca", "só com sumos"], Answer: 1, Explain: "Evita desidratação." }
    ]
  },
  jogos: {
    Sections: [{
      Title: "Tempo de jogo e regras",
      Html: `<p>Futebol: 2 partes de 45 minutos. Basquetebol (FIBA): 4 períodos de 10 minutos. Andebol: 2 partes de 30 minutos. Voleibol: melhor de 5 sets (os 4 primeiros a 25, o 5.º a 15), com 2 pontos de diferença. O árbitro garante o cumprimento das regras: aceitar as decisões é parte do fair play.</p>`
    }],
    Questions: [
      { Text: "Um jogo de futebol tem duas partes de (min):", Answer: "45", Explain: "90 minutos no total." },
      { Text: "O 5.º set de voleibol joga-se até:", Options: ["15", "21", "25", "30"], Answer: 0, Explain: "Set decisivo curto." },
      { Text: "O basquetebol FIBA tem:", Options: ["2 períodos de 20 min", "4 períodos de 10 min", "3 períodos de 15 min", "1 período de 60 min"], Answer: 1, Explain: "Quatro quartos de 10 minutos." },
      { Text: "Perante uma decisão do árbitro, deves:", Options: ["protestar", "aceitar com respeito", "abandonar o jogo", "agredir"], Answer: 1, Explain: "Fair play." }
    ]
  }
}
