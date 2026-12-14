# Book Bites

A small book review site built with [Astro](https://astro.build). Reviews are written in Markdown, loaded through a typed content collection, and rendered as static pages, with a React island for the interactive bits and one server-rendered page that pulls data from an external API.

## Features

- **Content collections** – book reviews live in `src/content/markdown/*.md` and are validated with a Zod schema (`title`, `author`, `rating`, `summary`)
- **Static book pages** – `/books/[id]` is generated at build time with `getStaticPaths`
- **React island** – a `Likes` counter hydrated with `client:visible`
- **On-demand rendering** – `/products` opts out of prerendering and fetches from [DummyJSON](https://dummyjson.com) on each request
- **Tailwind CSS v4** via the Vite plugin, with [Lucide](https://lucide.dev) icons
- **Vercel adapter** for deployment

## Tech stack

| Area | Tool |
| :-- | :-- |
| Framework | Astro 7 |
| UI islands | React 19 |
| Styling | Tailwind CSS 4 |
| Icons | `@lucide/astro`, `lucide-react` |
| Hosting | Vercel (`@astrojs/vercel`) |

## Routes

| Route | Rendering | Description |
| :-- | :-- | :-- |
| `/` | Static | Home |
| `/about` | Static | About |
| `/books` | Static | List of all book reviews |
| `/books/[id]` | Static | A single review, e.g. `/books/the-name-of-the-wind` |
| `/products` | Server | Product titles fetched from DummyJSON |

## Getting started

Requires Node.js `>=22.23.4`.

```sh
git clone https://github.com/pavanKumarKR2000/astro-bookbite.git
cd astro-bookbite
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

## Commands

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the production site |
| `npm run preview` | Preview the build locally |
| `npm run astro ...` | Run Astro CLI commands such as `astro add` or `astro check` |

## Project structure

```text
/
├── public/                  # favicons
├── src/
│   ├── components/
│   │   ├── BookCard.astro   # card used in the book list
│   │   ├── Likes.tsx        # React like counter
│   │   └── Navigation.astro # header and nav links
│   ├── content/
│   │   ├── markdown/        # book reviews (one .md per book)
│   │   └── books.json       # earlier JSON data source, no longer loaded
│   ├── layouts/
│   │   └── NavLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── books/
│   │   │   ├── index.astro
│   │   │   └── [id].astro
│   │   └── products/
│   │       └── index.astro
│   ├── styles/
│   └── content.config.ts    # collection definition and schema
├── astro.config.mjs
└── package.json
```

## Adding a book

Create a new Markdown file in `src/content/markdown/`. The file name becomes the URL slug.

```md
---
title: The Final Empire
author: Brandon Sanderson
rating: 7
summary: A one-line summary shown on the book card.
---

Your review goes here.
```

The build fails if any frontmatter field is missing or has the wrong type.

## Deployment

The project is configured with the Vercel adapter, so importing the repo into Vercel works without extra setup. The `/products` page runs as a serverless function; everything else is served as static HTML.
