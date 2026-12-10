export default {
  Id: "frances",
  Name: "Francês",
  Icon: "🇫🇷",
  Color: "#2563eb",
  Intro: "Passé composé, imparfait, futur, pronomes e vocabulário do dia a dia (nível A2).",
  Chapters: [
    {
      Id: "passe-compose",
      Title: "Passé composé et imparfait",
      Summary: [
        "<b>Passé composé</b> = auxiliar (<i>avoir</i> ou <i>être</i>) no presente + particípio passado: ação terminada.",
        "Usam <i>être</i>: verbos de movimento e de estado (aller, venir, arriver, partir, naître, mourir…) e os verbos pronominais; o particípio concorda com o sujeito.",
        "<b>Imparfait</b>: radical de <i>nous</i> sem -ons + -ais, -ais, -ait, -ions, -iez, -aient. Descreve hábitos, descrições e ações em curso no passado.",
        "Particípios irregulares: avoir → eu, faire → fait, prendre → pris, voir → vu."
      ],
      Sections: [
        {
          Title: "Passé composé",
          Html: `<p>J'<b>ai mangé</b> une pizza. Elle <b>est partie</b> à 8 heures. Nous <b>sommes allés</b> au cinéma. Les filles <b>sont arrivées</b>.</p>
          <p>Negativa: Je <b>n'</b>ai <b>pas</b> mangé. Perguntas: Tu as fini ?</p>`
        },
        {
          Title: "Imparfait vs passé composé",
          Html: `<p>Quand j'<b>étais</b> petit, je <b>jouais</b> au foot tous les jours (hábito). Hier, il <b>pleuvait</b> quand je <b>suis sorti</b> (descrição + ação pontual).</p>`
        }
      ],
      Questions: [
        { Text: "Hier, nous ___ au cinéma.", Options: ["avons allé", "sommes allés", "sommes allé", "avons allés"], Answer: 1, Explain: "Aller usa être e concorda com o sujeito." },
        { Text: "Particípio passado de «faire»:", Answer: "fait", Explain: "faire → fait." },
        { Text: "Quand j'___ petit, je jouais au foot.", Options: ["étais", "été", "suis", "serai"], Answer: 0, Explain: "Imparfait (hábito)." },
        { Text: "Elle ___ partie à 8 heures.", Options: ["a", "est", "as", "es"], Answer: 1, Explain: "Partir usa être." },
        { Text: "Imparfait de «nous parlons» → «je ___».", Answer: "parlais", Explain: "Radical parl- + -ais." }
      ]
    },
    {
      Id: "futur",
      Title: "Le futur et l'hypothèse",
      Summary: [
        "<b>Futur proche</b>: aller (presente) + infinitivo: Je <i>vais</i> manger.",
        "<b>Futur simple</b>: infinitivo + -ai, -as, -a, -ons, -ez, -ont: je parlerai. Irregulares: être → serai, avoir → aurai, aller → irai, faire → ferai.",
        "<b>Si + présent → futur</b>: Si tu viens, je serai content.",
        "<b>Si + imparfait → conditionnel</b>: Si j'avais le temps, je voyagerais."
      ],
      Sections: [
        {
          Title: "Exemplos",
          Html: `<p>Demain, nous <b>irons</b> à la plage. S'il <b>fait</b> beau, nous <b>mangerons</b> dehors. Si j'<b>avais</b> de l'argent, j'<b>achèterais</b> un vélo.</p>`
        }
      ],
      Questions: [
        { Text: "Je ___ manger. (futur proche)", Options: ["vais", "va", "vas", "allais"], Answer: 0, Explain: "aller no presente + infinitivo." },
        { Text: "Futur simple de «être» (je):", Answer: "serai", Explain: "Irregular." },
        { Text: "Si tu viens, je ___ content.", Options: ["suis", "serai", "serais", "étais"], Answer: 1, Explain: "Si + présent → futur." },
        { Text: "Si j'avais le temps, je ___.", Options: ["voyagerai", "voyagerais", "voyageais", "voyage"], Answer: 1, Explain: "Si + imparfait → conditionnel." },
        { Text: "Futur simple de «aller» (nous):", Answer: "irons", Explain: "Radical ir-." }
      ]
    },
    {
      Id: "pronoms",
      Title: "Pronoms et comparaisons",
      Summary: [
        "<b>COD</b>: le, la, l', les. <b>COI</b>: lui, leur. Colocam-se antes do verbo: Je <i>le</i> vois. Je <i>lui</i> parle.",
        "<b>Y</b> substitui um lugar (J'y vais); <b>en</b> substitui «de + coisa/quantidade» (J'en veux).",
        "Comparativo: <b>plus … que</b>, <b>moins … que</b>, <b>aussi … que</b>. Superlativo: le plus, le moins.",
        "Irregulares: bon → meilleur; bien → mieux."
      ],
      Sections: [
        {
          Title: "Exemplos",
          Html: `<p>Tu vois Marie ? Oui, je <b>la</b> vois. Tu parles à Paul ? Oui, je <b>lui</b> parle. Tu vas à Lisbonne ? Oui, j'<b>y</b> vais.</p>
          <p>Paul est <b>plus grand que</b> Marc. Ce gâteau est <b>le meilleur</b>.</p>`
        }
      ],
      Questions: [
        { Text: "Tu vois Marie ? Oui, je ___ vois.", Options: ["le", "la", "lui", "leur"], Answer: 1, Explain: "COD feminino." },
        { Text: "Tu parles à Paul ? Oui, je ___ parle.", Options: ["le", "la", "lui", "les"], Answer: 2, Explain: "COI singular." },
        { Text: "Tu vas à Lisbonne ? Oui, j'___ vais.", Answer: "y", Explain: "Y substitui o lugar." },
        { Text: "Paul est ___ grand que Marc. (mais)", Answer: "plus", Explain: "Comparativo de superioridade." },
        { Text: "O comparativo de «bon» é:", Options: ["plus bon", "meilleur", "mieux", "plus bien"], Answer: 1, Explain: "bon → meilleur." }
      ]
    },
    {
      Id: "vocabulaire",
      Title: "Vocabulaire et communication",
      Summary: [
        "Cumprimentos: bonjour, salut, bonsoir, au revoir, à bientôt.",
        "Pedir e agradecer: s'il vous plaît, merci, de rien. Pedir direções: Où est… ? Tournez à gauche / à droite, tout droit.",
        "Hora: Il est trois heures et demie. Dias da semana: lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.",
        "Ambiente e cidade: le recyclage, la pollution, la gare, la mairie, le marché."
      ],
      Sections: [
        {
          Title: "Na cidade",
          Html: `<p>— Excusez-moi, où est la gare ?<br>— Allez <b>tout droit</b>, puis <b>tournez à gauche</b>. C'est à <b>cinq minutes</b>.<br>— Merci beaucoup ! — De rien.</p>`
        }
      ],
      Questions: [
        { Text: "«Tout droit» significa:", Options: ["à esquerda", "em frente", "à direita", "para trás"], Answer: 1, Explain: "Seguir em frente." },
        { Text: "Como se responde a «Merci» ?", Options: ["De rien", "Bonjour", "Pardon", "À demain"], Answer: 0, Explain: "De nada." },
        { Text: "«Mardi» é:", Options: ["segunda", "terça", "quarta", "quinta"], Answer: 1, Explain: "Terça-feira." },
        { Text: "«La gare» é:", Options: ["a praia", "a estação", "a câmara", "o mercado"], Answer: 1, Explain: "Estação de comboios." },
        { Text: "Il est trois heures et demie = são ___ e meia.", Answer: "3", Explain: "Trois = 3." }
      ]
    }
  ]
}
