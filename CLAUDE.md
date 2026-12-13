# ISCC — working in this repository

ISCC (International Schools CS2 Championships / 国际学校CS2锦标赛) is a brand and broadcast design system. Everything here is concept material: no real schools, teams, players, results or sponsors.

## Read first

- `PRODUCT.md`: who it is for and what must stay true.
- `DESIGN.md`: the design system (tokens, type, logo, components, motion, do's and don'ts). Its frontmatter carries the tokens; `.impeccable/design.json` is the machine-readable sidecar.
- `kit/README.md`: what the production kit contains.

## Plugins

`.claude/settings.json` enables three plugins for this project. Use them; they are why the work does not look generic.

- **impeccable** (`impeccable@impeccable`): run it for any visual work on the page, posters, banners or overlays. It reads `PRODUCT.md` and `DESIGN.md`; its `critique`, `audit` and `polish` commands are the review pass, and its detector is run once on changed web files before calling a change done.
- **frontend-design** (`frontend-design@claude-plugins-official`): aesthetic direction and typography for new UI, inside the world `DESIGN.md` already sets. It never overrides the five hues, the fonts or the logo.
- **modern-web-guidance** (`modern-web-guidance@claude-plugins-official`, by Google Chrome): use it for CSS, layout, animation, performance and web-API choices, so the code uses current platform features with known browser support.

## Non-negotiables

- **Five hues only:** Cup Gold `#C9A44C`, Gold Light `#E4CF9A`, Legacy Blue `#15294E` (lit `#4868A4`), Arena Black `#0B0D10`, Parchment `#EFE9DA`, Engraving Silver `#9AA3B2`.
  - Split them 70 / 20 / 10.
  - CT is blue and T is gold, everywhere two things oppose.
- **Fonts:** Big Shoulders Display, Archivo, Noto Serif SC 900, Noto Sans SC. All are embedded or in `kit/fonts/`; never substitute a system font.
- **Logo:** the lineup mark in `kit/logos/lineup/` and nothing else.
  - Rules are in `DESIGN.md` → Logo.
  - The retired explorations in `archive/` are not to be reused.
- **Shapes and depth:**
  - No drop shadows, no gradient text.
  - Square plates; 14px radius on glass only.
  - Light stays behind reading text.
- **Motion and access:**
  - One easing, `cubic-bezier(.16,1,.3,1)`.
  - Reduced motion gets complete static frames.
  - Text contrast at least 4.5:1, or 3:1 for large display.
- **Dark only:** no light or cream theme.
- **No middle dots:** never use the middle dot (U+00B7) as a separator. Use a space, a comma or a line break.
- **Languages:** both, always. EN and 中文 swap without moving anything.
- **Copy:**
  - No "N things, one thing" headlines in either language, and no kickers above headings.
  - Say it in one line or show a specimen.

## Build and check

| Task | Command |
|---|---|
| Rebuild the single-file page `index.html` from `src/` | `python3 tools/build.py` (add `--fonts` after changing copy, to re-subset) |
| Logo | `python3 tools/lineup_logo.py` |
| Kit (fonts, tokens, plates, ornaments, asset list) | `python3 tools/build_kit.py` |
| Posters | `python3 tools/poster_rays.py && python3 tools/poster_build.py && node tools/poster.js "December 2026"` |
| Banners | `python3 tools/banner_build.py` (`--no-rays` to keep the light) |
| SVG hygiene (no text, font-family, currentColor) | `python3 tools/kit_validate_svg.py` |
| Page screenshots | `node tools/dev/shots.js <outDir> <width> dark <en\|zh> [sections]` |
| HUD tests (layout stability, loop, reduced motion) | `node tools/dev/test-hud.js` |
| After Effects scripts (mock runtime) | `cd tools/ae_mock && npm install && node run.js` |

Look at what you change: screenshot at 1440, 960 and 390, in EN and 中文, before calling it done.
