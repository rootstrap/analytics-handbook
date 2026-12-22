# Analytics Handbook

How Rootstrap instruments a product: the method, the eleven-step procedure, the per-tool layer,
the two gates, and one worked example.

**Live:** https://analytics-handbook.vercel.app

## What this is

A small website, not a document. The map is a dock fixed at the left that never moves: where
you are, the eleven steps by phase with the two gates across them in front of the signature, and the areas. Beside it is
the stage, which scrolls and changes: the landing with the six areas as tiles, or a step, or an
area. Pick what you are here to do and the dock dims the steps and areas that path does not
need. Each path has its own link, such as `#/path/verifying`; its steps and areas live in
`src/data/tools.ts`.

Four levels, and each one is useful on its own:

| Level | What it is | Time to read |
| --- | --- | --- |
| 0 · The map | The dock, always on screen. The whole system visible, every step and area clickable. | 10 seconds |
| 1 · The area | What it is, why it exists, what stops it, where it stands. | 2 minutes |
| 2 · The step | What you do, why that way, what your tool contributes, what happened in practice. | 1 minute each |
| 3 · The reference | The real numbers and the open items. | as long as it takes |

If someone reads only level 0 they have understood the system. If they read 0 and 1 they can
explain it to someone else. Level 3 is for whoever is about to execute.

## Running it

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # static output in dist/
npm run typecheck
```

Vite 5 and React 18, TypeScript, no UI framework and no CSS framework. The whole thing is about
200 kB of JavaScript before compression and builds in under a second.

## How it is put together

```
src/
  data/        all content, typed. Editing the handbook means editing these files.
    map.ts       the copy around the content: the dock, the landing, the stage labels
    glossary.ts  the terms that stay in English in Spanish, with their glosses
    areas.ts     the six areas and their level-1 copy
    steps.ts     the eleven steps
    tools.ts     tool coverage, the plug checklist, open items, the paths
    sprites.ts   the pixel sprites, generated
    types.ts
  components/  Dock, Sprite, Tile, Badge, CoverageBar
  routes/      MapView (the landing), StepView, AreaView: the three stages
  styles/      tokens.css, base.css, views.css
  lib/         a hash router, where.ts (what a route has open), i18n.ts (the locale and t()),
               gloss.ts (a term's gloss on its first appearance), the bold/italic helper
```

`App.tsx` is the shell: the dock, and the stage beside it that the route chooses.

**Content is data, markup is code.** Nobody should have to touch a component to correct a
sentence or add a step. If this handbook ever gets generated from the delivery system itself,
`src/data` is the seam where that plugs in.

From 1000px up the dock is fixed at the left and only the stage scrolls. Below 1000px the dock
is a bar at the top whose steps open as a panel. With a step open, the arrow keys move to the
previous and next step; Escape goes back to the landing, and a second Escape clears the chosen
path. Routing is on the hash (`#/area/method`, `#/step/decide-where-the-data-lives`), so a link
opens its step with it lit in the dock, and the build is a plain static folder with no server
rewrites to configure.

## Design

Built on the Rootstrap Design System: dark, as a staircase of surfaces with no border and no
shadow between them (the page on `#0e0e0f`, the dock and bars on `#191a1b`, cards on
`#242425`), one chartreuse accent at `#f6ff7a`, Poppins for headings in Title Case, Inter for
body, and seven type sizes and no others. Tokens live in `src/styles/tokens.css`, the `--rs-*`
ones with their source names.

Motion follows the source system: 240ms on `cubic-bezier(0.22, 1, 0.36, 1)`, nothing bounces,
nothing moves the page by itself. Tiles rise 3px on hover, a dock row takes the next surface up,
and a new stage fades in over 160ms while the dock holds still. Under
`prefers-reduced-motion: reduce` all of it is instant and nothing is missing.

### Where we deviate, and why

Three deliberate departures, written down so they are choices rather than drift:

1. **The tertiary accent colours are used as UI surfaces.** In the source system the eight
   "shape" colours are fills inside decorative illustrations and never surfaces. Here they are
   the six area tiles on the landing, whole, and the badges and the tool callout. For a handbook
   that needs six areas to be told apart at a glance, the alternative was six shades of grey.
   Text on them is neutral-900, never the lime ink, which turns greenish on pink and purple.

2. **The page sits a step below the system's darkest surface.** The source system's page ground
   is neutral-900 (`#191a1b`), which leaves nothing darker for the page to sit on once the dock
   and the bars need a surface of their own. `--surface-0` (`#0e0e0f`) is that missing step,
   added here and named as this handbook's own, so the dock reads as a layer above the page
   without a border or a shadow.

3. **The icons are pixel art.** The source system specifies a monoline 24px set at 2px stroke
   with no glyphs. These sprites occupy the slot the source system gives to decorative shape
   illustrations, not the one it gives to functional icons. They are 16×16, four colours at most,
   and every one sits beside a word rather than instead of one.

**Two languages.** Every visible string is `{ en, es }`, read through `t()`. The locale is in
the URL: `#/es/step/turn-analytics-on` is the same step in Spanish, and no prefix means English.
The last choice is kept for the next visit, and the URL wins over it. The EN · ES toggle at the
top right of the dock keeps you on the same page. In Spanish, the names of things that exist in
Rootshift (contract, capability, plug, adapter, gate, the lifecycle states and the rest in
`src/data/glossary.ts`) stay in English and carry a short gloss the first time they appear in a
page's prose. A link preview never reads what follows the `#`, so the Spanish card lives at
`/es/` (`public/es/index.html`), which sends a person on to `#/es/`. There is one `og.png`, in
English, for both. This README stays in English.

Badges and pills are one shape, always a solid fill, never an opacity. Four meanings and nothing
else: purple for what a step needs, green for complete, sky for partial and for what depends on
your tool, pink for missing. Where you are is the one lime row in the dock, with lime's own ink.

## Content rules

The worked example is anonymised. No names, no decision identifiers, no project identifiers, no
internal file paths, and nothing about that project's own consent or retention decisions. What is
shown is the shape of the work, which is the part worth publishing. Keep it that way: this
repository is public.

---

made with love by Jasu
