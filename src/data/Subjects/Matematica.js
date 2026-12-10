export default {
  Id: "matematica",
  Name: "Matemática",
  Icon: "📐",
  Color: "#4f46e5",
  Intro: "Equações do 2.º grau, funções, trigonometria e inequações: os grandes temas do 9.º ano.",
  Chapters: [
    {
      Id: "equacoes",
      Title: "Equações do 2.º grau",
      Summary: [
        "Uma equação do 2.º grau escreve-se na forma <b>ax² + bx + c = 0</b>, com a ≠ 0.",
        "Fórmula resolvente: <b>x = (−b ± √(b² − 4ac)) / 2a</b>.",
        "O discriminante <b>Δ = b² − 4ac</b> diz quantas soluções existem: Δ &gt; 0 duas, Δ = 0 uma, Δ &lt; 0 nenhuma.",
        "Casos particulares resolvem-se sem fórmula: ax² + c = 0 e ax² + bx = 0 (lei do anulamento do produto)."
      ],
      Sections: [
        {
          Title: "Fórmula resolvente",
          Html: `<p>Para resolver x² − 5x + 6 = 0 identificamos a = 1, b = −5 e c = 6.</p>
          <div class="Box">Δ = (−5)² − 4·1·6 = 25 − 24 = 1<br>x = (5 ± 1) / 2 → x = 3 ou x = 2</div>
          <p>Verificação: 3² − 5·3 + 6 = 0 ✔.</p>`
        },
        {
          Title: "Casos particulares",
          Html: `<ul><li><b>x² − 9 = 0</b> → x² = 9 → x = 3 ou x = −3.</li>
          <li><b>x² + 4x = 0</b> → x(x + 4) = 0 → x = 0 ou x = −4 (um produto é nulo se um dos fatores for nulo).</li>
          <li><b>x² + 9 = 0</b> → x² = −9, impossível em ℝ.</li></ul>`
        }
      ],
      Questions: [
        { Text: "As soluções de x² − 4 = 0 são:", Options: ["2 e −2", "4", "−4 e 4", "Não tem solução"], Answer: 0, Explain: "x² = 4, logo x = ±2." },
        { Text: "Calcula o discriminante de x² − 6x + 5 = 0.", Answer: "16", Explain: "Δ = 36 − 20 = 16." },
        { Text: "As soluções de x² − 5x + 6 = 0 são:", Options: ["1 e 6", "2 e 3", "−2 e −3", "5 e 1"], Answer: 1, Explain: "Δ = 1 e x = (5 ± 1)/2." },
        { Text: "No conjunto dos números reais, x² + 9 = 0:", Options: ["tem duas soluções", "tem uma solução", "não tem solução", "tem infinitas soluções"], Answer: 2, Explain: "Um quadrado nunca é negativo." },
        { Text: "Qual é a solução positiva de x² − 3x − 10 = 0?", Answer: "5", Explain: "Δ = 49 e x = (3 ± 7)/2 → 5 ou −2." }
      ]
    },
    {
      Id: "funcoes",
      Title: "Funções y = ax² e proporcionalidade inversa",
      Figure: "Parabola",
      Summary: [
        "O gráfico de <b>y = ax²</b> é uma parábola com vértice na origem (0, 0) e eixo de simetria x = 0.",
        "Se <b>a &gt; 0</b> a concavidade está voltada para cima (mínimo); se <b>a &lt; 0</b> está voltada para baixo (máximo).",
        "Quanto maior for |a|, mais fechada é a parábola.",
        "Na proporcionalidade inversa <b>y = k / x</b>, o produto x·y é constante e o gráfico é uma hipérbole."
      ],
      Sections: [
        {
          Title: "A função y = ax²",
          Html: `<p>Para f(x) = 2x²: f(−1) = 2, f(0) = 0, f(1) = 2, f(2) = 8. Repara que f(−x) = f(x): o gráfico é simétrico relativamente ao eixo dos yy.</p>
          <table><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td></tr><tr><th>2x²</th><td>8</td><td>2</td><td>0</td><td>2</td><td>8</td></tr></table>`
        },
        {
          Title: "Proporcionalidade inversa",
          Html: `<p>Se y = 12/x, então x = 2 dá y = 6 e x = 4 dá y = 3: ao duplicar x, y reduz-se a metade. A constante é k = x·y = 12.</p>`
        }
      ],
      Questions: [
        { Text: "A concavidade do gráfico de y = −2x² está voltada para:", Options: ["cima", "baixo", "a esquerda", "a direita"], Answer: 1, Explain: "a = −2 &lt; 0." },
        { Text: "Se f(x) = 3x², calcula f(−2).", Answer: "12", Explain: "3·(−2)² = 3·4 = 12." },
        { Text: "O vértice do gráfico de y = 5x² é:", Options: ["(0, 5)", "(5, 0)", "(0, 0)", "(1, 5)"], Answer: 2, Explain: "Em y = ax² o vértice é sempre a origem." },
        { Text: "Qual das parábolas é a mais fechada?", Options: ["y = x²", "y = 4x²", "y = 0,5x²", "y = 0,1x²"], Answer: 1, Explain: "O maior valor de |a| dá a parábola mais fechada." },
        { Text: "O gráfico de y = k/x passa em (2, 6). Quanto vale k?", Answer: "12", Explain: "k = 2 × 6 = 12." }
      ]
    },
    {
      Id: "trigonometria",
      Title: "Trigonometria no triângulo retângulo",
      Figure: "Triangulo",
      Summary: [
        "<b>sen α = cateto oposto / hipotenusa</b>.",
        "<b>cos α = cateto adjacente / hipotenusa</b>.",
        "<b>tg α = cateto oposto / cateto adjacente</b>, e tg α = sen α / cos α.",
        "Fórmula fundamental: <b>sen²α + cos²α = 1</b>."
      ],
      Sections: [
        {
          Title: "Valores notáveis",
          Html: `<table><tr><th>Ângulo</th><th>sen</th><th>cos</th><th>tg</th></tr>
          <tr><td>30°</td><td>1/2</td><td>√3/2</td><td>√3/3</td></tr>
          <tr><td>45°</td><td>√2/2</td><td>√2/2</td><td>1</td></tr>
          <tr><td>60°</td><td>√3/2</td><td>1/2</td><td>√3</td></tr></table>`
        },
        {
          Title: "Resolver triângulos",
          Html: `<p>Num triângulo com hipotenusa 10 e ângulo de 30°, o cateto oposto mede 10 × sen 30° = 10 × 0,5 = 5. Com a calculadora, garante que está em modo <b>DEG</b> (graus).</p>`
        }
      ],
      Questions: [
        { Text: "Num triângulo retângulo, o cateto oposto a α mede 3 e a hipotenusa 5. Quanto vale sen α?", Options: ["3/5", "5/3", "4/5", "3/4"], Answer: 0, Explain: "sen = oposto / hipotenusa." },
        { Text: "sen 30° é igual a:", Options: ["1", "1/2", "√3/2", "√2/2"], Answer: 1, Explain: "Valor notável." },
        { Text: "Qual é o valor de tg 45°?", Answer: "1", Explain: "No ângulo de 45° os catetos são iguais." },
        { Text: "Se o cateto oposto é 3 e o adjacente é 4, tg α vale:", Options: ["4/3", "3/5", "3/4", "5/4"], Answer: 2, Explain: "tg = oposto / adjacente." },
        { Text: "Hipotenusa = 10 e α = 30°. Quanto mede o cateto oposto?", Answer: "5", Explain: "10 × sen 30° = 5." }
      ]
    },
    {
      Id: "inequacoes",
      Title: "Intervalos e inequações",
      Figure: "Intervalos",
      Summary: [
        "Intervalos: [a, b] fechado, ]a, b[ aberto, [a, b[ e ]a, b] semiabertos, ]−∞, a] e [a, +∞[ ilimitados.",
        "Resolve-se uma inequação como uma equação, mas <b>ao multiplicar ou dividir por um número negativo inverte-se o sentido</b>.",
        "A solução escreve-se como intervalo ou conjunto.",
        "União (∪) junta elementos; interseção (∩) guarda os elementos comuns."
      ],
      Sections: [
        {
          Title: "Resolver inequações",
          Html: `<p>−3x ≤ 12 → x ≥ −4 (dividimos por −3 e invertemos). Solução: [−4, +∞[.</p>
          <p>2x − 3 &gt; 7 → 2x &gt; 10 → x &gt; 5. Solução: ]5, +∞[.</p>`
        },
        {
          Title: "Operações com intervalos",
          Html: `<p>[−1, 3] ∩ [2, 5] = [2, 3] (zona comum) e [−1, 3] ∪ [2, 5] = [−1, 5].</p>`
        }
      ],
      Questions: [
        { Text: "Resolve 2x − 3 &gt; 7.", Options: ["]5, +∞[", "[5, +∞[", "]−∞, 5[", "]2, +∞["], Answer: 0, Explain: "x &gt; 5." },
        { Text: "A solução de −3x ≤ 12 é:", Options: ["]−∞, −4]", "[−4, +∞[", "]−4, +∞[", "[4, +∞["], Answer: 1, Explain: "Dividir por −3 inverte o sentido: x ≥ −4." },
        { Text: "[−1, 3] ∩ [2, 5] =", Options: ["[−1, 5]", "[2, 3]", "]2, 3[", "∅"], Answer: 1, Explain: "A parte comum é [2, 3]." },
        { Text: "Qual é o menor número inteiro que verifica x + 2 &gt; 5?", Answer: "4", Explain: "x &gt; 3, logo o menor inteiro é 4." },
        { Text: "O intervalo ]−∞, 2] representa:", Options: ["x &lt; 2", "x ≤ 2", "x &gt; 2", "x ≥ 2"], Answer: 1, Explain: "O extremo 2 está incluído." }
      ]
    }
  ]
}
