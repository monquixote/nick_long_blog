# Nick Long's Blog

Personal blog of Nick Long (`https://nick-long.com`), built with **Astro 7** using a custom **Warm Studio** editorial theme.

## Stack

- **Framework:** [Astro](https://astro.build/) 7 (static output via Sätteri Markdown processor & Content Layer API)
- **Integrations:** `@astrojs/rss` (`/rss.xml`) and `@astrojs/sitemap` (`/sitemap-index.xml`)
- **Styling:** Custom layered CSS (`src/styles/global.css`) with automatic system light/dark mode and manual toggle

## Local Development

```sh
npm install
npm run dev       # Start local dev server at http://localhost:4321/
npm run build     # Build static site to dist/
npm run preview   # Preview the production build locally
```

## Adding a New Post

Create a directory under `src/content/blog/YYYY-MM-DD---your-slug/` containing your Markdown file (and any co-located images referenced with `./image.jpg`):

```markdown
---
title: "Post Title"
date: 2026-12-07T12:00:00+00:00
layout: post
category: Technology
tags:
  - programming
description: "Short summary shown in archive listings and RSS."
---

Your content here.
```

The folder suffix after `---` determines the post URL (`https://nick-long.com/your-slug/`).

## Deployment

- **GitHub Pages:** [.github/workflows/deploy.yml](.github/workflows/deploy.yml) automatically builds and deploys `dist/` on pushes to `master`. `actions/configure-pages` sets `SITE_URL` and `BASE_PATH` automatically so the site works at `https://monquixote.github.io/nick_long_blog/` by default and switches to `/` automatically once `nick-long.com` is configured in **Settings → Pages → Custom domain**.
- **Netlify / Cloudflare Pages:** Build command `npm run build`, publish directory `dist`.
