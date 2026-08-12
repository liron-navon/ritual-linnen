# Ritual & Linen

Premium bilingual (EN/NL) marketing landing page for **Ritual & Linen BV** —
premium-quality towels and home textiles for homes, hotels, spas, and
hospitality. Static Astro site, deployed to Cloudflare Workers Static Assets.

Built from the shared generator scaffold (`../generic_prompt.md`), same skeleton
as the other company sites so future brands can be duplicated quickly.

## Stack

- **Astro 7** (`output: 'static'`) + **React 19** islands (`@astrojs/react`)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- `astro:assets` + `sharp` image pipeline · `@astrojs/sitemap` (i18n-aware)
- Variable fonts: Inter (body) + Playfair Display (display)
- TypeScript strict · deployed via `wrangler`

## Develop

```bash
npm install
npm run dev            # http://localhost:4321
npm run check          # astro type-check
npm run build          # → dist/
npm run preview        # serve the production build
```

## Deploy (Cloudflare Workers Static Assets)

```bash
npm run build
npx wrangler deploy --dry-run   # validates dist/ is produced by the [build] cmd
npx wrangler deploy
```

Bind `www.ritual-linnen.com` in the Cloudflare dashboard after the first deploy.

## Editing content

- **Copy** lives in `src/i18n/en.json` and `src/i18n/nl.json` — every visible
  string, per section. Keep both files in sync.
- **Brand facts** (name, domain, email, KvK/VAT, address) live in one place:
  `src/config/site.ts`. The VAT number is `TODO` and stays hidden until set.
- **Colours / type** are design tokens in `src/styles/global.css` (`@theme`).
- **Sections** are in `src/components/sections/` — Hero, Intro, Categories,
  Hospitality, WhyChooseUs, About, Contact — composed in
  `src/components/pages/HomePage.astro`.

## Images

Photography lives in `src/assets/**` as `.webp`. The slots are:

- `hero/hero-2.webp` — hero banner (folded towels / linen interior)
- `categories/cat-1..6.webp` — collection mosaic (bath towels, bathrobes,
  bedding, hotel towels, spa textiles, organic cotton)
- `hospitality/hospitality-1..3.webp` — hotels, spa/wellness, holiday homes
- `about/about-1..2.webp` — lifestyle / bedroom

Replace with final licensed photography (Pixabay / Unsplash / Getty free), keep
the same filenames, and convert with `cwebp` (hero q82, tiles q80). See
`../cwebp.md`. `public/og-image.webp` is the 1200×630 social card.

## Private info

Owner-only details (email, KvK/VAT, credentials) are in `info.md`, which is
gitignored and never committed.
