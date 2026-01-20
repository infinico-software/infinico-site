# Infinico Software

**Software engineered for speed.** Official website and portfolio for Infinico Software.

🌐 **Live:** [infinicosoftware.com](https://infinicosoftware.com)

---

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint

# Format code
npm run format
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Font:** Manrope (variable, 200-800 weights)
- **Hosting:** Vercel (optimized for edge/caching)
- **i18n:** English (primary) + Spanish

---

## Project Structure

```
src/
├── app/
│   ├── (marketing)/[locale]/     # Localized pages (en/es)
│   │   ├── page.tsx              # Home
│   │   ├── work/page.tsx         # Work/Cases
│   │   ├── about/page.tsx        # About
│   │   ├── contact/page.tsx      # Contact
│   │   ├── martin/page.tsx       # Martin profile (localized)
│   │   └── felipe/page.tsx       # Felipe profile (localized)
│   ├── martin/page.tsx           # Martin profile (root)
│   ├── felipe/page.tsx           # Felipe profile (root)
│   ├── qr/[slug]/route.ts        # QR redirect handler (302)
│   ├── api/vcard/[person]/       # vCard download API
│   ├── sitemap.ts                # Dynamic sitemap
│   ├── robots.ts                 # Robots.txt config
│   └── not-found.tsx             # 404 page
├── components/
│   ├── sections/                 # Page sections
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── CaseCard.tsx
│   ├── CTAButton.tsx
│   ├── LanguageSwitch.tsx
│   └── ProfileLinkTree.tsx       # Premium linktree component
├── config/
│   └── runtime.ts                # SINGLE SOURCE OF TRUTH for config
└── lib/
    └── i18n.ts                   # Translations & locale utilities
```

---

## Configuration

All configurable data lives in **`src/config/runtime.ts`**:

### Team Profiles

```typescript
PROFILES.martin = {
  whatsapp: "59899000000", // Update with real number
  wechatId: "MARTIN_WECHAT_ID", // Update with real ID
  calendarUrl: "https://cal.com/martin-infinico",
  // ...
};
```

### Projects/Cases

```typescript
PROJECTS = [
  {
    slug: "nexo",
    title: "Nexo",
    url: "https://nexo.infinicosoftware.com",
    // ...
  },
];
```

### QR Redirects

- `/qr/martin` → `/martin` (302)
- `/qr/felipe` → `/felipe` (302)
- `/qr/[unknown]` → `/en/contact` (302)

---

## Performance Decisions

### 🚀 What we did for speed:

1. **Minimal JavaScript**
   - No heavy animation libraries
   - CSS animations with `prefers-reduced-motion` support
   - React 19 with compiler optimization

2. **Font Optimization**
   - Manrope via `next/font` (preloaded, subset)
   - `display: swap` for fast text rendering

3. **Zero Client-Side Routing Overhead**
   - Static generation for all marketing pages
   - Server Components by default

4. **Image Strategy**
   - Ready for Next/Image with AVIF/WebP
   - No images on initial load (text-focused design)

5. **CSS Performance**
   - Tailwind CSS 4 (smaller output)
   - No external stylesheets
   - Minimal custom CSS

6. **Caching Strategy**
   - Static pages cached at edge (Vercel)
   - API routes with appropriate Cache-Control headers

7. **Bundle Size**
   - Only `"use client"` where strictly needed
   - No framer-motion (pure CSS animations)

### Target Metrics:

- **Lighthouse Mobile:** 95+
- **LCP:** < 1.5s
- **FID:** < 100ms
- **CLS:** 0

---

## i18n (Internationalization)

Routes are structured as `/[locale]/...`:

- `/en` - English (default)
- `/es` - Spanish

To add a new language:

1. Add locale to `LOCALES` in `src/config/runtime.ts`
2. Add translations in `src/lib/i18n.ts`

---

## Deploy

```bash
# Build and deploy to Vercel
vercel --prod
```

Or connect the GitHub repo to Vercel for automatic deployments.

---

## License

Private - Infinico Software © 2026
