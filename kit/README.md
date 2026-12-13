# ISCC kit

Everything needed to produce ISCC material without opening the concept page.
All content is concept material: the teams, schools, players and maps are invented.

| Folder | What it is | Start with |
|---|---|---|
| `logos/` | The ISCC lineup logo (full logo and square icon) in five colourways as pure-path SVG and transparent PNG at 1024 and 2048, plus the neutral placeholder glyph. | `logos/lineup/preview.png` |
| `fonts/` | Full font files (TTF) for design tools and After Effects, web builds (woff2) and one stylesheet. All four families are under the SIL Open Font License. | `fonts/README.md` |
| `tokens/` | Colour, type, spacing and motion tokens as CSS, JSON and SCSS; swatches for Adobe (`.ase`) and GIMP/Inkscape (`.gpl`). | `tokens/iscc-tokens.css` |
| `plates/` | Rendered backgrounds: 4K beam plates in both arenas and three ratios, transparent smoke plates, transparent cup renders in four finishes. | `plates/beams-dark-16x9.png` |
| `ornaments/` | Spray pattern, utility arcs, tactical map, crop marks, film-grain tile, the 70/20/10 ratio bar. SVG and PNG. | `ornaments/png/` |
| `poster/` | A4 promotion posters, landscape and portrait, dark and light arena: self-contained HTML (click the date to edit), print PDFs with and without 3 mm bleed, 300 dpi PNGs. Rebuild with `python3 tools/poster_build.py` then `node tools/poster.js`. | `poster/ISCC-A4-landscape-dark.pdf` |
| `banners/` | Social and platform banners at 1142×240, 700×210 and 800×800 (plus @2x) in the poster style. | `banners/ISCC-banner-800x800.png` |
| `overlays/` | Eleven 1920×1080 transparent pages for OBS browser sources: scoreboard, player rows, killfeed, lower third, map veto, round win, stinger, matchup, starting soon, break, full HUD. Driven by URL parameters or a live update call. | `overlays/README.md` |
| `ae/` | After Effects scripts that build 62 template comps: transitions, lower thirds, in-game graphics, full screens, ads and social, elements. | `ae/README.md` |

`ASSETS.md` lists every file in logos, fonts, tokens, plates and ornaments.

## The logo

The primary mark is the lineup logo in `logos/lineup/`: use `iscc-lineup-full-dark` on dark grounds, `-light` on light, and the `icon` files for avatars and favicons (crosshair alone below 24 px). Rules are in `/DESIGN.md` under **Logo**.

To test a different mark:

- **Concept page (`index.html`)**: open the Mark plate and use "Try another mark". Opaque images are keyed and trimmed automatically.
- **OBS overlays**: pass `logo=<url>` to any page.
- **After Effects**: replace the contents of the precomp `LOGO (replace me)`; every template references it.

## Known limits

- The After Effects scripts were validated against a mock runtime, not inside After Effects. Run them once with the JavaScript debugger enabled and expect small layout corrections.
- The plates are static frames. The smoke plates have no punched holes.
- The web font subset for Chinese covers the 3,755 most common characters. A rarer character, such as 隼 in the demo team name 红隼, falls back to a system font in the OBS pages.
- `overlays/iscc-overlay.css` is a copy of the page's HUD stylesheet. A change to one must be made in the other.

## Rebuilding

```bash
python3 tools/build_kit.py
```

```bash
python3 tools/build.py --fonts
```

The first regenerates logos, fonts, tokens, plates and ornaments. The second reassembles `index.html` from `src/`.
