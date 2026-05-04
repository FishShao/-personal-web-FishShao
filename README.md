[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/9Yu-ry0Z)

# Sijia (Fish) Shao — Personal Portfolio

A single-page brutalist editorial portfolio built with Next.js 14 (App Router), CSS Modules, and `next/font`. Black-and-white only, inspired by [olhalazarieva.com](https://olhalazarieva.com).

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** React 18 + TypeScript
- **Styling:** CSS Modules (no Tailwind)
- **Fonts:** `next/font/google` — Space Grotesk + DM Mono
- **Deployment:** Vercel

## Prerequisites

- [Node.js](https://nodejs.org/) **18.17 or later**
- npm (bundled with Node.js)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/GIX-Luyao/personal-web-FishShao.git
cd personal-web-FishShao
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site. The page will hot-reload as you edit files.

### 4. Build for production

```bash
npm run build
npm run start
```

`npm run build` compiles the app to `.next/`. `npm run start` serves the production build locally on port 3000.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Next.js lint checks |

## Project Structure

```
personal-website/
├── app/                  # Next.js App Router entry
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Home page composition
│   └── globals.css       # Global resets + tokens
├── components/           # Section components + CSS Modules
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── EmailReveal.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Awards.tsx
│   └── Connect.tsx
├── public/media/         # Images (profile, hero, project tiles)
├── next.config.js
├── tsconfig.json
└── package.json
```

## Page Sections

The site is a single page with smooth-scroll anchors:

`Hero → Email Reveal → About → Projects → Experience → Awards → Connect`

Anchors: `#home`, `#about`, `#projects`, `#experience`, `#connect`.

### Projects column hover

Default: 5 columns, each `flex: 1`. The hovered column expands to `flex: 3.5` over a 0.4s ease transition, and siblings compress automatically. On screens ≤900px the grid stacks vertically and the expanded content shows for every project by default.

## Replacing Placeholder Assets

Drop your own files into `public/` at the paths below. Components currently render gray hatched placeholders when the assets are missing.

- `public/media/profile.jpg` — square ~400px portrait used in About
- `public/media/hero.jpg` — 4:5 portrait used in Hero (overlaps the giant name)
- `public/media/projects/00-1.jpg` … `00-5.jpg` — 5:3 project tiles
- `public/resume.pdf` — linked from Connect

Once real files are in place, swap the placeholder `<div>` for `next/image`:

```tsx
import Image from "next/image";
<Image src="/media/profile.jpg" alt="…" width={400} height={400} />
```

## Deployment

1. Push to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Accept defaults — build command `next build`, output `.next/`.
