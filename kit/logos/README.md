# ISCC logos

| Folder | Use |
|---|---|
| `lineup/` | **The ISCC logo.** Wordmark with one stroke: a written *e* that throws into a crosshair. |
| `placeholder/` | The neutral four-bar crosshair, kept as a fallback for templates. |

## Lineup files

`iscc-lineup-<kind>-<colourway>.svg` and `png/iscc-lineup-<kind>-<colourway>-<1024|2048>.png`

- **kind:** `full` (wordmark + stroke + crosshair) or `icon` (square: e loop, throw, crosshair)
- **colourway:**
  - `dark`: parchment wordmark, gold stroke, for dark grounds
  - `light`: ink wordmark, gold stroke, for light grounds
  - `gold`, `parchment`, `black`: one colour

All SVGs are pure paths (no fonts needed). All PNGs have transparent backgrounds. `preview.png` shows the logo on dark, light, white and over the rendered rays.

Minimum size: full logo 120 px wide, icon 24 px (use the crosshair alone below that). Clear space: one crosshair arm on every side.

Rebuild everything with `python3 tools/lineup_logo.py`.
