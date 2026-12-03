# Phase 3 · Experience architecture and project concepts

## Site map

```
/                     The Pavilion entrance
  ├ Hero              The impossible object (WebGL)
  ├ Wall text         Curatorial statement
  ├ Directory         Six rooms as a wall directory
  ├ Sightlines        One work from each room, each on its own mount
  └ Exit              Into contact
/work                 Catalogue raisonné: every work, strict grid, by room
/work/[slug]          17 project worlds (rooms 01, 03, 04, 05, 06)
/posters              Room 02: the Poster Hall (11 posters, salon hang, plates)
/about                Wall text: the designer, written as an exhibition essay
/services             The Workshop: capabilities as tools on a pegboard plan
/lab                  The Night Room: experiments and unfinished things
/contact              The Visitors' Book: working form + links
/api/contact          Form endpoint
```

Every page carries the wayfinding strip (room number + name) and the Floor Plan.

## Hero concept: "Only one angle"

A real-time WebGL **impossible triangle**. Three ink beams run along the x, y and z axes; the end of the third beam sits on the same line of sight as the start of the first, so from exactly one isometric viewpoint they close into a Penrose triangle. Move the pointer (or drag on touch) and the camera drifts off-angle: the triangle visibly breaks into three separate beams and the headline **IMPOSSIBLE** compresses (Anybody wdth 50). Return to the angle and the object closes, the headline expands to full width, and the one ultramarine face lights. Scrolling pulls the camera away and the beams become the first lines of the floor plan below.

- **Why:** the hero *is* the thesis. A first-time visitor understands the concept by playing with it for two seconds.
- **Reduced motion:** a still SVG of the aligned triangle and full-width headline.
- **Mobile:** drag to orbit. The default view is slightly off-angle, with a hint, "find the angle".

## Navigation concept: "The Floor Plan"

- **Wayfinding strip** (always visible, minimal): tri-bar mark → home · `ROOM 02 — POSTER HALL` · Motion toggle · **Plan** button.
- **Plan overlay:** a full-screen line drawing of the pavilion. Six rooms plus the Workshop, the Night Room, the Wall Text and the Visitors' Book, each a real `<a>` with number, name and number of works. A "you are here" dot sits in the current room, and a sight cone swings to whichever room is hovered or focused.
- **Accessibility:** a `<dialog>`-style overlay with focus trap, Esc to close, focus returned to the Plan button, links in reading order, and a skip link to main content.

## Project roster

| Room | Category | Count |
|---|---|---|
| 01 | Brand campaigns and motion advertising | 4 |
| 02 | Poster and graphic design | **11 (largest)** |
| 03 | Motion graphics | 4 |
| 04 | Product design | 3 |
| 05 | Brand identity | 3 |
| 06 | Digital experience and UI | 3 |
| | **Total** | **28** |

The full nine-point record for every project (concept, title, brief, visual direction, imagery, typography, presentation, motion, thinking) lives in [`src/content/projects.ts`](../src/content/projects.ts), the single source the site renders from. The table below fixes each project's **presentation idea** so that no two share a layout.

### Room 01: Campaigns (independent concepts; not official brand commissions)

| # | Title | Inspired by | Presentation (unique mount) | Motion |
|---|---|---|---|---|
| 01 | Seven Hills, One Stride | Nike's visual world | **Contour film:** letterboxed scroll-scrubbed film in five shots over generative contour maps of Kampala's hills, with a dawn-run elevation profile as the scrubber, then OOH and 9:16 frames | Contours draw, pace counter, shot cuts |
| 02 | Zero Decibels | Porsche's visual world | **Night drive:** one full-bleed long-exposure light-trail canvas, a spec sheet set like a workshop manual, a sound toggle whose waveform stays flat | Light trails accumulate in real time |
| 03 | City Mixtape | Spotify's visual world | **Tap-through stories:** 9:16 interactive story sequence with progress bars, each card a generative shape driven by fictional listening data | Auto-advancing cards, shape morphs |
| 04 | The Hour Made of Glass | Apple's visual world | **Monolith reveal:** a real-time glass slab refracting one word, rotated by scroll, one sentence per beat | WebGL refraction, scroll rotation |

### Room 02: Poster Hall (one hall, eleven compositions)

Posters are hung together as a real exhibition **salon hang**, different sizes at different heights. Each poster opens as a **plate** with its brief, typography and thinking. The hall is the shared presentation; every composition is its own.

| # | Title | Type of poster | Composition idea |
|---|---|---|---|
| 05 | Lakeside Bass Assembly | Music festival | Type stacked as a sub-bass waveform; letters squash with amplitude |
| 06 | Boda Grand Prix | Cultural event | Vernacular sign-painter energy: chequer, speed slants, condensed numerals |
| 07 | Equatorial Noon | Minimalist | One shadowless sun at 0.3°N; a sundial with no shadow |
| 08 | Soft Armour | Fashion campaign | Procedural barkcloth texture cut into a garment silhouette, Bodoni |
| 09 | The Last Ferry | Cinematic | Posterised dusk bands over Lake Victoria, a tiny lit ferry, credit block |
| 10 | Tension | Experimental typography | Letters hung on strings at different tensions |
| 11 | Grid Fever | Abstract composition | Swiss modular grid where one module has a fever |
| 12 | Notes on Rain | Editorial | Rain falls as text columns; the headline gets wet |
| 13 | Salt | Minimalist advertising | One crystal lattice and one word for a mineral water |
| 14 | Orbit Market 2081 | Futuristic promotional | Orbital diagram as a market map; stalls on rings |
| 15 | Taxi Park Dream | Surreal digital collage | Cut-paper collage: minibuses float like clouds over a horizon of hands |

### Room 03: Motion (the night room)

| # | Title | Presentation | Real motion |
|---|---|---|---|
| 16 | Specimen in Motion | **Living type specimen:** a specimen sheet whose glyphs breathe across width and weight, with axis sliders | Variable-font animation in real time |
| 17 | Laterite | **Dust chamber:** full-bleed particle flow field of red-earth dust that forms and erodes a shape | Canvas, about 6,000 particles |
| 18 | Monoliths | **Screening room:** 3D extruded letters as standing stones, with timecode and a camera dolly loop | Three.js 3D typography |
| 19 | Liquid Signal | **Instrument readout:** a fragment shader of liquid type with live parameter readouts and cursor ripples | GLSL shader |

### Room 04: Product

| # | Title | Presentation |
|---|---|---|
| 20 | Aural One (headphones) | **CMF bench:** real-time 3D turntable, angle presets, three colourways, exploded view, detail callouts |
| 21 | Ring Zero (smart ring) | **Technical sheet:** orthographic drawings with dimension lines, a section cut through the sensors, materials table |
| 22 | Kiti (flat-pack chair) | **Assembly sequence:** scroll from a single plywood nesting sheet to the assembled chair in isometric |

### Room 05: Identity

| # | Title | Presentation |
|---|---|---|
| 23 | Elgon Altitude (coffee roaster) | **Ascent:** an altimeter tracks the scroll from 1,600m to 2,300m; logo, colours and packaging change with altitude |
| 24 | Ziwa Line (lake ferry transit) | **Route map:** the case study is a route line; each stop is an application (pictograms, ticket, livery, timetable, signage) |
| 25 | Hush Hours (night bookshop and listening bar) | **After dark:** moon-phase logo system cycling through the night; menu, tote, posters, social, house rules |

### Room 06: Digital

| # | Title | Presentation |
|---|---|---|
| 26 | Soko (market commerce app) | **Live device:** a clickable phone prototype beside its flow map |
| 27 | Gridpulse (solar mini-grid dashboard) | **Control-room wall:** a full-width live dashboard with clearly simulated data |
| 28 | Cabin (EV interface) | **In-car widescreen:** an interactive cluster and centre display; the drive-mode switch restyles the whole UI |

### The Night Room (Lab): not counted as projects
Penrose stairs loop · Type gravity · Moiré field · Sightline cursor · Isometric city generator · Unfinished: colour that sounds.

**Gate check:** 28 presentations, no shared layout (the posters share a hall by design, as an exhibition does), and every concept is an idea about the subject, never a logo on a background.
