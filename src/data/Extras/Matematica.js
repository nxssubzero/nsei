export default {
  equacoes: {
    Sections: [{
      Title: "Problemas com equações do 2.º grau",
      Html: `<p>«A soma de um número com o seu quadrado é 12.» Equação: x² + x = 12 → x² + x − 12 = 0. Δ = 1 + 48 = 49 → x = (−1 ± 7)/2 → x = 3 ou x = −4.</p>
      <p>Num retângulo, o comprimento excede a largura em 2 cm e a área é 24 cm². Com largura x: x(x + 2) = 24 → x² + 2x − 24 = 0 → x = 4 (a solução negativa rejeita-se). O retângulo mede 4 × 6.</p>
      <div class="Box">Em problemas, verifica sempre se cada solução faz sentido no contexto (um comprimento não pode ser negativo).</div>`
    }],
    Questions: [
      { Text: "Qual é a solução de x² − 2x + 1 = 0?", Answer: "1", Explain: "(x − 1)² = 0, Δ = 0: uma só solução." },
      { Text: "A equação 2x² + 3x + 5 = 0 tem:", Options: ["duas soluções", "uma solução", "nenhuma solução real", "infinitas soluções"], Answer: 2, Explain: "Δ = 9 − 40 &lt; 0." },
      { Text: "As soluções de x² − 7x = 0 são:", Options: ["0 e 7", "−7 e 7", "0 e −7", "1 e 7"], Answer: 0, Explain: "x(x − 7) = 0." },
      { Text: "As soluções de (x − 3)(x + 2) = 0 são:", Options: ["3 e 2", "−3 e −2", "3 e −2", "−3 e 2"], Answer: 2, Explain: "Lei do anulamento do produto." }
    ]
  },
  funcoes: {
    Sections: [{
      Title: "Domínio, contradomínio e extremos",
      Html: `<p>Para f(x) = ax² o domínio é ℝ. Se a &gt; 0, o contradomínio é [0, +∞[ e o <b>mínimo</b> é 0; se a &lt; 0, o contradomínio é ]−∞, 0] e o <b>máximo</b> é 0, ambos atingidos em x = 0.</p>
      <p>Para saber se um ponto pertence ao gráfico, substitui: (1, 3) pertence a y = 3x² porque 3·1² = 3.</p>`
    }],
    Questions: [
      { Text: "O contradomínio de f(x) = 2x² é:", Options: ["ℝ", "[0, +∞[", "]−∞, 0]", "]0, +∞["], Answer: 1, Explain: "Um quadrado nunca é negativo e o 0 é atingido." },
      { Text: "Se f(x) = −x², quanto vale f(3)?", Answer: "-9", Explain: "−(3²) = −9." },
      { Text: "Em y = k/x, com k = 20 e x = 5, quanto vale y?", Answer: "4", Explain: "20 ÷ 5." },
      { Text: "Que ponto pertence ao gráfico de y = 3x²?", Options: ["(2, 6)", "(1, 3)", "(3, 3)", "(0, 3)"], Answer: 1, Explain: "3·1² = 3." }
    ]
  },
  trigonometria: {
    Sections: [{
      Title: "Ângulos de elevação",
      Html: `<p>Uma árvore projeta uma sombra de 10 m quando o Sol faz 45° com o chão. A altura h verifica tg 45° = h/10, logo h = 10 m.</p>
      <p>Uma escada de 5 m apoiada numa parede faz 60° com o chão: a altura que atinge é 5 × sen 60° ≈ 4,33 m.</p>`
    }],
    Questions: [
      { Text: "cos 60° é igual a:", Options: ["1/2", "√3/2", "1", "√3"], Answer: 0, Explain: "Valor notável." },
      { Text: "sen²α + cos²α vale:", Answer: "1", Explain: "Fórmula fundamental da trigonometria." },
      { Text: "Hipotenusa 10 e cos α = 4/5. Quanto mede o cateto adjacente?", Answer: "8", Explain: "10 × 4/5 = 8." },
      { Text: "tg 60° é igual a:", Options: ["1/2", "√3", "√3/3", "1"], Answer: 1, Explain: "sen 60° / cos 60° = (√3/2)/(1/2)." }
    ]
  },
  inequacoes: {
    Sections: [{
      Title: "Inequações com parênteses e denominadores",
      Html: `<p>2(x − 1) &lt; 6 → 2x − 2 &lt; 6 → 2x &lt; 8 → x &lt; 4 → ]−∞, 4[.</p>
      <p>x/2 − 1 &lt; 2 → x/2 &lt; 3 → x &lt; 6. Multiplica ambos os membros por 2 (positivo, o sentido mantém-se).</p>`
    }],
    Questions: [
      { Text: "A solução de 3x + 1 ≥ 10 é:", Options: ["[3, +∞[", "]3, +∞[", "]−∞, 3]", "[9, +∞["], Answer: 0, Explain: "3x ≥ 9 → x ≥ 3." },
      { Text: "Quantos números inteiros há em ]−2, 3]?", Answer: "5", Explain: "−1, 0, 1, 2 e 3." },
      { Text: "A solução de x/2 − 1 &lt; 2 é:", Options: ["x &lt; 6", "x &lt; 3", "x &gt; 6", "x &lt; 1,5"], Answer: 0, Explain: "x/2 &lt; 3 → x &lt; 6." },
      { Text: "[1, 4] ∪ [3, 7] =", Options: ["[3, 4]", "[1, 7]", "]1, 7[", "[1, 3]"], Answer: 1, Explain: "Os intervalos sobrepõem-se." }
    ]
  }
}
