export default {
  movimentos: {
    Sections: [{
      Title: "Gráficos e travagens",
      Html: `<p>Num gráfico <b>posição-tempo</b>, uma reta inclinada indica MRU. Num gráfico <b>velocidade-tempo</b>, uma reta horizontal é MRU e uma reta inclinada é movimento uniformemente variado.</p>
      <p>Um carro a 20 m/s trava e pára em 5 s: a = (0 − 20)/5 = <b>−4 m/s²</b> (aceleração negativa: o movimento é retardado). Distância num MRU: d = v × t; a 20 m/s durante 10 s são 200 m.</p>
      <div class="Box">Distância de paragem = distância de reação + distância de travagem. Aumenta com a velocidade e com piso molhado.</div>`
    }],
    Questions: [
      { Text: "Num gráfico posição-tempo, uma reta inclinada representa:", Options: ["repouso", "MRU", "aceleração crescente", "queda livre"], Answer: 1, Explain: "Velocidade constante." },
      { Text: "72 km/h correspondem a quantos m/s?", Answer: "20", Explain: "72 ÷ 3,6." },
      { Text: "Um carro a 20 m/s durante 10 s percorre quantos metros?", Answer: "200", Explain: "d = v × t." },
      { Text: "Um carro passa de 20 m/s a 0 em 5 s. A aceleração (m/s²) é:", Answer: "-4", Explain: "(0 − 20)/5." }
    ]
  },
  forcas: {
    Sections: [{
      Title: "As três leis de Newton e o atrito",
      Html: `<ol><li><b>Inércia</b>: sem força resultante, um corpo mantém-se em repouso ou em MRU. (Cinto de segurança.)</li>
      <li><b>F = m·a</b>: a aceleração é proporcional à força.</li>
      <li><b>Ação-reação</b>: forças iguais e opostas em corpos diferentes.</li></ol>
      <p>O <b>atrito</b> opõe-se ao movimento relativo de superfícies em contacto; a resistência do ar também. Segundo Arquimedes, a impulsão é igual ao peso do fluido deslocado.</p>`
    }],
    Questions: [
      { Text: "A 1.ª lei de Newton diz que, sem força resultante, um corpo:", Options: ["pára", "mantém o seu estado de repouso ou MRU", "acelera sempre", "cai"], Answer: 1, Explain: "Princípio da inércia." },
      { Text: "O peso de um corpo de 10 kg (g = 10 N/kg) é (N):", Answer: "100", Explain: "10 × 10." },
      { Text: "Uma força de 500 N atua sobre 0,5 m². A pressão (Pa) é:", Answer: "1000", Explain: "500 ÷ 0,5." },
      { Text: "Segundo Arquimedes, a impulsão é igual:", Options: ["ao peso do corpo", "ao peso do fluido deslocado", "à pressão atmosférica", "à massa volúmica"], Answer: 1, Explain: "Lei de Arquimedes." },
      { Text: "O atrito:", Options: ["favorece sempre o movimento", "opõe-se ao movimento", "desaparece em superfícies ásperas", "só existe no ar"], Answer: 1, Explain: "Força oposta ao deslizamento." }
    ]
  },
  eletricidade: {
    Sections: [{
      Title: "Associação de resistências e segurança",
      Html: `<p>Em <b>série</b>: R<sub>total</sub> = R₁ + R₂ (2 Ω + 3 Ω = 5 Ω); a corrente é igual em todas. Em <b>paralelo</b>: a tensão é igual e R<sub>total</sub> diminui.</p>
      <p>Um <b>fusível</b> ou disjuntor interrompe o circuito em caso de sobrecarga ou curto-circuito. Bons condutores: cobre, alumínio; isoladores: plástico, borracha.</p>`
    }],
    Questions: [
      { Text: "Duas resistências de 2 Ω e 3 Ω em série dão (Ω):", Answer: "5", Explain: "Soma das resistências." },
      { Text: "Em paralelo, é igual em todos os ramos:", Options: ["a corrente", "a tensão", "a resistência", "a potência"], Answer: 1, Explain: "Todos ligados aos mesmos pontos." },
      { Text: "Um aparelho de 1000 W funciona 2 h. A energia (kWh) é:", Answer: "2", Explain: "1 kW × 2 h." },
      { Text: "Qual é bom condutor elétrico?", Options: ["Borracha", "Plástico", "Cobre", "Madeira seca"], Answer: 2, Explain: "Metal." },
      { Text: "O fusível serve para:", Options: ["aumentar a tensão", "proteger o circuito de sobrecargas", "guardar energia", "medir a corrente"], Answer: 1, Explain: "Funde e abre o circuito." }
    ]
  },
  quimica: {
    Sections: [{
      Title: "Famílias da Tabela Periódica",
      Html: `<ul><li><b>Grupo 1</b> – metais alcalinos (Li, Na, K): muito reativos, 1 eletrão de valência.</li>
      <li><b>Grupo 17</b> – halogéneos (F, Cl, Br): 7 eletrões de valência.</li>
      <li><b>Grupo 18</b> – gases nobres (He, Ne, Ar): muito pouco reativos (camada completa).</li></ul>
      <p>Um átomo que perde eletrões forma um <b>catião</b> (Na → Na⁺); se ganha, forma um <b>anião</b> (Cl → Cl⁻).</p>`
    }],
    Questions: [
      { Text: "Os gases nobres pertencem ao grupo:", Answer: "18", Explain: "Último grupo da tabela." },
      { Text: "Os metais alcalinos pertencem ao grupo:", Options: ["1", "2", "17", "18"], Answer: 0, Explain: "Li, Na, K…" },
      { Text: "Um átomo com A = 23 e Z = 11 tem quantos neutrões?", Answer: "12", Explain: "23 − 11." },
      { Text: "O ião Na⁺ forma-se quando o sódio:", Options: ["ganha um eletrão", "perde um eletrão", "ganha um protão", "perde um neutrão"], Answer: 1, Explain: "Fica com mais protões que eletrões." },
      { Text: "Numa combustão é sempre necessário:", Options: ["azoto", "oxigénio", "hélio", "sal"], Answer: 1, Explain: "O comburente." }
    ]
  }
}
