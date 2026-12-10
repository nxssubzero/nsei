export default {
  Id: "educacao-fisica",
  Name: "Educação Física",
  Icon: "🏃",
  Color: "#dc2626",
  Intro: "Aptidão física, saúde e regras dos jogos desportivos coletivos.",
  Chapters: [
    {
      Id: "aptidao",
      Title: "Aptidão física e saúde",
      Summary: [
        "Capacidades condicionais: <b>força, resistência, velocidade e flexibilidade</b>. Coordenativas: equilíbrio, agilidade, coordenação.",
        "Frequência cardíaca máxima estimada: <b>220 − idade</b>.",
        "Aquecimento prepara o corpo e previne lesões; no fim, faz-se retorno à calma e alongamentos.",
        "Hidratação, sono e alimentação equilibrada completam o estilo de vida saudável. A bateria FITescola avalia a aptidão (PACER, flexões, abdominais, flexibilidade)."
      ],
      Sections: [
        {
          Title: "Exemplo",
          Html: `<p>Um aluno de 15 anos tem FC máxima estimada de 220 − 15 = 205 bpm. Para trabalho de resistência aeróbia treina-se entre 60% e 80% desse valor.</p>`
        }
      ],
      Questions: [
        { Text: "A frequência cardíaca máxima estimada para 15 anos é (bpm):", Answer: "205", Explain: "220 − 15." },
        { Text: "Qual NÃO é capacidade condicional?", Options: ["Força", "Resistência", "Equilíbrio", "Velocidade"], Answer: 2, Explain: "Equilíbrio é coordenativa." },
        { Text: "O aquecimento serve para:", Options: ["cansar o corpo", "prevenir lesões e preparar o organismo", "substituir o treino", "diminuir a hidratação"], Answer: 1, Explain: "Aumenta a temperatura e ativa músculos." },
        { Text: "A flexibilidade melhora com:", Options: ["alongamentos regulares", "dormir pouco", "jejum", "sedentarismo"], Answer: 0, Explain: "Treino específico." },
        { Text: "O PACER avalia sobretudo:", Options: ["força", "resistência aeróbia", "flexibilidade", "equilíbrio"], Answer: 1, Explain: "Corrida de vaivém." }
      ]
    },
    {
      Id: "jogos",
      Title: "Jogos desportivos coletivos",
      Summary: [
        "<b>Voleibol</b>: 6 jogadores por equipa, máximo de 3 toques, sets até 25 pontos (5.º set até 15).",
        "<b>Basquetebol</b>: 5 jogadores; cesto vale 2 ou 3 pontos; não se pode caminhar com a bola sem driblar.",
        "<b>Andebol</b>: 7 jogadores (6 + guarda-redes); proíbe-se andar mais de 3 passos com a bola.",
        "<b>Futebol</b>: 11 jogadores; fora-de-jogo; espírito desportivo (fair play)."
      ],
      Sections: [
        {
          Title: "Princípios táticos",
          Html: `<p>Em ataque: criar espaço, desmarcação, passe. Em defesa: marcar, cobrir, recuperar a bola. Respeitar regras, colegas e árbitros é parte da avaliação.</p>`
        }
      ],
      Questions: [
        { Text: "Quantos jogadores tem em campo uma equipa de basquetebol?", Answer: "5", Explain: "Cinco." },
        { Text: "No voleibol, uma equipa pode dar no máximo quantos toques?", Options: ["2", "3", "4", "5"], Answer: 1, Explain: "Máximo de três." },
        { Text: "Num jogo de andebol, em campo estão:", Options: ["5", "6", "7", "11"], Answer: 2, Explain: "6 + guarda-redes." },
        { Text: "Fair play significa:", Options: ["ganhar a todo o custo", "jogo limpo e respeito", "jogar sozinho", "contestar o árbitro"], Answer: 1, Explain: "Espírito desportivo." },
        { Text: "O tiro de longe no basquetebol vale:", Options: ["1", "2", "3", "4"], Answer: 2, Explain: "Triplo." }
      ]
    }
  ]
}
