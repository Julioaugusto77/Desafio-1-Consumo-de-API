# FitSearch

Projeto feito para a disciplina de Desenvolvimento Web.

## O que é

Um site simples para buscar exercícios físicos por grupo muscular.
Você escolhe o grupo (peito, costas, pernas, etc) e ele lista os exercícios com o músculo alvo e o equipamento necessário.

Os dados vêm de uma API chamada ExerciseDB, que é gratuita pelo RapidAPI.

---

## Tecnologias usadas

- HTML
- CSS
- JavaScript puro (sem framework)
- API: ExerciseDB (RapidAPI)

---

## Como rodar

Não precisa instalar nada. É só abrir o arquivo `index.html` no navegador.

> Observação: para os exercícios aparecerem, precisa ter uma chave válida da API.
> A chave fica na primeira linha do arquivo `script.js`, na variável `RAPIDAPI_KEY`.

---

## Estrutura dos arquivos

```
fitsearch/
├── index.html     pagina principal
├── style.css      estilo visual
└── script.js      logica da busca
```

---

## Como funciona

1. O usuário escolhe um grupo muscular no menu
2. Clica em "Buscar"
3. O JavaScript faz uma requisição para a API
4. A API retorna uma lista de exercícios
5. O site monta os cards na tela com nome, músculo e equipamento

---

## O que eu aprendi fazendo esse projeto

- Como usar a API Fetch do JavaScript
- Como criar elementos HTML pelo JS (createElement)
- Como organizar um projeto em arquivos separados
- Como usar API de terceiros com autenticação por chave

---

## Melhorias futuras

- Adicionar imagem dos exercícios (a API retorna um gif)
- Colocar campo de texto para busca livre
- Salvar favoritos no localStorage

---
