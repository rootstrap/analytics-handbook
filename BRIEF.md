# Interaction brief

The first pass organised the information well and is dull to use. This brief says what to build
instead. Read it before touching components.

## What is wrong now, precisely

1. **The map is not a map.** It is a vertical stack of cards. There is no spatial relationship
   between the four phases, no visible connection between Tooling and the five steps it feeds,
   and the two gates are a pill floating between two boxes. A reader learns nothing from the
   shape of it.
2. **Nothing moves.** No transition between levels, no hover that teaches anything, no sense of
   travelling through a system.
3. **The paths dim instead of route.** Choosing "I am verifying events" greys out 80% of a page
   you then scroll past anyway. It should take you somewhere.
4. **Levels 1 and 2 are prose in boxes.** The step page is three paragraphs and a border. There
   is no sense of being at step 4 of 11, and no fluid way to move along them.
5. **The sprites are decoration.** They sit in a tile and do nothing.

## What to build

### Level 0, the map: one canvas, no scroll

A single screen that holds the whole system, drawn as a diagram rather than stacked as cards.
Think of a track, not a list.

- **A horizontal track** of the eleven steps, grouped under the four phases. Each step is a node
  on the track with its number and a short label.
- **The Method sits above** the track as a band, with connectors dropping into every phase: it
  governs all of them.
- **Tooling sits below**, with connectors rising into exactly the five tool-dependent steps
  (04, 05, 08, 09, 10) and nowhere else. The asymmetry is the point and should be visible
  without reading a word.
- **The two gates are a barrier on the seam** between Set Up and Build, drawn across the track,
  not a pill beside it. You can see that everything has to pass through them.
- **Example and State** are not on the canvas. They sit in the header with the other areas:
  they are reference, not part of the procedure, and a node hanging off the track said otherwise.

Draw the connectors as SVG paths behind the nodes. On hover of a step, light the connectors that
touch it and dim the rest. That single behaviour teaches the dependency structure better than any
paragraph on the page.

At phone width the canvas becomes a vertical track with the same connectors, not a different
layout and not a card list.

### The paths re-route, they do not dim

Choosing "I am verifying events" rebuilds the track to the steps that path contains, animates the
others out, and moves the detail to the first step of the path. Choosing again restores the full
track. The guidance line stays, but it is the smaller half of the behaviour.

### Levels 1 and 2 live on the same canvas

Do not navigate away from the map to read a step. Selecting a node opens its detail without
leaving the canvas, and the track stays on screen with the current node marked. Moving to the
next step cross-fades the detail, it does not reload a page.

On a wide screen (1000px and up) the track turns into a rail when a node opens:

- **The map view is the horizontal track**, the protagonist, with nothing open.
- **Opening a step or an area collapses the track into a rail** fixed at the left, about 240px
  wide, that does not scroll. The eleven stations run down it with the current one marked, all
  of them clickable, Method compact above them and Tooling compact below, the gate a bar
  straight across.
- **The detail takes the main area to the right and is the only thing that scrolls.** It
  starts at the top of the screen, beside the rail, never under the track.
- **Going back to the map** (Escape, or the map link) opens the rail into the horizontal track
  again.

Below 1000px there is no rail: the canvas is the vertical track, and the detail opens inside it,
right under its node.

The detail goes beside the track, not under it, on purpose. Under the track it meant a long
empty stretch between the node you clicked and what it opened, and a page that read like a
document stacked top to bottom. The rail keeps the whole procedure in view while you read one
step of it.

- Left and right arrow keys move along the track, on the rail as on the map.
- The URL still updates (`#/step/...`) so a link to a step works, and lands with the rail drawn.
- An area node opens the same way, with its longer level-1 content.
- The header says where you are: the open step or area, and the chosen path as a chip.

This is the main change: one canvas you move around inside, not four pages you navigate between.

### Motion, within the design system's limits

The source system says motion is restrained: `240ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, and never
bouncy, never parallax, never scroll-jacking. Within that:

- Connectors draw in once on first paint, using `stroke-dasharray` and `stroke-dashoffset`.
- The detail panel cross-fades and shifts 8px when the selected node changes.
- Nodes lift on hover by a background step only, no scale transforms.
- Respect `prefers-reduced-motion`: everything above becomes instant, nothing breaks.

### Give the sprites a job

Bun marks the steps that bite. A step can carry a `cost`: one sentence on what it costs when
that step goes wrong, taken from the step's own copy and never written fresh. When a step has
one, its panel shows a row, *If it goes wrong*, with Bun beside the sentence, inside the panel
and not floating over it. Steps without a cost show nothing. This is the only place on the
site the mascot appears.

Five steps have a cost today, each sentence lifted from that step's own copy:

- **04**, region is fixed when the project is created, so moving it later is a migration.
- **05**, the failure arrives before the code, not after a week of events in the wrong project.
- **08**, without one typed wrapper, a change to identity handling means hunting calls.
- **09**, a chart that is wrong in a plausible way is worse than no chart.
- **10**, a record read too early is a false alarm that costs a developer a day. (This one
  comes from the step's tool note rather than its why.)

Those five are exactly the five tool-dependent steps. The track already says so without a
word: they are the steps Tooling's connectors rise into. Nothing extra is drawn on the track
to repeat it.

The three options first proposed here were dropped:

- **The gate sprite closing and opening as you cross the seam.** The barrier already shows
  that everything passes through it. Animating it on every crossing adds motion that carries
  no new information, which is the restrained motion rule's opposite.
- **A sprite on every step node, the current one in colour.** Eleven more marks on a dense
  track compete with the numbers and labels, and the purple dot already says where you are.
  Two markers for one fact.
- **Bun once per session in a corner, saying the one thing worth knowing.** A floating mascot
  is detached from the content it talks about, interrupts, and needs a line per screen that
  would either repeat the page or be invented. That is an ornament with a speech bubble.

Bun beside a cost does a job those three do not. It carries information the copy already
holds, appears only where it is true, and sits next to the words it is about.

## What must not change

- **The design system.** Dark by default on `#191a1b`, cards on `#242425` with no border and no
  shadow, the one chartreuse accent, Poppins Title Case headings, Inter body. The tokens are in
  `src/styles/tokens.css` with their source names.
- **Badges.** One shape, solid fill, ink text, never an opacity. Four meanings only: purple for
  where you are and what a step needs, green for complete, sky for partial, pink for missing.
- **Content as data.** Everything readable lives in `src/data`. Correcting a sentence or adding a
  step must never mean editing a component.
- **The anonymisation.** No names, no decision identifiers, no project identifiers, no internal
  file paths, nothing about that project's consent or retention decisions. This repository is
  public.
- **The deviations already recorded in the README**: tertiary accents used as UI surfaces, and
  pixel sprites instead of the monoline icon set. Keep both, keep them written down.

## Order of work

1. Rebuild Level 0 as the canvas with connectors and the gate barrier. Everything else depends
   on it.
2. Move the step and area detail onto that canvas, with keyboard navigation.
3. Make the paths re-route instead of dim.
4. Add the motion, with the reduced-motion fallback.
5. Give the sprites their job: Bun marks the steps that bite.

Each of those is shippable on its own. Do not do them all in one commit.

## Checks before you call any of it done

- `npm run typecheck` and `npm run build` are clean.
- No horizontal scroll at 390px.
- Tab reaches every node and the focus ring is visible on the dark ground.
- With `prefers-reduced-motion: reduce`, nothing animates and nothing is missing.
- A link straight to `#/step/prove-the-event-arrived` lands on that step with the track drawn.
