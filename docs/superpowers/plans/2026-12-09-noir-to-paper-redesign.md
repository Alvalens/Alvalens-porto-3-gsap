# Noir-to-Paper Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the landing page as a black-and-white designer portfolio: a noir hero with a true scroll-driven dolly zoom that overexposes into paper-white editorial sections.

**Architecture:** The hero becomes one CSS 3D scene: a sticky stage with `perspective` driven by a CSS variable, and one `preserve-3d` world whose children sit at fixed `translateZ` depths. A single scrubbed GSAP timeline tweens the perspective variable (the dolly), drifts the labels, then fades in a paper-coloured wash. Content sections keep their markup and interactions and are restyled with new monochrome tokens.

**Tech Stack:** Next.js 16.2.10, React 19.2, Tailwind v4 (only as the CSS entry; styles are plain classes), GSAP 3.15 + ScrollTrigger, lucide-react, react-icons. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-09-noir-to-paper-redesign-design.md`

## Global Constraints

- Read the relevant guide under `node_modules/next/dist/docs/` before changing `layout.tsx` or any Next API usage (`AGENTS.md`).
- No new dependencies, no WebGL / three.js, no smooth-scroll library, no dark-mode toggle.
- No copy or data changes: `projectsData`, `experienceData` and the About text stay as they are. The live site https://alvalens.my.id is the reference if a value looks wrong; report differences, do not silently change them.
- Colours allowed: `--noir #050505`, `--paper #f4f4f1`, `--ink #0a0a0a`, `--ink-2 #6b6b68`, `--rule rgba(10,10,10,.14)`, white and neutral greys. The only hue on the page is the open project's screenshot.
- Fonts: Geist (name, titles, body), Geist Mono / Space Mono (eyebrows, labels), Playfair Display italic (accents only). `Space_Grotesk` is removed.
- `prefers-reduced-motion: reduce`: no timeline, static legible hero.
- Works from 360px wide.
- The portrait's on-screen size must not change by more than 3% during the dolly.
- Work on branch `redesign/noir-to-paper`. There is no test runner; each task is verified with `pnpm lint`, `pnpm build` and the browser checks written in its steps (dev server: `pnpm dev`, http://localhost:3000).

## Review Focus

- **Window resized or rotated mid-scroll:** the hero must re-measure and stay aligned (ScrollTrigger refresh), with no stuck half-faded state. Checked in Task 3.
- **Ultrawide and very short viewports (2560×1080, 1280×600):** the office layer must still cover the stage at every scroll position. Checked in Task 3.
- **Touch devices:** Projects and Experience open on hover today; they must also open on tap and keyboard focus. Checked in Task 4.
- **Safari / flattened 3D:** any `filter`, `opacity < 1`, `overflow` or `mix-blend-mode` on the world element flattens the scene. Checked in Task 2.
- **Fast scroll / jump to anchor past the hero:** landing mid-page must show paper sections with no leftover noir layers or white flash. Checked in Task 3.

---

### Task 1: Tokens and fonts

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css:1-31` (root tokens, `html`, `body`)

**Interfaces:**
- Produces: CSS variables `--noir`, `--paper`, `--ink`, `--ink-2`, `--rule`, `--white-2: rgba(255,255,255,.62)`, `--rule-light: rgba(255,255,255,.22)`; font variables `--font-geist-sans`, `--font-geist-mono`, `--font-tech-mono`, `--font-serif` (unchanged names). `--font-tech-sans`, `--teal-glow`, `--glass`, `--muted` no longer exist.

- [ ] **Step 1:** Create branch `redesign/noir-to-paper`. Read the fonts guide in `node_modules/next/dist/docs/` (search for `next/font`).
- [ ] **Step 2:** In `layout.tsx` remove the `Space_Grotesk` import, constant and class. Add weights for Playfair so italic 400 is available (`weight: ["400","700","900"]`).
- [ ] **Step 3:** In `globals.css` replace the `:root` block with the tokens above; set `html` and `body` background to `var(--paper)` and colour to `var(--ink)`.
- [ ] **Step 4:** Replace every `var(--font-tech-sans)` and `var(--font-playfair)` with `var(--font-geist-sans)`.
- [ ] **Step 5: Verify.** `grep -n "font-playfair\|font-tech-sans" src/app/globals.css` prints nothing. `pnpm lint && pnpm build` pass. (The page will look half-broken until later tasks; that is expected.)
- [ ] **Step 6:** Commit `refactor: monochrome tokens and font cleanup`.

### Task 2: Hero scene structure and noir look (static)

**Files:**
- Modify: `src/components/landing-scene.tsx:1-38` (imports, `techCards` → `heroLabels`), `:153-280` (effect — strip to nothing for now), `:282-432` (renderers and hero markup)
- Modify: `src/app/globals.css:33-785` (everything from `.portfolio-shell` up to the sub-sections banner)

**Interfaces:**
- Produces this DOM (class names are relied on by Task 3):

```
section.scene-scroll (ref=sceneRef)
  div.scene-stage                      sticky, perspective: var(--cam, 2400px), overflow hidden
    div.scene-world                    preserve-3d, inset 0; NO filter/opacity/overflow/blend
      div.office-layer                 --z: -900px
      div.depth-label.depth-label--bg  ×2, --z: -300px, -220px
      h1.hero-name                     --z: -60px   "Alvalen"
      div.scene-wash                   --z: -30px, background var(--paper), opacity 0
      div.portrait-layer               --z: 0
      p.hero-surname                   --z: 40px    "Shafel"
      div.hero-caption                 --z: 0       the two subtitle lines
      div.depth-label.depth-label--fg  ×4, --z: 140px, 220px, 320px, 400px
    div.scene-grain, div.scene-vignette   flat overlays above the world
    header.scene-nav, div.scroll-cue      flat, above everything
```

- Every world child gets `transform: translateZ(var(--z))` from a shared rule; GSAP must not overwrite `z` on them (Task 3 animates `x`, `y`, `rotationY`, `autoAlpha` only, via an inner wrapper where a child also needs a CSS transform).
- `heroLabels`: array of `{ id, label, value, icon, z, top, left | right, ry }`, six entries: `next` (Frontend · Next.js / React, z 140), `ts` (Language · TypeScript, z 320), `node` (Backend · Node.js / NestJS, z −300), `spring` (Backend · Java Spring Boot, z 220), `pg` (Database · PostgreSQL / SQL, z 400), `info` (Malang · GMT+7 · Open to work, z −220, no icon).

- [ ] **Step 1:** Replace `techCards` with `heroLabels` and delete the three card renderers; one `renderLabel(label)` returns the label markup (mono-caps category, sans value, 14px monochrome icon). Remove unused icon imports. Empty the effect body except `gsap.registerPlugin(ScrollTrigger)` (hover tilt is removed for good).
- [ ] **Step 2:** Rewrite the hero markup to the tree above. Only one `<h1>` (the name); "Shafel" becomes a `<p>`; keep `aria-label` on the section and `aria-hidden` on decorative layers.
- [ ] **Step 3:** Rewrite the hero CSS:
  - `.office-layer`: `inset: -70%` (240% of the stage, so it still covers at the shortest perspective: 700/(700+900) = 0.4375, and 2.4 × 0.4375 > 1), `filter: grayscale(1) contrast(1.15) brightness(.55)`.
  - `.portrait-layer`: keep current sizing, `filter: grayscale(1) contrast(1.08)`.
  - `.hero-name`: Geist 800–900, uppercase, solid `#fff`, `font-size: clamp(5rem, 19vw, 20rem)`, centred, positioned so the full word reads above the shoulders at 1440×900 and no letter is fully hidden by the cutout.
  - `.hero-surname`: Playfair italic, transparent fill, 1px white stroke, lower right, overlapping the suit.
  - `.hero-caption`: bottom-left, mono, `var(--white-2)`.
  - `.depth-label`: hairline `1px solid var(--rule-light)`, no background, no blur, no shadow, radius 0; idle float keyframe kept at half the current travel.
  - Remove `.scene-halo`, all `.tech-card*`, `.code-block*`, `.status-*`, `.db-*`, `pulse-glow`. Nav: white text, plain white 6px dot.
  - `@media (max-width: 720px)`: show labels `next`, `ts`, `pg` only; if the name cannot stay legible behind the portrait, move it above the head.
- [ ] **Step 4: Verify in the browser at 1440×900 (scroll position 0).** Run in the console:

```js
const cs = s => getComputedStyle(document.querySelector(s));
[cs('.scene-world').transformStyle, cs('.scene-world').filter, cs('.scene-world').opacity,
 document.querySelectorAll('.depth-label').length, document.querySelectorAll('h1').length]
```

Expected: `["preserve-3d", "none", "1", 6, 1]`. Take a screenshot: full "ALVALEN" readable behind the head, "Shafel" in front of the suit, no colour anywhere.
- [ ] **Step 5:** Same check at 390×844: 3 labels visible, name legible, no horizontal scroll (`document.documentElement.scrollWidth === innerWidth`).
- [ ] **Step 6:** `pnpm lint && pnpm build` pass. Commit `feat: noir hero scene on a single 3D stage`.

### Task 3: Dolly-zoom timeline and noir-to-paper inversion

**Files:**
- Modify: `src/components/landing-scene.tsx` (the `useLayoutEffect`)
- Modify: `src/app/globals.css` (`.scene-scroll` height, reduced-motion rule)

**Interfaces:**
- Consumes: the Task 2 DOM and `--cam` on `.scene-stage`.
- Produces: one GSAP timeline, `scrollTrigger: { trigger: sceneRef.current, start: "top top", end: "bottom bottom", scrub: 1, invalidateOnRefresh: true }`, total duration normalised to 1.

- [ ] **Step 1:** Build the timeline inside `gsap.context(..., sceneRef)`, returning early when `prefers-reduced-motion` matches. Beats (timeline positions):
  - 0 → 0.10 hold; `.scroll-cue` autoAlpha → 0.
  - 0.10 → 0.70 dolly: `.scene-stage` `"--cam"` from `"2400px"` to `"700px"`, `ease: "power1.inOut"`. Over the same span: `.hero-name` `xPercent: -6`; each `.depth-label--fg` drifts outward on x (left-side labels negative, right-side positive, 20–40 `xPercent`) with `rotationY` up to ±35; `.depth-label--bg` drift ≤ 10 `xPercent`. Foreground labels `autoAlpha → 0` between 0.50 and 0.68 (before any reaches the lens).
  - 0.70 → 0.88 invert: `.scene-wash` `autoAlpha: 1`; `.scene-vignette` and `.scene-grain` `autoAlpha: 0`; `.scene-nav` colour → `var(--ink)`.
  - 0.88 → 1.0: `.portrait-layer`, `.hero-surname`, `.hero-caption` `autoAlpha: 0`.
  Set `.scene-stage` background to `var(--paper)` so the last frame is exactly the About background.
- [ ] **Step 2:** `.scene-scroll` height stays `330svh` (≥ 721px) and `250svh` (≤ 720px). On ≤ 720px use `"--cam"` `"1800px"` → `"800px"`.
- [ ] **Step 3: Verify the dolly (1440×900).** In the console:

```js
const sec = document.querySelector('.scene-scroll');
const at = async p => { scrollTo(0, (sec.offsetHeight - innerHeight) * p);
  await new Promise(r => setTimeout(r, 1800));
  return { portrait: document.querySelector('.portrait-layer').getBoundingClientRect().width,
           office: document.querySelector('.office-layer').getBoundingClientRect() }; };
const a = await at(0.12), b = await at(0.68);
({ portraitRatio: b.portrait / a.portrait, officeRatio: b.office.width / a.office.width,
   covers: b.office.left <= 0 && b.office.right >= innerWidth && b.office.top <= 0 && b.office.bottom >= innerHeight })
```

Expected: `portraitRatio` between 0.97 and 1.03, `officeRatio` below 0.75, `covers: true`.
- [ ] **Step 4: Verify the hand-off.** Scroll to the end of the hero: `getComputedStyle(document.querySelector('.scene-wash')).opacity === "1"` and the stage shows only paper colour; a screenshot across the hero/About boundary shows no seam. Console has no `Element not found` warning and no errors.
- [ ] **Step 5: Review Focus checks.** (a) At 2560×1080 and 1280×600 repeat Step 3: `covers: true`. (b) Scroll to 50%, resize 1440→1024→1440: layers stay aligned, portrait ratio still within 3%. (c) Load `http://localhost:3000/#projects` directly: no noir layers visible, then scroll back up and the hero replays correctly. (d) With reduced motion emulated: static hero, no timeline, paper section follows with a hard edge.
- [ ] **Step 6:** `pnpm lint && pnpm build` pass. Commit `feat: perspective-scrubbed dolly zoom with paper inversion`.

### Task 4: Paper sections and footer

**Files:**
- Modify: `src/app/globals.css` (from the `PORTFOLIO SUB-SECTIONS` banner to the end)
- Modify: `src/components/landing-scene.tsx` (Experience column props only; optional accent `<em>` in section titles)

**Interfaces:**
- Consumes: Task 1 tokens. Markup and class names of the sections stay as they are.

- [ ] **Step 1: Shared.** `.portfolio-section` background `var(--paper)`, colour `var(--ink)`; `.eyebrow` mono caps `var(--ink-2)`; `.section-title` Geist 500–600, tight tracking, `clamp(3rem, 8vw, 7rem)`; one word per title may be wrapped in `<em>` styled Playfair italic 400. All borders become `1px solid var(--rule)`; remove every shadow, gradient, glow and radius above 2px.
- [ ] **Step 2: About.** Portrait `filter: grayscale(1)` in a 1px ink frame; panels separated by hairlines; `<strong>` is ink weight 600, no colour.
- [ ] **Step 3: Projects.** Rows separated by hairlines, no card backgrounds; active row gets a 2px solid ink top rule and weight 600 title; `.project-row-img` transitions `filter: grayscale(1)` → `grayscale(0)` as the row opens; tags and the Featured badge are outlined pills.
- [ ] **Step 4: Experience.** Columns paper with ink hairline borders; `.experience-column--active` is `background: var(--ink)`, white text, white-outlined pills. Add `tabIndex={0}`, `onFocus` and `onClick` calling `setActiveExp(idx)` to each column, and `onFocus` calling `setActiveProject` to each project row.
- [ ] **Step 5: Footer.** `background: var(--noir)`, white text, wordmark at `clamp(3rem, 12vw, 11rem)`, hairline `var(--rule-light)` above the bottom line.
- [ ] **Step 6: Verify.** At 1440×900 and 390×844, screenshot each section. Console:

```js
[...document.querySelectorAll('.portfolio-section')].map(e => getComputedStyle(e).backgroundColor)
```

Expected: every entry `rgb(244, 244, 241)`. Click (not hover) the third Experience column and press Tab through the columns: the active column follows. `document.documentElement.scrollWidth === innerWidth` at 390px.
- [ ] **Step 7:** `pnpm lint && pnpm build` pass. Commit `feat: paper editorial sections and noir footer`.

### Task 5: Cleanup and final acceptance

**Files:**
- Modify: `src/app/globals.css` (dead rules), `src/components/landing-scene.tsx` (dead imports)

- [ ] **Step 1:** Delete rules whose class no longer appears in `landing-scene.tsx` (`.after-scene`, duplicate `.eyebrow`, old card/code-block leftovers).
- [ ] **Step 2: Verify.** `grep -rn "a9e3db\|169, 227, 219\|teal-glow\|backdrop-filter" src/` prints nothing. For every class selector in `globals.css`, a matching `className` exists in `src/` (spot-check with grep).
- [ ] **Step 3:** Run the spec's "Done looks like" list end to end at 1440×900 and 390×844, including the Task 3 Step 3 measurement. `pnpm lint && pnpm build` pass with no warnings introduced.
- [ ] **Step 4:** Commit `chore: remove dead styles from the old hero`.
