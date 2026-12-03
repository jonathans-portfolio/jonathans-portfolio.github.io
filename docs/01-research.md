# Phase 1 · Research and creative discovery

## How the research was done (and its limits)

- **Behance, browsed live (2026-12-01).** Search listings for "experimental poster", "kinetic typography poster", "3d product campaign" and "industrial design headphones" were opened in the app's browser pane and scrolled several pages deep. The pane rendered at very low resolution, so I could read titles, disciplines and cover layouts, but could not study individual project modules in detail. Some listings returned nothing after scrolling. What I *did* see is recorded under "Observed on Behance".
- **Web search** for Awwwards Sites of the Year, Behance poster series and museum wayfinding principles.
- **Image generation** was tested (Gemini 3 Pro Image, 3.1 Flash Image, 2.5 Flash Image). All three returned HTTP 429: the key's free tier allows zero image requests. Every visual on the site is therefore made in code (see Phase 4).
- Where live browsing was too thin, the study draws on well-known, award-winning and canonical work. Those entries are marked **(known work)**. Nothing below is copied; each entry records *why* the work works, and the principle taken.

## Observed on Behance

| What I saw | Why it works / doesn't | Principle taken |
|---|---|---|
| The most-appreciated feed is dominated by brand identity + packaging case studies (e.g. "STALA STUDIO – Womenswear Brand Identity", "Matiz ceramic studio", "AUDRE", "MESA – Visual Identity") | They win on *completeness*: logo → system → applications → guidelines, presented as one long story. Most share the same pacing: cover, logo on colour, 3-up mockups, packaging, stationery. | Present identities as **systems in use**, but break the identical pacing: let the system's own logic decide the order of the case study. |
| Several "Portfolio 2026" decks (one with a mascot-led yellow cover and a heavy rounded display face) | Instant personality, but mascots + rounded grotesks have become a genre. | Personality should come from an **idea**, not a mascot. |
| Industrial design listings (noise-cancelling headphones, CMF studies, earphones) | Strongest ones show **CMF boards** (colour/material/finish), orthographic views and exploded parts, not just a hero render. | Product studies need angles, materials, details and a board: show the *thinking*, not only the render. |
| 3D product campaign listings (CGI ads with mist, rim light, floating product) | Floating product + rim light + mist reads as "premium" but is now a template. | Use cinematic language only where the **story** needs it; light should mean something. |

## Award-winning digital experiences

| Reference | Why it works | Principle taken |
|---|---|---|
| Awwwards SOTY 2025 entries surfaced by search: Lando Norris (OFF+BRAND.), Messenger (abeto) | Both build a **single memorable world** (a helmet, a tiny planet) that the visitor plays with before reading anything. | The first screen should be an *object you can manipulate*, not a headline. |
| Bruno Simon's driveable portfolio, Igloo Inc **(known work)** | Exploration replaces scrolling; the visitor writes their own path. | Give visitors agency, but keep a plain route for anyone who just wants the work. |
| Apple product pages **(known work)** | Scroll is a timeline: each scroll unit reveals one idea. Typography stays still while the product moves. | One idea per scroll beat. Hold the type steady while the image performs. |

## Other disciplines

| Reference | Discipline | Why it works | Principle taken |
|---|---|---|---|
| Oscar Reutersvärd, Roger Penrose, M. C. Escher (impossible figures) **(known work)** | Mathematics / fine art | An impossible object becomes coherent from exactly one viewpoint. | **"Only one angle makes it possible"**: the core concept of this portfolio. Alignment is the reward. |
| Lina Bo Bardi's glass easels at MASP, Carlo Scarpa's Castelvecchio mounts **(known work)** | Exhibition architecture | Each artwork gets a mount designed for it; labels sit behind the work so the image comes first. | Each project gets its **own mount** (layout). Captions live "behind" the work: secondary, discoverable. |
| Massimo Vignelli's NYC subway map, Otl Aicher's Munich '72 pictograms **(known work)** | Wayfinding | Wayfinding is repeated everywhere and reduced to a strict system, so people never feel lost. | Navigation = an **exhibition floor plan**, with room numbers repeated on every page. |
| AAM *Exhibitionist* on exhibition graphics (searched) | Museum practice | Graphics vocabulary is set early, then sign positions are mapped onto the floor plan; wayfinding repeats throughout. | Room number + "you are here" on every screen. |
| Wim Crouwel's Stedelijk posters, Karl Gerstner's *Designing Programmes* **(known work)** | Swiss typography | The grid is visible and becomes the image. Systems, not one-offs. | The catalogue (index of works) is a strict programmatic grid; everything else may break it *on purpose*. |
| Stanley Kubrick's one-point perspective **(known work)** | Cinema | Symmetry and a vanishing point focus attention and create unease. | Campaign "films" use fixed vanishing points and letterboxing. |
| Zach Lieberman's daily code sketches, Tyler Hobbs' flow fields **(known work)** | Generative art | Images that are *made of rules* can feel alive and never repeat. | **Every image on this site is made of code**: an honest constraint that becomes a signature. |
| Dieter Rams/Braun, teenage engineering **(known work)** | Industrial design | Colour is functional: one accent colour means "act here". | One accent colour (ultramarine) is reserved for alignment, focus and action. |
| Margiela's blank label, Jil Sander **(known work)** | Fashion | Restraint in the label puts the garment first. | Museum labels are small, mono-spaced and calm, so the work stays loud. |
| Hand-painted Kampala shop and boda signage, Ugandan barkcloth **(known work)** | Vernacular culture | Confident, improvised lettering and handmade texture with real local character. | Local material is used **inside specific projects** where the brief earns it, never as decoration. |
| Anybody variable typeface (wdth 50–150) **(known work)** | Type design | One family stretches from compressed to ultra-expanded. | **Width = perspective.** Type compresses when seen "off-angle" and opens when aligned. |

## Patterns that appear too often (avoid)

1. Acid-lime or neon accent on black.
2. Giant neo-grotesk (Neue Montreal, Clash Display, PP Editorial) + "Selected Works" 2-column grid.
3. 0→100 preloader counter.
4. Cursor blob with `mix-blend-mode: difference`.
5. Horizontal-scroll card galleries.
6. "Let's work together" marquee footer.
7. Letter-by-letter rising headings on *every* heading.
8. Glassmorphism cards and purple-blue gradient blobs.
9. Bento grids.
10. Floating product + mist + rim light as the default "premium" look.
11. Mascot-led personality.
12. Magnetic buttons everywhere.

## Shortlist: principles combined into one language

1. **One viewpoint.** Interactions reward alignment (Penrose, Kubrick).
2. **Width is perspective.** Variable-width type reacts to the viewing angle (Anybody).
3. **Each work gets its own mount.** No shared card; every project has its own layout (Bo Bardi, Scarpa).
4. **Wayfinding as identity.** Floor-plan navigation, room numbers repeated (Vignelli, Aicher, AAM).
5. **Made of code.** All imagery is procedural, an honest constraint turned into a signature (Lieberman, Hobbs).
6. **One functional accent.** Ultramarine means "aligned / act here" (Rams, teenage engineering).
7. **Visible programme.** The catalogue is strictly gridded so the worlds can break the grid deliberately (Crouwel, Gerstner).
8. **Local where earned.** Kampala material appears inside briefs that need it.

**Gate check:** principles come from mathematics, exhibition architecture, wayfinding, Swiss typography, cinema, generative art, industrial design, fashion, vernacular culture and type design, not only web design. No reference is reproduced; each contributes a principle.

## Sources

- [Behance search: experimental poster](https://www.behance.net/search/projects/experimental%20poster)
- [Awwwards annual awards](https://www.awwwards.com/annual-awards/)
- [AAM: 9 colossal exhibit mistakes](https://www.aam-us.org/2024/01/18/9-colossal-exhibit-mistakes-and-how-to-avoid-them/)
- [AAM Exhibitionist: Better by Design (PDF)](https://aam-us.org/wp-content/uploads/2024/04/13EXHSP14Neumann_NutsandBolts_BetterByDesign.pdf)
- [Cambridge Seven on wayfinding](https://www.cambridgeseven.com/?p=187)
- [Inspiration Grid: Xtian Miller kinetic posters](https://theinspirationgrid.com/typographic-tension-the-experimental-kinetic-posters-of-xtian-miller/)
