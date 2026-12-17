# Third-party code

Copied unchanged from npm, each with its own licence file beside it. All three are MIT licensed.
Only the home page loads them, and it works without them: they add motion on top.

| Folder | Package | Version | Used for |
|---|---|---|---|
| `motion/` | [motion](https://github.com/motiondivision/motion) | 15.0.3 | The home page's opening and the tiles as they scroll in (`dist/motion.js`) |
| `number-flow/` | [number-flow](https://github.com/barvian/number-flow) | 0.6.2 | The counts that roll into place (`dist/*.mjs`) |
| `auto-animate/` | [@formkit/auto-animate](https://github.com/formkit/auto-animate) | 0.11.0 | Search results sliding into place (`index.min.js`, saved as `index.mjs`) |

One change: NumberFlow imports a tiny package called `esm-env` to ask whether it runs in a
browser. That import points to `number-flow/esm-env.mjs` instead, which simply says yes.
