export default {
  Id: "tic",
  Name: "TIC",
  Icon: "💻",
  Color: "#7c3aed",
  Intro: "Segurança digital, folha de cálculo e pensamento computacional.",
  Chapters: [
    {
      Id: "seguranca",
      Title: "Segurança e cidadania digital",
      Summary: [
        "Palavra-passe forte: longa, com letras, números e símbolos, <b>diferente em cada serviço</b>; usa autenticação em dois passos.",
        "<b>Phishing</b>: mensagens falsas que tentam roubar dados. Nunca cliques em ligações suspeitas.",
        "<b>Pegada digital</b>: tudo o que publicas deixa rasto. O RGPD protege os teus dados pessoais.",
        "Cyberbullying é crime e deve ser denunciado (Linha Internet Segura: 800 21 90 90). Respeita os direitos de autor."
      ],
      Sections: [
        {
          Title: "Boas práticas",
          Html: `<ul><li>Mantém o sistema e antivírus atualizados.</li><li>Não partilhes palavras-passe nem dados pessoais.</li><li>Verifica o remetente e o endereço do site (https, cadeado).</li><li>Pensa antes de publicar: o que está online pode ficar para sempre.</li></ul>`
        }
      ],
      Questions: [
        { Text: "Qual é a melhor palavra-passe?", Options: ["123456", "joao2010", "T9#vLq!2mZ", "password"], Answer: 2, Explain: "É longa e combina vários tipos de caracteres." },
        { Text: "Phishing é:", Options: ["um jogo", "uma tentativa de roubar dados por mensagens falsas", "um antivírus", "uma rede social"], Answer: 1, Explain: "Engano para obter dados." },
        { Text: "O que deves fazer perante um e-mail suspeito?", Options: ["Abrir o anexo", "Responder com a password", "Não clicar e denunciar/apagar", "Reencaminhar a todos"], Answer: 2, Explain: "Nunca interajas com ele." },
        { Text: "A sigla RGPD significa Regulamento Geral sobre a Proteção de ___.", Answer: "Dados", Explain: "Proteção de Dados." },
        { Text: "A pegada digital é:", Options: ["rasto das tuas atividades online", "um vírus", "um tipo de ecrã", "uma app"], Answer: 0, Explain: "Tudo o que publicas ou pesquisas." }
      ]
    },
    {
      Id: "folha-calculo",
      Title: "Folha de cálculo",
      Summary: [
        "Células identificam-se por coluna e linha (A1, B3). Um intervalo escreve-se A1:A5.",
        "Fórmulas começam por <b>=</b>: =A1+B1, =SOMA(A1:A5), =MÉDIA(B1:B10), =MÁXIMO(), =MÍNIMO().",
        "Função condicional: <b>=SE(teste; valor_se_verdadeiro; valor_se_falso)</b>.",
        "Referência relativa (A1) muda ao copiar; <b>absoluta ($A$1)</b> mantém-se fixa. Gráficos ajudam a interpretar os dados."
      ],
      Sections: [
        {
          Title: "Exemplo prático",
          Html: `<p>Se B2:B6 tem notas, =MÉDIA(B2:B6) calcula a média e =SE(B7&gt;=10; "Positiva"; "Negativa") classifica o resultado. Para aplicar sempre a mesma taxa que está em D1, escreve =B2*$D$1 e arrasta para baixo.</p>`
        }
      ],
      Questions: [
        { Text: "Que fórmula soma as células A1 até A5?", Options: ["=A1+A5", "=SOMA(A1:A5)", "=SOMA(A1;A5)", "SOMA A1-A5"], Answer: 1, Explain: "O intervalo usa dois pontos." },
        { Text: "Toda a fórmula começa pelo símbolo:", Answer: "=", Explain: "Sinal de igual." },
        { Text: "Como fixar a célula D1 numa fórmula copiada?", Options: ["D1", "$D$1", "D1$", "#D1"], Answer: 1, Explain: "Referência absoluta." },
        { Text: "Qual é a função que devolve valores diferentes conforme um teste?", Options: ["SOMA", "MÉDIA", "SE", "MÁXIMO"], Answer: 2, Explain: "Função condicional." },
        { Text: "Qual é o resultado de =MÉDIA(10;12;14)?", Answer: "12", Explain: "(10+12+14)/3." }
      ]
    },
    {
      Id: "programacao",
      Title: "Algoritmos e programação",
      Summary: [
        "Um <b>algoritmo</b> é uma sequência finita de passos para resolver um problema.",
        "Estruturas: <b>sequência</b>, <b>seleção</b> (se… então… senão) e <b>repetição</b> (ciclos).",
        "Uma <b>variável</b> guarda um valor que pode mudar.",
        "Depurar (debug) é encontrar e corrigir erros."
      ],
      Sections: [
        {
          Title: "Exemplo",
          Html: `<div class="Box">soma ← 0<br>repete para n de 1 até 5<br>&nbsp;&nbsp;soma ← soma + n<br>fim</div><p>No fim, soma = 1+2+3+4+5 = 15.</p>`
        }
      ],
      Questions: [
        { Text: "Uma estrutura «se… então… senão» é de:", Options: ["sequência", "seleção", "repetição", "declaração"], Answer: 1, Explain: "Escolhe entre caminhos." },
        { Text: "Qual é o valor final de soma no exemplo (1 a 5)?", Answer: "15", Explain: "1+2+3+4+5." },
        { Text: "Uma variável serve para:", Options: ["guardar valores", "desligar o PC", "criar imagens", "ligar à internet"], Answer: 0, Explain: "É um espaço de memória com nome." },
        { Text: "Um ciclo permite:", Options: ["parar o programa", "repetir instruções", "apagar variáveis", "escrever comentários"], Answer: 1, Explain: "Evita repetir código." },
        { Text: "Encontrar e corrigir erros chama-se:", Options: ["compilar", "depurar", "formatar", "instalar"], Answer: 1, Explain: "Debugging." }
      ]
    }
  ]
}
