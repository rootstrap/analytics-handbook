# Interaction brief

The first pass organised the information well and is dull to use. This brief says what was
built instead, and why. Read it before touching components.

## What was wrong with the first pass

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

The site reads as an application, not a document. The whole change is one move, and the rest
follows from it: **the map is not a section of the page, it is a dock fixed at the left; to its
right is a stage that scrolls and changes.** The dock never moves. It is orientation and
navigation at once.

### The dock is the map

From 1000px up the dock is fixed at the left, 344px wide, 20px from the edges of the window, on
`--surface-1` against the page's `--surface-0`, with no border and no shadow. Top to bottom:

- **Where you are.** "Section", and under it the open area, or "Start here" on the landing. With
  a step open it reads "Section · <phase>" over "Procedure". This is the only place that says
  where you are: the stage has no breadcrumb. At its right, the language as two letters,
  EN · ES, and on a phone the button that opens the steps.
- **The eleven steps**, down the dock, grouped under the four phases, a 1px guide running behind
  their numbers. A step is normal, open (lime with its own ink, semibold) or dimmed (.42): three
  states that read without relying on colour. The guide does a job: with a step open, the
  stretch from the step before it is lime, which says where you came from.
- **The two gates, a barrier across the list** between 05 and 06, in front of the signature it holds: a purple rule and "2 Gates,
  nothing passes unchecked". It is not a step and cannot be clicked like one. Once the open step
  is past it, the barrier fills solid purple with ink text: you have been through there.
- **The areas** Method, Tooling, Example and State, under a rule.

Only the list of steps may scroll inside the dock, and at 1440×900 it does not need to.

Below 1000px the dock is a bar at the top: where you are, and a button that opens the steps as
a panel. The stage takes the full width. 344px of dock does not belong on a phone.

### The landing

The stage opens on a top bar (the lime eyebrow, and a lime pill to How It Flows, or to the
chosen path's first step), the title at hero size, a short lede, then the whole flow drawn:
the four phases, who produces each step (Rootshift in lime, a person in the surface above),
the eleven steps on one track with the tool steps in sky and the gates across it in front of
the signature, and the contract's state along the way. It is read from steps.ts, and below
about 900px of stage it stacks. Then the six areas as tiles, each one its own colour, whole,
with neutral-900 text. Under them, the paths.

The way home is one click from anywhere: "Analytics Handbook" at the top of the dock, the
dock's title, and the lime eyebrow that now opens every stage.

### The paths dim the dock

Choosing what you are here to do keeps you on the landing and dims, in the dock, the steps that
path does not touch, and the areas it does not need. Choosing it again clears it. Its guidance
line appears under the paths, and the start pill starts at the path's first step.

The first pass dimmed too, and that was the problem with it: it greyed out a page you then
scrolled past. Dimming the dock is different because the dock is always on screen. The filter
is seen on the map, not in a list somewhere else.

### Levels 1 and 2 open on the stage, beside the dock

Selecting a step or an area replaces the stage; the dock stays where it is with that step or
area marked. A stage starts at its top, and only the stage scrolls: the dock does not move by a
pixel.

- **A step's stage:** its place in the procedure and a pill to the next step, its phase, the
  title, who carries it (Rootshift in lime, the people in muted text, joined by an arrow from
  who produces to who decides), then what the step needs and what it produces, with an arrow
  between them and the same words where one step's output is the next one's input, then What and
  Why side by side, and for the five tool-dependent steps a sky
  pill and callout naming the file that covers them (the plug for 04, 05, 08 and 09, the adapter
  for 10). Then the cost with Bun where there is one, and In practice.
- **An area's stage:** the same anatomy, then the area's content. Procedure opens with How It
  Flows: what happens to the contract, line by line, with the steps each line covers at the side.
  It is where the landing's pill goes when no path is chosen.
- Up and down (and left and right) move to the previous and next step, on the chosen path if
  there is one. Escape goes back to the landing, and a second Escape clears the path.
- The URL still updates (`#/step/...`), so a link to a step opens with that step lit in the dock.

This is the main change: a frame that holds still and a stage that changes, not a page stacked
top to bottom.

### Motion, within the design system's limits

The source system says motion is restrained: `240ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, and never
bouncy, never parallax, never scroll-jacking. Within that:

- A tile rises 3px on hover. No shadow, no scale.
- A step in the dock takes `--surface-2` as its ground on hover.
- A new stage fades in over 160ms. The dock takes no part in it, and that is the point: what
  holds still is what says the dock is the frame.
- Respect `prefers-reduced-motion`: everything above becomes instant, nothing breaks.

### Give the sprites a job

Bun marks the steps that bite. A step can carry a `cost`: one sentence on what it costs when
that step goes wrong, taken from the step's own copy and never written fresh. When a step has
one, its stage shows a block, *If it goes wrong*, with Bun beside the sentence, inside the block
and not floating over it. Steps without a cost show nothing. This is the only place on the
site the mascot appears.

Five steps have a cost today, each sentence lifted from that step's own copy:

- **04**, region is fixed when the project is created, so moving it later is a migration.
- **05**, the failure arrives before the code, not after a week of events in the wrong project.
- **08**, without one typed wrapper, a change to identity handling means hunting calls.
- **09**, a chart that is wrong in a plausible way is worse than no chart.
- **10**, a record read too early is a false alarm that costs a developer a day. (This one
  comes from the step's tool note rather than its why.)

Those five are exactly the five tool-dependent steps, and their stages already say so with the
sky pill and callout. Bun does not repeat it.

The three options first proposed here were dropped:

- **The gate sprite closing and opening as you cross the seam.** The barrier already shows
  that everything passes through it. Animating it on every crossing adds motion that carries
  no new information, which is the restrained motion rule's opposite.
- **A sprite on every step node, the current one in colour.** Eleven more marks on a dense
  list compete with the numbers and titles, and the open step is already marked. Two markers
  for one fact.
- **Bun once per session in a corner, saying the one thing worth knowing.** A floating mascot
  is detached from the content it talks about, interrupts, and needs a line per screen that
  would either repeat the page or be invented. That is an ornament with a speech bubble.

Bun beside a cost does a job those three do not. It carries information the copy already
holds, appears only where it is true, and sits next to the words it is about.

## What must not change

- **The design system.** Dark, as a staircase of three surfaces with no border and no shadow
  between them: the page on `#0e0e0f` (a step below the system's darkest, recorded in the
  README), the dock and bars on `#191a1b`, cards on `#242425`. The one chartreuse accent,
  Poppins Title Case headings, Inter body, and seven type sizes and no others. The tokens are in
  `src/styles/tokens.css`, the `--rs-*` ones with their source names.
- **Badges and pills.** One shape, solid fill, never an opacity. Four meanings only: purple for
  what a step needs, green for complete, sky for partial and for what depends on your tool, pink
  for missing. Where you are is the one lime row in the dock, with lime's own ink.
- **Content as data.** Everything readable lives in `src/data`, as `{ en, es }`. Correcting a
  sentence or adding a step must never mean editing a component.
- **The glossary.** In Spanish the terms in `src/data/glossary.ts` stay in English. A new term
  that names something in Rootshift goes there, once, not into one page's judgement.
- **The anonymisation.** No names, no decision identifiers, no project identifiers, no internal
  file paths, nothing about that project's consent or retention decisions. This repository is
  public.
- **The deviations already recorded in the README**: tertiary accents used as UI surfaces, and
  pixel sprites instead of the monoline icon set. Keep both, keep them written down.

## Order of work

1. Tokens: the staircase of surfaces and the seven-step type scale.
2. The dock, replacing the header.
3. The landing stage, without the horizontal track.
4. The stage of a step.
5. The stage of an area, and every stage from 390 to 1440.
6. Motion, and these documents.

Each of those is shippable on its own. Do not do them all in one commit.

## Checks before you call any of it done

- `npm run typecheck` and `npm run build` are clean, and the browser console has no errors.
- No horizontal scroll at 390, 768, 1000, 1280 or 1440px.
- At 1440×900 the whole dock is visible without scrolling, all eleven steps included.
- With a step open, scrolling the stage does not move the dock by a pixel.
- Tab reaches every step and area and the focus ring is visible on the dark ground.
- With `prefers-reduced-motion: reduce`, nothing animates and nothing is missing.
- A link straight to `#/step/prove-the-event-arrived` opens that step, lit in the dock.
- Neutral-900 text on each of the six tile colours, and the lime ink on lime, are above 4.5:1.
