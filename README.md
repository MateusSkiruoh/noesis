# NOESIS — Template

Um template Astro para um caderno digital de estudos, tecnologia e ideias. Inclui uma página inicial com filtros e busca, páginas de posts, temas visuais e animações ajustáveis.

## Requisitos

- Node.js `>=22.23.4`
- npm

## Começar

```sh
npm install
npm run dev
```

O servidor local fica disponível em `http://localhost:4321`.

## Comandos

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera o site estático em `dist/`. |
| `npm run preview` | Pré-visualiza a última build. |

## Criar posts

Adicione arquivos Markdown em `src/content/posts/`. Use um prefixo numérico no nome para definir a ordem, do maior para o menor:

```text
02-meu-segundo-post.md
01-meu-primeiro-post.md
```

Exemplo de frontmatter:

```md
---
title: "Meu primeiro post"
category: ["Estudos", "Tech"]
date: 2026-12-01
status: "Em evolução"
summary: "Uma breve descrição do post."
tags: ["estudos"]
---

Escreva o conteúdo em Markdown.
```

As categorias aceitas são `Estudos`, `Tech` e `Pensamentos`. Um post pode ter uma ou mais categorias. Os status aceitos são `Em evolução`, `Consolidado` e `Rascunho`; se omitido, o status padrão é `Em evolução`.

O ID da página é derivado do nome do arquivo. Por exemplo, `02-meu-segundo-post.md` gera `/posts/02-meu-segundo-post`.

O arquivo `01-primeiro-post.md` é apenas um exemplo; substitua-o pelo seu conteúdo.

## Personalização

- `src/components/SageHero.astro`: apresentação da página inicial.
- `src/styles/global.css`: layout, temas, animações e estilos responsivos.
- `src/layouts/BaseLayout.astro`: estrutura compartilhada, busca e controles.
- `public/favicon-orbitas.ico`: favicon do template.

