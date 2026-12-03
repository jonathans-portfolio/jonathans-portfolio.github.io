# Motion map

Every effect from the two reference lists ("10 website effects AI won't add unless you ask" and "20 motion design effects") is placed where it supports the pavilion's idea: **only one angle makes it possible**. Each one has a reduced-motion state: the final frame is shown at once, loops start paused, and scroll-scrubbed scenes become stills.

Shared code: `src/components/motion/effects.tsx` (count-up, parallax, blueprint, typewriter, burst, shake) and the effects block at the end of `src/app/globals.css` (jelly, swing, light sweep, pop-in, glitch, melt).

## List 1: "10 website effects"

| # | Effect | Where | Why it belongs there |
|---|---|---|---|
| 1 | Particle scatter | Laterite (`/work/laterite`) | Your pointer scatters the red dust, the way wind erodes earth buildings. |
| 2 | Blueprint reveal | Ring Zero technical sheet, Kiti nesting sheet | Engineering drawings plot themselves line by line, then fill, like a pen plotter. |
| 3 | Gravity page | 404 page; Lab "Type gravity" | A room that isn't on the plan has no floor, so its words fall and pile up. The exit buttons never fall. |
| 4 | Exploded view | Aural One (Exploded toggle), Kiti assembly | Product studies show how the object is made. |
| 5 | Jelly scroll | Catalogue lists (`.jelly`), Poster Hall frames and Lab cards (`.swing`) | Scroll velocity knocks things off-angle at the pavilion's skew; they settle into alignment when you stop. Hanging posters swing as you pass. |
| 6 | Page load | Home hero | The three beams fly in along their own axes and lock into the impossible triangle. No 0–100 counter. |
| 7 | Flavour spin | Elgon Altitude, Packaging station | Choose a lot and the coffee bag spins on its axis to land on the new farm, altitude and tasting notes. |
| 8 | Photo tunnel | Home, "The long gallery" | All 28 works hung on two walls of a one-point-perspective corridor (the Kubrick principle from the research); scroll walks you down it. |
| 9 | Spiral gallery | Poster Hall, "Stairwell spiral" hang | The posters wind up a helix like the Night Room's endless stair; the one facing you opens its plate. |
| 10 | Letter portal | Home, before the night exit | The museum's EXIT sign is cut out of the plaster wall; scroll passes through the I into the night room. |

## List 2: "20 motion design effects"

| # | Effect | Where | Why |
|---|---|---|---|
| 1 | Zoom through | Home corridor | At the end of the corridor you go through the Catalogue door. |
| 2 | Pop-in | City Mixtape numbers, Soko produce | These two brands are playful, so their worlds may pop. The pavilion's own chrome never does. |
| 3 | Liquid transition | Liquid Signal intro | The title card drips away (a gooey threshold filter) into the live shader. |
| 4 | Count-up | Zero Decibels specs (the 0 dB counts up to… 0), Gridpulse's four numbers, Elgon altimeter, Seven Hills distance | Numbers that measure something arrive by being measured. |
| 5 | Particles | Laterite, Lab | Thousands of grains in a flow field. |
| 6 | Mask transition | Soko screen "shutter", Exit portal, Sightline page wipe | Stall shutters, a wall with a word cut out, a plane sweeping the view. |
| 7 | Kinetic typography | Specimen in Motion, hero headline width, Directory | Width is perspective: type compresses off-angle and opens when aligned. |
| 8 | Shape morph | City Mixtape blobs, Hush Hours moon phases | Each card's shape becomes the next; the logo waxes through the night. |
| 9 | Parallax | Home "Six sightlines" mounts | Works stand at different depths in the room, so they move at different speeds. |
| 10 | Glitch | Liquid Signal only | Drop six ripples quickly and the radio signal breaks up with interference. Kept out of the rest of the site, where it would be a cliché. |
| 11 | Burst | Hero (the moment it aligns), Visitors' Book (on signing) | A single release of light at the moment something becomes possible. |
| 12 | Shape transition | Floor plan | The plan unfolds out of the Plan button's own rectangle and folds back into it. |
| 13 | Typewriter | Visitors' Book | Your entry writes itself into the book, character by character. |
| 14 | Motion trail | Zero Decibels light trails, Laterite trails | A long exposure is a motion trail. |
| 15 | Flip | Home sightline mounts | The label lives behind the work (Bo Bardi's glass easels); turn it to read. |
| 16 | Liquid motion | Liquid Signal shader | Domain-warped fluid through the word. |
| 17 | Line draw | Zero Decibels car profile, Seven Hills contours, Blueprint sheets | A single continuous line; contours drawing as you climb. |
| 18 | Overshoot | Pop-ins, Elgon flavour spin | Playful worlds only (see Pop-in). |
| 19 | Light sweep | The Hour Made of Glass: title and orthographic drawings | A glint crossing glass, which is the product's only property. |
| 20 | Impact shake | Seven Hills, on every cut | Each shot cuts on a hilltop footstrike, so the frame takes the impact. |

## Rules that still hold

- The pavilion's own interface (wayfinding, plan, catalogue) uses **no bounce and no glitch**. Playful motion stays inside the worlds whose brands call for it.
- One hero motion per screen.
- Loops pause off-screen; WebGL pauses when the hero scrolls away.
- The **Motion on/off** switch and the system setting turn everything above into its final, still state.
