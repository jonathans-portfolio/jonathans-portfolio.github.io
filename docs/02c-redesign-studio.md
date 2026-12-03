# Redesign · "Studio" (the current look)

Chosen by Jonathan on 2026-12-01/02 after two rejected directions:

1. **Museum / impossible triangle** (cream plaster, Swiss restraint): rejected as not his.
2. **Sticker Taxi** (Gen Z stickers, cobalt/lime/pink/orange): rejected for "too many colours".

He then picked "dark, one accent" from three options, and finally chose 42 designs on a tap-to-pick page of 198 Pinterest pins (`/picker`, dev only), with the note: "beautiful, clean, giving a wow theme".

## What the 42 picks have in common

- **One glossy 3D centrepiece** per hero: a jellyfish, a hazelnut bottle, a robot owl, a sneaker, a water bottle on a rock, a perfume jar, a chrome blob.
- **Big, heavy type** behind or beside the object (Noomo Labs, Hazelnut, Nike Air Max, Smart Clock, Lunea).
- **Clean studio backdrops:** soft light grey or white sweeps, or deep navy/black, with lots of space.
- **Soft UI:** rounded cards, glass panels, pill buttons and soft shadows.
- **One colour family** doing the accent work, usually blue/violet glow.

## The system

| Token | Value | Use |
|---|---|---|
| studio grey (`plaster`) | #EDEDF0 | page background, with a soft white "light sweep" (`.studio`) |
| ink | #0B0B0F | type, primary buttons |
| graphite | #5D5E6B | secondary text |
| electric blue (`ultra`) | #2F5BFF | the one accent: the 3D initial, links, focus, highlights |
| navy (`night`) | #0A0C16 | contrast sections (`.studio-night`: navy with a blue glow) |

- **Type:** Inter Tight, 800–900, tight tracking (`.headline`). Labels are small uppercase Inter Tight. The project worlds keep their own faces.
- **Surfaces:** `.brut` is now a soft white card, `.glass` frosted panels, `.pill` buttons, 24–36px radii.
- **Hero:** the name set huge, with a real-time glossy 3D initial (Text3D with a clearcoat material), a pearl and a blue ring floating in front, lit like a product shot. It turns toward the pointer and with scroll. On reduced motion it renders one still frame.
- **Home:** hero → one-paragraph intro that lights up word by word → four service cards → "Things I've made" (navy, big rounded cards) → the corridor gallery in studio grey → "Let's make something that wows" → navy footer with a giant wordmark.

The previous directions' docs (`02-art-direction.md`, `02b-redesign-sticker-taxi.md`) are kept for history only.
