import { Table, Compare, Mk } from "../Diagrams.js"

export default [
  {
    Id: "negation",
    Title: "La négation",
    Summary: [
      "<b>ne … pas</b> (não), <b>ne … jamais</b> (nunca), <b>ne … plus</b> (já não), <b>ne … rien</b> (nada), <b>ne … personne</b> (ninguém).",
      "Antes de vogal, ne → <b>n'</b>: Je n'aime pas.",
      "No passé composé a negação rodeia o auxiliar: Je <b>n'</b>ai <b>pas</b> mangé.",
      "Depois da negação, un/une/du/de la → <b>de</b>: Je n'ai pas <b>de</b> frère."
    ],
    Sections: [{ Title: "Exemplos", Html: `<p>Il <b>ne</b> mange <b>jamais</b> de viande. Je <b>ne</b> vois <b>personne</b>. Elle <b>n'</b>habite <b>plus</b> ici. Nous <b>n'</b>avons <b>rien</b> fait.</p>` }],
    Drawings: [Mk("Formas da negação.", Table(["Francês", "Português"], [["ne … pas", "não"], ["ne … jamais", "nunca"], ["ne … plus", "já não"], ["ne … rien", "nada"], ["ne … personne", "ninguém"]], [190, 190]))],
    Questions: [
      { Text: "«Je ne mange jamais de viande» significa:", Options: ["nunca como carne", "já não como carne", "não como nada", "como sempre carne"], Answer: 0, Explain: "jamais = nunca." },
      { Text: "Je n'ai pas ___ frère.", Options: ["un", "de", "du", "le"], Answer: 1, Explain: "Depois da negação: de." },
      { Text: "Negativa de «J'ai mangé»:", Options: ["Je n'ai pas mangé", "Je ne pas ai mangé", "Je n'ai mangé pas", "Je ai pas mangé"], Answer: 0, Explain: "Rodeia o auxiliar." },
      { Text: "«Ne … personne» significa:", Answer: ["ninguém", "Ninguém"], Explain: "Je ne vois personne." },
      { Text: "«Elle n'habite plus ici» significa:", Options: ["ela já não mora aqui", "ela nunca morou aqui", "ela mora aqui", "ela vai morar aqui"], Answer: 0, Explain: "ne … plus = já não." }
    ]
  },
  {
    Id: "relatifs",
    Title: "Les pronoms relatifs et le passé récent",
    Summary: [
      "<b>qui</b> = sujeito (L'élève <b>qui</b> parle); <b>que</b> = complemento direto (Le livre <b>que</b> je lis); <b>où</b> = lugar ou tempo (La ville <b>où</b> j'habite).",
      "<b>Passé récent</b>: venir de + infinitivo (Je <b>viens de</b> manger = acabei de comer).",
      "<b>Présent progressif</b>: être en train de + infinitivo (Je <b>suis en train de</b> lire).",
      "<b>Futur proche</b>: aller + infinitivo (Je <b>vais</b> partir)."
    ],
    Sections: [{ Title: "Linha do tempo", Html: `<p>Je <b>viens de</b> finir mes devoirs → je <b>suis en train de</b> ranger ma chambre → je <b>vais</b> sortir avec mes amis.</p>` }],
    Drawings: [Mk("Passado recente, presente e futuro próximo.", Table(["Tempo", "Estrutura", "Exemplo"], [["Passé récent", "venir de + inf.", "Je viens de manger"], ["Présent progressif", "être en train de + inf.", "Je suis en train de lire"], ["Futur proche", "aller + inf.", "Je vais partir"]], [120, 140, 120]))],
    Questions: [
      { Text: "Le garçon ___ chante est mon frère.", Options: ["qui", "que", "où", "dont"], Answer: 0, Explain: "Sujeito do verbo chanter." },
      { Text: "Le film ___ j'ai vu était super.", Options: ["qui", "que", "où", "quand"], Answer: 1, Explain: "Complemento direto." },
      { Text: "La ville ___ j'habite est petite.", Options: ["qui", "que", "où", "quoi"], Answer: 2, Explain: "Lugar." },
      { Text: "«Je viens de manger» significa:", Options: ["acabei de comer", "vou comer", "estou a comer", "venho comer"], Answer: 0, Explain: "Passé récent." },
      { Text: "Je suis en train ___ lire.", Answer: "de", Explain: "être en train de + infinitivo." }
    ]
  },
  {
    Id: "sante-environnement",
    Title: "La santé et l'environnement",
    Summary: [
      "Corpo: la tête, le bras, la jambe, le ventre, le dos. <b>J'ai mal à la tête / au ventre / aux dents.</b>",
      "Conselhos: <b>il faut</b> + infinitivo; <b>tu dois</b> + infinitivo; imperativo (Bois de l'eau !).",
      "Ambiente: le recyclage, trier les déchets, économiser l'eau, les énergies renouvelables, la pollution.",
      "Expressar opinião: <b>Je pense que…</b>, <b>À mon avis…</b>, <b>Je suis d'accord / pas d'accord</b>."
    ],
    Sections: [{ Title: "Diálogo no médico", Html: `<p>— Qu'est-ce qui ne va pas ?<br>— J'ai <b>mal à la gorge</b> et j'ai de la fièvre.<br>— Il faut rester au lit et boire beaucoup d'eau.</p><p><b>Pour protéger la planète, il faut</b> trier les déchets, prendre les transports en commun et éteindre la lumière.</p>` }],
    Drawings: [Mk("Contrações com «avoir mal».", Table(["Parte do corpo", "Expressão"], [["la tête (fem.)", "j'ai mal à la tête"], ["le ventre (masc.)", "j'ai mal au ventre"], ["l'oreille (vogal)", "j'ai mal à l'oreille"], ["les dents (plural)", "j'ai mal aux dents"]], [170, 210]))],
    Questions: [
      { Text: "J'ai mal ___ ventre.", Options: ["à la", "au", "aux", "à l'"], Answer: 1, Explain: "à + le = au." },
      { Text: "J'ai mal ___ dents.", Options: ["au", "aux", "à la", "à le"], Answer: 1, Explain: "à + les = aux." },
      { Text: "«Il faut trier les déchets» significa:", Options: ["é preciso separar o lixo", "é proibido o lixo", "o lixo é bonito", "vou deitar fora"], Answer: 0, Explain: "il faut = é preciso." },
      { Text: "«À mon avis» serve para:", Options: ["dar a opinião", "pedir desculpa", "cumprimentar", "despedir-se"], Answer: 0, Explain: "Na minha opinião." },
      { Text: "«La tête» em português é:", Answer: ["cabeça", "a cabeça"], Explain: "Head." }
    ]
  }
]
