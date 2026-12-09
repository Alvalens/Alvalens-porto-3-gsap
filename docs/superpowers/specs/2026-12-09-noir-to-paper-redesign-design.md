# Noir-to-paper redesign — design

Date: 2026-12-09
Status: awaiting approval

## Intent

The landing page should read as a designer's portfolio: clean, sleek, black and
white. The hero keeps its idea — a scroll-driven GSAP 3D scene with a dolly
zoom around the portrait — but the animation should be better, and the rest of
the page should stop looking like a tech dashboard.

Chosen direction ("C"): the hero is **noir** (black, the photo scene in
high-contrast black and white, white type). As the dolly zoom ends the page
**inverts to paper** (off-white, black type), and About, Projects, Experience
and the footer become black-on-white editorial layouts.

## Goals

- A true dolly zoom: the portrait holds its size on screen while the room
  behind it stretches away and foreground elements pass the lens.
- One shared 3D camera for the whole hero, so every layer moves consistently.
- A strictly monochrome page: no teal, no colour gradients, no glass.
- A deliberate noir → paper inversion as the hand-off from hero to content.
- Content sections restyled as editorial black-on-white, keeping their
  current structure and interactions.

## Non-goals

- No copy or data changes (projects, experience, about text stay as they are).
- No new sections, pages or routes.
- No WebGL / three.js and no new dependencies. GSAP + ScrollTrigger + CSS 3D only.
- No smooth-scroll library.
- No dark-mode toggle.

## Anti-goals

- The hero must not become a flat fade or a plain zoom-in; if the portrait
  visibly grows together with the background, the effect has failed.
- No decoration that reads as "developer dashboard": glass cards, glows,
  pulsing dots, code blocks, gradient text.
- Paper sections must not look like an unstyled document: they need the same
  level of typographic care as the hero.

## Constraints

- Next.js 16.2.10 / React 19.2 / Tailwind v4. `AGENTS.md` requires reading the
  relevant guide in `node_modules/next/dist/docs/` before writing code.
- Everything lives in `src/components/landing-scene.tsx` (638 lines) and
  `src/app/globals.css` (1490 lines, plain class-based CSS). Fonts are loaded
  in `src/app/layout.tsx`.
- Hero images are fixed: `public/images/office-wide.png` and
  `public/images/alvalen-portrait.png` (transparent cutout), both 1672×941,
  both colour. They are converted to black and white with CSS filters, not
  re-exported.
- `prefers-reduced-motion: reduce` must give a static, fully legible hero
  (today the timeline is simply skipped; keep that behaviour).
- Must work from 360px wide up; the hero may be simplified on small screens.

## Approaches considered

- **A. All noir.** Black page throughout, B&W photo hero, outlined labels.
  Smallest change, but the content sections stay dark and still read "dev".
- **B. All paper.** White page, no office photo, greyscale cutout with huge
  black type. Most "designer", but drops the room that gives the dolly zoom
  its depth.
- **C. Noir hero, paper content (chosen).** Keeps the cinematic hero and gets
  the editorial look for everything below it. Costs a restyle of every
  section and a transition between the two.

Alvalen picked C.

## Design

### 1. Hero camera (the dolly zoom)

Current state: the office layer scales 1.02 → 1.18 and the portrait 1 → 1.12,
so both grow — a zoom, not a dolly zoom. Background cards, portrait and
foreground cards sit in separate containers; only the two card containers have
`perspective`, so there is no single camera.

New model: one **stage** element with `perspective` and one **world** child
with `transform-style: preserve-3d`. Every hero layer is a child of the world
at a fixed `translateZ`:

| Layer | Depth (indicative) |
|---|---|
| Office photo | far behind (about −900px), oversized to stay full-bleed |
| Background labels | −300 … −200px |
| Hero type (name) | just behind the portrait (about −60px) |
| Portrait cutout | 0 — the subject plane |
| Foreground labels | +120 … +400px |

In CSS, an element at `z = 0` renders at scale 1 for any perspective value,
while an element at depth `z` renders at `p / (p − z)`. So scrubbing the
stage's **perspective** from long (about 2400px) to short (about 700px) is a
real dolly zoom: the portrait stays locked, the office shrinks away behind it,
and foreground labels grow and leave the frame. That scrub is the spine of the
timeline. Exact depths and perspective range are tuning values for the builder,
within these rules:

- The portrait's on-screen size must not change during the dolly phase
  (a very small push, ≤ 3%, is allowed for life).
- The office layer must cover the viewport at every scroll position.
- No element may reach `z ≥` the current perspective (it would flip/vanish);
  foreground labels fade or blur out before that.
- Depth of field stays: far layers start slightly blurred and sharpen or
  soften with distance from the subject plane; keep blur radii small and
  the number of blurred elements low for performance.

The hero type becomes a three-layer sandwich around the portrait (my call —
the main compositional change, and what gives the scene its designer feel):

- **"ALVALEN" behind the portrait**, very large, spanning most of the viewport
  width, set high enough that the whole word reads at the opening frame: the
  head and shoulders overlap only the lower part of the letters. No letter may
  be fully hidden at the hold frame.
- **"Shafel" in front of the portrait**, the outlined italic serif, lower
  right, overlapping the suit — at a small positive depth so it parts from
  the name during the dolly.
- **The two mono subtitle lines** stay in front as a small caption, bottom-left,
  on the subject plane (`z = 0`), so they do not scale.

On ≤ 720px, if "ALVALEN" cannot stay fully legible behind the portrait, it
sits above the head instead.

### 2. Hero look (noir)

- Background `#000`-ish; office photo `grayscale(1)` with raised contrast and
  lowered brightness; portrait `grayscale(1)` with slightly raised contrast.
- Keep grain and vignette, both neutral (no teal halo — remove `.scene-halo`
  or make it a neutral white rim light).
- Name: "ALVALEN" in Geist at weight 800–900, solid white (no gradient);
  "Shafel" in Playfair Display italic, white outline, as today.
- Subtitle lines stay in mono, white/grey.
- Nav: wordmark, availability line, "Let's talk" — all white; the status dot
  becomes a plain white dot (no pulse glow).
- **Labels replace cards.** The twelve glass cards become six flat labels:
  a hairline white border or just a hairline rule, no fill, no blur, no
  shadow, mono caps for the category and sans for the value, with a small
  monochrome icon. Proposed six (my call, easy to change): Next.js / React,
  TypeScript, Node.js / NestJS, Java Spring Boot, PostgreSQL / SQL, and the
  "Malang · GMT+7 · Open to work" info block. Dropped: GSAP, Three.js,
  Tailwind, Figma, GitHub, and the separate "Active" tile.
- The hover tilt on labels is removed (labels are `pointer-events: none`
  today in practice, and tilt fights the camera). The idle float stays but
  subtler.

### 3. Scroll timeline

One scrubbed timeline over the hero section, in three beats:

1. **Hold (0 – ~10%)**: composed opening frame; scroll cue fades.
2. **Dolly (~10 – ~70%)**: perspective scrub as above; labels drift on x/y and
   rotate slightly as they pass; name drifts sideways behind the portrait.
3. **Invert (~70 – 100%)**: the scene **overexposes to white** — office and
   vignette brighten to paper white, labels and name fade, and the portrait
   is the last thing visible before it fades too. The hero ends on the exact
   paper colour of the next section so there is no seam.

Bug to fix while here: the ScrollTrigger uses `trigger: ".scene-scroll"`, but
the GSAP context is scoped to that same element, so the selector finds nothing
(the console logs "Element not found: .scene-scroll") and the scrub falls back
to the whole document. Use the section ref as the trigger so the timeline
maps to the hero's own scroll length.

### 4. Paper sections

Shared tokens: paper `#f4f4f1`, ink `#0a0a0a`, secondary text mid-grey,
hairline rules at low-opacity black. No other colours.

- **Typography** (my calls): one sans for everything — Geist — for the hero
  name, section titles (large, tight, weight 500–600) and body. Playfair
  Display italic is used only for accents: "Shafel" and at most one accent
  word per section title. Eyebrows and labels in mono caps. Remove
  `Space_Grotesk` (it stops at weight 700, and the hero asks for 850).
  Existing bug to fix: eight content rules use `var(--font-playfair)`, which
  is never defined (`layout.tsx` defines `--font-serif`), so project titles,
  section titles and footer type currently fall back to the browser serif.
  Those titles move to Geist; any remaining serif accent uses `--font-serif`.
- **About**: same two-column editorial spread. Portrait greyscale in a thin
  black frame; panels separated by hairlines; interests list unchanged in
  structure.
- **Projects**: same hover-to-expand list. Rows divided by hairlines, big
  titles, year and arrow right-aligned. The active row is marked by weight
  and a solid black rule, not a tinted card. As today, only the open row
  shows a thumbnail, and one row is always open. That thumbnail is shown in
  full colour (my call: project screenshots are the one place colour is
  allowed on the page; it fades in from greyscale as the row opens). Tags
  are outlined pills.
- **Experience**: same horizontal accordion. Columns are white with black
  hairline borders; the active column inverts to solid black with white
  text — an echo of the hero.
- **Footer**: returns to black, closing the page the way it opened.
  Large wordmark, email link, social links, white on black.

### 5. Responsive and reduced motion

- ≤ 720px: show at most three labels, reduce depth range, shorten the hero
  scroll length; the name stays behind the portrait if it remains legible,
  otherwise sits above it.
- Reduced motion: no timeline; static noir hero, then a plain hard edge into
  the paper sections.

## Left to the builder

- Exact depths, perspective range, easing and beat boundaries.
- Whether perspective is animated directly or through a CSS variable.
- Exact filter values for the B&W grade and the overexposure.
- Label positions and which three survive on mobile.
- Whether to split `landing-scene.tsx` into smaller components while
  restyling (allowed, not required).
- Class naming and removal of now-dead CSS (cards, code blocks, halo).

## Done looks like

- Scrolling the hero at 1440×900 and at 390×844: the portrait stays visually
  the same size through the dolly phase while the office clearly recedes.
- No teal or other hue anywhere except the open project's screenshot; `grep` for the old teal values
  (`#a9e3db`, `169, 227, 219`, `--teal-glow`) returns nothing.
- The hero's last frame and the About section's background are the same colour.
- No "Element not found: .scene-scroll" warning; no new console errors.
- `pnpm lint` and `pnpm build` pass.

## Revision — Viewfinder (2026-12-09)

Feedback on the first build: the locked portrait felt static, the original
push-in felt better, and the sections below the hero were a recolour rather
than a redesign. Alvalen picked the "Viewfinder" concept (the site as a
camera, after his photography and videography interests) and approved a
prototype of the hero. This revision supersedes sections 1–4 above where
they conflict; the black-and-white palette, fonts and constraints stand.

- **Hero camera:** a real push-in, not a dolly zoom. The lens is fixed at
  1200px and the whole world moves toward it, so the portrait grows
  (about 1.9x) with parallax against the office. On load the face starts
  soft and an autofocus bracket hunts, then locks. On scroll the office
  blurs (rack focus) and the labels pass the lens.
- **Viewfinder overlay:** corner brackets, rule-of-thirds grid, REC and
  timecode, format line, and an exposure readout whose focal length climbs
  from 35mm to 85mm with scroll.
- **The dive:** the push-in continues into the glasses. A paper-coloured
  circle with an ink rim opens from the near lens and fills the screen,
  landing on About. Lens position is a fraction of the portrait image
  (x .478, y .383) so it holds at any size.
- **About:** the first sentence of the bio becomes a large statement that
  fills in word by word on scroll (copy moved, not rewritten). The portrait
  frame carries viewfinder corners.
- **Projects:** a film strip (black base, sprocket holes, frame numbers).
  At 901px and wider with motion allowed it is pinned and vertical scroll
  winds it sideways; each frame develops from black and white to colour
  near the centre. Otherwise it is a native horizontal scroller in colour.
- **Experience:** a contact sheet of seven frames plus two unexposed ones;
  the chosen frame is ringed in grease pencil and enlarged beside the sheet.
  Frames are real buttons (hover, focus, tap).
- **Dropped:** the noir-to-paper fade, the hover-expand project list, the
  horizontal accordion.

### Second pass (same day)

Feedback: the film strip was not liked, About had barely changed, Experience
was liked and could take a gimmick, and the hero labels were cut off,
overlapping and flat.

- **Hero labels:** three depth tiers (far: small, soft, dim; mid and near:
  dark backing, cast shadow, turned toward the subject). Each label states
  where it should land on screen and the CSS divides by its perspective
  scale, so none is cut off. Three down each side, clear of the name, face,
  "Shafel" and the readouts. The rule-of-thirds grid is removed.
- **About:** statement, then a full-bleed "print table" of five photo prints
  that are dealt out from a pile on scroll and can be dragged with a mouse
  (black and white, colour on hover). Below: the three notes in a row and
  interests in a row. A film-leader ticker separates About from Projects.
- **Projects:** the film strip is replaced by full-height black cards that
  stick and stack; each sinks back and dims as the next slides over. Below
  900px they are a plain list.
- **Experience:** unchanged contact sheet, plus a negative loupe that follows
  the cursor over the sheet.
