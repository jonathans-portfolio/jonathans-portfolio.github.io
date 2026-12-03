# Jonathan — Portfolio

The portfolio of Jonathan Ssewagudde, a graphic and motion designer in Kampala. Live at **https://jonathans-portfolio.github.io**. The look is a clean "studio" style (see `docs/02c-redesign-studio.md`): black, grey and one forest-green accent, a real-time glossy 3D initial in the hero, big heavy type and rounded glass cards.

## Publishing

The site is a static export (`output: "export"` in `next.config.ts`). Every push to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes `out/` to GitHub Pages. The contact form opens the visitor's email app, because a static site has no server. Server-only code (the old contact API and the style picker) is kept in `src/app/_dev`, which Next leaves out of the site.

**29 independent projects** in six categories (4 campaigns, 11 posters, 5 motion pieces, 3 product studies, 3 identities, 3 interfaces), plus a lab, services, about and a contact form. Every project image is made in code (SVG, Canvas, WebGL, Three.js): no stock and no photographs.

## Run it

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000. Other commands:

```powershell
npm run build
```

```powershell
npm run start
```

```powershell
npm run typecheck
```

If `next dev` crashes on start with a Turbopack "task is missing in memory or persistent storage" panic (it happens after an interrupted session), delete the dev cache and start again:

```powershell
Remove-Item -Recurse -Force .next\dev
```

## Deploy

Any Node host works. On Vercel: import the repo, keep the defaults, and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your domain, used for canonical URLs, the sitemap and Open Graph |
| `RESEND_API_KEY` | Optional. When set with `CONTACT_TO`, Visitors' Book entries are emailed to you |
| `CONTACT_TO` | The inbox that receives entries |
| `CONTACT_FROM` | Optional sender, e.g. `Visitors' Book <book@yourdomain.com>` (must be a verified Resend domain) |

Without email configured, contact entries are appended to `.data/visitors-book.jsonl` (or the OS temp folder on read-only hosts), so on serverless hosts **set up email**, or entries won't persist.

## Before you publish: make it yours

- `src/content/site.ts`: name (Jonathan), city, tagline and **real social links** (they currently point to the platforms' home pages).
- `src/app/about/page.tsx`: the About text is written in a curatorial voice from the brief. Rewrite anything that isn't true to you.
- Every work is labelled as an independent concept, and brand-inspired campaigns carry a "not affiliated" note on the page and in the catalogue. Keep those labels.

## Where things are

| Path | What |
|---|---|
| `src/content/projects.ts` | The catalogue: all 29 works with their nine-part records |
| `src/components/worlds/` | One file (or two, with its 3D scene) per project world |
| `src/components/posters/` | The 11 posters and the Poster Hall (salon hang + stairwell spiral) |
| `src/components/hero/` | The hero and its 3D scene (`StudioScene.tsx`) |
| `src/components/nav/` | Glass pill navigation and the full-screen menu |
| `src/components/motion/` | Motion provider (Lenis, reduced motion, scroll velocity), `effects.tsx` (shared effects) |
| `src/app/api/contact/route.ts` | Contact endpoint: validation, honeypot, rate limit, storage, optional email |
| `src/fonts/` | Self-hosted fonts (SIL OFL licences alongside) |
| `docs/` | Research, design directions (02c is current), architecture, decisions, motion map, critique, progress |
| `src/app/picker/` | Dev-only style picker (tap Pinterest designs, saved to `.data/style-picks.json`); hidden in production |

## Accessibility and motion

- A **Motion on/off** switch in the top bar (and inside the floor plan on phones) overrides the system "reduce motion" setting. With motion off, scroll scenes become stills, loops start paused and WebGL renders one aligned frame.
- The floor plan and poster plates trap focus and close with Esc; the skip link jumps to content.
- Decorative 3D duplicates (the corridor, the exit portal) are hidden from assistive tech; the same works are reachable from the catalogue.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis, Three.js with React Three Fiber and drei. Fonts: Anybody, Newsreader, IBM Plex Mono, plus per-project Archivo, Bodoni Moda, Inter Tight, Saira, Bricolage Grotesque and Big Shoulders Display.
