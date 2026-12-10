import { Flow, Table, Mind, Compare, Mk } from "../Diagrams.js"

const Volcano = `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" role="img">
  <polygon points="40,200 170,60 230,60 360,200" fill="#a16207"/><rect x="190" y="60" width="20" height="150" fill="#f97316"/>
  <ellipse cx="200" cy="215" rx="70" ry="18" fill="#dc2626"/><path d="M170 60 Q200 10 230 60" fill="#9ca3af" opacity=".8"/>
  <path d="M230 60 Q260 100 255 140" stroke="#ef4444" stroke-width="8" fill="none"/>
  <text x="200" y="236" font-size="12" text-anchor="middle">câmara magmática</text><text x="215" y="120" font-size="12">chaminé</text>
  <text x="200" y="40" font-size="12" text-anchor="middle">cratera / gases e cinzas</text><text x="265" y="150" font-size="12">escoada de lava</text>
</svg>`

export default [
  {
    Id: "riscos-climaticos",
    Title: "Riscos climáticos",
    Summary: [
      "<b>Ciclones tropicais</b> (furacões, tufões): formam-se sobre oceanos quentes; ventos muito fortes, chuva intensa e subida do nível do mar.",
      "<b>Secas</b>: falta prolongada de precipitação; afetam a agricultura e o abastecimento de água.",
      "<b>Cheias e inundações</b>: progressivas (rios grandes, chuva prolongada) ou rápidas (chuvas intensas em pouco tempo, cidades impermeabilizadas).",
      "<b>Ondas de calor e de frio</b>: períodos de temperaturas extremas com efeitos na saúde, sobretudo de idosos e crianças."
    ],
    Sections: [
      {
        Title: "Em Portugal",
        Html: `<p>Portugal sofre sobretudo <b>secas</b> (Alentejo e Algarve), <b>ondas de calor</b> e <b>cheias</b> (ex.: Tejo, Douro, cheias rápidas em Lisboa). O IPMA emite avisos (amarelo, laranja, vermelho) e a Proteção Civil coordena a resposta.</p>
        <div class="Box"><b>Medidas:</b> ordenamento do território (não construir em leitos de cheia), barragens, poupança de água, planos de contingência e sistemas de aviso.</div>`
      }
    ],
    Drawings: [Mk("Riscos climáticos e medidas.", Table(["Risco", "Medida de prevenção"], [["Seca", "poupar água, barragens, culturas adaptadas"], ["Cheia", "não construir em leitos de cheia, diques"], ["Ciclone", "avisos, evacuação, construção resistente"], ["Onda de calor", "hidratação, espaços climatizados, avisos"]], [120, 260]))],
    Questions: [
      { Text: "Os furacões formam-se sobre:", Options: ["oceanos quentes", "desertos", "montanhas", "glaciares"], Answer: 0, Explain: "Precisam de água quente." },
      { Text: "Cheias rápidas são frequentes em cidades porque o solo está:", Options: ["impermeabilizado", "muito húmido sempre", "coberto de floresta", "gelado"], Answer: 0, Explain: "A água não se infiltra." },
      { Text: "A entidade que emite avisos meteorológicos em Portugal é o:", Answer: "IPMA", Explain: "Instituto Português do Mar e da Atmosfera." },
      { Text: "A região portuguesa mais afetada por secas é:", Options: ["Minho", "Alentejo", "Madeira", "Trás-os-Montes"], Answer: 1, Explain: "Clima mais seco." },
      { Text: "Não construir em leitos de cheia é uma medida de:", Options: ["prevenção", "socorro", "reconstrução", "previsão"], Answer: 0, Explain: "Ordenamento do território." }
    ]
  },
  {
    Id: "riscos-geomorfologicos",
    Title: "Sismos, vulcões e movimentos de vertente",
    Summary: [
      "<b>Sismo</b>: vibração resultante da libertação de energia; <b>hipocentro</b> (foco, no interior) e <b>epicentro</b> (à superfície, por cima do hipocentro).",
      "Magnitude (escala de Richter) e intensidade (escala de Mercalli modificada, efeitos).",
      "<b>Vulcões</b>: câmara magmática, chaminé, cratera; libertam lava, gases e piroclastos. Em Portugal há vulcanismo nos <b>Açores</b>.",
      "<b>Movimentos de vertente</b>: deslizamentos, desabamentos e fluxos de lama, favorecidos por chuva intensa, declive e falta de vegetação."
    ],
    Sections: [
      {
        Title: "O que fazer num sismo",
        Html: `<ol><li>Baixar, proteger e aguardar (debaixo de uma mesa resistente).</li><li>Afastar-se de janelas e objetos que possam cair.</li><li>Não usar elevadores.</li><li>Na rua, afastar-se de edifícios e postes.</li><li>Junto ao mar, após um sismo forte, subir para zonas altas (risco de tsunami).</li></ol>`
      }
    ],
    Drawings: [Mk("Estrutura de um vulcão.", Volcano)],
    Questions: [
      { Text: "O ponto à superfície por cima do foco do sismo é o:", Options: ["hipocentro", "epicentro", "cratera", "magma"], Answer: 1, Explain: "Onde o sismo é sentido com mais força." },
      { Text: "A escala que mede os efeitos (intensidade) de um sismo é a de:", Options: ["Richter", "Mercalli", "Beaufort", "Celsius"], Answer: 1, Explain: "Mercalli modificada." },
      { Text: "Em Portugal, há vulcões ativos nos:", Answer: ["Açores", "açores"], Explain: "Ex.: ilha do Faial (Capelinhos, 1957)." },
      { Text: "Durante um sismo deves:", Options: ["usar o elevador", "baixar, proteger e aguardar", "correr para a janela", "sair a correr pelas escadas"], Answer: 1, Explain: "Proteção imediata." },
      { Text: "Os deslizamentos são favorecidos por:", Options: ["chuva intensa e declive", "vegetação densa", "terreno plano", "frio"], Answer: 0, Explain: "Solo encharcado e inclinado." }
    ]
  },
  {
    Id: "poluicao",
    Title: "Poluição e degradação ambiental",
    Summary: [
      "<b>Atmosfera</b>: smog, chuvas ácidas (dióxido de enxofre e óxidos de azoto), rarefação da camada de ozono (CFC), reforço do efeito de estufa.",
      "<b>Água</b>: esgotos, adubos (eutrofização), marés negras (derrames de petróleo), plásticos nos oceanos.",
      "<b>Solos</b>: erosão, salinização, contaminação e <b>desertificação</b>.",
      "Medidas: tratamento de águas residuais (ETAR), energias renováveis, reciclagem, agricultura sustentável, leis ambientais."
    ],
    Sections: [
      {
        Title: "Causa e efeito",
        Html: `<p><b>Chuvas ácidas</b>: a queima de combustíveis liberta gases que reagem com o vapor de água → chuva ácida que destrói florestas e monumentos. <b>Eutrofização</b>: o excesso de adubos nos rios faz crescer algas, que consomem o oxigénio e matam os peixes.</p>`
      }
    ],
    Drawings: [Mk("Principais tipos de poluição.", Mind("Poluição", [["Ar", "smog, chuvas ácidas, CFC"], ["Água", "esgotos, adubos, petróleo"], ["Solo", "erosão, químicos, lixo"]])), Mk("Eutrofização passo a passo.", Flow(["Adubos e esgotos chegam ao rio", "Excesso de nutrientes", "Crescimento rápido de algas", "Falta de oxigénio na água", "Morte de peixes"]))],
    Questions: [
      { Text: "As chuvas ácidas resultam sobretudo de:", Options: ["queima de combustíveis fósseis", "excesso de árvores", "água do mar", "vento"], Answer: 0, Explain: "SO₂ e NOₓ." },
      { Text: "A eutrofização é causada por excesso de:", Options: ["nutrientes (adubos)", "oxigénio", "peixes", "sal"], Answer: 0, Explain: "Provoca crescimento de algas." },
      { Text: "Uma maré negra é um derrame de:", Answer: "petróleo", Explain: "Ex.: acidente com um petroleiro." },
      { Text: "As ETAR tratam:", Options: ["águas residuais", "o ar", "o lixo eletrónico", "o solo"], Answer: 0, Explain: "Estações de Tratamento de Águas Residuais." },
      { Text: "A transformação de solos férteis em zonas áridas chama-se:", Answer: "desertificação", Explain: "Agravada por secas e má gestão." }
    ]
  },
  {
    Id: "cooperacao",
    Title: "Como atenuar os contrastes de desenvolvimento",
    Summary: [
      "<b>Ajuda Pública ao Desenvolvimento (APD)</b>: apoio dos governos dos países ricos aos mais pobres.",
      "<b>ONG</b> (ex.: Médicos Sem Fronteiras, AMI, Cruz Vermelha) atuam em saúde, educação e emergências.",
      "<b>Comércio justo</b>: preços justos aos produtores; <b>microcrédito</b>: pequenos empréstimos a quem não tem acesso aos bancos.",
      "Outras soluções: perdão da dívida, investimento em educação e saúde, boa governação, cumprimento dos ODS."
    ],
    Sections: [
      {
        Title: "Obstáculos ao desenvolvimento",
        Html: `<p>Dependência de produtos primários, dívida externa, guerras, corrupção, crescimento populacional rápido, falta de infraestruturas e de educação, catástrofes naturais.</p>`
      }
    ],
    Drawings: [Mk("Obstáculos e soluções.", Compare("Obstáculos", ["dívida externa", "conflitos armados", "corrupção", "falta de educação e saúde"], "Soluções", ["APD e perdão da dívida", "ONG e cooperação", "comércio justo e microcrédito", "investir em escolas e hospitais"]))],
    Questions: [
      { Text: "APD significa Ajuda Pública ao ___.", Answer: ["Desenvolvimento", "desenvolvimento"], Explain: "Apoio entre Estados." },
      { Text: "O comércio justo garante:", Options: ["preços justos aos produtores", "produtos grátis", "fim das exportações", "mais intermediários"], Answer: 0, Explain: "Melhores condições de vida." },
      { Text: "Qual destas é uma ONG?", Options: ["Médicos Sem Fronteiras", "Governo português", "NATO", "Banco Central Europeu"], Answer: 0, Explain: "Organização não governamental." },
      { Text: "O microcrédito consiste em:", Options: ["pequenos empréstimos a pessoas pobres", "grandes obras públicas", "doações de armas", "impostos"], Answer: 0, Explain: "Permite criar pequenos negócios." },
      { Text: "Qual é um obstáculo ao desenvolvimento?", Options: ["Corrupção", "Educação de qualidade", "Boa governação", "Paz"], Answer: 0, Explain: "Desvia recursos." }
    ]
  }
]
