# Umah Shakti Yoga — website

Single-page redesign of yogaumahshakti.com, built with Next.js 16 (App Router), Tailwind CSS 4, GSAP ScrollTrigger and Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- **Content** (classes, schedule, teachers, programs, contact): `src/lib/data.ts`
- **Sections**: `src/components/*` — one file per section, rendered in order from `src/app/page.tsx`
- **Motion**: `src/components/Motion.tsx` (smooth scroll + `data-reveal`, `data-stagger`, `data-parallax`, `data-speed` attributes)
- **Assets**: `public/images` — all taken from the original site
- **Typeface**: Bodoni Moda, matching the Bodoni wordmark in the logo

The newsletter form opens an email to info@yogaumahshakti.com until a mailing service is connected.
