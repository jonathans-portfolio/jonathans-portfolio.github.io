# Phase 2 · Visual identity and art direction

## Directions explored

Each direction got a written moodboard (five anchors) and a verdict.

### 1. Night Broadcast (rejected)
*Moodboard:* test cards, tuning dials, scanlines, channel numbers, late-night idents.
Projects become "channels" and navigation is a tuning dial.
**Rejected:** glitch and CRT static are worn out, and the metaphor favours video over the poster, product and identity work that make up most of the collection.

### 2. Cabinet of Specimens (partly kept)
*Moodboard:* natural-history drawers, accession numbers, pinned insects, card catalogues, specimen labels.
**Kept as a detail layer only.** Accession numbers and calm mono labels give every work a museum caption. As a full identity it felt dusty and backward-looking.

### 3. Raw Brutalism (rejected)
*Moodboard:* default HTML, Times New Roman, blue links, concrete, exposed grids.
**Rejected:** brutalist portfolios became their own template, and they hurt usability for a first-time visitor.

### 4. Liquid Chrome Futurism (rejected)
*Moodboard:* chrome type, Y2K blobs, iridescent gradients, holographic foil.
**Rejected:** generic gradients and a trend with a short shelf life. It says "2023", not "this designer".

### 5. Kampala Collage (rejected as the identity, used inside projects)
*Moodboard:* hand-painted boda signage, barkcloth, taxi-park chaos, market colour, radio posters.
**Rejected as the overall identity:** it is too loud to frame 27 very different worlds, and as a wrapper it risks turning a city into decoration. It works best *inside* specific briefs (Boda Grand Prix poster, Soft Armour, Elgon Altitude, Ziwa Line, Soko).

### 6. The Impossible Pavilion (chosen)
*Moodboard:* Reutersvärd's impossible triangles, Bo Bardi's glass easels, architectural floor plans, Kubrick's one-point perspective, Anybody's width axis.
The portfolio is an **exhibition inside an impossible building**. Its thesis: *an impossible object is possible from exactly one angle, and design is the work of finding that angle.* Every interaction is a search for alignment: type compresses when "off-angle" and opens when aligned, works tilt until you look at them, and the hero object only closes into a triangle from one viewpoint.

**Final choice:** Direction 6, with Direction 2's labels as the caption layer. It is recognisable (the tri-bar, the floor plan, the stretching type) and every element traces back to one sentence: *Only one angle makes it possible.*

## Typography system

| Role | Face | Why |
|---|---|---|
| Display | **Anybody** (variable, wdth 50–150, wght 100–900) | Width is perspective. Compressed = seen from the side, expanded = aligned. |
| Editorial | **Newsreader** (variable, optical size, italic) | Exhibition wall text needs a reading serif with warmth and real italics. |
| Labels | **IBM Plex Mono** | Accession numbers, measurements, room numbers. Calm and technical. |

Each project world adds its own faces (Archivo, Bodoni Moda, Big Shoulders Display, Inter Tight and others) loaded only on that project's route.

**Type scale** (fluid, ratio about 1.333):

| Token | Size |
|---|---|
| `--step--1` | clamp(0.74rem → 0.82rem) mono labels |
| `--step-0` | clamp(1rem → 1.125rem) body |
| `--step-1` | clamp(1.25rem → 1.5rem) |
| `--step-2` | clamp(1.6rem → 2.1rem) |
| `--step-3` | clamp(2.1rem → 3.2rem) |
| `--step-4` | clamp(2.8rem → 5.2rem) |
| `--step-display` | clamp(3.4rem → 13vw → 15rem) |

## Colour language

| Token | Hex | Meaning |
|---|---|---|
| `plaster` | #ECE7DD | Gallery wall: the default ground. Warm, not white, so the code-made art never sits on clinical #FFF. |
| `plaster-deep` | #DED7CA | Wall shadow, plinths, hatch fills |
| `ink` | #141310 | Text and drawing line |
| `graphite` | #5D584F | Secondary text (5.8:1 on plaster) |
| `ultramarine` | #2D2BE6 | **The aligned colour.** Used only for focus, action, "you are here" and alignment moments (7:1 on plaster). |
| `night` | #0C0B16 | Night rooms: the Lab and the motion room |
| `night-ink` | #ECE9F7 | Text in night rooms |

Rule: ultramarine never fills a background block larger than a transition wipe. Its rarity is what makes it mean "aligned".

## Spacing and grid

- 4px base. Tokens `--s-1` (4px) to `--s-12` (192px), roughly doubling after `--s-6`.
- 12-column grid, gutter `clamp(16px, 2vw, 32px)`, margins `clamp(16px, 4vw, 64px)`.
- The catalogue and wall texts obey the grid strictly. Project worlds may break it on purpose.

## Custom graphic elements (starter set)

1. **Tri-bar mark:** an impossible triangle that doubles as an "A". Drawn as three parallelogram faces in ink with one ultramarine face.
2. **Sight cone:** a dot with a 30° cone. It marks "you are here" and points at the hovered room.
3. **Isometric hatch:** 30° line hatching used for plinths, shadows and empty floor.
4. **Dimension line:** a measured line with end ticks, used for captions and as a divider.
5. **Accession label:** `CAT. 014 · POSTER · SVG, 2026` in Plex Mono.
6. **Room outline:** thin plan rectangles with door gaps, used in the navigation and in section headers.

## Illustration style

"Construction drawings": 1px ink lines, 30° isometric projection, hatch fills, and exactly one ultramarine element per drawing. Project worlds bring their own illustration styles. The pavilion's style frames them.

## Navigation system

**The Floor Plan.** A persistent wayfinding strip shows the tri-bar mark (home), the current room ("Room 03 · Poster Hall") and a **Plan** button. Plan opens a full-screen architectural floor plan: every room is a real link with its number, name and count of works. Hovering or focusing a room swings the sight cone from "you are here" towards it. Esc closes the plan, focus is trapped while it is open, and the links are in reading order.

## Transitions

**Sightline wipe.** Between pages an ultramarine parallelogram, skewed at the pavilion's 30° angle, sweeps across like a change of viewpoint. On arrival, the new page's title opens from compressed width (wdth 50) to its resting width.

## Interaction style

**Alignment.** Things sit slightly off-angle at rest (a skew, a compressed width, a rotated plane) and settle into alignment when you hover, focus or arrive. The visitor is always *finding the angle*.

## Motion principles

| Token | Value | Use |
|---|---|---|
| `--ease-sight` | cubic-bezier(0.65, 0, 0.15, 1) | Decisive viewpoint changes, wipes |
| `--ease-settle` | cubic-bezier(0.2, 0.8, 0.2, 1) | Things coming to rest |
| `--dur-quick` | 160ms | Feedback (hover, press) |
| `--dur-reveal` | 520ms | Entrances |
| `--dur-wipe` | 900ms | Page transitions |

1. Motion simulates a **change of viewpoint**: skew, width, depth and parallax. No bounce and no elastic.
2. One hero motion per screen. Supporting motion stays quiet.
3. Loops (motion room, Lab) run on real time and pause when off-screen.
4. **Reduced motion:** wipes become 150ms fades, scroll-scrubbed scenes become still compositions, WebGL renders one aligned frame, and loops start paused with a play button. A visible **Motion on/off** switch in the wayfinding strip overrides the system setting.

**Gate check:** the identity is recognisable (tri-bar, floor plan, stretching type, ultramarine alignment) and intentional. Every element answers to *Only one angle makes it possible.*
