# Cinmach Productions — website

Next.js 16 (App Router) + TypeScript. Plain CSS built from the Cinmach design system (Signal Red `#c80406`).
Every page is pre-rendered as static HTML; the only server code is the contact-form endpoint.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Edit content

Core content lives in **`src/content/site.ts`**. Service briefs are in **`src/content/landing.ts`** and project metadata in **`src/lib/seo.ts`**.

Claims switches (same file, `claims`):
- `showStats` — the "100+ projects" and "19+ brands" figures.
- `showClientLogos` — the logo strip and logo wall. Only show logos you have permission to use.
- `showTestimonial` — **off** by default; turn on only with a real, named, approved quote.

## Contact form

The form posts to `/api/contact`.
- With `RESEND_API_KEY` set (see `.env.example`), briefs are emailed to `CONTACT_TO_EMAIL`.
- Without it, visitors can copy their brief and open their email app. The address link contains no visitor details.
- An unchanged retry reuses a random lead reference and the same Resend idempotency key. Only provider acceptance triggers `contact_form_submit` with analytics consent. Check actual inbox delivery separately.

## Verification

Use Node 22.18+ and run `npm ci`, `npm run lint`, `npm run build`, then `node --test tests/*.mjs`. Oxlint is a development-only replacement for the removed Next lint command. Run production checks in a separate checkout while a local preview is serving its build files.

## Deploy (Vercel — recommended)

1. Push this folder to a GitHub repo.
2. Import it at vercel.com → New Project (framework auto-detected).
3. Add env vars: `NEXT_PUBLIC_SITE_URL=https://cinmachproductions.com` and, optionally, the Resend keys.
4. Point the cinmachproductions.com DNS at Vercel.

Netlify and Cloudflare Pages also work with their Next.js adapters.

## What's included

- Pages: Home, Work, 5 case studies, Services, About, Contact, 404.
- Responsive from 320px phones to wide desktops; safe-area aware (iPhone notch); mobile menu.
- Self-hosted Inter / Inter Tight (no Google Fonts request); `next/image` serves AVIF/WebP at the right size.
- SEO: per-page titles and descriptions, canonical URLs, Open Graph image, sitemap.xml, robots.txt, ProfessionalService structured data.
- Accessibility: skip link, keyboard focus rings, labelled form errors, reduced-motion support (all animation off).
- Security headers and long-term caching for images.
