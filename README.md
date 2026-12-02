# Infinico Software — infinicosoftware.com

Static site built with **Astro**, hosted on **GitHub Pages** (deployed by `.github/workflows/deploy.yml` on every push to `master`). Brand guidelines live in `../lineamientos-de-marca.md`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run preview
```

## Structure

- `src/pages/[lang]/index.astro` — the one-page site, rendered for `en`, `es`, `de`, `pt`.
- `src/i18n/ui.ts` — all interface copy in the 4 languages.
- `src/data/projects.ts` — client cases and own products (edit here to add a project).
- `src/data/site.ts` — company info, contact email, team profiles.
- `src/pages/martin.astro`, `felipe.astro` — corporate business-card pages (QR targets).
- `src/pages/api/vcard/[person].vcf.ts` — vCards generated at build time.
- `src/pages/index.astro` — `/` picks the language: saved choice (`lang` cookie) > browser language > English.
- `astro.config.mjs` `redirects` — `/qr/*` and old Next.js URLs (emitted as instant-redirect pages). Unknown `/qr/*` slugs are sent to contact by `404.astro`.
- `public/CNAME` — custom domain for GitHub Pages.

## Performance

- Zero framework JavaScript; ~1 KB of JS total (scroll reveal, language cookie, load-time badge).
- All CSS inlined; each page is ~11 KB gzipped.
- Poppins self-hosted (3 × 8 KB woff2, latin subset), two weights preloaded.
- Images optimized to responsive WebP at build time (`astro:assets`).
- Animations are CSS-only (transform/opacity) and respect `prefers-reduced-motion`.
