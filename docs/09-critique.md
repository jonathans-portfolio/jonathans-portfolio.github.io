# Phase 9 · Critique and improvement loop

The rendered site was reviewed in the app's browser pane at 1366 × 800 (desktop) and about 380 px wide (phone). Tablet was not checked separately. The pane was often hidden while testing, which throttles animation frames, so motion was checked with DOM state and timed screenshots rather than by watching it live. The hero, Aural One and the home page were also seen live at phone width.

## Scores (out of 10)

| Criterion | Round 1 | Round 2 | Notes |
|---|---|---|---|
| Originality | 8 | 9 | The impossible triangle that really closes from one angle, the floor-plan navigation and width-as-perspective are specific to this site. |
| Visual storytelling | 7 | 8 | Each world tells its brief through its presentation (scroll = elevation, the case study as a route, the page as the night). |
| Typography | 8 | 8 | Anybody's width axis carries the concept; each world has its own face. |
| Composition | 7 | 8 | Salon hang, corridor and spiral give the gallery three different ways to be seen. |
| Art direction | 8 | 8 | Plaster/ink/ultramarine holds the pavilion together; the worlds break out on purpose. |
| Motion quality | 6 | 8 | Round 2 added the 30-effect motion map, each effect tied to the concept. |
| Interaction design | 7 | 8 | Real controls everywhere: CMF bench, section plane, story player, prototype, drive modes. |
| Project diversity | 9 | 9 | 28 works, no shared layout. |
| Responsive behaviour | 6 | 7 | Phone layouts checked on the hero and Aural One; the corridor and spiral scale their radius. A full tablet pass is still owed. |
| Performance | 7 | 8 | Worlds are code-split; WebGL pauses off-screen; project fonts are no longer preloaded on every page. |
| Accessibility | 7 | 8 | Skip link, focus trap in the plan and plates, keyboard story player, reduced-motion everywhere, decorative 3D hidden from assistive tech. |
| Visual consistency | 8 | 8 | Wayfinding strip, wall labels and the concept badge appear on every page. |

## Weakest areas found, and what changed

| Found in round 1 | Fix |
|---|---|
| Four posters were weak: Lakeside's waveform read as noise, BODA covered its own info line, the Soft Armour coat was a blob, and the Taxi Park hands looked like claws. | Smoother low-frequency waveform with more slices; BODA wordmark moved down and the stray helmet removed; a real tailored coat with sleeves, lapels and buttons; raised hands drawn with palms and fingers; Kampala taxis given their blue chequer band and wheels. |
| Liquid Signal showed a fallback word instead of the shader. | Root cause: effect cleanup destroyed the WebGL context, and React Strict Mode's remount reused the dead context. Cleanup now frees GPU objects but keeps the context. Verified rendering. |
| Aural One threw a React "unmount while rendering" error from drei's `<Html>`. | Replaced with DOM callouts that follow projected 3D anchor points each frame. The error is gone and the labels are now sized consistently. |
| The home page between the directory and the exit felt like a list. | Added the long-gallery corridor (photo tunnel, zoom through), parallax depths on the sightlines and the EXIT letter portal. |
| Motion was mostly entrances. | Added the motion map: page-load assembly, alignment burst, jelly/swing, blueprint plotting, flavour spin, liquid melt, glitch, typewriter, impact shake, light sweep, gravity 404, shape-transition plan. |
| Every project typeface was preloaded on every work page. | Per-world fonts now use `preload: false`; work pages preload only the five pavilion font files (verified in the page head). |
| The dev server's Turbopack cache was corrupted by an interrupted session (crash on start). | Cleared `.next/dev`; documented in the README. |

## Still open (honest list)

- **Tablet pass:** not yet reviewed at 768–1024 px.
- **Sightline glyph density:** the miniature motifs are thin when blown up on the home mounts; richer miniatures would help.
- **Real copy review:** the About text and the social handles in `src/content/site.ts` need Alex's own words and links.

## Final checks (Phase 10)

| Check | Result |
|---|---|
| Production build | Passes: 31 routes, all 17 project worlds statically generated. |
| Type check | Clean. |
| Contact form | Verified through the API (valid, invalid, honeypot) and through the real form in the browser. |
| Broken routes | Unknown paths render the 404 page with links back. |
| Console errors | None on the pages checked after the fixes (home, posters, Liquid Signal, Aural One, Elgon, contact, 404). Not every world was re-opened after the last changes. |
| Reduced motion | Verified on home and 404: pinned scenes become stills, the portal is skipped, scroll-velocity effects are off. |
| Labels | Every work carries the independent-concept label; brand-inspired campaigns say "not affiliated". |
