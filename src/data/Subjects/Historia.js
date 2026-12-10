export default {
  Id: "historia",
  Name: "História",
  Icon: "🏛️",
  Color: "#a16207",
  Intro: "O século XX: guerras, revoluções, ditaduras, democracia e o caso português.",
  Chapters: [
    {
      Id: "grande-guerra",
      Title: "A Primeira Guerra Mundial e a Revolução Russa",
      Figure: "Tempo",
      Summary: [
        "Causas: nacionalismos, imperialismo, corrida aos armamentos e sistema de alianças.",
        "Rastilho: assassinato do arquiduque Francisco Fernando em <b>Sarajevo</b> (28 de junho de 1914).",
        "Tríplice Entente (França, Reino Unido, Rússia) contra os Impérios Centrais (Alemanha, Áustria-Hungria). Guerra de trincheiras.",
        "Armistício a <b>11 de novembro de 1918</b>; Tratado de Versalhes (1919). Portugal entrou em 1916 (batalha de La Lys, 1918).",
        "Revolução russa de 1917: bolcheviques de <b>Lenine</b> tomam o poder; nasce a URSS (1922)."
      ],
      Sections: [
        {
          Title: "Uma guerra total",
          Html: `<p>A guerra mobilizou toda a economia e a população. Surgiram armas novas (metralhadoras, gás, aviões, carros de combate) e as trincheiras provocaram milhões de mortos. O Tratado de Versalhes impôs à Alemanha pesadas reparações e perdas territoriais, o que alimentou o ressentimento.</p>`
        },
        {
          Title: "A Revolução de 1917",
          Html: `<p>Em fevereiro caiu o czar Nicolau II. Em outubro, os bolcheviques, liderados por Lenine, tomaram o poder, defendendo «paz, pão e terra». Seguiu-se a guerra civil e a criação da União Soviética.</p>`
        }
      ],
      Questions: [
        { Text: "O atentado que desencadeou a guerra ocorreu em:", Options: ["Berlim", "Sarajevo", "Paris", "Viena"], Answer: 1, Explain: "28 de junho de 1914." },
        { Text: "Em que ano acabou a Primeira Guerra Mundial?", Answer: "1918", Explain: "Armistício a 11 de novembro." },
        { Text: "O líder da revolução bolchevique foi:", Options: ["Estaline", "Trotsky", "Lenine", "Nicolau II"], Answer: 2, Explain: "Vladimir Lenine." },
        { Text: "A Tríplice Entente era formada por:", Options: ["Alemanha, Áustria e Itália", "França, Reino Unido e Rússia", "EUA, Japão e China", "Portugal, Espanha e França"], Answer: 1, Explain: "Aliança oposta aos Impérios Centrais." },
        { Text: "O tratado que pôs fim à guerra com a Alemanha foi o de:", Options: ["Versalhes", "Tordesilhas", "Viena", "Maastricht"], Answer: 0, Explain: "Assinado em 1919." }
      ]
    },
    {
      Id: "entre-guerras",
      Title: "Entre as duas guerras: crise e totalitarismos",
      Summary: [
        "Anos 20: «loucos anos 20», crescimento económico nos EUA, consumo e especulação bolsista.",
        "<b>Crise de 1929</b>: crash da Bolsa de Nova Iorque (outubro), falências, desemprego e depressão mundial.",
        "<b>New Deal</b> de Roosevelt: intervenção do Estado na economia.",
        "Totalitarismos: fascismo italiano (Mussolini, 1922), nazismo (Hitler, 1933) e estalinismo na URSS: partido único, culto do chefe, propaganda, polícia política e repressão."
      ],
      Sections: [
        {
          Title: "Características dos totalitarismos",
          Html: `<ul><li>Estado omnipresente que controla a vida pública e privada.</li><li>Partido único e líder carismático.</li><li>Propaganda, censura e polícia política.</li><li>Ideologia que rejeita a democracia liberal.</li></ul>
          <p>Na Alemanha nazi a ideologia incluía o racismo e o antissemitismo, que levaram ao Holocausto.</p>`
        }
      ],
      Questions: [
        { Text: "A crise bolsista que iniciou a Grande Depressão ocorreu em:", Answer: "1929", Explain: "Quebra da Bolsa de Nova Iorque." },
        { Text: "O New Deal foi um programa de:", Options: ["Hitler", "Roosevelt", "Mussolini", "Lenine"], Answer: 1, Explain: "Presidente dos EUA, 1933." },
        { Text: "Qual NÃO é característica dos totalitarismos?", Options: ["Partido único", "Pluralismo político", "Propaganda", "Polícia política"], Answer: 1, Explain: "Os totalitarismos proíbem a oposição." },
        { Text: "Mussolini chegou ao poder em:", Options: ["1914", "1922", "1933", "1945"], Answer: 1, Explain: "Marcha sobre Roma." },
        { Text: "Hitler tornou-se chanceler da Alemanha em:", Options: ["1929", "1933", "1939", "1945"], Answer: 1, Explain: "30 de janeiro de 1933." }
      ]
    },
    {
      Id: "segunda-guerra",
      Title: "A Segunda Guerra Mundial e a Guerra Fria",
      Summary: [
        "Começou em <b>1 de setembro de 1939</b> com a invasão alemã da Polónia e terminou em 1945 (Hiroxima e Nagasáqui em agosto).",
        "Holocausto: extermínio de cerca de seis milhões de judeus e de outras minorias.",
        "1945: fundação da <b>ONU</b>. Plano Marshall ajuda a reconstruir a Europa Ocidental.",
        "Guerra Fria: rivalidade EUA (capitalismo, NATO 1949) vs URSS (comunismo, Pacto de Varsóvia 1955). Queda do Muro de Berlim em <b>9 de novembro de 1989</b>; URSS dissolve-se em 1991."
      ],
      Sections: [
        {
          Title: "Um mundo bipolar",
          Html: `<p>Depois de 1945 o mundo dividiu-se em dois blocos. Nunca houve guerra direta entre as superpotências, mas conflitos indiretos (Coreia, Vietname), a corrida ao armamento nuclear e a crise dos mísseis de Cuba (1962) mantiveram a tensão.</p>`
        }
      ],
      Questions: [
        { Text: "A Segunda Guerra Mundial começou com a invasão da:", Options: ["França", "Polónia", "Áustria", "Rússia"], Answer: 1, Explain: "1 de setembro de 1939." },
        { Text: "A organização criada em 1945 para manter a paz é a:", Options: ["NATO", "ONU", "UE", "OPEP"], Answer: 1, Explain: "Organização das Nações Unidas." },
        { Text: "O Muro de Berlim caiu em:", Answer: "1989", Explain: "9 de novembro." },
        { Text: "A NATO foi criada em:", Options: ["1939", "1945", "1949", "1955"], Answer: 2, Explain: "Aliança militar ocidental." },
        { Text: "O Plano Marshall destinava-se a:", Options: ["invadir a URSS", "reconstruir a Europa", "financiar o nazismo", "criar a ONU"], Answer: 1, Explain: "Ajuda económica dos EUA." }
      ]
    },
    {
      Id: "portugal",
      Title: "Portugal: República, Estado Novo e 25 de Abril",
      Summary: [
        "<b>5 de outubro de 1910</b>: implantação da República, após a queda da monarquia.",
        "A 1.ª República foi muito instável. O golpe militar de <b>28 de maio de 1926</b> abriu a ditadura.",
        "<b>Estado Novo</b> (Constituição de 1933), liderado por Salazar: partido único, censura, PIDE, Guerra Colonial (1961-1974).",
        "<b>25 de abril de 1974</b>: o MFA derruba o regime; «Grândola, Vila Morena», cravos vermelhos.",
        "Constituição democrática em 1976; adesão à CEE em 1986."
      ],
      Sections: [
        {
          Title: "O Estado Novo",
          Html: `<p>O regime assentava no lema «Deus, Pátria, Família», na ordem e na repressão da oposição. A PIDE prendia e torturava opositores, e a censura controlava jornais e livros. A longa guerra colonial desgastou o regime e a sociedade.</p>`
        },
        {
          Title: "A Revolução dos Cravos",
          Html: `<p>Na madrugada de 25 de abril de 1974, o Movimento das Forças Armadas, com o apoio popular, derrubou o regime quase sem violência. Seguiu-se a descolonização, a criação do Serviço Nacional de Saúde (1979), a escolaridade alargada e a entrada na CEE (1986).</p>`
        }
      ],
      Questions: [
        { Text: "A República foi implantada em:", Options: ["1820", "1910", "1926", "1974"], Answer: 1, Explain: "5 de outubro de 1910." },
        { Text: "Quem liderou o Estado Novo?", Options: ["Marcelo Caetano apenas", "António de Oliveira Salazar", "Sidónio Pais", "Mário Soares"], Answer: 1, Explain: "Salazar foi o chefe do regime até 1968." },
        { Text: "A polícia política do Estado Novo chamava-se:", Answer: "PIDE", Explain: "Polícia Internacional e de Defesa do Estado." },
        { Text: "Qual foi a senha para o início da revolução do 25 de Abril?", Options: ["Hino Nacional", "Grândola, Vila Morena", "A Portuguesa", "Fado de Coimbra"], Answer: 1, Explain: "Emitida pelo Rádio Clube Português." },
        { Text: "Portugal aderiu à CEE em:", Options: ["1974", "1976", "1986", "2002"], Answer: 2, Explain: "1 de janeiro de 1986." }
      ]
    }
  ]
}
