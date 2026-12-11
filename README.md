# Analytics Handbook

How Rootstrap instruments a product: the method, the eleven-step procedure, the per-tool layer,
the two gates, and one worked example.

**Live:** not deployed yet.

## What this is

A small website, not a document. It opens on a map of six areas; every node is a link. Pick an
area to go deeper, or pick what you are here to do and the track rebuilds itself to the steps you
need, opening the first of them, while the areas that path needs stay lit and the rest dim, on
the canvas and in the header. Each
path has its own link, such as `#/path/verifying`; its steps and areas live in `src/data/tools.ts`.

Four levels, and each one is useful on its own:

| Level | What it is | Time to read |
| --- | --- | --- |
| 0 · The map | One screen. The whole system visible, every node clickable. | 10 seconds |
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
    map.ts       the level-0 copy: headings, band blurbs, the gate seam, the short version
    areas.ts     the six areas and their level-1 copy
    steps.ts     the eleven steps
    tools.ts     tool coverage, the plug checklist, open items, the paths
    sprites.ts   the pixel sprites, generated
    types.ts
  components/  Sprite, Tile, Badge, CoverageBar, Nav, AreaDetail (level 1), StepDetail (level 2)
  routes/      MapView: the canvas, which every route renders
  styles/      tokens.css, base.css, views.css
  lib/         a hash router in forty lines, the bold/italic helper
```

The map is one grid drawn as a track: Method above, Tooling below, the gate barrier on the
seam. The connectors are SVG paths measured from the nodes, so the layout follows the data in
`steps.ts` and `map.ts`; below 1000px the same canvas turns a quarter and runs top to bottom.

**Content is data, markup is code.** Nobody should have to touch a component to correct a
sentence or add a step. If this handbook ever gets generated from the delivery system itself,
`src/data` is the seam where that plugs in.

Areas and steps open on that same canvas, with the open node marked. On wide screens the track
collapses into a rail at the left: the eleven stations in a column, Method above and Tooling
below. The rail holds still and the detail beside it is what scrolls; going back to the map
opens the rail into the track again. On a phone the detail opens inside the track, under its
node. Left and right arrow keys move along the track; Escape closes the detail, and
a second Escape leaves the chosen path. Routing is on the hash (`#/area/method`, `#/step/decide-where-the-data-lives`), so a link
lands on its node with the track drawn around it, and the build is a plain static folder with no
server rewrites to configure.

## Design

Built on the Rootstrap Design System: dark by default on `#191a1b`, cards on `#242425` with no
border and no shadow, one chartreuse accent at `#f6ff7a`, Poppins for headings in Title Case,
Inter for body. Tokens live in `src/styles/tokens.css` with their source names.

Motion follows the source system: 240ms on `cubic-bezier(0.22, 1, 0.36, 1)`, nothing bounces,
nothing moves the page by itself. Connectors draw in once, the detail cross-fades with an 8px
shift, steps leaving a rebuilt track fade out, and hover is a background step. Under
`prefers-reduced-motion: reduce` all of it is instant and nothing is missing.

### Where we deviate, and why

Two deliberate departures, written down so they are choices rather than drift:

1. **The tertiary accent colours are used as UI surfaces.** In the source system the eight
   "shape" colours are fills inside decorative illustrations and never surfaces. Here they fill
   the area tiles and the badges. For an internal handbook that needs six areas to be told apart
   at a glance, the alternative was six shades of grey.

2. **The icons are pixel art.** The source system specifies a monoline 24px set at 2px stroke
   with no glyphs. These sprites occupy the slot the source system gives to decorative shape
   illustrations, not the one it gives to functional icons. They are 16×16, four colours at most,
   and every one sits beside a word rather than instead of one.

Badges are one shape, always a solid fill with ink text, never an opacity. Four meanings and
nothing else: purple for where you are and what a step needs, green for complete, sky for
partial, pink for missing.

## Content rules

The worked example is anonymised. No names, no decision identifiers, no project identifiers, no
internal file paths, and nothing about that project's own consent or retention decisions. What is
shown is the shape of the work, which is the part worth publishing. Keep it that way: this
repository is public.

---

made with love by Jasu
