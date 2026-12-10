export default {
  seguranca: {
    Sections: [{
      Title: "Direitos de autor e licenças",
      Html: `<p>Imagens, música e textos têm direitos de autor. Para reutilizar, procura obras com licença <b>Creative Commons</b> e cita sempre a fonte. Outras proteções: <b>antivírus</b> e <b>firewall</b> (bloqueia acessos não autorizados), atualizações do sistema e <b>cookies</b> geridos com cuidado.</p>`
    }],
    Questions: [
      { Text: "Uma licença que permite reutilizar obras com condições é a:", Options: ["Creative Commons", "Copyright total", "Termos secretos", "Phishing"], Answer: 0, Explain: "CC." },
      { Text: "A firewall serve para:", Options: ["bloquear acessos não autorizados", "editar vídeos", "acelerar o Wi-Fi", "guardar palavras-passe"], Answer: 0, Explain: "Filtra o tráfego." },
      { Text: "A autenticação em dois passos:", Options: ["é mais segura", "é inútil", "substitui a palavra-passe", "revela a palavra-passe"], Answer: 0, Explain: "Segundo fator de verificação." },
      { Text: "Ao usar uma imagem da Internet deves:", Options: ["citar a fonte e respeitar a licença", "dizer que é tua", "apagá-la", "partilhar a palavra-passe"], Answer: 0, Explain: "Respeito pelo autor." }
    ]
  },
  "folha-calculo": {
    Sections: [{
      Title: "Gráficos e mais funções",
      Html: `<p>Escolhe o gráfico certo: <b>colunas</b> para comparar categorias, <b>linhas</b> para evolução no tempo, <b>setores</b> para partes de um todo. Outras funções: =CONTAR(A1:A10) conta células com números; =MÁXIMO(), =MÍNIMO(); =SE(A1&gt;5;"S";"N") devolve «S» se A1 for maior que 5.</p>`
    }],
    Questions: [
      { Text: "O gráfico de setores mostra:", Options: ["evolução no tempo", "partes de um todo", "uma função matemática", "uma fotografia"], Answer: 1, Explain: "Percentagens do total." },
      { Text: "=SE(A1&gt;5;\"S\";\"N\") com A1 = 7 devolve:", Answer: ["S", "s"], Explain: "7 &gt; 5, verdadeiro." },
      { Text: "Para ver a evolução da temperatura ao longo do mês, usas:", Options: ["setores", "linhas", "pictograma", "mapa"], Answer: 1, Explain: "Séries temporais." },
      { Text: "=MÁXIMO(3;9;5) devolve:", Answer: "9", Explain: "O maior valor." }
    ]
  },
  programacao: {
    Sections: [{
      Title: "Fluxogramas e linguagens",
      Html: `<p>Um <b>fluxograma</b> representa o algoritmo com símbolos: oval (início/fim), retângulo (processo), losango (decisão), paralelogramo (entrada/saída). Exemplos de linguagens: Scratch (blocos), Python e JavaScript. O ciclo <b>enquanto</b> repete enquanto a condição for verdadeira; o ciclo <b>para</b> repete um número definido de vezes.</p>
      <div class="Box">n ← 5<br>n ← n × 2<br>escrever n → 10</div>`
    }],
    Questions: [
      { Text: "No fluxograma, a decisão representa-se com:", Options: ["losango", "círculo", "oval", "seta"], Answer: 0, Explain: "Sim/não." },
      { Text: "Com n ← 5 e n ← n × 2, qual é o valor final de n?", Answer: "10", Explain: "5 × 2." },
      { Text: "Qual é linguagem de programação?", Options: ["Python", "Word", "Excel", "PNG"], Answer: 0, Explain: "Também Scratch, JavaScript." },
      { Text: "O ciclo «enquanto» repete:", Options: ["enquanto a condição for verdadeira", "uma só vez", "nunca", "só aos domingos"], Answer: 0, Explain: "Controlo por condição." }
    ]
  }
}
