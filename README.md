# Alvalen Shafel — Portfolio

Personal portfolio of Alvalen Shafelbilyunazra, full-stack software and AI engineer. A black-and-white, camera-themed site built with Next.js and GSAP.

![Hero push-in animation](docs/screenshots/hero.gif)

## What's in it

**Viewfinder hero.** Scrolling pushes a 3D camera in through layered depth labels to the portrait, then a lens opens and the page turns from black to paper.

**About.** A scroll-revealed statement, a table of draggable photo prints, and short notes on how I work, followed by education and competitions.

![About section](docs/screenshots/about.jpg)

**Experience.** A roll call of roles beside a pinned viewfinder panel. As each job comes into focus the headline number counts up, a shutter flicks, and a career chart shows how the roles overlap.

![Experience section](docs/screenshots/experience.jpg)

**Marquee.** Two crossing tapes with roles and skills that speed up and reverse with scroll direction.

![Marquee](docs/screenshots/marquee.jpg)

**Projects.** Full-height cards that stack over each other as you scroll.

![Project cards](docs/screenshots/projects.jpg)

**Case studies.** Each project has a static page at `/projects/[slug]`, reached through a curtain transition that preloads the cover image before lifting.

![Case study page](docs/screenshots/case-study.jpg)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) and React 19
- [GSAP 3](https://gsap.com) with ScrollTrigger and Draggable
- Tailwind CSS v4, with most styling in plain CSS in `src/app/globals.css`
- TypeScript, pnpm

## Getting started

```bash
pnpm install
```

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`.

## Editing content

| What | Where |
| --- | --- |
| Name, role, links, CV path | `src/lib/site.ts` |
| Projects and case-study copy | `src/lib/projects.ts` |
| Experience, About copy, marquee | `src/components/landing-scene.tsx` |
| Optimized hero and print images | `public/opt/` |
| CV file | `public/docs/alvalen-shafelbilyunazra-cv.pdf` |
| Project images | `public/image/projects/` |

Adding a project to `src/lib/projects.ts` creates its card, case-study page and sitemap entry.

## SEO

Page metadata, Open Graph images, `sitemap.xml`, `robots.txt` and JSON-LD (Person and CreativeWork) are generated from `src/lib/site.ts` and `src/lib/projects.ts`.
