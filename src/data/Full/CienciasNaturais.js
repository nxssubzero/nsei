import { Flow, Table, Mind, Compare, Mk } from "../Diagrams.js"

const Heart = `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="80" y="30" width="110" height="80" rx="16" fill="#3b82f6"/><rect x="210" y="30" width="110" height="80" rx="16" fill="#ef4444"/>
  <rect x="80" y="120" width="110" height="110" rx="20" fill="#2563eb"/><rect x="210" y="120" width="110" height="110" rx="20" fill="#dc2626"/>
  <text x="135" y="66" font-size="12" text-anchor="middle" class="W">Aurícula</text><text x="135" y="82" font-size="12" text-anchor="middle" class="W">direita</text>
  <text x="265" y="66" font-size="12" text-anchor="middle" class="W">Aurícula</text><text x="265" y="82" font-size="12" text-anchor="middle" class="W">esquerda</text>
  <text x="135" y="170" font-size="12" text-anchor="middle" class="W">Ventrículo</text><text x="135" y="186" font-size="12" text-anchor="middle" class="W">direito</text>
  <text x="265" y="170" font-size="12" text-anchor="middle" class="W">Ventrículo</text><text x="265" y="186" font-size="12" text-anchor="middle" class="W">esquerdo</text>
  <text x="120" y="12" font-size="11" text-anchor="middle">veias cavas (venoso) ↓</text><text x="280" y="28" font-size="11" text-anchor="middle">veias pulmonares (arterial) ↓</text>
  <text x="135" y="250" font-size="11" text-anchor="middle">→ artéria pulmonar</text><text x="265" y="250" font-size="11" text-anchor="middle">→ artéria aorta</text>
  <line x1="200" y1="30" x2="200" y2="230" stroke="#334155" stroke-width="4"/><text x="40" y="120" font-size="11" text-anchor="middle">lado</text><text x="40" y="134" font-size="11" text-anchor="middle">venoso</text>
  <text x="360" y="120" font-size="11" text-anchor="middle">lado</text><text x="360" y="134" font-size="11" text-anchor="middle">arterial</text>
</svg>`

const Gut = `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img">
  <ellipse cx="200" cy="28" rx="34" ry="18" fill="#fca5a5"/><text x="200" y="32" font-size="12" text-anchor="middle">Boca</text>
  <rect x="192" y="46" width="16" height="64" fill="#fdba74"/><text x="216" y="84" font-size="12">Esófago</text>
  <path d="M190 110 q-60 10 -40 55 q25 30 75 5 q20 -20 5 -60z" fill="#f97316"/><text x="180" y="146" font-size="12" text-anchor="middle" class="W">Estômago</text>
  <path d="M120 190 h160 v26 h-160 v26 h160 v26 h-160" fill="none" stroke="#facc15" stroke-width="14"/><text x="300" y="220" font-size="12">Intestino delgado</text>
  <rect x="90" y="180" width="14" height="100" fill="#a16207"/><rect x="90" y="180" width="200" height="12" fill="#a16207" opacity=".6"/><text x="20" y="250" font-size="12">Intestino</text><text x="20" y="264" font-size="12">grosso</text>
  <path d="M250 100 q60 -10 70 30 q-30 20 -70 0z" fill="#7c2d12"/><text x="330" y="115" font-size="12">Fígado</text>
  <rect x="235" y="160" width="60" height="14" rx="7" fill="#fde68a"/><text x="300" y="172" font-size="12">Pâncreas</text>
  <text x="97" y="296" font-size="12" text-anchor="middle">Ânus</text>
</svg>`

export default [
  {
    Id: "saude",
    Title: "Saúde individual e comunitária",
    Summary: [
      "Para a OMS, saúde é um estado de <b>completo bem-estar físico, mental e social</b>, e não apenas a ausência de doença.",
      "Determinantes da saúde: biológicos (genes, idade), comportamentais (alimentação, exercício, sono), ambientais e socioeconómicos.",
      "Doenças <b>transmissíveis</b> (causadas por microrganismos: gripe, tuberculose) e <b>não transmissíveis</b> (diabetes, doenças cardiovasculares, cancro).",
      "Promover a saúde: vacinação, higiene, saneamento, alimentação equilibrada, atividade física, evitar tabaco, álcool e outras drogas."
    ],
    Sections: [
      {
        Title: "Saúde individual e saúde comunitária",
        Html: `<p>A <b>saúde individual</b> depende das escolhas de cada pessoa. A <b>saúde comunitária</b> depende de medidas coletivas: água potável, recolha de lixo, vacinação, centros de saúde, informação. As duas ligam-se: quando muitos se vacinam, toda a comunidade fica protegida.</p>
        <div class="Box"><b>Exemplo:</b> lavar as mãos é uma medida individual; tratar a água da rede pública é uma medida comunitária.</div>`
      },
      {
        Title: "Substâncias psicoativas e medicamentos",
        Html: `<p>O <b>tabaco</b> contém nicotina (provoca dependência) e alcatrão (cancerígeno). O <b>álcool</b> é depressor do sistema nervoso e prejudica o fígado e o cérebro em crescimento. Os <b>medicamentos</b> só se tomam com indicação médica; os antibióticos mal usados criam bactérias resistentes.</p>`
      }
    ],
    Drawings: [Mk("Os determinantes da saúde.", Mind("Saúde", [["Biológicos", "genes, idade, sexo"], ["Estilo de vida", "alimentação, exercício, sono, consumos"], ["Ambiente", "água, ar, habitação"], ["Sociedade", "rendimento, escola, acesso a cuidados"]]))],
    Questions: [
      { Text: "Segundo a OMS, a saúde é:", Options: ["ausência de doença", "completo bem-estar físico, mental e social", "ter boa forma física", "não tomar medicamentos"], Answer: 1, Explain: "Definição da OMS." },
      { Text: "Qual é uma doença não transmissível?", Options: ["Gripe", "Tuberculose", "Diabetes", "Sarampo"], Answer: 2, Explain: "Não é causada por um microrganismo." },
      { Text: "Qual é uma medida de saúde comunitária?", Options: ["Tratar a água da rede pública", "Escovar os dentes", "Dormir 9 horas", "Comer fruta"], Answer: 0, Explain: "Beneficia toda a população." },
      { Text: "A substância do tabaco que causa dependência é a:", Answer: "nicotina", Explain: "O alcatrão é a principal substância cancerígena." },
      { Text: "Os antibióticos usados sem necessidade provocam:", Options: ["bactérias resistentes", "mais vitaminas", "imunidade a vírus", "nada"], Answer: 0, Explain: "Resistência aos antibióticos." }
    ]
  },
  {
    Id: "alimentacao",
    Title: "Alimentação saudável e nutrientes",
    Summary: [
      "Nutrientes: <b>glícidos</b> (energia), <b>lípidos</b> (energia e reserva), <b>proteínas</b> (construção e reparação), <b>vitaminas e sais minerais</b> (regulação), <b>água</b> e <b>fibras</b>.",
      "A <b>Roda dos Alimentos</b> portuguesa tem 7 grupos, com a água ao centro: cereais e tubérculos; hortícolas; fruta; lacticínios; carne, pescado e ovos; leguminosas; gorduras e óleos.",
      "Uma alimentação equilibrada é <b>completa</b>, <b>variada</b> e <b>equilibrada</b> (proporções certas).",
      "Erros alimentares levam a obesidade, diabetes tipo 2, hipertensão e cáries."
    ],
    Sections: [
      {
        Title: "Funções dos nutrientes",
        Html: `<table><tr><th>Nutriente</th><th>Função</th><th>Onde existe</th></tr>
        <tr><td>Glícidos</td><td>Energética</td><td>pão, massa, arroz, batata</td></tr>
        <tr><td>Lípidos</td><td>Energética e de reserva</td><td>azeite, manteiga, frutos secos</td></tr>
        <tr><td>Proteínas</td><td>Plástica (construção)</td><td>carne, peixe, ovos, feijão</td></tr>
        <tr><td>Vitaminas e sais minerais</td><td>Reguladora</td><td>fruta, hortícolas, leite</td></tr></table>`
      },
      {
        Title: "Dicas práticas",
        Html: `<ul><li>Faz 5 a 6 refeições por dia e nunca saltes o pequeno-almoço.</li><li>Prefere água às bebidas açucaradas.</li><li>Come fruta e hortícolas todos os dias.</li><li>Reduz o sal, o açúcar e os fritos.</li></ul>`
      }
    ],
    Drawings: [Mk("Roda dos Alimentos: proporções aproximadas de cada grupo.", Table(["Grupo", "Proporção"], [["Cereais, derivados e tubérculos", "28%"], ["Hortícolas", "23%"], ["Fruta", "20%"], ["Lacticínios", "18%"], ["Carne, pescado e ovos", "5%"], ["Leguminosas", "4%"], ["Gorduras e óleos", "2%"]], [260, 120]))],
    Questions: [
      { Text: "Os nutrientes com função plástica (construção) são:", Options: ["glícidos", "lípidos", "proteínas", "fibras"], Answer: 2, Explain: "Formam e reparam tecidos." },
      { Text: "Quantos grupos tem a Roda dos Alimentos portuguesa?", Answer: "7", Explain: "Mais a água, ao centro." },
      { Text: "O grupo com maior proporção na Roda dos Alimentos é:", Options: ["Fruta", "Cereais, derivados e tubérculos", "Lacticínios", "Gorduras"], Answer: 1, Explain: "Cerca de 28%." },
      { Text: "O azeite é rico em:", Options: ["proteínas", "lípidos", "vitamina C", "fibras"], Answer: 1, Explain: "É uma gordura." },
      { Text: "Uma alimentação deve ser completa, variada e ___.", Answer: "equilibrada", Explain: "As três regras da alimentação saudável." }
    ]
  },
  {
    Id: "digestivo",
    Title: "Sistema digestivo",
    Summary: [
      "Tubo digestivo: <b>boca → faringe → esófago → estômago → intestino delgado → intestino grosso → ânus</b>.",
      "Glândulas anexas: <b>glândulas salivares</b>, <b>fígado</b> (produz a bílis) e <b>pâncreas</b> (suco pancreático).",
      "Digestão <b>mecânica</b> (mastigação, movimentos peristálticos) e <b>química</b> (enzimas que transformam alimentos em nutrientes).",
      "A <b>absorção</b> dos nutrientes ocorre no <b>intestino delgado</b>, através das vilosidades intestinais; no intestino grosso absorve-se água."
    ],
    Sections: [
      {
        Title: "O caminho dos alimentos",
        Html: `<ol><li><b>Boca</b>: mastigação e saliva (amílase salivar começa a digerir o amido).</li>
        <li><b>Esófago</b>: o bolo alimentar desce por movimentos peristálticos.</li>
        <li><b>Estômago</b>: suco gástrico, ácido, com pepsina que digere proteínas → forma-se o quimo.</li>
        <li><b>Intestino delgado</b>: bílis (emulsiona gorduras), suco pancreático e suco intestinal completam a digestão → quilo. Os nutrientes passam para o sangue.</li>
        <li><b>Intestino grosso</b>: absorção de água e formação das fezes.</li></ol>`
      },
      {
        Title: "Saúde do sistema digestivo",
        Html: `<p>Problemas comuns: cáries, gastrite, úlceras, obstipação. Previnem-se com higiene oral, refeições a horas, mastigar bem, beber água e comer fibras (fruta, hortícolas, cereais integrais).</p>`
      }
    ],
    Drawings: [Mk("Órgãos do sistema digestivo (esquema simplificado).", Gut), Mk("Digestão química ao longo do tubo digestivo.", Table(["Local", "Suco / enzima", "O que digere"], [["Boca", "saliva (amílase)", "amido"], ["Estômago", "suco gástrico (pepsina)", "proteínas"], ["Intestino delgado", "bílis", "emulsiona gorduras"], ["Intestino delgado", "suco pancreático e intestinal", "glícidos, lípidos, proteínas"]], [110, 140, 130]))],
    Questions: [
      { Text: "Onde ocorre a absorção da maior parte dos nutrientes?", Options: ["Estômago", "Intestino delgado", "Intestino grosso", "Esófago"], Answer: 1, Explain: "Através das vilosidades." },
      { Text: "A bílis é produzida pelo:", Options: ["pâncreas", "fígado", "estômago", "intestino grosso"], Answer: 1, Explain: "Fica armazenada na vesícula biliar." },
      { Text: "A pepsina digere:", Options: ["amido", "proteínas", "gorduras", "fibras"], Answer: 1, Explain: "Enzima do suco gástrico." },
      { Text: "No intestino grosso absorve-se sobretudo:", Answer: "água", Explain: "E formam-se as fezes." },
      { Text: "Os movimentos que fazem avançar os alimentos chamam-se:", Options: ["peristálticos", "respiratórios", "reflexos", "cardíacos"], Answer: 0, Explain: "Contrações musculares do tubo digestivo." },
      { Text: "Qual NÃO é uma glândula anexa?", Options: ["Fígado", "Pâncreas", "Glândulas salivares", "Esófago"], Answer: 3, Explain: "O esófago faz parte do tubo digestivo." }
    ]
  },
  {
    Id: "cardiovascular",
    Title: "Sistema cardiovascular e linfático",
    Summary: [
      "O <b>coração</b> tem 4 cavidades: 2 <b>aurículas</b> (recebem sangue) e 2 <b>ventrículos</b> (enviam sangue). O lado direito tem sangue venoso; o esquerdo, arterial.",
      "Vasos: <b>artérias</b> (saem do coração), <b>veias</b> (chegam ao coração) e <b>capilares</b> (trocas com as células).",
      "Sangue: <b>plasma</b>, <b>glóbulos vermelhos</b> (transportam O₂ com a hemoglobina), <b>glóbulos brancos</b> (defesa) e <b>plaquetas</b> (coagulação).",
      "Circulação <b>dupla, completa e fechada</b>: pequena circulação (coração → pulmões → coração) e grande circulação (coração → corpo → coração).",
      "O sistema <b>linfático</b> (linfa, vasos e gânglios linfáticos) devolve líquido ao sangue e participa na defesa."
    ],
    Sections: [
      {
        Title: "As duas circulações",
        Html: `<p><b>Pequena circulação (pulmonar)</b>: ventrículo direito → artéria pulmonar → pulmões (o sangue recebe O₂) → veias pulmonares → aurícula esquerda.</p>
        <p><b>Grande circulação (sistémica)</b>: ventrículo esquerdo → artéria aorta → órgãos (o sangue deixa O₂ e recolhe CO₂) → veias cavas → aurícula direita.</p>
        <div class="Box">Cuidado: a <b>artéria pulmonar</b> transporta sangue venoso e as <b>veias pulmonares</b> transportam sangue arterial.</div>`
      },
      {
        Title: "Ciclo cardíaco e saúde",
        Html: `<p>O coração contrai (<b>sístole</b>) e relaxa (<b>diástole</b>). As válvulas impedem o sangue de voltar para trás. Doenças: hipertensão, aterosclerose (gordura nas artérias), enfarte do miocárdio e AVC. Previnem-se com exercício, pouco sal e gordura, e não fumar.</p>`
      }
    ],
    Drawings: [Mk("As quatro cavidades do coração.", Heart), Mk("Percurso da grande circulação.", Flow(["Ventrículo esquerdo", "Artéria aorta", "Capilares dos órgãos: entrega de O₂ e nutrientes", "Veias cavas", "Aurícula direita"]))],
    Questions: [
      { Text: "Quantas cavidades tem o coração humano?", Answer: "4", Explain: "2 aurículas e 2 ventrículos." },
      { Text: "As células que transportam oxigénio são:", Options: ["glóbulos brancos", "plaquetas", "glóbulos vermelhos", "neurónios"], Answer: 2, Explain: "Contêm hemoglobina." },
      { Text: "A artéria aorta sai do:", Options: ["ventrículo esquerdo", "ventrículo direito", "aurícula direita", "pulmão"], Answer: 0, Explain: "Inicia a grande circulação." },
      { Text: "As veias pulmonares transportam sangue:", Options: ["venoso", "arterial", "sem oxigénio", "linfa"], Answer: 1, Explain: "Vêm dos pulmões, ricas em O₂." },
      { Text: "A contração do coração chama-se:", Options: ["diástole", "sístole", "hematose", "peristaltismo"], Answer: 1, Explain: "Diástole é o relaxamento." },
      { Text: "As plaquetas participam na:", Options: ["coagulação", "digestão", "respiração", "visão"], Answer: 0, Explain: "Formam o coágulo." }
    ]
  },
  {
    Id: "respiratorio",
    Title: "Sistema respiratório",
    Summary: [
      "Vias respiratórias: <b>fossas nasais → faringe → laringe → traqueia → brônquios → bronquíolos → alvéolos pulmonares</b>.",
      "<b>Hematose</b>: trocas gasosas nos alvéolos — o O₂ passa para o sangue e o CO₂ passa para o ar, por difusão.",
      "Ventilação: na <b>inspiração</b> o diafragma contrai e desce e o tórax aumenta de volume; na <b>expiração</b> acontece o contrário.",
      "<b>Respiração celular</b> (nas mitocôndrias): glicose + oxigénio → dióxido de carbono + água + <b>energia</b>."
    ],
    Sections: [
      {
        Title: "Porque respiramos?",
        Html: `<p>As células precisam de energia, que obtêm da glicose com a ajuda do oxigénio. O sistema respiratório capta O₂ e elimina o CO₂ produzido. Respirar pelo nariz é melhor: o ar é filtrado, aquecido e humedecido.</p>`
      },
      {
        Title: "Doenças e prevenção",
        Html: `<p>Asma, bronquite, pneumonia e cancro do pulmão. O tabaco é a principal causa evitável de doença respiratória. A poluição do ar também agrava estas doenças.</p>`
      }
    ],
    Drawings: [Mk("O percurso do ar.", Flow(["Fossas nasais (filtram e aquecem)", "Faringe e laringe", "Traqueia", "Brônquios e bronquíolos", "Alvéolos: hematose (O₂ entra no sangue, CO₂ sai)"])), Mk("Inspiração e expiração.", Compare("Inspiração", ["diafragma contrai e desce", "costelas sobem", "volume do tórax aumenta", "o ar entra"], "Expiração", ["diafragma relaxa e sobe", "costelas descem", "volume do tórax diminui", "o ar sai"]))],
    Questions: [
      { Text: "A hematose ocorre nos:", Options: ["brônquios", "alvéolos pulmonares", "fossas nasais", "traqueia"], Answer: 1, Explain: "Paredes muito finas e muitos capilares." },
      { Text: "Na inspiração o diafragma:", Options: ["contrai e desce", "relaxa e sobe", "não se move", "sai do tórax"], Answer: 0, Explain: "O tórax aumenta de volume." },
      { Text: "A respiração celular ocorre nas:", Options: ["mitocôndrias", "ribossomas", "núcleo", "membranas"], Answer: 0, Explain: "Produz energia para a célula." },
      { Text: "Que gás é eliminado na expiração em maior quantidade do que no ar inspirado?", Answer: ["CO2", "CO₂", "dióxido de carbono"], Explain: "Resulta da respiração celular." },
      { Text: "A principal causa evitável de doença respiratória é:", Options: ["o tabaco", "o exercício", "a fruta", "o sono"], Answer: 0, Explain: "Causa bronquite e cancro." }
    ]
  },
  {
    Id: "excretor",
    Title: "Sistema excretor (urinário)",
    Summary: [
      "Excretar é eliminar os resíduos do metabolismo: <b>pulmões</b> (CO₂), <b>pele</b> (suor) e <b>rins</b> (urina).",
      "Sistema urinário: <b>rins → ureteres → bexiga → uretra</b>.",
      "A unidade funcional do rim é o <b>nefrónio</b>: filtra o sangue e forma a urina (filtração, reabsorção e secreção).",
      "A urina contém água, ureia e sais. Os rins regulam a água e os sais do organismo."
    ],
    Sections: [
      {
        Title: "Como se forma a urina",
        Html: `<ol><li><b>Filtração</b>: o sangue é filtrado no nefrónio.</li><li><b>Reabsorção</b>: substâncias úteis (glicose, água, sais) voltam ao sangue.</li><li><b>Secreção</b>: outras substâncias passam do sangue para a urina.</li></ol>
        <p>Beber água suficiente previne cálculos renais (pedras nos rins). Quando os rins deixam de funcionar, faz-se <b>hemodiálise</b> ou transplante.</p>`
      }
    ],
    Drawings: [Mk("Órgãos excretores e o que eliminam.", Mind("Excreção", [["Rins", "urina: água, ureia, sais"], ["Pulmões", "dióxido de carbono"], ["Pele", "suor: água e sais"]]))],
    Questions: [
      { Text: "A unidade funcional do rim é o:", Answer: "nefrónio", Explain: "Cada rim tem cerca de um milhão." },
      { Text: "A urina é armazenada na:", Options: ["bexiga", "uretra", "vesícula", "aorta"], Answer: 0, Explain: "Depois sai pela uretra." },
      { Text: "Os rins ligam-se à bexiga pelos:", Options: ["ureteres", "uretra", "brônquios", "capilares"], Answer: 0, Explain: "Um ureter por rim." },
      { Text: "Qual NÃO é órgão excretor?", Options: ["Rins", "Pele", "Pulmões", "Estômago"], Answer: 3, Explain: "O estômago é digestivo." },
      { Text: "O tratamento quando os rins falham chama-se:", Options: ["hemodiálise", "vacinação", "transfusão", "biopsia"], Answer: 0, Explain: "Filtra o sangue artificialmente." }
    ]
  }
]
