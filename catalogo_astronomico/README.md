# Catálogo Astronômico

Projeto de catálogo de equipamentos astronômicos desenvolvido com Node.js, Express e Handlebars.

## Requisitos atendidos

- **RF01:** tabela de equipamentos astronômicos.
- **RF02:** array fixo no arquivo `app.js`, renderizado com `{{#each}}`.
- **RNF01:** servidor utilizando Express.
- **RNF02:** Handlebars com `views/layouts/main.handlebars` e `{{{body}}}`.
- **RNF03:** CSS servido estaticamente pela pasta `public/`.
- **RNF04:** projeto pronto para versionamento no GitHub.

## Antes de executar

No arquivo `app.js`, substitua:

`SEU NOME COMPLETO`

pelo seu nome completo. Esse nome aparecerá diretamente na tabela.

## Como executar

```bash
npm install
npm start
```

Depois, abra no navegador:

`http://localhost:3000`

## GitHub

Para versionar:

```bash
git init
git add .
git commit -m "Cria catálogo astronômico com Express e Handlebars"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```
