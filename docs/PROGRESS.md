# Progress notes

## Phase 1 · Research (done)
- **Made:** a research log of 20+ references across ten disciplines, 12 overused patterns to avoid, and an 8-principle shortlist.
- **Rejected:** building the identity from Behance's dominant look (identity case studies with identical pacing, mascot covers, floating-product CGI). Those patterns are listed as things to avoid.
- **Limits:** the browser pane rendered Behance at low resolution, so deep module-level study wasn't possible. This is stated in the log. Image generation is unavailable (free-tier quota 0).
- **Improve next:** test every principle against the concept in Phase 2.

## Phase 2 · Art direction (done)
- **Made:** six directions with moodboards, the chosen direction ("The Impossible Pavilion") plus a caption layer from "Cabinet of Specimens", type/colour/spacing/motion tokens, and six custom graphic elements.
- **Rejected:** broadcast, brutalism, chrome futurism, and Kampala collage as the wrapper (reasons in the art direction document).
- **Improve next:** prove the "width = perspective" idea in code early (hero); if it doesn't read, change it.

## Phase 3 · Architecture (done)
- **Made:** site map, hero concept, floor-plan navigation, and a roster of 28 projects in six rooms with a unique presentation for each.
- **Rejected:** a horizontal-scroll selected-works strip on the home page (listed as an overused pattern); separate routes for every poster (repetition).
- **Improve next:** write the full nine-point content for every project into `src/content/projects.ts` during the scaffold.

## Phase 4 · Scaffold and asset pipeline (done)
- **Made:** Next.js 16 + TypeScript + Tailwind 4 + GSAP/Lenis + R3F scaffold, design tokens in `globals.css`, motion provider with reduced-motion switch, page transitions, self-hosted fonts.
- **Asset pipeline:** image generation was unavailable (Gemini free tier allows 0 image requests), so every asset is procedural: SVG compositions, canvas simulations, GLSL and Three.js. Shared helpers live in `src/lib/noise.ts` (seeded noise, marching-squares contours).
- **Rejected:** Google-hosted fonts at build time (the build machine timed out reaching fonts.gstatic.com); fonts are now committed under `src/fonts/`.

## Phase 5 · Hero and navigation (done)
- **Made:** a real-time impossible triangle that closes only from the isometric angle (the joint is drawn over the far beam with its hidden face removed), an alignment readout, a width-driven headline, and the floor-plan navigation with a sight cone, focus trap and Esc.
- **Verified:** desktop and phone; it reads as a Penrose triangle aligned and visibly breaks off-angle.

## Phase 6 · Gallery (done)
- **Made:** 17 project worlds and an 11-poster hall (salon hang, stairwell spiral, plates with all nine record items).
- **Improved after review:** four posters reworked (see the critique).

## Phase 7 · About, services, lab, contact (done)
- **Made:** Wall Text (angle portrait, essay, interests), Workshop (pegboard of nine tools linked to real works, process), Night Room (six live experiments), Visitors' Book (validated form, honeypot, rate limit, storage, optional email).

## Phase 8 · Motion, interaction and performance (done)
- **Made:** the 30-effect motion map (`docs/MOTION-MAP.md`), all with reduced-motion states.
- **Fixed:** WebGL context loss on remount (Liquid Signal); drei `<Html>` unmount race (Aural One).

## Phase 9 · Critique (done, with open items)
- See `docs/09-critique.md` for scores, fixes and the honest list of what is still open.

## Phase 10 · Final checks
- See the README for run, build and deploy notes, and the checklist status in the latest session summary.
