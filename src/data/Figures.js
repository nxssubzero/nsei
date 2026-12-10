const Head = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img">'

export const Figures = {
  Parabola: {
    Caption: "Gráfico de y = x² (a > 0, concavidade voltada para cima) e de y = −x² (a < 0, concavidade voltada para baixo).",
    Svg: Head + `<line x1="20" y1="110" x2="380" y2="110" stroke="#94a3b8"/><line x1="200" y1="10" x2="200" y2="210" stroke="#94a3b8"/>
      <path d="M120 20 Q200 200 280 20" fill="none" stroke="#4f46e5" stroke-width="3"/>
      <path d="M120 200 Q200 20 280 200" fill="none" stroke="#ef4444" stroke-width="3"/>
      <circle cx="200" cy="110" r="4" fill="#111"/><text x="208" y="126" font-size="12">Vértice (0, 0)</text>
      <text x="290" y="30" font-size="13">y = x²</text><text x="290" y="205" font-size="13">y = −x²</text></svg>`
  },
  Triangulo: {
    Caption: "Triângulo retângulo: seno, cosseno e tangente do ângulo α.",
    Svg: Head + `<polygon points="60,180 320,180 320,50" fill="#e0e7ff" stroke="#4f46e5" stroke-width="3"/>
      <rect x="302" y="162" width="18" height="18" fill="none" stroke="#4f46e5"/>
      <path d="M100 180 A40 40 0 0 0 96 166" fill="none" stroke="#ef4444" stroke-width="2"/><text x="108" y="174" font-size="14">α</text>
      <text x="170" y="200" font-size="13">cateto adjacente</text><text x="326" y="120" font-size="13">oposto</text>
      <text x="150" y="104" font-size="13" transform="rotate(-27 150 104)">hipotenusa</text>
      <text x="20" y="22" font-size="13">sen α = oposto / hipotenusa · cos α = adjacente / hipotenusa · tg α = oposto / adjacente</text></svg>`
  },
  Intervalos: {
    Caption: "Representação de intervalos na reta real: ]−1, 3] tem extremo aberto em −1 e fechado em 3.",
    Svg: Head + `<line x1="20" y1="110" x2="380" y2="110" stroke="#334155" stroke-width="2"/>
      <g font-size="13" text-anchor="middle"><text x="80" y="140">−2</text><text x="140" y="140">−1</text><text x="200" y="140">0</text><text x="260" y="140">1</text><text x="320" y="140">3</text></g>
      <line x1="140" y1="90" x2="320" y2="90" stroke="#4f46e5" stroke-width="6"/>
      <circle cx="140" cy="90" r="6" fill="#fff" stroke="#4f46e5" stroke-width="3"/><circle cx="320" cy="90" r="6" fill="#4f46e5"/>
      <text x="200" y="70" font-size="14" text-anchor="middle">]−1, 3]</text></svg>`
  },
  Lusiadas: {
    Caption: "Estrutura externa de Os Lusíadas: 10 cantos, 1102 estâncias, 8 816 versos.",
    Svg: Head + `<g font-size="12" text-anchor="middle"><rect x="20" y="30" width="70" height="60" rx="8" fill="#c7d2fe"/><text x="55" y="55">Proposição</text><text x="55" y="72">I, 1-3</text>
      <rect x="100" y="30" width="70" height="60" rx="8" fill="#a5b4fc"/><text x="135" y="55">Invocação</text><text x="135" y="72">I, 4-5</text>
      <rect x="180" y="30" width="70" height="60" rx="8" fill="#c7d2fe"/><text x="215" y="55">Dedicatória</text><text x="215" y="72">I, 6-18</text>
      <rect x="260" y="30" width="70" height="60" rx="8" fill="#a5b4fc"/><text x="295" y="55">Narração</text><text x="295" y="72">I, 19 – X, 144</text>
      <rect x="340" y="30" width="50" height="60" rx="8" fill="#c7d2fe"/><text x="365" y="55">Epílogo</text><text x="365" y="72">X, 145-156</text></g>
      <text x="200" y="150" font-size="13" text-anchor="middle">Planos: viagem · história de Portugal · mitologia · reflexões do poeta</text></svg>`
  },
  Circuito: {
    Caption: "Circuito elétrico simples: pilha, interruptor, lâmpada, amperímetro (A) em série e voltímetro (V) em paralelo.",
    Svg: Head + `<g fill="none" stroke="#334155" stroke-width="3"><path d="M60 60 H340 V170 H60 Z"/></g>
      <rect x="45" y="95" width="30" height="30" fill="var(--Bg, #fff)" stroke="none"/><line x1="50" y1="100" x2="70" y2="100" stroke="#334155" stroke-width="4"/><line x1="56" y1="116" x2="64" y2="116" stroke="#334155" stroke-width="4"/>
      <circle cx="200" cy="170" r="20" fill="#fde68a" stroke="#334155" stroke-width="3"/><path d="M188 158 L212 182 M212 158 L188 182" stroke="#334155" stroke-width="2"/>
      <circle cx="340" cy="115" r="18" fill="#fff" stroke="#4f46e5" stroke-width="3"/><text x="334" y="120" font-size="14" fill="#000">A</text>
      <path d="M130 60 L150 45" stroke="#334155" stroke-width="3"/>
      <path d="M170 170 V200 H230 V170" fill="none" stroke="#ef4444" stroke-width="2"/><circle cx="200" cy="200" r="14" fill="#fff" stroke="#ef4444" stroke-width="3"/><text x="195" y="205" font-size="13" fill="#000">V</text>
      <text x="82" y="112" font-size="12">pilha</text><text x="115" y="40" font-size="12">interruptor</text><text x="180" y="145" font-size="12">lâmpada</text></svg>`
  },
  Punnett: {
    Caption: "Quadro de Punnett do cruzamento Aa × Aa: 1 AA : 2 Aa : 1 aa (fenótipos 3 dominante : 1 recessivo).",
    Svg: Head + `<g font-size="16" text-anchor="middle"><rect x="120" y="30" width="80" height="50" fill="#e0e7ff"/><rect x="200" y="30" width="80" height="50" fill="#e0e7ff"/>
      <rect x="40" y="80" width="80" height="60" fill="#e0e7ff"/><rect x="40" y="140" width="80" height="60" fill="#e0e7ff"/>
      <text x="160" y="62">A</text><text x="240" y="62">a</text><text x="80" y="115">A</text><text x="80" y="175">a</text>
      <rect x="120" y="80" width="80" height="60" fill="#bbf7d0" stroke="#fff"/><rect x="200" y="80" width="80" height="60" fill="#bbf7d0" stroke="#fff"/>
      <rect x="120" y="140" width="80" height="60" fill="#bbf7d0" stroke="#fff"/><rect x="200" y="140" width="80" height="60" fill="#fecaca" stroke="#fff"/>
      <text x="160" y="115">AA</text><text x="240" y="115">Aa</text><text x="160" y="175">Aa</text><text x="240" y="175">aa</text></g></svg>`
  },
  Dna: {
    Caption: "Dupla hélice de ADN: as bases emparelham sempre A–T e C–G.",
    Svg: Head + `<path d="M40 40 C140 0 140 100 240 60 S340 40 380 60" fill="none" stroke="#4f46e5" stroke-width="4"/>
      <path d="M40 120 C140 160 140 60 240 100 S340 120 380 100" fill="none" stroke="#ef4444" stroke-width="4"/>
      <g stroke="#64748b" stroke-width="3"><line x1="80" y1="38" x2="80" y2="126"/><line x1="120" y1="42" x2="120" y2="116"/><line x1="160" y1="48" x2="160" y2="100"/><line x1="200" y1="62" x2="200" y2="82"/><line x1="280" y1="55" x2="280" y2="110"/><line x1="320" y1="52" x2="320" y2="116"/></g>
      <g font-size="13"><text x="40" y="190">A–T e C–G: pares de bases complementares</text></g></svg>`
  },
  Tempo: {
    Caption: "Linha do tempo do século XX: datas essenciais do programa de História.",
    Svg: Head + `<line x1="20" y1="110" x2="380" y2="110" stroke="#334155" stroke-width="3"/>
      <g font-size="11" text-anchor="middle"><g fill="#4f46e5"><circle cx="40" cy="110" r="6"/><circle cx="90" cy="110" r="6"/><circle cx="140" cy="110" r="6"/><circle cx="190" cy="110" r="6"/><circle cx="240" cy="110" r="6"/><circle cx="290" cy="110" r="6"/><circle cx="340" cy="110" r="6"/></g>
      <text x="40" y="90">1910</text><text x="40" y="135">República</text>
      <text x="90" y="90">1914-18</text><text x="90" y="135">I Guerra</text>
      <text x="140" y="90">1917</text><text x="140" y="135">Rev. Russa</text>
      <text x="190" y="90">1929</text><text x="190" y="135">Crise</text>
      <text x="240" y="90">1939-45</text><text x="240" y="135">II Guerra</text>
      <text x="290" y="90">1974</text><text x="290" y="135">25 Abril</text>
      <text x="340" y="90">1989</text><text x="340" y="135">Muro Berlim</text></g></svg>`
  },
  Idh: {
    Caption: "O Índice de Desenvolvimento Humano combina três dimensões: saúde, educação e rendimento.",
    Svg: Head + `<g font-size="13" text-anchor="middle"><circle cx="90" cy="100" r="50" fill="#bbf7d0"/><text x="90" y="98">Saúde</text><text x="90" y="116">esperança de vida</text>
      <circle cx="200" cy="100" r="50" fill="#bfdbfe"/><text x="200" y="98">Educação</text><text x="200" y="116">anos de escola</text>
      <circle cx="310" cy="100" r="50" fill="#fde68a"/><text x="310" y="98">Rendimento</text><text x="310" y="116">RNB per capita</text>
      <text x="200" y="195" font-size="15">= IDH (0 a 1)</text></g></svg>`
  }
}
