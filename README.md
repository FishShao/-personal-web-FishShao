# Sijia (Fish) Shao — Portfolio

Single-page brutalist editorial portfolio built with Next.js 14 (App Router), CSS Modules, and `next/font`. Black-and-white only, inspired by [olhalazarieva.com](https://olhalazarieva.com).

## Stack

- Next.js 14 (App Router)
- React 18, TypeScript
- CSS Modules (no Tailwind)
- `next/font/google` — Space Grotesk + DM Mono
- Deploys to Vercel

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Sections

`Hero → Email Reveal → About → Projects → Experience → Awards → Connect`

All sections live on a single page, navigated via in-page anchors (`#home`, `#about`, `#projects`, `#experience`, `#connect`). Smooth scroll is enabled at the `<html>` level.

### Projects column hover

Default state: 5 columns, each `flex: 1`. Hovered column expands to `flex: 3.5` with a 0.4s ease transition; siblings compress automatically. On screens ≤900px the grid stacks vertically and shows the expanded content for every project by default.

## Replace placeholders

- `public/media/profile.jpg` — square ~400px portrait used in About
- `public/media/hero.jpg` — 4:5 portrait used in Hero (overlaps the giant name)
- `public/media/projects/00-1.jpg`…`00-5.jpg` — 5:3 project tiles
- `public/resume.pdf` — linked from Connect

The components currently render gray hatched placeholders when assets are missing — drop real files at the paths above and swap in `next/image` (`<Image src="/media/profile.jpg" … />`) where the placeholder div lives.

## Deploy

Push to GitHub, import the repo at https://vercel.com/new, accept defaults. Build command: `next build`. Output: `.next`.
