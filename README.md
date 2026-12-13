# ISCC — International Schools CS2 Championships

**国际学校CS2锦标赛**  
**百炼成徽 Earn your crest.**

The brand and broadcast design system for a school Counter-Strike 2 championship. Everything is concept material: the teams, schools, players and results are invented.

![The ISCC logo](kit/logos/lineup/preview.png)

## What's here

| | Where | What it is |
|---|---|---|
| **The system** | [`DESIGN.md`](DESIGN.md) | Tokens, type, logo, components, motion, do's and don'ts |
| **The product** | [`PRODUCT.md`](PRODUCT.md) | Who it is for and what must stay true |
| **The concept page** | [`index.html`](index.html) | One offline file: rendered light, smoke and metal, the live observer HUD, colour, type, posters. Open it in a browser. |
| **The logo** | [`kit/logos/lineup/`](kit/logos/lineup/) | Full logo and icon, SVG and transparent PNG |
| **Fonts and tokens** | [`kit/fonts/`](kit/fonts/), [`kit/tokens/`](kit/tokens/) | OFL fonts (TTF and woff2); CSS / JSON / SCSS tokens and swatches |
| **Print** | [`kit/poster/`](kit/poster/) | A4 posters, landscape and portrait, print PDFs with bleed |
| **Social** | [`kit/banners/`](kit/banners/) | 1142×240, 700×210 and 800×800 banners |
| **Broadcast** | [`kit/overlays/`](kit/overlays/) | Eleven OBS browser-source overlays |
| **Video** | [`kit/ae/`](kit/ae/) | After Effects scripts that build 62 template comps |
| **Plates and ornaments** | [`kit/plates/`](kit/plates/), [`kit/ornaments/`](kit/ornaments/) | 4K rendered light, smoke and cup; spray, arcs, map, grain |
| **Research** | [`docs/broadcast-research.md`](docs/broadcast-research.md) | The esports broadcast rules the HUD follows |

Source for the page is in [`src/`](src/); build and generator scripts are in [`tools/`](tools/) (see [`CLAUDE.md`](CLAUDE.md) for every command). Retired explorations are in [`archive/`](archive/).

## Working with Claude Code

This repository enables three plugins in [`.claude/settings.json`](.claude/settings.json). Claude Code offers to install them the first time you trust the folder:

- **[impeccable](https://github.com/pbakaus/impeccable):** design direction, critique and an anti-slop detector, driven by `PRODUCT.md` and `DESIGN.md`.
- **[frontend-design](https://github.com/anthropics/claude-plugins-official):** distinctive aesthetic and typography choices for new UI.
- **[modern-web-guidance](https://developer.chrome.com/docs/modern-web-guidance):** Google Chrome's guidance on current web platform features and browser support.

## Licences

Fonts: Big Shoulders Display, Archivo, Noto Serif SC and Noto Sans SC, all under the SIL Open Font License (see [`kit/fonts/OFL.txt`](kit/fonts/OFL.txt)). CS2 is a trademark of Valve Corporation; ISCC is not affiliated with or endorsed by Valve.
