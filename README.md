# readme.azuanymila.me

Personal engineering blog and project notebook by [Azuany Mila](https://azuanymila.me) — sharing project build logs, architectural trade-offs, short technical notes, and accessibility write-ups in English and Spanish.

## Stack

- **Framework:** Next.js 15 (Static HTML Export) + React 19 + TypeScript
- **Styling:** Tailwind CSS with light & dark plum themes and Modern Editorial typography (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Content:** Local bilingual MDX (`content/posts/<slug>/en.mdx` & `es.mdx`) with Shiki dual-theme syntax highlighting and static RSS (`public/rss.xml`)
- **Hosting:** Cloudflare Workers (Static Assets via `wrangler.jsonc`: `npm run build` → `npx wrangler deploy`)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Writing a New Post

1. Create a folder under `content/posts/<your-slug>/`.
2. Add `en.mdx`, `es.mdx`, or both with frontmatter:

```yaml
---
title: "Post title"
summary: "One- or two-sentence summary for the writing index."
date: "2026-12-10"
type: "build-log" # or "note"
tags: ["Accessibility", "Systems"]
featured: false
projectUrl: "https://azuanymila.me/#work"
projectLabel: "Portfolio"
---
```

3. Run `npm run build` to verify static export and regenerate `public/rss.xml`.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Generate `public/rss.xml` and export static site to `out/`
- `npm run typecheck` — Run TypeScript type checking
- `npm run lint` — Run ESLint
