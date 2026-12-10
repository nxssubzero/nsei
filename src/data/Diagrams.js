const Colors = ["#4f46e5", "#0ea5e9", "#16a34a", "#f97316", "#e11d48", "#7c3aed"]
const Tint = ["rgba(120,130,170,.22)", "rgba(120,130,170,.1)"]
const White = 'class="W"'

const Esc = Text => String(Text).replace(/&/g, "&amp;").replace(/</g, "&lt;")
const Svg = (Height, Body) => `<svg viewBox="0 0 400 ${Height}" xmlns="http://www.w3.org/2000/svg" role="img">${Body}</svg>`
const Txt = (X, Y, Text, Size = 13, Extra = "") => `<text x="${X}" y="${Y}" font-size="${Size}" ${Extra}>${Esc(Text)}</text>`
const Mid = 'text-anchor="middle"'

function Wrap(Text, Max) {
  const Out = []
  let Line = ""
  for (const Word of Text.split(" ")) {
    if ((Line + " " + Word).trim().length > Max && Line) {
      Out.push(Line)
      Line = Word
    } else Line = (Line + " " + Word).trim()
  }
  Out.push(Line)
  return Out
}

export function Flow(Steps) {
  let Y = 8
  let Body = ""
  Steps.forEach((Step, I) => {
    const Lines = Wrap(Step, 44)
    const H = 14 + Lines.length * 17
    Body += `<rect x="30" y="${Y}" width="340" height="${H}" rx="10" fill="${Colors[I % 6]}"/>`
    Body += Lines.map((L, N) => Txt(200, Y + 20 + N * 17, L, 13, `${Mid} ${White}`)).join("")
    Y += H
    if (I < Steps.length - 1) {
      Body += `<path d="M200 ${Y + 2} V${Y + 14} m-6 -6 l6 6 l6 -6" fill="none" stroke="#94a3b8" stroke-width="2"/>`
      Y += 18
    }
  })
  return Svg(Y + 8, Body)
}

export function Table(Head, Rows, Widths) {
  const Xs = Widths.map((W, I) => Widths.slice(0, I).reduce((A, B) => A + B, 10))
  let Y = 8
  let Body = ""
  const Row = (Cells, Fill, Extra) => {
    const Cols = Cells.map((C, I) => Wrap(C, Math.floor(Widths[I] / 6.3)))
    const H = Math.max(...Cols.map(C => C.length)) * 15 + 10
    Body += `<rect x="10" y="${Y}" width="380" height="${H}" fill="${Fill}"/>`
    Body += Cols.map((C, I) => C.map((L, N) => Txt(Xs[I] + 6, Y + 17 + N * 15, L, 12, Extra)).join("")).join("")
    Y += H
  }
  Row(Head, Colors[0], `${White} font-weight="700"`)
  Rows.forEach((R, I) => Row(R, Tint[I % 2], ""))
  return Svg(Y + 8, Body)
}

export function Mind(Center, Nodes) {
  const W = Math.floor(380 / Nodes.length) - 8
  const Cols = Nodes.map(N => Wrap(N[1], Math.floor(W / 6.2)))
  const Max = Math.max(...Cols.map(C => C.length))
  let Body = `<rect x="90" y="8" width="220" height="34" rx="17" fill="#1e293b"/>` + Txt(200, 30, Center, 14, `${Mid} ${White} font-weight="700"`)
  Nodes.forEach((Node, I) => {
    const X = 10 + I * (W + 8)
    Body += `<path d="M200 42 V58 H${X + W / 2} V70" fill="none" stroke="#94a3b8" stroke-width="2"/>`
    Body += `<rect x="${X}" y="70" width="${W}" height="${36 + Max * 15}" rx="10" fill="${Tint[0]}" stroke="${Colors[I % 6]}" stroke-width="2"/>`
    Body += `<rect x="${X}" y="70" width="${W}" height="26" rx="10" fill="${Colors[I % 6]}"/>`
    Body += Txt(X + W / 2, 88, Node[0], 12, `${Mid} ${White} font-weight="700"`)
    Body += Cols[I].map((L, K) => Txt(X + 6, 114 + K * 15, L, 11.5)).join("")
  })
  return Svg(70 + 36 + Max * 15 + 12, Body)
}

export function Timeline(Events) {
  const Start = 10
  let Y = Start
  let Body = ""
  Events.forEach(([Date, Text], I) => {
    const Lines = Wrap(Text, 40)
    Body += Txt(62, Y + 14, Date, 13, 'text-anchor="end" font-weight="700"')
    Body += `<circle cx="74" cy="${Y + 10}" r="6" fill="${Colors[I % 6]}"/>`
    Body += Lines.map((L, N) => Txt(90, Y + 14 + N * 15, L, 12.5)).join("")
    Y += Math.max(Lines.length * 15, 18) + 12
  })
  return Svg(Y + 4, `<line x1="74" y1="${Start + 10}" x2="74" y2="${Y - 14}" stroke="#94a3b8" stroke-width="3"/>` + Body)
}

export function Compare(TitleA, ListA, TitleB, ListB) {
  const Cols = [[TitleA, ListA, Colors[0]], [TitleB, ListB, Colors[3]]]
  const Lines = Cols.map(([, List]) => List.map(Item => Wrap("• " + Item, 27)))
  const Rows = Math.max(...Lines.map(L => L.flat().length))
  let Body = ""
  Cols.forEach(([Title, , Color], I) => {
    const X = 10 + I * 195
    Body += `<rect x="${X}" y="8" width="185" height="${40 + Rows * 15}" rx="10" fill="${Tint[0]}" stroke="${Color}" stroke-width="2"/>`
    Body += `<rect x="${X}" y="8" width="185" height="28" rx="10" fill="${Color}"/>` + Txt(X + 92, 27, Title, 13, `${Mid} ${White} font-weight="700"`)
    Body += Lines[I].flat().map((L, N) => Txt(X + 8, 56 + N * 15, L, 12)).join("")
  })
  return Svg(64 + Rows * 15, Body)
}

const Pt = (Angle, R = 85, Cx = 200, Cy = 105) => [Cx + R * Math.cos((Angle * Math.PI) / 180), Cy - R * Math.sin((Angle * Math.PI) / 180)]

function Circ() {
  const [Ax, Ay] = Pt(215)
  const [Bx, By] = Pt(325)
  const [Px, Py] = Pt(90)
  return Svg(230, `<circle cx="200" cy="105" r="85" fill="none" stroke="#334155" stroke-width="2"/>
    <path d="M${Ax} ${Ay} L200 105 L${Bx} ${By}" fill="none" stroke="#e11d48" stroke-width="3"/>
    <path d="M${Ax} ${Ay} L${Px} ${Py} L${Bx} ${By}" fill="none" stroke="#4f46e5" stroke-width="3"/>
    <path d="M${Ax} ${Ay} A85 85 0 0 0 ${Bx} ${By}" fill="none" stroke="#f97316" stroke-width="6"/>
    ${Txt(200, 140, "110°", 13, `${Mid} font-weight="700"`)}${Txt(200, 52, "55°", 13, `${Mid} font-weight="700"`)}
    ${Txt(206, 105, "O", 12)}${Txt(Px - 4, Py - 6, "P", 12)}${Txt(Ax - 18, Ay + 6, "A", 12)}${Txt(Bx + 6, By + 6, "B", 12)}
    ${Txt(200, 205, "Ângulo ao centro = arco AB = 110° · Ângulo inscrito = metade = 55°", 11.5, Mid)}
    ${Txt(200, 222, "(vermelho: ao centro · azul: inscrito · laranja: arco)", 11, Mid)}`)
}

function Dice() {
  const Dots = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
  let Body = ""
  for (let N = 1; N <= 6; N++) {
    const X = 25 + (N - 1) * 60
    Body += `<rect x="${X}" y="30" width="50" height="50" rx="8" fill="${N % 2 ? Tint[0] : Colors[2]}" stroke="#334155" stroke-width="2"/>`
    Body += Dots[N].map(D => `<circle cx="${X + 12 + (D % 3) * 13}" cy="${42 + Math.floor(D / 3) * 13}" r="3.5" fill="${N % 2 ? "#334155" : "#fff"}"/>`).join("")
  }
  Body += Txt(200, 115, "Casos possíveis: 6 · Casos favoráveis a «par»: 3 (2, 4, 6)", 12.5, Mid)
  Body += Txt(200, 140, "P(par) = 3/6 = 1/2 = 0,5 = 50%", 15, `${Mid} font-weight="700"`)
  Body += Txt(200, 165, "P(A) = casos favoráveis ÷ casos possíveis", 12.5, Mid)
  return Svg(180, Body)
}

function Tenses() {
  return Svg(200, `<line x1="20" y1="110" x2="380" y2="110" stroke="#334155" stroke-width="3"/><path d="M380 110 l-10 -6 v12z" fill="#334155"/>
    <circle cx="90" cy="110" r="7" fill="${Colors[1]}"/>${Txt(90, 90, "Past Simple", 13, `${Mid} font-weight="700"`)}${Txt(90, 136, "terminou", 12, Mid)}${Txt(90, 152, "yesterday, ago, in 2019", 11, Mid)}
    <rect x="170" y="103" width="130" height="14" rx="7" fill="${Colors[3]}"/><circle cx="300" cy="110" r="9" fill="#e11d48"/>
    ${Txt(235, 90, "Present Perfect", 13, `${Mid} font-weight="700"`)}${Txt(235, 136, "ligação ao presente", 12, Mid)}${Txt(235, 152, "since, for, ever, never, just", 11, Mid)}
    ${Txt(300, 176, "agora", 12, `${Mid} font-weight="700"`)}`)
}

function Passive() {
  const Box = (X, Y, W, Text, Color) => `<rect x="${X}" y="${Y}" width="${W}" height="34" rx="8" fill="${Color}"/>` + Txt(X + W / 2, Y + 22, Text, 13, `${Mid} ${White}`)
  return Svg(190, `${Txt(10, 20, "Ativa", 12, 'font-weight="700"')}${Box(10, 28, 110, "Shakespeare", Colors[1])}${Box(130, 28, 110, "wrote", Colors[2])}${Box(250, 28, 110, "Hamlet", Colors[3])}
    ${Txt(10, 112, "Passiva", 12, 'font-weight="700"')}${Box(10, 120, 110, "Hamlet", Colors[3])}${Box(130, 120, 110, "was written", Colors[2])}${Box(250, 120, 130, "by Shakespeare", Colors[1])}
    <path d="M305 64 C305 90 65 90 65 118" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4"/><path d="M65 118 l-5 -8 h10z" fill="#94a3b8"/>
    ${Txt(200, 180, "to be (no mesmo tempo) + particípio passado", 12, Mid)}`)
}

function MotionGraphs() {
  const Axes = X => `<line x1="${X}" y1="20" x2="${X}" y2="150" stroke="#334155" stroke-width="2"/><line x1="${X}" y1="150" x2="${X + 160}" y2="150" stroke="#334155" stroke-width="2"/>`
  return Svg(210, `${Axes(30)}${Axes(220)}
    <line x1="30" y1="150" x2="180" y2="40" stroke="${Colors[0]}" stroke-width="3"/>
    <line x1="220" y1="70" x2="370" y2="70" stroke="${Colors[0]}" stroke-width="3"/><line x1="220" y1="150" x2="370" y2="40" stroke="${Colors[3]}" stroke-width="3"/>
    ${Txt(30, 14, "x (m)", 12)}${Txt(160, 168, "t (s)", 12)}${Txt(220, 14, "v (m/s)", 12)}${Txt(350, 168, "t (s)", 12)}
    ${Txt(105, 188, "MRU: reta inclinada", 12, Mid)}${Txt(105, 204, "(posição-tempo)", 11, Mid)}
    ${Txt(300, 62, "MRU: v constante", 11.5, Mid)}${Txt(310, 100, "MRUA: v aumenta", 11.5, `${Mid} style="fill:${Colors[3]}"`)}
    ${Txt(300, 188, "velocidade-tempo", 12, Mid)}`)
}

function Forces() {
  const Arrow = (X1, Y1, X2, Y2, Color, Label, Lx, Ly) => `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${Color}" stroke-width="4"/><circle cx="${X2}" cy="${Y2}" r="5" fill="${Color}"/>` + Txt(Lx, Ly, Label, 13, 'font-weight="700"')
  return Svg(240, `<rect x="165" y="90" width="70" height="44" rx="6" fill="${Tint[0]}" stroke="#334155" stroke-width="2"/><line x1="40" y1="134" x2="360" y2="134" stroke="#334155" stroke-width="3"/>
    ${Arrow(200, 90, 200, 30, Colors[2], "N (normal)", 210, 40)}${Arrow(200, 134, 200, 200, Colors[4], "P = m × g", 210, 196)}
    ${Arrow(235, 112, 330, 112, Colors[0], "F", 335, 116)}${Arrow(165, 112, 90, 112, Colors[3], "atrito", 40, 106)}
    ${Txt(200, 234, "F resultante = F − atrito → F = m × a", 12, Mid)}`)
}

function Atom() {
  const Ring = (R, N) => `<circle cx="200" cy="105" r="${R}" fill="none" stroke="#94a3b8" stroke-width="2"/>` + Array.from({ length: N }, (_, I) => { const [X, Y] = Pt((360 / N) * I + 20, R); return `<circle cx="${X}" cy="${Y}" r="5" fill="${Colors[1]}"/>` }).join("")
  return Svg(220, `${Ring(34, 2)}${Ring(60, 8)}${Ring(86, 1)}<circle cx="200" cy="105" r="16" fill="${Colors[4]}"/>${Txt(200, 109, "11p 12n", 9, `${Mid} ${White}`)}
    ${Txt(305, 40, "Sódio (Na)", 13, 'font-weight="700"')}${Txt(305, 58, "Z = 11 · A = 23", 12)}${Txt(305, 74, "eletrões: 2 · 8 · 1", 12)}${Txt(305, 90, "1 eletrão de valência", 12)}${Txt(305, 106, "→ perde-o e forma Na⁺", 12)}`)
}

function Ph() {
  const Stops = ["#dc2626", "#f97316", "#facc15", "#22c55e", "#0ea5e9", "#4f46e5", "#7c3aed"].map((C, I) => `<stop offset="${(I / 6) * 100}%" stop-color="${C}"/>`).join("")
  const Ticks = Array.from({ length: 15 }, (_, I) => Txt(20 + I * (360 / 14), 120, I, 11, Mid)).join("")
  const Mark = (Value, Label, Row) => { const X = 20 + Value * (360 / 14); return `<line x1="${X}" y1="104" x2="${X}" y2="${130 + Row * 18}" stroke="#334155" stroke-dasharray="3"/>` + Txt(X, 142 + Row * 18, Label, 11.5, Mid) }
  return Svg(175, `<defs><linearGradient id="Ph">${Stops}</linearGradient></defs><rect x="20" y="64" width="360" height="40" rx="8" fill="url(#Ph)"/>${Ticks}
    ${Txt(80, 54, "ÁCIDO", 13, `${Mid} font-weight="700"`)}${Txt(200, 54, "NEUTRO", 13, `${Mid} font-weight="700"`)}${Txt(320, 54, "BÁSICO", 13, `${Mid} font-weight="700"`)}
    ${Mark(2, "limão", 0)}${Mark(7, "água pura", 0)}${Mark(9, "bicarbonato", 1)}${Mark(12, "lixívia", 0)}`)
}

function Energy() {
  return Svg(220, `<polygon points="30,190 370,190 30,50" fill="${Tint[0]}" stroke="#334155" stroke-width="2"/>
    <circle cx="48" cy="38" r="12" fill="${Colors[4]}"/><circle cx="330" cy="176" r="12" fill="${Colors[4]}" opacity=".6"/>
    ${Txt(70, 36, "Ep máxima · Ec = 0", 12.5, 'font-weight="700"')}${Txt(228, 160, "Ec máxima · Ep = 0", 12.5, 'font-weight="700"')}
    <path d="M70 62 Q200 130 316 166" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5"/>
    ${Txt(200, 210, "Em = Ec + Ep = constante (sem atrito)", 12, Mid)}${Txt(20, 120, "Ep = m·g·h", 12)}${Txt(250, 130, "Ec = ½·m·v²", 12)}`)
}

function Cycle() {
  const Day = 360 / 28
  const Seg = (From, To, Color, Label) => `<rect x="${20 + (From - 1) * Day}" y="70" width="${(To - From + 1) * Day}" height="36" fill="${Color}"/>` + Txt(20 + ((From + To) / 2 - 0.5) * Day, 126, Label, 11, Mid)
  return Svg(190, `${Seg(1, 5, Colors[4], "dias 1-5")}${Seg(6, 13, "#f9a8d4", "dias 6-13")}${Seg(14, 14, "#facc15", "14")}${Seg(15, 28, Colors[1], "dias 15-28")}
    ${Txt(55, 56, "menstruação", 11.5, Mid)}${Txt(140, 56, "fase folicular", 11.5, Mid)}${Txt(215, 40, "ovulação", 11.5, `${Mid} font-weight="700"`)}${Txt(300, 56, "fase lútea", 11.5, Mid)}
    ${Txt(200, 160, "Ciclo médio de 28 dias · a ovulação ocorre por volta do dia 14", 12, Mid)}`)
}

function Globe() {
  const Chord = Lat => { const Y = 105 - 85 * Math.sin((Lat * Math.PI) / 180); const W = 85 * Math.cos((Lat * Math.PI) / 180); return `<line x1="${200 - W}" y1="${Y}" x2="${200 + W}" y2="${Y}" stroke="#94a3b8"/>` }
  const Meridian = Lon => `<ellipse cx="200" cy="105" rx="${85 * Math.sin((Lon * Math.PI) / 180)}" ry="85" fill="none" stroke="#94a3b8"/>`
  return Svg(220, `<circle cx="200" cy="105" r="85" fill="${Tint[1]}" stroke="#334155" stroke-width="2"/>${[30, 60, -30, -60].map(Chord).join("")}${[30, 60].map(Meridian).join("")}
    <line x1="115" y1="105" x2="285" y2="105" stroke="${Colors[4]}" stroke-width="3"/><line x1="200" y1="20" x2="200" y2="190" stroke="${Colors[0]}" stroke-width="3"/>
    ${Txt(292, 110, "Equador · latitude 0°", 12, `style="fill:${Colors[4]}" font-weight="700"`)}${Txt(205, 14, "Greenwich · longitude 0°", 12, `style="fill:${Colors[0]}" font-weight="700"`)}
    ${Txt(12, 40, "Latitude: 0° a 90° N/S", 11.5)}${Txt(12, 58, "Longitude: 0° a 180° E/O", 11.5)}${Txt(12, 200, "Portugal: ≈ 37°-42° N · 6°-9,5° O", 11.5)}`)
}

function Sentence() {
  const Box = (X, W, Text, Color) => `<rect x="${X}" y="30" width="${W}" height="34" rx="8" fill="${Color}"/>` + Txt(X + W / 2, 52, Text, 13, `${Mid} ${White}`)
  return Svg(160, `${Box(10, 78, "O João", Colors[0])}${Box(94, 92, "ofereceu", Colors[2])}${Box(192, 96, "um livro", Colors[3])}${Box(294, 96, "à Ana", Colors[4])}
    ${Txt(49, 86, "sujeito", 12, Mid)}${Txt(140, 86, "verbo", 12, Mid)}${Txt(240, 86, "CD", 12, Mid)}${Txt(342, 86, "CI", 12, Mid)}
    <path d="M94 100 H390" stroke="#94a3b8" stroke-width="2"/>${Txt(242, 118, "predicado", 12.5, `${Mid} font-weight="700"`)}
    ${Txt(200, 148, "CD: ofereceu-o · CI: ofereceu-lhe", 12, Mid)}`)
}

function Sonnet() {
  const Rows = [["A", 0], ["B", 0], ["B", 0], ["A", 0], ["A", 1], ["B", 1], ["B", 1], ["A", 1], ["C", 2], ["D", 2], ["C", 2], ["D", 3], ["C", 3], ["D", 3]]
  const Names = ["Quarteto 1", "Quarteto 2", "Terceto 1", "Terceto 2"]
  let Body = ""
  Rows.forEach(([Rhyme, G], I) => {
    const Y = 10 + I * 15 + G * 8
    Body += `<rect x="110" y="${Y}" width="250" height="12" rx="4" fill="${Colors[G]}" opacity="${0.55 + (Rhyme.charCodeAt(0) % 3) * 0.15}"/>` + Txt(100, Y + 10, Rhyme, 11, 'text-anchor="end" font-weight="700"')
  })
  const Starts = [0, 4, 8, 11]
  Names.forEach((N, I) => { Body += Txt(8, 10 + Starts[I] * 15 + I * 8 + 22, N, 12, 'font-weight="700"') })
  return Svg(250, Body)
}

export const Mk = (Caption, Svg) => ({ Caption, Svg })

export const Diagrams = {
  "matematica/equacoes": [Mk("Roteiro para resolver uma equação do 2.º grau.", Flow(["Escreve na forma ax² + bx + c = 0", "Identifica a, b e c", "Calcula Δ = b² − 4ac", "Δ > 0: 2 soluções · Δ = 0: 1 solução · Δ < 0: nenhuma", "x = (−b ± √Δ) / 2a"]))],
  "matematica/circunferencia": [Mk("O ângulo inscrito mede metade do ângulo ao centro que compreende o mesmo arco.", Circ())],
  "matematica/probabilidades": [Mk("Probabilidade de sair um número par num dado.", Dice())],
  "matematica/inequacoes": [Mk("Como resolver uma inequação.", Flow(["Resolve como se fosse uma equação", "Multiplicaste ou dividiste por número negativo? Inverte o sentido (< vira >)", "Escreve a solução como intervalo, por exemplo ]5, +∞["]))],
  "matematica/trigonometria": [Mk("Qual razão usar?", Table(["Conheço", "Quero", "Uso"], [["oposto e hipotenusa", "ângulo", "sen α"], ["adjacente e hipotenusa", "ângulo", "cos α"], ["oposto e adjacente", "ângulo", "tg α"], ["ângulo e um lado", "outro lado", "sen, cos ou tg"]], [130, 110, 140]))],
  "portugues/lusiadas": [Mk("A viagem de Vasco da Gama (plano da viagem).", Timeline([["Canto I", "Concílio dos deuses; partida de Lisboa"], ["Canto II", "Mombaça e Melinde"], ["Canto V", "Adamastor, no Cabo das Tormentas"], ["Canto VI", "Tempestade; chegada a Calecute (1498)"], ["Canto IX-X", "Ilha dos Amores e Máquina do Mundo"]]))],
  "portugues/barca": [Mk("As duas barcas do Auto.", Compare("Barca do Inferno", ["Fidalgo", "Onzeneiro", "Sapateiro", "Frade e Florença", "Brísida Vaz", "Judeu", "Corregedor e Procurador", "Enforcado"], "Barca da Glória", ["Parvo", "Quatro Cavaleiros (morreram pela fé)"]))],
  "portugues/lirica": [Mk("Estrutura e rima do soneto camoniano.", Sonnet())],
  "portugues/gramatica": [Mk("Funções sintáticas numa frase.", Sentence())],
  "portugues/figuras": [Mk("Os recursos expressivos mais usados.", Table(["Recurso", "Exemplo"], [["Comparação", "forte como um touro"], ["Metáfora", "o tempo é um rio"], ["Personificação", "o vento sussurrava"], ["Hipérbole", "mil anos à espera"], ["Aliteração", "o rato roeu a roupa"], ["Antítese", "luz e escuridão"]], [130, 250]))],
  "portugues/opiniao": [Mk("Estrutura do texto de opinião.", Flow(["Introdução: tema e tese", "Desenvolvimento: argumentos e exemplos, ligados por conetores", "Conclusão: reforça a tese"]))],
  "ingles/tenses": [Mk("Past Simple e Present Perfect numa linha do tempo.", Tenses())],
  "ingles/conditionals": [Mk("Os quatro tipos de conditionals.", Table(["Tipo", "If…", "Resultado"], [["Zero", "present", "present"], ["First", "present", "will + verbo"], ["Second", "past simple", "would + verbo"], ["Third", "past perfect", "would have + particípio"]], [70, 120, 190]))],
  "ingles/passive": [Mk("Da ativa para a passiva.", Passive())],
  "ingles/reported": [Mk("O que muda no discurso indireto.", Table(["Direto", "Indireto"], [["present simple", "past simple"], ["past simple", "past perfect"], ["will", "would"], ["can", "could"], ["tomorrow / here", "the next day / there"]], [190, 190]))],
  "ingles/modals": [Mk("Modais e o seu significado.", Table(["Modal", "Uso", "Exemplo"], [["can", "capacidade", "I can swim"], ["should", "conselho", "You should rest"], ["must", "obrigação", "You must stop"], ["mustn't", "proibição", "You mustn't smoke"], ["don't have to", "não é preciso", "You don't have to pay"]], [90, 110, 180]))],
  "ingles/relative": [Mk("Pronomes relativos.", Table(["Pronome", "Refere-se a", "Exemplo"], [["who", "pessoas", "the girl who sings"], ["which", "coisas", "the book which I read"], ["whose", "posse", "the boy whose bike…"], ["where", "lugares", "the town where I live"]], [80, 100, 200]))],
  "frances/passe-compose": [Mk("Como formar o passé composé.", Flow(["sujeito + avoir ou être (presente)", "+ participe passé", "Com être, o particípio concorda: elle est partie"]))],
  "frances/futur": [Mk("Terminações do futur simple.", Table(["Pessoa", "Terminação", "parler"], [["je", "-ai", "parlerai"], ["tu", "-as", "parleras"], ["il / elle", "-a", "parlera"], ["nous", "-ons", "parlerons"], ["vous", "-ez", "parlerez"], ["ils / elles", "-ont", "parleront"]], [110, 110, 160]))],
  "frances/pronoms": [Mk("Pronomes complemento.", Table(["Pronome", "Substitui", "Exemplo"], [["le / la / les", "COD", "Je la vois"], ["lui / leur", "COI (pessoas)", "Je lui parle"], ["y", "lugar com à", "J'y vais"], ["en", "de + coisa", "J'en veux"]], [100, 120, 160]))],
  "frances/vocabulaire": [Mk("Pedir direções.", Flow(["Excusez-moi, où est la gare ?", "Allez tout droit.", "Tournez à gauche / à droite.", "C'est à cinq minutes. — Merci ! — De rien."]))],
  "frances/quotidien": [Mk("Artigos partitivos.", Table(["Artigo", "Quando", "Exemplo"], [["du", "masculino", "du pain"], ["de la", "feminino", "de la confiture"], ["de l'", "vogal", "de l'eau"], ["des", "plural", "des fruits"], ["pas de", "negativa", "pas de viande"]], [90, 110, 180]))],
  "frances/pronominaux": [Mk("Presente de se lever.", Table(["Pessoa", "Forma"], [["je", "me lève"], ["tu", "te lèves"], ["il / elle", "se lève"], ["nous", "nous levons"], ["vous", "vous levez"], ["ils / elles", "se lèvent"]], [150, 230]))],
  "fisico-quimica/movimentos": [Mk("Gráficos de MRU e MRUA.", MotionGraphs())],
  "fisico-quimica/forcas": [Mk("Forças aplicadas num corpo em movimento.", Forces())],
  "fisico-quimica/eletricidade": [Mk("Série ou paralelo?", Compare("Em série", ["mesma corrente", "tensões somam-se", "se uma lâmpada fundir, todas apagam"], "Em paralelo", ["mesma tensão", "correntes somam-se", "cada ramo funciona sozinho"]))],
  "fisico-quimica/quimica": [Mk("Átomo de sódio: protões e neutrões no núcleo, eletrões em camadas.", Atom())],
  "fisico-quimica/acidos": [Mk("A escala de pH.", Ph())],
  "fisico-quimica/energia": [Mk("Transformação de energia numa descida.", Energy())],
  "ciencias-naturais/adn": [Mk("Do gene à proteína.", Flow(["ADN no núcleo (gene)", "Transcrição → ARN mensageiro", "O ARNm sai do núcleo", "Tradução nos ribossomas (3 bases = 1 aminoácido)", "Proteína"]))],
  "ciencias-naturais/evolucao": [Mk("A seleção natural passo a passo.", Flow(["Há variabilidade entre os indivíduos", "Luta pela sobrevivência", "Sobrevivem os mais adaptados", "Transmitem as suas características (hereditariedade)", "Ao longo de gerações a população muda"]))],
  "ciencias-naturais/reproducao": [Mk("O ciclo menstrual de 28 dias.", Cycle())],
  "ciencias-naturais/imunitario": [Mk("Como o corpo se defende.", Flow(["Agente estranho (antigénio) entra no corpo", "Linfócitos B reconhecem-no", "Produzem anticorpos específicos", "Ficam células de memória: reação mais rápida da próxima vez"]))],
  "ciencias-naturais/coordenacao": [Mk("Percurso de um ato reflexo.", Flow(["Estímulo (ex.: calor)", "Recetor na pele", "Neurónio sensitivo → medula espinal", "Neurónio motor", "Resposta: afastar a mão"]))],
  "historia/grande-guerra": [Mk("Principais datas.", Timeline([["1914", "Atentado de Sarajevo; começa a guerra"], ["1916", "Portugal entra na guerra"], ["1917", "Revolução Russa"], ["1918", "La Lys; armistício (11 de novembro)"], ["1919", "Tratado de Versalhes"]]))],
  "historia/entre-guerras": [Mk("Da prosperidade à ditadura.", Timeline([["1922", "Mussolini no poder (Itália)"], ["1929", "Crash da Bolsa de Nova Iorque"], ["1933", "Hitler chanceler; New Deal nos EUA"], ["1939", "Invasão da Polónia"]]))],
  "historia/segunda-guerra": [Mk("Da guerra à Guerra Fria.", Timeline([["1939", "Começa a guerra"], ["1941", "Pearl Harbor: os EUA entram"], ["1945", "Fim da guerra; nasce a ONU"], ["1949", "NATO"], ["1961", "Construção do Muro de Berlim"], ["1989", "Queda do Muro"]]))],
  "historia/portugal": [Mk("Portugal no século XX.", Timeline([["1910", "Implantação da República"], ["1926", "Golpe militar"], ["1933", "Constituição do Estado Novo"], ["1961", "Início da Guerra Colonial"], ["1974", "25 de Abril"], ["1986", "Entrada na CEE"]]))],
  "historia/uniao-europeia": [Mk("A integração europeia.", Timeline([["1951", "CECA"], ["1957", "Tratado de Roma (CEE)"], ["1986", "Portugal e Espanha aderem"], ["1992", "Tratado de Maastricht"], ["2002", "Euro em circulação"], ["2020", "Brexit"]]))],
  "historia/sociedade": [Mk("Marcas da sociedade do século XX.", Mind("Século XX", [["Comunicação", "rádio, cinema, TV"], ["Consumo", "automóvel, eletrodomésticos"], ["Arte", "cubismo, surrealismo, jazz"], ["Direitos", "voto das mulheres"]]))],
  "geografia/riscos": [Mk("Tipos de risco.", Mind("Riscos", [["Naturais", "sismos, vulcões, cheias, secas"], ["Tecnológicos", "acidentes industriais, derrames"], ["Mistos", "incêndios, deslizamentos"]]))],
  "geografia/ambiente": [Mk("Como se agrava o aquecimento global.", Flow(["Queima de combustíveis fósseis", "Aumenta o CO₂ e o CH₄ na atmosfera", "Efeito de estufa mais forte", "Aquecimento global: gelo a derreter, secas e tempestades", "Soluções: renováveis, 3 R, transportes públicos"]))],
  "geografia/desenvolvimento": [Mk("Comparar níveis de desenvolvimento.", Compare("Mais desenvolvidos", ["IDH alto", "baixa mortalidade infantil", "esperança de vida elevada", "envelhecimento"], "Menos desenvolvidos", ["IDH baixo", "mortalidade infantil alta", "natalidade elevada", "pouco acesso à saúde"]))],
  "geografia/mapas": [Mk("Latitude e longitude.", Globe())],
  "geografia/saude": [Mk("Indicadores de saúde.", Mind("Saúde", [["Esperança de vida", "anos que se espera viver"], ["Mortalidade infantil", "óbitos < 1 ano por mil nascimentos"], ["Acesso", "médicos, vacinas, água potável"]]))]
}
