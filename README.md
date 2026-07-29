# Personal Portfolio — Next.js 15 + TypeScript + Three.js

A premium, cinematic, dark-mode-only developer portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis smooth scroll and React Three Fiber.

## Stack

- **Next.js 15** (App Router, Metadata API, dynamic `sitemap.ts` / `robots.ts` / `manifest.ts`)
- **React 18 + TypeScript** — fully typed, no `any`
- **Tailwind CSS** — custom design tokens (background `#050505`, surface `#111111`, accent `#4F8CFF`, secondary `#8B5CF6`)
- **Framer Motion** — scroll reveals, page/section transitions, magnetic buttons, tilt cards
- **GSAP-ready** — dependency included for any additional timeline-based animation you want to layer in
- **Lenis** — buttery smooth scrolling, respects `prefers-reduced-motion`
- **React Three Fiber / drei** — floating distorted torus-knot in the hero, lazy-loaded client-side only
- **Lucide Icons** — consistent icon set throughout

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx        — root layout, fonts, metadata, JSON-LD, providers
  page.tsx           — composes all sections
  globals.css        — design tokens, utilities (glass, grid-bg, text-gradient)
  sitemap.ts         — dynamic sitemap.xml
  robots.ts          — dynamic robots.txt
  manifest.ts        — PWA manifest
  not-found.tsx      — themed 404 page

components/
  layout/            — Navbar, Footer, CustomCursor, ScrollProgress, LoadingScreen,
                       SmoothScrollProvider, JsonLd
  ui/                — Button, MagneticButton (Magnetic), GlowCard, SectionHeading
  three/             — FloatingObject (R3F scene), ParticlesBackground (canvas 2D)
  sections/          — Hero, About, Skills, Projects, Experience, Certifications,
                       Testimonials, Contact

hooks/
  useLenis.ts        — smooth scroll setup
  useMousePosition.ts

lib/
  data.ts            — ALL content lives here: name, role, socials, skills,
                       projects, experience, education, certifications, testimonials
  utils.ts           — `cn()` class merge helper
```

## Customizing content

Everything text-based (your name, role, bio, projects, skills, experience, testimonials, certifications, socials, contact email) lives in **`lib/data.ts`**. Update that single file to make the site yours — no need to touch components.

### Images

Project cards currently render animated gradient placeholders (no external image dependencies, zero layout shift). To use real screenshots:

1. Drop images into `public/projects/`.
2. Replace the gradient block in `components/sections/Projects.tsx` with `next/image`.

Also add your own:
- `public/og-image.png` (1200×630) for social sharing
- `public/favicon.ico`, `public/apple-touch-icon.png`
- `public/icon-192.png`, `public/icon-512.png` for the PWA manifest

## Performance notes

- The 3D hero object and particle canvas are dynamically imported client-side only (`ssr: false`) so they never block first paint or hydration.
- Lenis and all motion respect `prefers-reduced-motion: reduce`.
- Fonts are loaded via `next/font` (self-hosted, zero layout shift, no external requests).
- Images use `next/image`-ready config (AVIF/WebP) once you add real project screenshots.

## Accessibility

- Semantic landmarks, visible focus rings (`:focus-visible`), labelled form fields with live validation errors, `aria-invalid`/`aria-describedby` wiring, alt text hooks, and reduced-motion support throughout.

## Deployment

Optimized for Vercel:

```bash
npm run build
```

Update `SITE.url` in `lib/data.ts` to your production domain before deploying — it feeds metadata, Open Graph tags, JSON-LD, and the sitemap.
