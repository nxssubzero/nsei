# Aula Digital · 9.º ano

Aplicação web de estudo para o 9.º ano: 10 disciplinas, 34 capítulos, resumos, explicações, ilustrações, 170 exercícios corrigidos, testes cronometrados, pesquisa, modo escuro e progresso guardado no dispositivo.

## Executar

```
npm start
```

Abrir http://localhost:8080 (não usa dependências nem build; precisa apenas de Node, ou de qualquer servidor estático).

## Estrutura

- `src/core` – router, estado/armazenamento e utilitários DOM
- `src/components` – cabeçalho, quiz e widgets
- `src/pages` – páginas
- `src/data` – conteúdos por disciplina (`Subjects/`) e ilustrações (`Figures.js`)
- `src/styles` – estilos

## Adicionar conteúdos

Cria `src/data/Subjects/<Disciplina>.js` com a mesma forma dos existentes e regista-o em `src/data/Index.js`.
