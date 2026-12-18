# Awesome UI interactions

[![Sponsor](https://img.shields.io/github/sponsors/shifulegend?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/shifulegend)

A collection of over 1,000 small interface details: buttons that squash, menus that grow out of their trigger, sliders that lean when you drag them fast, chat bubbles that fly into place. Every one is a working demo written in plain HTML, CSS and JavaScript, with no framework and no dependencies, so you can read it in a minute and drop it into whatever you're building.

It's also a way to get the AI slop out of your UI. Ask a coding agent for an interface and you tend to get the same one every time: a gradient hero, a grid of identical rounded cards, buttons that do nothing when you press them. What separates that from something that feels made by a person who cared is mostly the small moments. How a switch moves. What a button does while it waits. How a list makes room for a new row. This repo is a pile of those moments, written plainly enough that you or your agent can lift them into a real project.

**See them live:** https://shifulegend.github.io/awesome-ui-interactions/

**See them work together:** https://shifulegend.github.io/awesome-ui-interactions/app.html, a small trip-planning screen built only from pieces in this collection.

<!-- count -->1,001 interactions in 20 categories.<!-- /count -->

## Why this exists

Most component libraries give you the finished widget and hide how the motion works. This repo goes the other way. Each interaction is small enough to understand on its own, the CSS and the script sit next to each other, and nothing is minified. Steal freely.

## Looking around

You don't need to install anything to browse.

- Open the live site above, or
- clone the repo and open `index.html` in your browser. It works straight from your disk, with no server and no console errors.

**About dependencies.** The interactions themselves (everything under `components/`, and `app.html`) use no libraries at all. Only the *home page's own shell* loads two small MIT-licensed libraries from [`vendor/`](vendor/README.md): Motion for its opening, and AutoAnimate for sliding search results. The home page works without them, and nothing you would copy into your project needs them.

The home page has a search box that looks through every interaction by name, idea or number. Each category has its own page, and each interaction has a standalone `demo.html` with nothing else on it. `app.html` puts several of them together on one working screen.

## How to use

### With a coding agent

Paste this into Claude Code, Cursor, Copilot or whichever agent you use, and replace the first line with what you want built:

```text
I want to build: <describe what you want, for example "a settings page for my notes app">

Use the GitHub repo shifulegend/awesome-ui-interactions (https://github.com/shifulegend/awesome-ui-interactions) as your reference for the small interactive details, so this doesn't end up looking like every other AI-generated interface.

1. Read the catalogue at https://raw.githubusercontent.com/shifulegend/awesome-ui-interactions/main/CATALOG.md. It lists every interaction by category, with a one-line description and its folder. You can see them running at https://shifulegend.github.io/awesome-ui-interactions/
2. For each control or moment in what I'm building (buttons, toggles, inputs, menus, loading, empty states and so on), pick the interaction that fits best. One or two good details per screen beat decorating everything.
3. For each one you pick, read its style.css and script.js from https://raw.githubusercontent.com/shifulegend/awesome-ui-interactions/main/ followed by the folder from the catalogue. Port it to my stack. Keep the behaviour, the keyboard support, the ARIA attributes and the prefers-reduced-motion handling. Swap the shared helpers (q, drag, ic and the rest in src/core.js) and the colour tokens in src/core.css for my own.
4. Avoid generic AI defaults: no purple-to-blue gradients everywhere, no glassy cards on every surface, no emoji standing in for icons, no wall of identical rounded cards, no bouncing on things that don't need attention. Use my existing colours, fonts and spacing.
5. When you're done, list the interactions you used, by number and name, and where each one went.
```

[`CATALOG.md`](CATALOG.md) is rebuilt with everything else, so it always matches the site.

### As an agent skill

The same instructions ship as [`SKILL.md`](SKILL.md), so your agent can pick them up without the prompt. For Claude Code:

```bash
git clone --depth 1 https://github.com/shifulegend/awesome-ui-interactions.git ~/.claude/skills/awesome-ui-interactions
```

Then ask for what you want built, or type `/awesome-ui-interactions`.

### By hand

Most cards are **elements**: one control shown through its whole life, from hover, focus and press to loading, success, error, disabled, entering and leaving. Each state has one or more looks, and every look counts as one interaction. The row of states under a card holds the element in that state, and the row below it switches between that state's looks.

Every card lives in its own folder:

```
components/01-buttons/000-button/
  style.css    the styles, one block per state and look
  script.js    its markup, states, looks and behaviour
  demo.html    a page that shows it alone (generated)
```

`script.js` registers the card like this:

```js
UI.push({
  id: 'button',
  title: 'Button',
  desc: 'One button through its whole life.',
  states: ['hover', 'press', 'loading', 'success', 'error', 'disabled'],
  looks: { hover: ['lift', 'shine'], press: ['squash', 'ripple'] },
  html: `<div class="button"><button class="b">Save changes</button></div>`,
  init(root) {
    // life() keeps data-state up to date; CSS styles each [data-state] and data-<state> look
  },
});
```

To reuse one:

1. Copy the markup from `html` into your page.
2. Copy `style.css`, keeping only the looks you want.
3. Copy the body of `init`, with `root` pointing at whatever element wraps your markup.

Everything is built on one small design system. Colours, spacing, radii, type and motion are tokens in `src/tokens.css` (`--c-accent`, `--sp-3`, `--r-m`, `--t-3`, `--ease-spring` and so on), the line icons are drawn on one 24 pixel grid in `src/icons.js`, and the shared helpers (`q()`, `drag()`, `ic()`, `life()`) live in `src/core.js`. Opening `demo.html` and viewing the source is the quickest way to see everything one card needs in a single file.

Class names are prefixed with the card's id (`.button`, `.button .b`), so they won't clash with your own styles.

## Categories

<!-- categories -->
| # | Category | Interactions | Numbers |
|---|---|---|---|
| 1 | [Buttons](https://shifulegend.github.io/awesome-ui-interactions/categories/buttons.html) | 64 | 1 to 25 |
| 2 | [Switches and toggles](https://shifulegend.github.io/awesome-ui-interactions/categories/toggles.html) | 55 | 26 to 43 |
| 3 | [Checkboxes, radios and chips](https://shifulegend.github.io/awesome-ui-interactions/categories/selection.html) | 94 | 44 to 65 |
| 4 | [Likes, ratings and reactions](https://shifulegend.github.io/awesome-ui-interactions/categories/reactions.html) | 90 | 66 to 95 |
| 5 | [Text fields and forms](https://shifulegend.github.io/awesome-ui-interactions/categories/inputs.html) | 113 | 96 to 138 |
| 6 | [Pickers and uploads](https://shifulegend.github.io/awesome-ui-interactions/categories/pickers.html) | 77 | 139 to 173 |
| 7 | [Menus and dropdowns](https://shifulegend.github.io/awesome-ui-interactions/categories/menus.html) | 75 | 174 to 215 |
| 8 | [Search and commands](https://shifulegend.github.io/awesome-ui-interactions/categories/search.html) | 40 | 216 to 228 |
| 9 | [Navigation and tabs](https://shifulegend.github.io/awesome-ui-interactions/categories/navigation.html) | 71 | 229 to 235 |
| 10 | [Sliders, dials and steppers](https://shifulegend.github.io/awesome-ui-interactions/categories/sliders.html) | 25 | 236 to 241 |
| 11 | [Spinners and loaders](https://shifulegend.github.io/awesome-ui-interactions/categories/loaders.html) | 24 | 242 to 245 |
| 12 | [Progress and steps](https://shifulegend.github.io/awesome-ui-interactions/categories/progress.html) | 22 | 246 to 249 |
| 13 | [Toasts, alerts and badges](https://shifulegend.github.io/awesome-ui-interactions/categories/feedback.html) | 65 | 250 to 254 |
| 14 | [Dialogs, sheets and drawers](https://shifulegend.github.io/awesome-ui-interactions/categories/overlays.html) | 40 | 255 to 257 |
| 15 | [Tooltips, hints and tours](https://shifulegend.github.io/awesome-ui-interactions/categories/tooltips.html) | 19 | 258 to 258 |
| 16 | [Cards](https://shifulegend.github.io/awesome-ui-interactions/categories/cards.html) | 27 | 259 to 261 |
| 17 | [Lists and tables](https://shifulegend.github.io/awesome-ui-interactions/categories/lists.html) | 24 | 262 to 263 |
| 18 | [Drag, swipe and gestures](https://shifulegend.github.io/awesome-ui-interactions/categories/gestures.html) | 22 | 264 to 265 |
| 19 | [Chat and AI](https://shifulegend.github.io/awesome-ui-interactions/categories/chat.html) | 33 | 266 to 277 |
| 20 | [Text effects](https://shifulegend.github.io/awesome-ui-interactions/categories/text.html) | 21 | 278 to 278 |
<!-- /categories -->

## Accessibility

- Motion respects `prefers-reduced-motion`. A global rule in `core.css` cuts CSS animations and transitions to almost nothing, and the scripted motion checks the same setting.
- Anything you can do with a pointer you can also do with a keyboard where it makes sense: sliders take arrow keys, menus take arrows and Escape, hold-to-confirm works with Space or Enter.
- Controls use real buttons and inputs with labels and ARIA states, so screen readers can follow what changes.
- Colours come from `light-dark()`, so every demo follows the system's light or dark setting.

Some interactions are pure decoration, like a cursor spotlight. Treat those as decoration and don't hide anything important behind them.

## Browser support

Recent Chrome, Edge, Firefox and Safari. The colour tokens use `light-dark()`, which needs Chrome 123, Firefox 120 or Safari 17.5 and later. Nothing else needs a polyfill.

## Working on the repo

You only need Node 20 or newer.

```sh
npm install        # jsdom for the tests, prettier for formatting
npm run build      # rebuilds index.html, the category pages and every demo.html
npm test           # checks every component folder, then loads every page (with and without reduced motion) and pokes every interaction
npm run qa         # motion and layout QA gate in a real browser (first run: npx playwright install chromium)
npm run format
```

These checks run on your machine; the repo has no GitHub Actions workflows. GitHub Pages publishes the site straight from `main`, so commit the rebuilt pages along with your change.

To add an interaction, make a new folder in the right category with a `style.css` and a `script.js`, then run the build. The number in the folder name only sets the order inside its category. The site numbers everything from 1 upwards when it builds, so you never renumber by hand. Please keep class names prefixed with the id, and keep keyboard and reduced-motion support.

## Support Awesome UI interactions

The collection is free and MIT-licensed. Sponsorships fund new interactions, keyboard and reduced-motion checks, browser testing, and keeping the live demo site running.

- **Individuals:** [Sponsor on GitHub](https://github.com/sponsors/shifulegend) (monthly or one-time)
- **Teams & Companies:** Logo placement and maintenance sponsorship tiers are available on [GitHub Sponsors](https://github.com/sponsors/shifulegend).

## Licence

MIT. Use these in anything, commercial or not. A link back is nice but not required.
