# Indra Maulidana — Interfaces in Motion

Portfolio of **Mochammad Indra Maulidana**, front-end developer from Jember, Indonesia.
A scroll-driven story: pixel icons turn into a name, project cards fan out and spin on a
wheel, the camera dives into a 3D laptop, and a manifesto slides sideways.

Everything visual is made in code: SVG, CSS, a GLSL cloud shader and procedural Three.js
models. The spec lives in [`docs/PRD.md`](docs/PRD.md); decisions and status in
[`docs/PROGRESS.md`](docs/PROGRESS.md).

## Stack

- **Next.js 16** (App Router, Cache Components, Turbopack), **React 19**, **TypeScript**
- **Tailwind CSS 4** + CSS custom properties for tokens and the fluid scale system
- **Lenis** smooth scroll (fine pointers only) driving a **custom motion engine**
- **Three.js** via **React Three Fiber + drei** (one global canvas, lazy-loaded)
- **Motion** (motion.dev) for small component transitions
- **MDX** case studies, **Vercel Analytics / Speed Insights**

## How the motion works

One `requestAnimationFrame` loop ([`lib/motion/engine.ts`](lib/motion/engine.ts)) runs the whole page:

1. Lenis updates the smoothed scroll value `sy`.
2. Each section module computes its own progress `p = clamp((sy − top) / (height − H), 0, 1)`.
3. Pure pose functions ([`lib/motion/poses.ts`](lib/motion/poses.ts), [`lib/motion/intro.ts`](lib/motion/intro.ts)) return each element's target.
4. Per-element inertia `k = 1 − (1 − w)^(dt / 16.67)` eases the displayed pose toward it.
5. Modules write `transform` / `opacity` / `clip-path` only, and never read layout inside the loop.

The loop sleeps when nothing moves or the tab is hidden. Sections are server-rendered
HTML; modules in [`lib/motion/modules/`](lib/motion/modules) animate that markup without
React re-renders.

3D objects share one fixed canvas ([`components/three/`](components/three)). Instead of
drei `<View>`, a small multi-view renderer draws each object into the rect the engine
computed for it, using `camera.setViewOffset`. That allows the ×29 zoom into the laptop
screen without layout reads or giant viewports. Three.js only loads once the visitor
scrolls into the work section.

## Accessibility and fallbacks

- The full content renders on the server and reads fine **without JavaScript**.
- `prefers-reduced-motion` gets a static layout: no pinned sections, a card grid, a
  wrapping manifesto, and SVG posters instead of 3D.
- Semantic landmarks, a skip link, a single `h1`, visible focus rings, and keyboard
  control of the card wheel (← → to turn, Enter to open).
- If the motion engine fails to start, a failsafe reverts to the static layout.

## Scripts

| Command                                           | What it does                                                                                       |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run dev`                                     | Development server                                                                                 |
| `npm run build` / `npm start`                     | Production build / server                                                                          |
| `npm run lint` · `npm run typecheck` · `npm test` | ESLint · TypeScript · unit tests (node:test)                                                       |
| `npm run format`                                  | Prettier                                                                                           |
| `npm run assets`                                  | Regenerates favicon, apple icon, `icon.svg` and the placeholder CV PDF                             |
| `node scripts/render-mockups.mjs`                 | Renders the code mockups (`/mockups`) to `public/projects/*.png` (needs a running server on :3100) |
| `node scripts/shoot.mjs --out shots`              | Playwright screenshots + overflow / console-error checks                                           |
| `node scripts/a11y.mjs`                           | axe-core audit (WCAG 2.1 AA)                                                                       |

QA scripts use the locally installed Chrome through `playwright-core`.

## Editing content

- Profile, experience, skills, certifications: [`content/profile.ts`](content/profile.ts)
- Projects and the 12 wheel cards: [`content/projects.ts`](content/projects.ts)
- Case studies: [`content/case-studies/*.mdx`](content/case-studies)
- Manifesto line: [`content/manifesto.ts`](content/manifesto.ts)

**Real screenshots:** drop `public/projects/<screen-id>.(avif|webp|jpg|png)` (1200×1584,
ratio 1:1.32). Screen ids are listed in `content/projects.ts`. Real files take precedence
over the rendered mockups. Blur or replace any patient, client or user data.

**CV:** replace `public/CV-Mochammad-Indra-Maulidana.pdf`.

## Deploy

Built for Vercel. Set `NEXT_PUBLIC_SITE_URL` to the final domain (it is used for
canonical URLs, the sitemap and Open Graph). Without it, Vercel's production URL is used.
CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs lint, format, typecheck,
tests, build and Lighthouse CI on every push and pull request.
