# AlaeddineTabbane.github.io

Personal portfolio of Alaeddine Tabbane. A static Next.js site in English and French, published on GitHub Pages.

Live: https://alaeddinetabbane.github.io

## Develop

```
npm ci
npm run dev        # http://localhost:3000
npm run check      # lint + type check + tests
npm run build      # static export to ./out
npm run preview    # serve ./out
```

Node 22 or newer.

## How it is organised

| Path | What it holds |
| --- | --- |
| `lib/i18n/en.ts`, `lib/i18n/fr.ts` | All site text. The two files must keep the same structure (a test checks it). |
| `lib/data/posts/entries/` | One file per article, with its English and French text. |
| `lib/data/projects.ts` | The order of the case studies, and which one shows the MCP demo. |
| `lib/mcp-demo.ts` | The model behind the interactive demo on the Navoy case study. Tool names and data are illustrative. |
| `components/pages/` | One component per page, shared by both languages. |
| `app/(en)/`, `app/(fr)/fr/` | Thin route files. English is at `/`, French at `/fr/`. |
| `app/og/[name]/route.tsx` | Social preview images, drawn at build time. |
| `public/` | Résumé PDFs (`public/cv/`) and the headshot. |

## Languages

Every page has two addresses: `/projects/navoy/` and `/fr/projects/navoy/`. Each language has its own root layout so that `<html lang>` is correct in the static HTML. Pages link to their translation with `hreflang`, and the sitemap lists both.

To add text, add the key to `lib/i18n/types.ts`, then to both dictionaries.

## Adding an article

1. Create `lib/data/posts/entries/<slug>.ts` (copy an existing one).
2. Import it in `lib/data/posts/index.ts` and add it to `ALL`.
3. Update the count in `lib/data/posts/__tests__/posts.test.ts`.

The article page, its French version, the feed, the sitemap entry and its preview image are generated from that one file.

## Updating the résumé

Replace `public/cv/Alaeddine-Tabbane-EN.pdf` and `public/cv/Alaeddine-Tabbane-FR.pdf` (keep the file names: other sites link to them), then bring the same changes into the two dictionaries and set `CONTENT_UPDATED` in `lib/site.ts`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: lint, type check, tests, build, then publish. A failed check stops the publish. Pull requests run the same checks without publishing.

One-time setup: repo **Settings → Pages → Build and deployment → Source = GitHub Actions**.
