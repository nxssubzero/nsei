export default [
  {
    Id: "texto",
    Title: "Processador de texto e apresentações",
    Summary: [
      "No processador de texto usam-se <b>estilos</b> (títulos), listas, tabelas, <b>cabeçalho e rodapé</b> e índice automático.",
      "Atalhos: <b>Ctrl+C</b> copiar, <b>Ctrl+X</b> cortar, <b>Ctrl+V</b> colar, <b>Ctrl+Z</b> anular, <b>Ctrl+G</b> guardar.",
      "Boas apresentações: pouco texto, contraste de cores, imagens relevantes, um tema por diapositivo."
    ],
    Sections: [{
      Title: "Trabalho bem formatado",
      Html: `<p>Um trabalho escolar tem capa, índice, introdução, desenvolvimento, conclusão e bibliografia. Usa o mesmo tipo e tamanho de letra e cita as fontes consultadas.</p>`
    }],
    Questions: [
      { Text: "Que atalho cola o texto copiado?", Options: ["Ctrl+C", "Ctrl+V", "Ctrl+X", "Ctrl+Z"], Answer: 1, Explain: "V de colar." },
      { Text: "Que atalho anula a última ação?", Options: ["Ctrl+Z", "Ctrl+V", "Ctrl+A", "Ctrl+P"], Answer: 0, Explain: "Desfazer." },
      { Text: "Numa boa apresentação, cada diapositivo deve ter:", Options: ["muito texto", "pouco texto e boas imagens", "só cores vivas", "som aleatório"], Answer: 1, Explain: "Clareza." },
      { Text: "A lista das fontes consultadas chama-se:", Answer: "bibliografia", Explain: "Fica no final do trabalho." },
      { Text: "O cabeçalho aparece:", Options: ["no topo de cada página", "só na capa", "no fim do documento", "nunca"], Answer: 0, Explain: "Zona superior da página." }
    ]
  },
  {
    Id: "internet",
    Title: "Internet e redes",
    Summary: [
      "A <b>Internet</b> é uma rede mundial de redes; a <b>Web</b> é um serviço que funciona sobre ela.",
      "Cada dispositivo tem um <b>endereço IP</b>; o <b>DNS</b> traduz nomes de sites em endereços IP.",
      "<b>HTTPS</b> = ligação cifrada (cadeado). <b>Cloud</b> = armazenamento e serviços em servidores remotos."
    ],
    Sections: [{
      Title: "Como se abre um site",
      Html: `<p>Escreves um endereço no <b>navegador</b>; o DNS descobre o IP do servidor; o servidor envia a página; o navegador mostra-a. Redes: LAN (local), WAN (alargada), Wi-Fi (sem fios).</p>`
    }],
    Questions: [
      { Text: "O DNS serve para:", Options: ["traduzir nomes de sites em IP", "proteger de vírus", "guardar fotos", "aumentar o volume"], Answer: 0, Explain: "Como uma lista telefónica." },
      { Text: "A sigla HTTPS indica uma ligação:", Options: ["cifrada", "lenta", "offline", "pública sem proteção"], Answer: 0, Explain: "Mais segura." },
      { Text: "A cloud é:", Options: ["armazenamento em servidores remotos", "um tipo de vírus", "uma rede Wi-Fi", "um ecrã"], Answer: 0, Explain: "Ex.: drives online." },
      { Text: "Um endereço IP identifica:", Options: ["um dispositivo na rede", "uma password", "uma imagem", "um ficheiro PDF"], Answer: 0, Explain: "Como uma morada." },
      { Text: "A rede local de uma casa ou escola chama-se:", Options: ["LAN", "WAN", "DNS", "USB"], Answer: 0, Explain: "Local Area Network." }
    ]
  }
]
