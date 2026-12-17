# Third-party code

Copied unchanged from npm, each with its own licence file beside it. Both are MIT licensed.
Only the home page's own shell loads them (not the interactions in `components/`, and not `app.html`), and it works without them: they add motion on top. AutoAnimate is an ES module, which browsers refuse to import from `file://`, so the build inlines its code into `index.html` (the file here stays untouched). Motion is a plain script and loads from here.

| Folder | Package | Version | Used for |
|---|---|---|---|
| `motion/` | [motion](https://github.com/motiondivision/motion) | 15.0.3 | The home page's opening and the tiles as they scroll in (`dist/motion.js`) |
| `auto-animate/` | [@formkit/auto-animate](https://github.com/formkit/auto-animate) | 0.11.0 | Search results sliding into place (`index.min.js`, saved as `index.mjs`) |

The counts on the home page used to roll in with NumberFlow. They are plain text now: a
rolling count shows a wrong number first, and a screen reader read it out digit by digit.
