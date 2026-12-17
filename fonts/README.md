# Fonts

Two typefaces for the home page, both under the SIL Open Font License 1.1 (the licence sits
beside each font as `OFL.txt`). The files are unchanged copies of the Latin subsets that
Fontsource publishes on npm; nothing here is loaded from a font service.

| Folder | Typeface | Package | Version | Used for |
|---|---|---|---|---|
| `bricolage-grotesque/` | [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) | `@fontsource-variable/bricolage-grotesque` | 5.3.2 | Headings (weights 200 to 800) |
| `instrument-sans/` | [Instrument Sans](https://github.com/Instrument/instrument-sans) | `@fontsource-variable/instrument-sans` | 5.3.1 | Body text and the pieces in the setup (weights 400 to 700) |

The home page preloads both and uses `font-display: optional`, so a slow connection keeps the
system font for that visit instead of swapping it in later and moving the text.
