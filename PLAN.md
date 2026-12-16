# Rework plan

_Written 2026-12-16, after outside feedback on the gallery. Newest notes at the top of each log section._

The feedback, in short: the page jumps left and right, there is no fully built demo page,
the collection drifted from a clean start on buttons into one-off tricks, and it lacks a
lifecycle per element, organic motion per state change, custom icons and a design system.
Each point is fair. This file records the causes underneath them, what each cause touches,
and the order of the fix.

## 1. Root causes

Measured on the 371 designs built so far (scripts in `scripts/audit-*.mjs` reproduce the numbers).

### R1. The stage centres content that has no fixed size

- Every card stage is `display:grid; place-items:center` around whatever the design happens to be.
- 158 of 371 designs set no width on their root, so they shrink to their text. When the text
  changes (Copy to Copied, 9 to 10, a chip added), the design gets wider or narrower and the
  stage re-centres it. That is the sideways jump.
- 75 designs are wider than the narrowest stage (258px of content at three columns), so they
  are cut off on both sides at common laptop widths.
- The stage uses `overflow:hidden`, which is still scrollable by script. Eight designs call
  `scrollIntoView`, which can scroll the stage, and on narrow screens the page, sideways.
- Symptom fixes such as `scrollbar-gutter` would not touch any of this.

### R2. The unit of the collection is a trick, not an element

- Work was planned as a quota per category toward 1,000. A quota rewards something new over
  covering an element well, so ideas repeat across categories. Examples: five "fill" hover
  effects in Buttons and another in Checkboxes; "Clear button" (inputs) and "Clear button that
  spins in" (search); split buttons in Buttons and Menus; four ratings that differ only in shape.
- Because each design shows one moment, the rest of the element's life is missing. Of 371:
  hover styled 72, keyboard focus 50, pressed 13, disabled 15, loading 7, error 10.

### R3. There is no design system

- `core.css` holds colour tokens and two easing curves, nothing else.
- Designs hard-code 129 distinct hex colours, 28 different corner radii and more than 15
  different durations. Motion is picked per design, so nothing feels like one family.
- The icons are 35 generic stroke glyphs, drawn ad hoc, with no grid, no weights and no motion.

### R4. Nothing is ever composed

- The build only renders grids of cards. No page puts elements together, so mismatched sizes,
  colours and motion never show up next to each other.

### R5. The tests cannot see any of this

- Tests run in jsdom, which has no layout. They check structure and that each design starts,
  so width, overflow, shift and consistency can never fail CI.

## 2. Blast radius

| Cause            | Touches                                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1 stage         | `src/core.css` (stage), `src/gallery/gallery.css` (grid), `src/demo.css`, `src/core.js` (new scroll helper), 233 design roots (158 unsized plus 75 too wide), 8 designs using `scrollIntoView`     |
| R2 element model | every `script.js` (new `states` field), `scripts/build.mjs` (cards, numbering, catalogue), `src/gallery/gallery.js` (state switcher), `src/categories.json` (targets), `CATALOG.md`, README counts |
| R3 design system | new `src/tokens.css`, new `src/icons/` set, `src/core.js` (`ic` helper), all 371 `style.css` files (colours, radii, durations, easing)                                                             |
| R4 demo page     | new `src/app/` page, build step, README link, artifact                                                                                                                                             |
| R5 tests         | `test/components.test.mjs`, `test/site.test.mjs`, new browser checks in CI (`.github/workflows/test.yml`)                                                                                          |
| Everything       | generated `index.html`, `categories/*.html`, every `components/*/demo.html`, the published artifact                                                                                                |

## 3. The fix

### 3.1 Design system (`src/tokens.css`)

- Colour by role, not by hue: surface 0 to 3, text strong, default and soft, line, accent,
  positive, warning, danger, each with an "on" colour and a soft tint. Light and dark.
- Space on a 4px scale (`--sp-1` 4px to `--sp-8` 48px). Radius: small 8, medium 12, large 20, round.
- Type scale of five steps. Elevation of three steps.
- Motion: durations `--t-1` 90ms (instant), `--t-2` 160ms (small), `--t-3` 240ms (move),
  `--t-4` 380ms (enter), `--t-5` 600ms (celebrate). Curves: `--ease-out`, `--ease-in`,
  `--ease-spring` (soft overshoot) and `--ease-bounce`. Linear only for spinners.
- A test fails any design that uses a raw hex colour, a raw radius or a raw duration
  outside a short, named allow-list (for example colour pickers and data charts).

### 3.2 Icon set (`src/icons/`)

- One custom set drawn for this repo on a 24px grid: 1.75 stroke, round caps and joins,
  2px corner radius, optical sizes for 16 and 20. About 60 glyphs to start.
- Each glyph can animate between related glyphs (plus to x, play to pause, bell to bell-off,
  copy to check) by drawing paths in and out, so state changes have their own icon motion.
- `ic()` keeps its signature, so designs switch over without code changes.

### 3.3 A fixed stage

- Every stage is the same frame at every screen size: 288 by 220px of content, clipped with
  `overflow:clip` and `contain: layout paint`, so nothing inside can scroll it or push the page.
- Every design root gets a fixed width of at most 288px (or fills the frame). Changing text
  uses reserved space or tabular numbers. A test checks each root declares its width.
- Grid columns never go below the frame width. `scrollbar-gutter: stable` on the page.
- A `keepInView(list, item)` helper scrolls only the list, replacing `scrollIntoView`.

### 3.4 One lifecycle for every element

- States: idle, hover, focus, press, loading, success, error, disabled, enter, leave.
  Each design declares which apply, for example `states: ['hover','focus','press','loading','success','disabled']`.
- A shared `life()` helper in `core.js` sets `data-state` from real pointer and keyboard
  events, so CSS styles each state once, the same way everywhere.
- Each state change gets an organic transition from the motion tokens: presses squash and
  spring back, loads breathe, success settles with a small overshoot, errors give one damped
  shake, enter rises and fades, leave falls and fades. Nothing snaps; nothing is linear.
- Under every card, a row of state chips lets a viewer force each state and watch the
  change, so the whole lifecycle is visible without guessing how to trigger it.

### 3.5 Merge instead of repeat

- An audit lists near-duplicates. Each group becomes one element whose variants or states
  carry what used to be separate entries (for example the button fills become the Button
  element's hover options). Nothing good is lost, it just lives in the right place.

### 3.6 A fully built demo page (`app.html`)

- A real working screen, a small team workspace with sidebar, search, inbox list, a chat
  thread with composer, a settings drawer and toasts, built only from gallery elements and
  tokens. It is the test that the system holds together.

## 4. What "1,000" means after this

Decided 2026-12-16 (Ankit asked for the plan to go ahead without a review step):
1,000 lifecycle interactions across roughly 110 to 125 elements. Each element covers its
eight to ten states, and each state change is a distinct, designed, triggerable animation.
The alternative, 1,000 separate entries, would need about 880 more elements, most of them
the filler variants the feedback objected to.

## 5. Order of work

1. Browser checks in CI (GitHub runner with Playwright, since this machine cannot download
   a browser): screenshots of every category page and the demo page at 1280px and 390px,
   plus a layout-shift check. Run once on the current code for "before" pictures.
2. Tokens, icon set, fixed stage, `life()` helper, the static tests. Migrate Buttons first
   as the reference element, then category by category.
3. Merge near-duplicates as each category is migrated.
4. Build `app.html`.
5. Continue to 1,000 on the new system.
6. Switch README and site wording to 1,000, rebuild the artifact.

## 6. How it is tested

- Static (every push): tokens only, root width declared, states declared and styled,
  no `scrollIntoView`, unique ids and titles, every design starts in jsdom.
- Browser (every push, GitHub runner): for each card, record the design's box, run through
  every declared state, and fail if the box moves or resizes, if any layout shift is reported
  outside a stage, or if the page is ever wider than the screen. Screenshots of every page at
  desktop and mobile widths are kept as a build artifact.
- Before and after screenshots are attached to each milestone report.
