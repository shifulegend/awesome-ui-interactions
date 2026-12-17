# Hallmark audit: home page (2026-12-17)

Report only, made before the redesign. Checked by hand against Hallmark's gates
(`references/gates.md` § 4, Nutlope/hallmark at 04977e1), and in a real browser at 1280 x 800 on
the live site at commit dc9a960. Hallmark's lint script was not run here, so the static gates
were read off the source rather than computed.

## Four-line read

- **What it is:** a gallery front page whose hero is a pretend checkout made of the gallery's own
  live pieces, then a grid of category tiles that play one piece each.
- **What works:** the checkout is the product itself, not a picture of one; one accent; system
  fonts; tokens everywhere; the h1 and the checkout both fit the first screen at 1280 x 800.
- **What reads as machine-made:** small mono captions with arrows glued on, low-contrast grey
  meta text, a bare number on every tile, a spring on the opening, identical hairline section
  breaks.
- **Lightest fix that settles it:** a refine pass on `src/pages/home.css`, `home.html` and
  `home.mjs`; no new structure.

## Floor (must fix)

| Gate | Where | Finding |
| --- | --- | --- |
| 40 | home.css:88, 135, 332 | `--c-text-3` (#9a9eaa on #fff, about 2.7:1; #646b78 on #0d1015, about 3.5:1) carries the counts line, the source links and the tile counts. Body text needs 4.5:1. |
| 63 | home.css:141 | `.src::after { content: ' ↗' }` glues an arrow to every source link. |
| 15 | home.css:78 | The search field's focus ring (box-shadow) fades in over `--t-2`. |
| 34 | core.css:7 | `overflow-x: clip` is on `body` only, not `html`. |
| 70 | home.html:63, 92 | "Place order" turns into "Ordered" with no order behind it, and nothing visible says the checkout is pretend (only an `aria-label`). |
| 20 | home.css:1 | No Hallmark stamp. |
| 24a | home.css:314 | Raw `padding: 14px` where a space token exists. |

## Reflex (fix or waive)

| Gate | Where | Finding |
| --- | --- | --- |
| 64 | home.css:136, 333 | Mono on small captions and counts that are not code. |
| 12 | home.mjs:7 | A spring (stiffness 220, damping 26) on the opening. The house motion rule keeps springs for drag. |
| 11 | home.css:287 | Tile hover lifts and adds a shadow (two signals), and no hover rule sits inside `@media (hover: hover)`. |
| 46b | build.mjs:156 | Each tile ends in a bare number with no word saying what it counts. |
| 78 | home.css:258 | The section heading renders at 36px at 1440, under 40px. |
| 59, 9 | home.css:252, 353 | Sections are split by the same hairline and a 96px gap. |
| 1 | tokens.css:52 | A system face as the display. Kept on purpose: the owner allows system fonts only for now. Waived in the stamp. |

## Judged in the browser (1280 x 800)

- The "Gift wrap" switch stacks its label above the toggle instead of beside it.
- Tile footers in one row start at different heights when a title wraps to two lines.
- Tile stages are mostly empty white with the piece shrunk to 80%, so the grid reads as blank.

## Passes worth noting

27 (one global reduced-motion rule), 62 (the hidden opening is scoped to a `.pre` class a script
adds and removes), 6a (`svh`, not `vh`), 44b (hero fits at 1280 x 800), 47c (the hero is the real
product), 7a and 48 (no colour or font literals outside tokens), 19 (no buzzwords or dashes).

## Why the page read as plain (owner's feedback, 2026-12-17)

1. The stock blue accent on white and grey: the default look of a thousand dashboards.
2. White cards on a white page, split by hairlines, with no change of surface anywhere.
3. A beige square standing in for a product photo.
4. The first screen asked nothing of the visitor: the checkout sat still, and its captions were
   tiny grey mono with arrows glued on.
5. Tiles were small pieces shrunk to 80% in large empty white boxes, each ending in a bare number.
6. A spring on the opening, identical hairline breaks between sections, and no thought given to
   dark mode.

## What the redesign does about each

1. A raspberry accent (OKLCH hue 355) and neutrals leaning a hair toward it, in both modes; the
   dark mode has its own lighter accent with dark ink on it, so buttons keep 4.5:1.
2. A surface ladder: the lead band on the panel tone, the setup raised on it, tiles raised on the
   page with their stages on the panel tone.
3. No placeholder: the setup is for a kitchen speaker, with an icon, not a picture.
4. The setup opens with a new Code entry element you can type into at once, then a room menu, a
   wake word switch, a volume slider and a finish button. Each names the piece it is, in the body
   face, underlined, at full contrast. One line says the setup is pretend.
5. Tiles show their piece at full size on a tinted stage, and say "64 to try".
6. A short ease-out opening, space instead of hairlines between sections, 48px section heads.

## Round 2 (2026-12-17, after the redesign)

Checked by hand against the same gates and in a real browser at 1280 x 800 and 500 x 900 on the
live site at 65ace1f, then fixed and pushed as aa0da54.

**Critic pass, read as a visitor would.** The first screen now shows something to play with and
plays it once by itself: the code entry types 2 4 6 8 1 0, checks it and ticks. Four things still
let it down, and each is fixed:

- **The headline wrapped into four ragged lines.** It is now three set lines, sized from its own
  column's width (container units) so the longest line always fits.
- **On a phone the setup was a swipe row.** Four of the five steps were off screen, and the row,
  being a scroll box, cut the open room menu off after one item. The phone now shows the whole
  setup in one column; the menu opens over the steps below it.
- **The counts rolled up from 100.** For half a second the page claimed 100 interactions, and a
  screen reader read each digit as it rolled. The counts are now plain text with the true numbers,
  and NumberFlow is gone from the page.
- **Small misalignments in the tiles.** The Wi-Fi switch sat right of centre (its demo label has a
  fixed width) and the like count sat a few pixels high. Both are centred now.

**Gates.**

- **10a (animate transform and opacity only):** the slider moved its knob with `left` and its fill
  with `width`. It now moves the knob with `translate` across the track's measured width and clips
  a full-width fill with `clip-path`, so a step never reflows the page.
- **Motion:** one entrance (0.28 s, ease-out, 12 px rise, staggered), then calm. Presses scale to
  0.97, nothing starts from scale 0, hover sits inside `(hover: hover) and (pointer: fine)`, and
  every piece has its own reduced-motion rule.
- **Not checked here:** dark mode (the test browser cannot switch colour schemes; the palette pairs
  were checked for contrast in code, all text at 4.5:1 or more) and the screenshot of the code
  mid-entry (the test browser hides a typed one-time code in screenshots).
