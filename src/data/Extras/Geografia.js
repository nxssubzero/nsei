export default {
  riscos: {
    Sections: [{
      Title: "Sismos, vulcões e tsunamis",
      Html: `<p>A <b>magnitude</b> de um sismo mede-se pela escala de Richter (energia libertada); a <b>intensidade</b> pela escala de Mercalli (efeitos). Um <b>tsunami</b> forma-se quando um sismo ou erupção ocorre no fundo do mar. Os Açores são uma região vulcânica e sísmica por se situarem na junção de três placas.</p>
      <p>Medidas: construção antissísmica, planos de emergência, sistemas de alerta e educação da população.</p>`
    }],
    Questions: [
      { Text: "Um tsunami resulta geralmente de:", Options: ["um sismo submarino", "um furacão", "uma seca", "um incêndio"], Answer: 0, Explain: "Desloca grande massa de água." },
      { Text: "A escala que mede a magnitude dos sismos chama-se:", Options: ["Beaufort", "Richter", "Celsius", "Kelvin"], Answer: 1, Explain: "Escala de Richter." },
      { Text: "A seca é um risco:", Options: ["natural", "tecnológico", "inexistente", "social"], Answer: 0, Explain: "De origem climática." },
      { Text: "Qual é uma medida de mitigação?", Options: ["Ignorar o problema", "Planos de emergência", "Construir em zonas de risco", "Aumentar a lenha"], Answer: 1, Explain: "Reduz os efeitos do evento." }
    ]
  },
  ambiente: {
    Sections: [{
      Title: "Ecopontos e energias",
      Html: `<p>Em Portugal separam-se os resíduos: <b>ecoponto azul</b> (papel e cartão), <b>amarelo</b> (plástico e metal), <b>verde</b> (vidro). A camada de ozono foi danificada pelos CFC, mas recupera desde o Protocolo de Montreal (1987). Energias renováveis crescem em Portugal (eólica, solar, hídrica).</p>`
    }],
    Questions: [
      { Text: "O ecoponto azul destina-se a:", Options: ["vidro", "papel e cartão", "plástico", "pilhas"], Answer: 1, Explain: "Azul = papel." },
      { Text: "O ecoponto verde destina-se a:", Options: ["vidro", "papel", "plástico", "orgânicos"], Answer: 0, Explain: "Verde = vidro." },
      { Text: "Os CFC destroem a camada de:", Options: ["ozono", "nuvens", "gelo", "sal"], Answer: 0, Explain: "Protocolo de Montreal." },
      { Text: "O efeito de estufa intensificado causa:", Options: ["arrefecimento global", "aquecimento global", "mais ozono", "menos chuva ácida apenas"], Answer: 1, Explain: "Retenção de calor." }
    ]
  },
  desenvolvimento: {
    Sections: [{
      Title: "Migrações e natalidade",
      Html: `<p>Migrar é mudar de residência. O <b>emigrante</b> sai do país; o <b>imigrante</b> entra. Causas: económicas, guerras, perseguições, clima. Países com menor desenvolvimento têm geralmente <b>natalidade e mortalidade infantil elevadas</b> e esperança de vida baixa; países desenvolvidos têm baixa natalidade e envelhecimento.</p>`
    }],
    Questions: [
      { Text: "Quem sai do seu país é um:", Options: ["emigrante", "imigrante", "refugiado interno", "turista"], Answer: 0, Explain: "Emigrante." },
      { Text: "Países menos desenvolvidos têm tipicamente:", Options: ["natalidade alta", "envelhecimento elevado", "IDH muito elevado", "esperança de vida alta"], Answer: 0, Explain: "Muitos nascimentos." },
      { Text: "Qual é uma causa das migrações?", Options: ["Guerra", "Marés", "Fuso horário", "Latitude"], Answer: 0, Explain: "Também razões económicas." },
      { Text: "O envelhecimento da população é típico de países:", Options: ["desenvolvidos", "menos desenvolvidos", "sem habitantes", "tropicais"], Answer: 0, Explain: "Baixa natalidade e maior esperança de vida." }
    ]
  }
}
