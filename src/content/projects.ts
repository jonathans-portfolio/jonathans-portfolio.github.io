import type { RoomId } from "./rooms";

/**
 * The catalogue. Every work carries the nine required parts:
 * concept, title, brief, direction, imagery, typography, presentation, motion, thinking.
 * Every work is an independent conceptual project. Campaigns inspired by real brands
 * are NOT official commissions and imply no endorsement.
 */
export type Project = {
  slug: string;
  no: number;
  room: RoomId;
  title: string;
  kind: string;
  inspiredBy?: string;
  /** Overrides the "Type" chip and the footer note when neither default is true. */
  credit?: { type: string; note: string };
  medium: string;
  year: number;
  palette: [string, string, string];
  concept: string;
  brief: string;
  direction: string;
  imagery: string;
  typography: string;
  presentation: string;
  motion: string;
  thinking: string;
};

export const projects: Project[] = [
  /* ─────────────── Room 01 · Campaigns ─────────────── */
  {
    slug: "seven-hills-one-stride",
    no: 1,
    room: "01",
    title: "Seven Hills, One Stride",
    kind: "Cinematic campaign film",
    inspiredBy: "Nike",
    medium: "Scroll-scrubbed film, SVG contours, OOH and social frames",
    year: 2026,
    palette: ["#0f0e0c", "#ff6a1a", "#f3efe6"],
    concept:
      "Some cities are built on seven hills. Runners know them as one long breath: up the first, down to the lake road, up again. The campaign maps a dawn run as the city's topography, so the product is the stride itself.",
    brief:
      "Launch a running line for city runners without a single shoe glamour shot. Make hills feel like a reward, not an obstacle.",
    direction:
      "Pre-dawn black, contour lines in sodium orange, and huge italic numerals for pace. Every frame is a topographic map seen from a runner's height.",
    imagery:
      "Generative contour maps (marching squares over layered noise) shaped like seven hills, a dawn-run elevation profile, OOH billboard and 9:16 story frames, all drawn in code.",
    typography:
      "Archivo at its widest and heaviest, italicised for forward lean. Pace data in tabular numerals so the numbers don't jitter.",
    presentation:
      "A letterboxed film in five shots that you scrub by scrolling. The elevation profile is the timeline, so climbing a hill on the page means climbing it in the film.",
    motion:
      "Contours draw in as you climb, a pace counter ticks with scroll, and cuts happen on the hilltops, like breaths.",
    thinking:
      "Sports ads usually sell speed. Here the hills are the hero: the interface makes you feel the gradient by tying scroll to elevation.",
  },
  {
    slug: "zero-decibels",
    no: 2,
    room: "01",
    title: "Zero Decibels",
    kind: "Electric performance launch",
    inspiredBy: "Porsche",
    medium: "Real-time light-trail canvas, spec manual, interactive sound toggle",
    year: 2026,
    palette: ["#07080b", "#e8e6df", "#c8102e"],
    concept:
      "An electric sports car's most shocking feature is what you don't hear. The campaign sells silence: the only sound in the ad is a waveform that stays perfectly flat.",
    brief:
      "Introduce an electric performance coupé to drivers who equate performance with engine noise.",
    direction:
      "Night, long exposure, one red tail-light streak among white trails. A workshop-manual spec sheet sits under the cinema.",
    imagery:
      "A long-exposure light-trail render generated in real time on canvas, a continuous single-line drawing of an invented coupé profile, and a flatline oscilloscope.",
    typography:
      "Saira at a condensed width for technical numerals, set small and precise like a service manual. Headlines are whispered, not shouted.",
    presentation:
      "One full-bleed night road you can keep watching, then a manual-style spec sheet with dimension lines. A Sound On toggle reveals the joke: on or off, the line stays flat.",
    motion:
      "Trails accumulate with real exposure decay. The car profile draws as one unbroken stroke.",
    thinking:
      "Performance ads are loud by default. Making silence the feature turns the medium's weakness (no sound on autoplay) into the message.",
  },
  {
    slug: "city-mixtape",
    no: 3,
    room: "01",
    title: "City Mixtape",
    kind: "Social story campaign",
    inspiredBy: "Spotify",
    medium: "Interactive 9:16 story sequence, generative data shapes",
    year: 2026,
    palette: ["#1a1a1a", "#ff4fa3", "#b7f0a1"],
    concept:
      "A city has a listening history too. City Mixtape turns a year of (fictional) city-wide listening into a story you tap through: the hour the taxi park sings, the song that won the rain, the most-replayed sunset.",
    brief:
      "A year-end social campaign that celebrates a city's taste rather than an individual's, made for vertical feeds and quick taps.",
    direction:
      "Loud, warm duotones that change per card, with shapes that behave like the data: a rainy-season chart that pools, a rush-hour chart that jams.",
    imagery:
      "Eight story cards with generative shapes built from fictional data (labelled as such), plus a share card.",
    typography:
      "Bricolage Grotesque, stretched condensed for big numbers and kept friendly in text. Captions written as if the city were talking.",
    presentation:
      "A working story player: progress bars, tap left or right, hold to pause, keyboard arrows. It sits inside a phone-scale frame.",
    motion:
      "Each card's shape morphs from the previous card's, so the year feels like one continuous mix.",
    thinking:
      "Year-in-review campaigns flatter the individual. Making the city the listener turns a personal format into civic pride, and the data shapes behave like what they measure.",
  },
  {
    slug: "the-hour-made-of-glass",
    no: 4,
    room: "01",
    title: "The Hour Made of Glass",
    kind: "Minimal product reveal",
    inspiredBy: "Apple",
    medium: "Real-time WebGL refraction, scroll-choreographed sentences",
    year: 2026,
    palette: ["#f5f5f2", "#111111", "#8a8f98"],
    concept:
      "A fictional watch whose case is a single block of glass. You don't see the device; you see the time bent through it. The campaign is about clarity as a material.",
    brief:
      "Reveal an object whose defining quality is that you can see through it, without any spec-sheet shouting.",
    direction:
      "Architectural minimalism: a white room, one slab, one word behind it. Light does the talking.",
    imagery:
      "A real-time rounded glass slab with physical refraction and chromatic dispersion, bending the word HOUR behind it.",
    typography:
      "Inter Tight in two weights, one sentence per screen, generous tracking on the small caps.",
    presentation:
      "A monolith reveal: scroll rotates the slab through four beats, and each beat holds a single sentence.",
    motion:
      "Scroll-linked rotation with heavy damping, as if the slab had real mass.",
    thinking:
      "Minimal product films work because they remove everything but one idea. Here the idea is literally transparency, so the glass refracts the copy itself.",
  },

  /* ─────────────── Room 02 · Poster Hall ─────────────── */
  {
    slug: "lakeside-bass-assembly",
    no: 5,
    room: "02",
    title: "Lakeside Bass Assembly",
    kind: "Music festival poster",
    medium: "SVG, 594 × 841 (A1)",
    year: 2026,
    palette: ["#101418", "#3cf2c8", "#f2efe8"],
    concept:
      "A fictional three-night electronic festival on a lakeshore. The poster is the sub-bass: the name is stacked as a waveform, and its letters squash and stretch with amplitude.",
    brief: "Make a festival poster that reads from across a street and still rewards a close look at the line-up.",
    direction: "Deep river-night background, phosphor mint, and type that behaves like sound.",
    imagery: "A waveform built from 40 horizontal type slices, with each slice's width set by a sine sum.",
    typography: "Anybody across its whole width axis, from 50 to 150, inside one word.",
    presentation: "Hung large in the hall; its plate lists the fictional line-up and the type logic.",
    motion: "Static poster. The waveform is computed, not drawn by hand.",
    thinking: "Music posters often illustrate a mood. This one encodes sound into the letterforms themselves.",
  },
  {
    slug: "boda-grand-prix",
    no: 6,
    room: "02",
    title: "Boda Grand Prix",
    kind: "Cultural event poster",
    medium: "SVG, 500 × 700",
    year: 2026,
    palette: ["#ffd400", "#141310", "#e4002b"],
    concept:
      "A fictional, safety-first boda-boda parade around a city's independence monument, celebrating the riders who move the city. The poster borrows the confidence of hand-painted signage, not its look.",
    brief: "Celebrate motorcycle-taxi culture without stereotype, and make helmets the hero of the parade.",
    direction: "Chequered flag, speed slants at 12°, and numbers as big as race plates.",
    imagery: "A chequer that warps with speed, race-plate numerals and a helmet glyph built from circles.",
    typography: "Big Shoulders Display at heavy weights, slanted by geometry rather than italics.",
    presentation: "Hung at eye level next to the festival poster, so the two energies talk to each other.",
    motion: "Static poster. The speed warp is a computed perspective skew.",
    thinking: "Vernacular energy without vernacular pastiche: the confidence of a sign painter, set in a strict system.",
  },
  {
    slug: "equatorial-noon",
    no: 7,
    room: "02",
    title: "Equatorial Noon",
    kind: "Minimalist poster",
    medium: "SVG, 420 × 594 (A2)",
    year: 2026,
    palette: ["#f1ead8", "#d9472b", "#1b1a17"],
    concept:
      "A city on the equator, about 0.3° north of it. Around the equinoxes, at noon, upright objects cast almost no shadow. The poster is a sundial with no shadow.",
    brief: "A poster for an imaginary observatory's open day, using only what's essential.",
    direction: "One sun, one gnomon, no shadow. Lots of warm paper.",
    imagery: "A vermilion disc directly above a thin gnomon, with hour marks that have nothing to point at.",
    typography: "Newsreader italic for the single line, and Plex Mono for coordinates.",
    presentation: "Hung alone on a narrow wall, the hall's pause.",
    motion: "Static poster.",
    thinking: "Minimalism is meaningful when the missing element is the message: the shadow is the content.",
  },
  {
    slug: "soft-armour",
    no: 8,
    room: "02",
    title: "Soft Armour",
    kind: "Fashion campaign poster",
    medium: "SVG with procedural texture, 500 × 700",
    year: 2026,
    palette: ["#8a4b2a", "#efe4d2", "#1d1410"],
    concept:
      "A fictional capsule collection that tailors barkcloth-coloured fabric into structured outerwear. Soft material, hard silhouette.",
    brief: "Launch a capsule collection with a single editorial image and no model photography.",
    direction: "Fashion-magazine restraint: one garment silhouette cut from texture, a Didone masthead, and a lot of air.",
    imagery: "A procedural bark-fibre texture (turbulence + displacement) clipped into a sculptural coat silhouette.",
    typography: "Bodoni Moda at high contrast for the masthead; small caps for the credits.",
    presentation: "Hung tall, like a magazine cover enlarged to a wall.",
    motion: "Static poster.",
    thinking: "Instead of photographing clothing, it shows the material as the protagonist, which is what the collection is about.",
  },
  {
    slug: "the-last-ferry",
    no: 9,
    room: "02",
    title: "The Last Ferry",
    kind: "Cinematic film poster",
    medium: "SVG, 27 × 40 in (one-sheet)",
    year: 2026,
    palette: ["#1d2240", "#f28b50", "#f6d8a8"],
    concept:
      "A one-sheet for a fictional quiet thriller set on the final evening crossing of a great lake. One lit window on a tiny ferry is the whole story.",
    brief: "A film poster that creates suspense with scale, not faces.",
    direction: "Posterised dusk in hard bands (deliberately not a smooth gradient), an enormous sky and a tiny boat.",
    imagery: "Twelve flat colour bands, a reflected sun broken into strokes, a ferry silhouette with one warm window.",
    typography: "Bodoni Moda title in tracked capitals, with a credit block set in condensed Anybody.",
    presentation: "Hung at the end of the hall like a cinema lobby.",
    motion: "Static poster.",
    thinking: "Cinema posters lean on star faces. Scale and one lit window create more dread than a close-up.",
  },
  {
    slug: "tension",
    no: 10,
    room: "02",
    title: "Tension",
    kind: "Experimental typography poster",
    medium: "SVG, 500 × 700",
    year: 2026,
    palette: ["#f4f1ea", "#141310", "#2d2be6"],
    concept: "Every letter of TENSION hangs on strings at a different tension. Some are taut, some barely holding.",
    brief: "A poster for a fictional talk series on structural engineering and design.",
    direction: "Black letters, hairline strings and one ultramarine string under the most strain.",
    imagery: "Letterforms suspended from computed catenary curves.",
    typography: "Anybody Black, each letter rotated by the balance of its strings.",
    presentation: "Hung high, so the strings seem to continue into the ceiling.",
    motion: "Static poster. The string curves are real catenary maths.",
    thinking: "The word describes the composition, and the composition describes the word.",
  },
  {
    slug: "grid-fever",
    no: 11,
    room: "02",
    title: "Grid Fever",
    kind: "Abstract composition",
    medium: "SVG, 500 × 700",
    year: 2026,
    palette: ["#ebe6dc", "#141310", "#ff5a1f"],
    concept: "A strict Swiss modular grid where one module has a fever. Its heat spreads to its neighbours, bending them.",
    brief: "An abstract piece for a fictional exhibition on order and disorder.",
    direction: "8 × 11 modules of black geometry, one orange module and a gradient of distortion.",
    imagery: "Circles, quarters and bars on a grid, distorted by distance from the feverish cell.",
    typography: "A small Plex Mono caption block, deliberately quiet.",
    presentation: "Hung in a cluster of three small works.",
    motion: "Static poster.",
    thinking: "Grids are usually shown as calm. Showing how one exception spreads makes the system visible.",
  },
  {
    slug: "notes-on-rain",
    no: 12,
    room: "02",
    title: "Notes on Rain",
    kind: "Editorial poster",
    medium: "SVG, 500 × 700",
    year: 2026,
    palette: ["#dfe5e4", "#18323a", "#7aa6b2"],
    concept:
      "An editorial poster for a fictional essay issue about a city's afternoon storms. The rain falls as columns of text, and the headline at the bottom is wet.",
    brief: "Make an essay's subject visible in the typography alone.",
    direction: "Cool slate blues, long thin text columns as rain, and a headline dissolving where the drops land.",
    imagery: "Columns of essay text falling at an angle, with a turbulence displacement filter on the headline.",
    typography: "Newsreader for rain-text and headline, with optical sizes pushed to extremes.",
    presentation: "Hung next to the window, of course.",
    motion: "Static poster.",
    thinking: "Editorial design is reading made visible. Here the text literally is the weather.",
  },
  {
    slug: "salt",
    no: 13,
    room: "02",
    title: "Salt",
    kind: "Minimalist advertising poster",
    medium: "SVG, 500 × 700",
    year: 2026,
    palette: ["#f7f7f4", "#1b2a33", "#bfd4dc"],
    concept: "A fictional mineral water from Lake Katwe's salt plains, sold on one idea: you can taste the lattice.",
    brief: "An ad that sells purity with almost nothing.",
    direction: "White space, one isometric crystal lattice and one word.",
    imagery: "An isometric sodium chloride lattice drawn as nodes and bonds.",
    typography: "Inter Tight Light, tracked wide, with a tiny mono price.",
    presentation: "Hung low beside Grid Fever: order and purity next to order and disorder.",
    motion: "Static poster.",
    thinking: "Minimal ads fail when they're just empty. The lattice gives the emptiness a structure to believe in.",
  },
  {
    slug: "orbit-market-2081",
    no: 14,
    room: "02",
    title: "Orbit Market 2081",
    kind: "Futuristic promotional poster",
    medium: "SVG, 500 × 700",
    year: 2026,
    palette: ["#0b0d1a", "#c9ff4d", "#8f7cff"],
    concept: "A promotional poster for a fictional night market held in orbit. The market map is an orbital diagram, and the stalls sit on rings.",
    brief: "Imagine African futurism through logistics, not chrome: how would a market work in orbit?",
    direction: "Deep space navy, ellipses, transfer orbits and a stall directory set like a flight board.",
    imagery: "Concentric orbits with stalls as nodes, and a Hohmann transfer arc as the path to the gate.",
    typography: "Anybody Expanded for the title and Plex Mono for the orbital timetable.",
    presentation: "Hung beside Taxi Park Dream: two cities, two impossibilities.",
    motion: "Static poster.",
    thinking: "Futuristic posters usually stop at visual effects. Designing the logistics makes the future believable.",
  },
  {
    slug: "taxi-park-dream",
    no: 15,
    room: "02",
    title: "Taxi Park Dream",
    kind: "Surreal digital collage",
    medium: "SVG collage, 500 × 700",
    year: 2026,
    palette: ["#f0c64a", "#2364aa", "#f6efe2"],
    concept: "A city's busiest taxi park, dreamt at night: the minibuses float like clouds over a horizon of hands waving them down.",
    brief: "A surreal collage for a fictional literature festival themed 'The City Asleep'.",
    direction: "Cut-paper collage: flat shapes, torn edges, drop shadows, and a moon that is also a headlight.",
    imagery: "Minibus silhouettes as clouds, a row of raised hands as the horizon, a torn-paper sky.",
    typography: "Newsreader italic set on a collaged strip of paper.",
    presentation: "Hung in the corner as the hall's dream.",
    motion: "Static poster.",
    thinking: "The hand-wave is how you stop a minibus taxi in a lot of cities. Turning that gesture into a landscape makes a daily ritual dreamlike.",
  },

  /* ─────────────── Room 03 · Motion ─────────────── */
  {
    slug: "specimen-in-motion",
    no: 16,
    room: "03",
    title: "Specimen in Motion",
    kind: "Kinetic typography",
    medium: "Real-time variable-font animation",
    year: 2026,
    palette: ["#0c0b16", "#ece9f7", "#2d2be6"],
    concept: "A type specimen that breathes. Each glyph moves through width and weight on a wave, so you see the whole design space of a variable font at once.",
    brief: "Show what a variable typeface can do in ten seconds, without a single slider tutorial.",
    direction: "Specimen sheet in the dark: glyph grid, axis readouts and one wave of ultramarine.",
    imagery: "Live type: no images at all.",
    typography: "Anybody, every axis, every glyph in the grid.",
    presentation: "A living specimen sheet with axis sliders you can grab to freeze or push the wave.",
    motion: "A travelling sine wave drives wdth and wght per glyph, at 60fps on the GPU-composited text.",
    thinking: "Specimens are usually static PDFs. Animation is the honest way to show a font that has a time axis in its nature.",
  },
  {
    slug: "laterite",
    no: 17,
    room: "03",
    title: "Laterite",
    kind: "Particle motion",
    medium: "Canvas flow field, about 6,000 particles, looping",
    year: 2026,
    palette: ["#140c08", "#c4572e", "#f0b48a"],
    concept: "Red laterite dust is the colour of tropical dirt roads. Here it is wind-blown into a flow field that slowly forms a circle, a sun, then erodes.",
    brief: "An abstract loop for a fictional architecture biennale about building with earth.",
    direction: "Darkness, red dust, long trails and the patience of erosion.",
    imagery: "Thousands of particles advected through curl noise, attracted to a form, then released.",
    typography: "A tiny title card in Plex Mono, so nothing competes with the dust.",
    presentation: "A dust chamber: full-bleed, with a cycle indicator showing which phase of erosion you're watching.",
    motion: "Real-time particle simulation with trail decay; a 24-second loop of forming and eroding.",
    thinking: "Earth architecture is about time and weather. Particles let the material tell that story.",
  },
  {
    slug: "monoliths",
    no: 18,
    room: "03",
    title: "Monoliths",
    kind: "3D typography",
    medium: "Real-time Three.js, extruded type",
    year: 2026,
    palette: ["#0e0e10", "#d9d4c7", "#2d2be6"],
    concept: "Letters as standing stones. The word MAKE is extruded into monoliths, and a slow camera dolly reveals that from one angle they spell it, and from every other angle they're a landscape.",
    brief: "An ident for a fictional design school's open studios.",
    direction: "Brutal stone under a single raking light, fog and one ultramarine stone.",
    imagery: "Real-time 3D extruded letterforms with a soft shadow and fog.",
    typography: "Helvetiker Bold extruded deep (the typeface ships with Three.js), chosen for neutral mass.",
    presentation: "A screening room: letterbox, timecode and a camera path you can scrub.",
    motion: "A looping camera dolly that passes through the one legible angle.",
    thinking: "Perspective as the reveal: only one viewpoint makes the word readable, so the camera move is the story.",
  },
  {
    slug: "liquid-signal",
    no: 19,
    room: "03",
    title: "Liquid Signal",
    kind: "Shader / liquid simulation",
    medium: "GLSL fragment shader",
    year: 2026,
    palette: ["#05060a", "#9ad7ff", "#ff6fd8"],
    concept: "A signal becomes liquid. Domain-warped noise flows through a word, and your cursor drops ripples into it.",
    brief: "An abstract loop for a fictional radio station's night identity.",
    direction: "Oil-on-water iridescence held to a strict palette of ice blue and signal pink.",
    imagery: "A real-time fragment shader with layered domain warping and a cursor ripple field.",
    typography: "The word SIGNAL is rendered into a texture and dissolved by the flow.",
    presentation: "An instrument readout: live parameter values in the corners, as if you were monitoring a broadcast.",
    motion: "Continuous GPU animation; ripples decay over about two seconds.",
    thinking: "Radio is invisible; liquid makes the signal tangible without leaning on audio waveform clichés.",
  },
  {
    slug: "logo-stings",
    no: 29,
    room: "03",
    title: "Logo Stings",
    kind: "Logo animation series",
    credit: {
      type: "Six of my own products, plus two unsolicited concepts",
      note: "Dr. Smiles and SHY Kampala are unofficial concepts · not affiliated",
    },
    medium: "Eight 5-second films, 1080p with sound, rendered from HTML",
    year: 2026,
    palette: ["#0b0b10", "#ecebf2", "#2d2be6"],
    concept:
      "Eight brands, five seconds each. Every logo is taken apart and rebuilt in motion, so the animation shows what the product does: a stack gets built, a pin gets dropped, a buyer and a seller lock together.",
    brief:
      "Give each product a sting for app launches, video intros and social posts: short enough to never be skipped, and recognisable with the sound off.",
    direction:
      "Each sting stays inside its own brand: its own colours, its own mark and its own typeface. One idea per logo, landed in the first two seconds, then a calm hold so the name can be read.",
    imagery:
      "The real marks, cut into separate parts (tooth and crown, three bars, pin and check, two frames) and rebuilt as layers so each part can move on its own. No stock, no templates.",
    typography:
      "The brands' own typefaces: Bricolage Grotesque for Zawli, Archivo at its narrowest for STACKD, Unbounded for Sky Hunt, Instrument Serif and Inter Tight for SHY Kampala.",
    presentation:
      "A screening room: one big player with sound, and the other seven waiting underneath. The reel plays straight through, so you can sit back and watch all eight.",
    motion:
      "GSAP timelines rendered frame by frame with HyperFrames. Every pop, click and ding is placed on the exact frame where something lands.",
    thinking:
      "A logo animation is usually one generic reveal applied to every brand. Here the movement comes from the product, so each sting explains the business in five seconds.",
  },

  /* ─────────────── Room 04 · Product ─────────────── */
  {
    slug: "aural-one",
    no: 20,
    room: "04",
    title: "Aural One",
    kind: "Headphones, industrial design study",
    medium: "Real-time 3D, CMF board, exploded view",
    year: 2026,
    palette: ["#d8d3c9", "#2b2a28", "#c9542e"],
    concept: "Headphones designed around the moment you take them off. The headband pivots flat into a ring you wear around the neck, like a collar.",
    brief: "Over-ear headphones for long commutes that look intentional when they're not on your ears.",
    direction: "Turned aluminium, felted wool and one colour-coded pivot.",
    imagery: "A procedurally modelled 3D headphone (lathe and tube geometry) with three colourways and an exploded view.",
    typography: "Anybody for model names, and Plex Mono for callouts and dimensions.",
    presentation: "A CMF bench: turn the object, choose angles, switch colourways and explode it into parts.",
    motion: "Damped turntable, exploded-view transition and callout lines that track the 3D points.",
    thinking: "Product renders usually show the object in use. This study designs for the in-between moment, and the presentation lets you inspect it like a buyer would.",
  },
  {
    slug: "ring-zero",
    no: 21,
    room: "04",
    title: "Ring Zero",
    kind: "Smart ring, technical study",
    medium: "Orthographic drawings, section cut, materials",
    year: 2026,
    palette: ["#f1eee8", "#1e1e1c", "#b08d57"],
    concept: "A health ring with no screen and no lights. It reports only by warmth: a slight thermal pulse when you've been still too long.",
    brief: "A wearable that informs without demanding attention.",
    direction: "Engineering drawing sheet: third-angle projection, section hatching and one brass detail.",
    imagery: "SVG orthographic views (front, side, section, isometric) with real dimension lines and a section cut through the sensors.",
    typography: "Plex Mono for drawing annotation, and a Newsreader italic note from the designer.",
    presentation: "A technical sheet you can read like an engineer: hover a part to highlight it in every view.",
    motion: "Hover highlights travel across views; the section plane slides through the ring.",
    thinking: "Wearables compete for attention. Designing feedback as warmth, and presenting it as an engineering drawing, sells calm through rigour.",
  },
  {
    slug: "kiti",
    no: 22,
    room: "04",
    title: "Kiti",
    kind: "Flat-pack chair",
    medium: "Isometric assembly sequence, nesting diagram",
    year: 2026,
    palette: ["#e9dcc3", "#3b2f25", "#2d2be6"],
    concept: "Kiti (Swahili for 'chair') is cut from one 1220 × 1220 mm plywood sheet with no hardware: seven parts that lock with wedges.",
    brief: "A chair a carpenter in any town can cut from a single sheet, shipped as a drawing rather than a box.",
    direction: "Plywood warmth, wedge joinery and diagrams that teach.",
    imagery: "A CNC nesting sheet and an isometric exploded-to-assembled sequence, all SVG.",
    typography: "Plex Mono part numbers and Anybody at a wide width for the name.",
    presentation: "An assembly sequence: scrolling lifts each part out of the sheet and slots it into place.",
    motion: "Scroll-scrubbed assembly with parts moving along their insertion axes.",
    thinking: "The product is really the drawing. Presenting it as an assembly sequence proves it can be built.",
  },

  /* ─────────────── Room 05 · Identity ─────────────── */
  {
    slug: "elgon-altitude",
    no: 23,
    room: "05",
    title: "Elgon Altitude",
    kind: "Coffee roaster identity",
    medium: "Logo system, colour by altitude, packaging, applications, guidelines",
    year: 2026,
    palette: ["#2f3b2a", "#e9e1cf", "#c8734a"],
    concept: "A fictional roaster sourcing from the slopes of Mount Elgon. Altitude changes flavour, so altitude drives the whole identity: the logo is a contour line whose shape is the farm's elevation.",
    brief: "An identity system for a specialty roaster that can flex across dozens of single-farm lots.",
    direction: "Topographic lines, earthy greens climbing to pale mist, and copper as the roast.",
    imagery: "Contour-based logo variants, a colour ramp by metres, bag packaging, a cup, signage and a guidelines spread.",
    typography: "Newsreader for the wordmark (cut tighter), and Plex Mono for altitude data.",
    presentation: "An ascent: an altimeter follows your scroll from 1,600 m to 2,300 m, and the identity changes as you climb.",
    motion: "Altitude counter, contour logo morphing between farms, colour shifting with height.",
    thinking: "Most coffee brands use origin as a story. This one uses it as a generative rule, so every lot gets a unique but related mark.",
  },
  {
    slug: "ziwa-line",
    no: 24,
    room: "05",
    title: "Ziwa Line",
    kind: "Lake ferry transit identity",
    medium: "Wayfinding, pictograms, livery, tickets, timetable",
    year: 2026,
    palette: ["#0b4f6c", "#f4f1e8", "#ffb400"],
    concept: "A fictional passenger ferry network linking towns around a great lake ('ziwa' means lake in Swahili). The logo is a route line with a wave in it, and the whole system is built from that line.",
    brief: "A transit identity that has to work on a boat hull, a phone and a sun-bleached pier sign.",
    direction: "Lake blue, safety amber, paper white and a single line weight everywhere.",
    imagery: "Logo, route map, pictogram set, ticket, hull livery, pier signage and timetable, all SVG.",
    typography: "Anybody at a semi-condensed width for signage legibility, and Plex Mono for times.",
    presentation: "The case study is a route: scroll along the line and each stop is an application.",
    motion: "A ferry marker travels the route as you scroll; stops light up on arrival.",
    thinking: "Transit identities live or die by consistency. Presenting the system as a journey shows every touchpoint in the order a passenger meets it.",
  },
  {
    slug: "hush-hours",
    no: 25,
    room: "05",
    title: "Hush Hours",
    kind: "Night bookshop and listening bar identity",
    medium: "Logo system, menu, tote, posters, social, house rules",
    year: 2026,
    palette: ["#14121f", "#efe6d2", "#d4a24c"],
    concept: "A fictional bookshop that becomes a listening bar after dark. The logo is a moon phase that changes with the hour: a new mark for every hour the doors are open.",
    brief: "An identity for a place with two personalities, quiet reading by day and quiet listening by night.",
    direction: "Ink-violet night, warm lamp gold and paper. Everything whispers.",
    imagery: "Moon-phase logo set, drinks and records menu, tote bag, gig posters, social templates and a house-rules card.",
    typography: "Bodoni Moda italic for the voice, and Newsreader for menus.",
    presentation: "After dark: the page follows the night from 6 pm to 2 am, and the logo waxes as you go.",
    motion: "Moon phase driven by scroll and lamp-glow transitions between hours.",
    thinking: "A dual-use venue needs one identity that can change mood. A time-driven mark makes that change systematic.",
  },

  /* ─────────────── Room 06 · Digital ─────────────── */
  {
    slug: "soko",
    no: 26,
    room: "06",
    title: "Soko",
    kind: "Market commerce app",
    medium: "Interactive mobile prototype, flow map",
    year: 2026,
    palette: ["#fff8ec", "#1f6f4a", "#ff7a3d"],
    concept: "Soko ('market' in Swahili) lets you order from your usual market vendor, not a warehouse. You choose the person first, then the produce.",
    brief: "E-commerce for open-air markets that keeps the relationship with the vendor at the centre.",
    direction: "Market-stall warmth: produce colours, hand-drawn price tags and big tap targets.",
    imagery: "Fully coded UI screens, vendor avatars built from initials and produce illustrations made from SVG shapes.",
    typography: "Bricolage Grotesque for warmth, with tabular numerals for prices in UGX.",
    presentation: "A live device: a clickable phone (vendors → stall → basket → checkout) beside its flow map, which highlights where you are.",
    motion: "Screen transitions that slide like stall shutters, and a basket counter that bounces once.",
    thinking: "Most grocery apps erase the vendor. Designing around the person keeps the market's social fabric intact.",
  },
  {
    slug: "gridpulse",
    no: 27,
    room: "06",
    title: "Gridpulse",
    kind: "Solar mini-grid dashboard",
    medium: "Live dashboard with simulated data",
    year: 2026,
    palette: ["#0d1411", "#9eff6e", "#ffb547"],
    concept: "A cooperative solar mini-grid shared by a fishing village. The dashboard is designed for the co-op meeting, readable from the back of the room, not for an engineer at a desk.",
    brief: "Make energy-sharing decisions understandable to a whole community at a glance.",
    direction: "Control-room dark, sun amber and battery green, with huge numbers and few of them.",
    imagery: "Animated charts drawn in SVG: a 24-hour sun arc, a battery tank, household load bars and a fairness meter.",
    typography: "Anybody wide numerals for the numbers, Plex Mono for the detail.",
    presentation: "A control-room wall: full width, live and simulated (clearly labelled), with a time scrubber to replay the day.",
    motion: "Data ticks in real time; the scrubber replays 24 hours in 12 seconds.",
    thinking: "Dashboards usually maximise information. This one maximises shared understanding, so fewer, bigger numbers win.",
  },
  {
    slug: "cabin",
    no: 28,
    room: "06",
    title: "Cabin",
    kind: "EV interface concept",
    medium: "Interactive cluster and centre display",
    year: 2026,
    palette: ["#0a0a0c", "#e9e9ea", "#36d6c3"],
    concept: "An interface for an electric minibus. It has three modes, and each restyles the entire cabin: Route (for the driver), Calm (night driving) and Stop (passengers boarding).",
    brief: "A driver interface where the most important information changes with the situation.",
    direction: "Automotive black, one teal signal, and type big enough to read in a glance shorter than 300ms.",
    imagery: "A fully coded cluster (speed, range, route ribbon) and a centre display (stops, doors, climate).",
    typography: "Inter Tight with tabular numerals, at very large sizes for speed.",
    presentation: "An in-car widescreen: a windscreen frame with the cluster and centre display; switch modes and watch the hierarchy change.",
    motion: "Mode changes morph the layout; the route ribbon scrolls with simulated speed.",
    thinking: "Car UIs often show everything all the time. Making the mode the main control means the driver only sees what the moment needs.",
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const byRoom = (room: RoomId) => projects.filter((p) => p.room === room);
export const worldProjects = projects.filter((p) => p.room !== "02");
export const posters = projects.filter((p) => p.room === "02");

export const accession = (p: Project) => `CAT. ${String(p.no).padStart(3, "0")}`;

export const neighbours = (slug: string) => {
  const list = worldProjects;
  const i = list.findIndex((p) => p.slug === slug);
  return { prev: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length] };
};
