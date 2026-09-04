# Suyash Mishra — Portfolio (Next.js)

A pixel-accurate rebuild of the original Replit-built portfolio, using Next.js 14 (App Router), Tailwind CSS, and Framer Motion.

## Stack
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- Framer Motion (scroll reveals, staggered entrances, the animated 3D cube)
- lucide-react (icons)

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build for production
```bash
npm run build
npm run start
```

## Notes
- All copy, colors, fonts (Fraunces / Space Grotesk / DM Mono), section layout, and the rotating 3D wireframe cube are ported 1:1 from the original build.
- The site is a single page (`app/page.tsx` → `components/Portfolio.tsx`) with anchor-based smooth-scroll navigation.
- Reduced-motion is respected via `useReducedMotion()` from Framer Motion.
