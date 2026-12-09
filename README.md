# Akshit Choudhary — portfolio

Personal site built with **Next.js (App Router)**, **TypeScript** (strict) and **SCSS modules**.

- All content lives in typed data files in `src/content/` — edit those to update the site.
- Light and dark themes with CSS variables, applied before first paint.
- Statically generated pages, Open Graph image, sitemap and robots file.
- Tests with **Jest** and **React Testing Library**; CI on GitHub Actions runs lint, type checks, formatting, tests and a production build.

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint && npm run typecheck && npm run format:check && npm test && npm run build
```

## Deploy

Import the repository in Vercel (free plan). Set `NEXT_PUBLIC_SITE_URL` to the final URL if it differs from `https://akshitchoudhary.vercel.app`.
