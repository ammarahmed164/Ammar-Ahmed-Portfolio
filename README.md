# Ammar Ahmed — Cinematic AI Portfolio

Premium Next.js portfolio with cinematic intro, skills galaxy, project case studies, AI assistant, and interactive terminal.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add your assets

Place these files in `public/`:

| Asset | Path |
|-------|------|
| Intro video (16:9 MP4) | `public/videos/intro.mp4` |
| Profile image | `public/images/profile.jpg` |
| Resume PDF | `public/resume/Ammar-Ahmed-Resume.pdf` |
| Project screenshots | `public/images/projects/<slug>/` |

Until the video is added, a cinematic fallback intro plays automatically (Skip Intro still works).

## Update your info

Edit:

- `src/data/profile.ts` — name, bio, contact, journey, achievements
- `src/data/projects.ts` — project case studies & live links
- `src/data/skills.ts` — skills galaxy & tech wall

## Stack

Next.js 15 · React · TypeScript · Tailwind · Framer Motion · GSAP-ready · Lenis · Three.js / R3F · Lucide

## Build

```bash
npm run build
npm start
```
