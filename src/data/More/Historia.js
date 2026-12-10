export default [
  {
    Id: "uniao-europeia",
    Title: "A construção da União Europeia",
    Summary: [
      "<b>1951</b>: CECA (carvão e aço). <b>1957</b>: Tratado de Roma cria a CEE.",
      "<b>1986</b>: Portugal e Espanha aderem à CEE. <b>1992</b>: Tratado de Maastricht cria a União Europeia.",
      "<b>2002</b>: circulam as notas e moedas do euro. <b>2020</b>: o Reino Unido sai da UE (Brexit)."
    ],
    Sections: [{
      Title: "Porquê a integração europeia?",
      Html: `<p>Depois da Segunda Guerra Mundial, a cooperação económica procurou evitar novas guerras e reconstruir a Europa. A UE tem livre circulação de pessoas, bens, serviços e capitais, e instituições como o Parlamento Europeu, a Comissão Europeia e o Conselho.</p>`
    }],
    Questions: [
      { Text: "Em que ano Portugal aderiu à CEE?", Answer: "1986", Explain: "1 de janeiro de 1986." },
      { Text: "O Tratado de Roma (1957) criou a:", Options: ["CEE", "ONU", "NATO", "URSS"], Answer: 0, Explain: "Comunidade Económica Europeia." },
      { Text: "O Tratado que criou a União Europeia foi o de:", Options: ["Versalhes", "Maastricht", "Viena", "Tordesilhas"], Answer: 1, Explain: "Entrou em vigor em 1993." },
      { Text: "As notas e moedas de euro entraram em circulação em:", Answer: "2002", Explain: "1 de janeiro de 2002." },
      { Text: "O Brexit foi a saída da UE do:", Options: ["Reino Unido", "França", "Itália", "Polónia"], Answer: 0, Explain: "Concluída em 2020." }
    ]
  },
  {
    Id: "sociedade",
    Title: "Sociedade e cultura no século XX",
    Summary: [
      "Surgem os <b>meios de comunicação de massas</b>: rádio, cinema, televisão, imprensa.",
      "Sociedade de consumo e urbanização; automóvel e eletrodomésticos.",
      "Os movimentos de mulheres conquistam o direito de voto: Reino Unido (1918/1928), Portugal (restrito em 1931 e sem restrições em 1974)."
    ],
    Sections: [{
      Title: "Cultura e vanguardas",
      Html: `<p>No início do século XX surgem correntes artísticas de rutura (cubismo, surrealismo, futurismo) e novos géneros (jazz, cinema sonoro). Após 1945, a cultura de massas e a juventude ganham protagonismo.</p>`
    }],
    Questions: [
      { Text: "Qual é um meio de comunicação de massas?", Options: ["Rádio", "Carta manuscrita", "Mensagem de garrafa", "Conversa privada"], Answer: 0, Explain: "Chega a muitas pessoas em simultâneo." },
      { Text: "Em Portugal, o voto das mulheres sem restrições foi garantido em:", Options: ["1910", "1931", "1974", "1986"], Answer: 2, Explain: "Após o 25 de Abril." },
      { Text: "O cubismo é uma corrente:", Options: ["artística", "política", "militar", "desportiva"], Answer: 0, Explain: "Ex.: Picasso." },
      { Text: "A sociedade de consumo caracteriza-se por:", Options: ["produção e compra em massa", "ausência de comércio", "economia só agrícola", "isolamento"], Answer: 0, Explain: "Consumo alargado de bens." },
      { Text: "O jazz nasceu nos:", Options: ["EUA", "Japão", "Brasil", "Egito"], Answer: 0, Explain: "Comunidades afro-americanas." }
    ]
  }
]
