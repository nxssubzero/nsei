export default [
  {
    Id: "atletismo",
    Title: "Atletismo e ginástica",
    Summary: [
      "Corridas: velocidade (100 m), meio-fundo (800 m), estafetas (4×100 m).",
      "Saltos: comprimento, altura (técnica <b>Fosbury flop</b>) e triplo. Lançamentos: peso, disco, dardo.",
      "Ginástica: rolamentos, ponte, apoio facial invertido; importa a postura e a segurança."
    ],
    Sections: [{
      Title: "Técnica e segurança",
      Html: `<p>Na estafeta o testemunho passa dentro da zona de transmissão. No salto em altura, a barra é transposta de costas. Em ginástica, usa-se sempre colchões e ajuda do colega nos exercícios mais difíceis.</p>`
    }],
    Questions: [
      { Text: "A técnica moderna do salto em altura chama-se:", Options: ["Fosbury flop", "Tesoura", "Rolamento", "Livre"], Answer: 0, Explain: "Salto de costas sobre a fasquia." },
      { Text: "Numa estafeta de 4×100 m, quantos atletas correm por equipa?", Answer: "4", Explain: "Cada um corre 100 m." },
      { Text: "O peso, o disco e o dardo são:", Options: ["lançamentos", "saltos", "corridas", "marchas"], Answer: 0, Explain: "Provas de lançamento." },
      { Text: "O testemunho passa-se:", Options: ["na zona de transmissão", "em qualquer ponto", "fora da pista", "no fim da prova"], Answer: 0, Explain: "Regra da estafeta." },
      { Text: "Em ginástica é importante usar:", Options: ["colchões", "sapatos de salto", "água quente", "nada"], Answer: 0, Explain: "Prevenção de lesões." }
    ]
  },
  {
    Id: "socorros",
    Title: "Primeiros socorros",
    Summary: [
      "Em emergência, liga <b>112</b>. Protege-te a ti, avalia a vítima e pede ajuda.",
      "Vítima inconsciente que respira: <b>posição lateral de segurança (PLS)</b>.",
      "Se não respira: <b>suporte básico de vida</b>, com 30 compressões e 2 insuflações; utilizar o DAE (desfibrilhador) se existir."
    ],
    Sections: [{
      Title: "Situações frequentes",
      Html: `<ul><li><b>Queimadura</b>: água fria corrente durante 10-20 minutos; não rebentar bolhas.</li><li><b>Hemorragia</b>: compressão direta com um pano limpo.</li><li><b>Entorse</b>: repouso, gelo, compressão e elevação.</li></ul>`
    }],
    Questions: [
      { Text: "Qual é o número europeu de emergência?", Answer: "112", Explain: "Gratuito e permanente." },
      { Text: "Quantas compressões se fazem antes das 2 insuflações no SBV?", Answer: "30", Explain: "Sequência 30:2." },
      { Text: "Numa queimadura deves usar:", Options: ["água fria corrente", "manteiga", "pasta de dentes", "gelo direto sempre"], Answer: 0, Explain: "Arrefece a lesão." },
      { Text: "A PLS usa-se numa vítima:", Options: ["inconsciente que respira", "consciente e a falar", "que não respira", "com entorse"], Answer: 0, Explain: "Evita sufoco." },
      { Text: "DAE significa:", Options: ["Desfibrilhador Automático Externo", "Doença Aguda Exterior", "Defesa Ativa de Emergência", "Dose Anual Escolar"], Answer: 0, Explain: "Aparelho que ajuda a reanimar." }
    ]
  }
]
