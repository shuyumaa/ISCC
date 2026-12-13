---
name: ISCC, International Schools CS2 Championships
description: One cup, every nation. A school championship shown as a broadcast, in five hues, one dark arena and two tongues, with CT blue and T gold on opposite sides of everything.
colors:
  cup-gold: "#C9A44C"
  gold-light: "#E4CF9A"
  legacy-blue: "#15294E"
  ct-lit: "#4868A4"
  arena-black: "#0B0D10"
  beam-stage: "#07090D"
  parchment: "#EFE9DA"
  engraving-silver: "#9AA3B2"
  hairline-gold: "rgba(201,164,76,.28)"
  plate-edge: "rgba(154,163,178,.16)"
  glass-dark: "rgba(11,13,16,.62)"
  glass-edge-dark: "rgba(239,233,218,.16)"
  ink: "#14161C"
  paper: "#FFFFFF"
typography:
  display:
    fontFamily: "'Big Shoulders Display', sans-serif"
    fontSize: "clamp(40px, min(6vw, 10.4vh), 88px)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.01em"
  cn-display:
    fontFamily: "'Noto Serif SC', serif"
    fontSize: "0.8em"
    fontWeight: 900
    lineHeight: 1.125
    letterSpacing: "0.06em"
  slogan:
    fontFamily: "'Noto Serif SC', serif"
    fontSize: "clamp(64px, 13.2vw, 236px)"
    fontWeight: 900
    lineHeight: 1
  headline:
    fontFamily: "'Big Shoulders Display', sans-serif"
    fontSize: "clamp(28px, 3.2vw, 46px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
  lead:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  cn-body:
    fontFamily: "'Noto Sans SC', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.8
  caption:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.01em"
  label:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.24em"
    fontFeature: "tnum"
rounded:
  plate: "0px"
  glass: "14px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  xs: "8px"
  sm: "14px"
  md: "22px"
  lg: "28px"
  xl: "44px"
  plate-top: "92px"
  bar: "60px"
  hud-margin: "48px"
components:
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.parchment}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "0 16px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "rgba(239,233,218,.06)"
    textColor: "{colors.parchment}"
  button-ghost-active:
    backgroundColor: "rgba(239,233,218,.12)"
    textColor: "{colors.parchment}"
  button-solid:
    backgroundColor: "{colors.cup-gold}"
    textColor: "{colors.arena-black}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "0 16px"
    height: "40px"
  button-solid-hover:
    backgroundColor: "{colors.gold-light}"
    textColor: "{colors.arena-black}"
  nav-bar:
    backgroundColor: "{colors.arena-black}"
    textColor: "{colors.parchment}"
    height: "60px"
    padding: "0 clamp(16px, 4vw, 56px)"
  radar:
    backgroundColor: "{colors.beam-stage}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.plate}"
    width: "280px"
  swatch:
    backgroundColor: "{colors.arena-black}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.plate}"
    padding: "22px"
  toast:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.arena-black}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "12px 22px"
  hud-scoreboard:
    backgroundColor: "{colors.arena-black}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.plate}"
    width: "1020px"
    height: "70px"
  poster:
    backgroundColor: "{colors.beam-stage}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.plate}"
---

# Design System: ISCC, International Schools CS2 Championships

## Overview

**Creative North Star: "The Broadcast, Not the Style Guide"**

The championship is shown the way a viewer meets it: on air. Light, smoke, metal and a live observer HUD carry the argument, and the tokens, marks and overlays are what you lift off the frame afterwards. The page is nine plates, each sized to one viewport on desktop, each a single screenshot: cover, mark, smoke, metal, live, color, type, posters, footer. Each heading names its plate; prose is one line per plate. The specimens are the case.

Counter-Strike supplies the grammar and the school championship supplies the dignity. The two brand hues are the two sides: **CT is Legacy Blue, T is Cup Gold**, everywhere two things oppose (beams, scoreboard halves, player rails, stinger bands, poster rails, veto cells). Smoke is the glass material. The authored spray pattern drives the tracers; nothing else is ornament. An authored fictional tactical map is the section navigator. The crosshair, four bars and a gap, is where the lineup mark lands.

The system is dark only: one arena, Arena Black, lit by its own beams. There is no light theme; the cream "porcelain" arena was retired as a generic look. Two tongues (EN, 中文) are persisted and applied before first paint. Everything is invented concept material and says so.

**Key Characteristics:**

- Five hues at 70/20/10 (arena / depth / metal); CT blue and T gold as the two sides of every opposition.
- Rendered materials, not CSS diagrams: WebGL god-ray beams, WebGL light-marched smoke, a raymarched cup in four finishes, zero-mean film grain inside the shaders.
- Square plates; glass alone may be rounded (14px), and the page uses none.
- No drop shadows: depth is light, tone and material.
- Headings left-set, never under a kicker; one centred line, the cover slogan, split by the cup.
- One easing, `cubic-bezier(.16,1,.3,1)`; reduced motion yields static final frames, never blank ones.
- The lineup lockup is the kit's own SVG, inlined at build; small placements fill the icon through one CSS mask.

## Colors

Five brand hues taken from the cup and the arena at night, one lit tint of the CT blue for light and side markers, and one ground/ink set for the dark arena, plus Ink on white Paper for print. No sixth hue enters a composition.

### Primary

- **Cup Gold** (`cup-gold`): the metal and the T side. The logo stroke, active states, T rails, bomb bar, tracer heads, the season reversal (gold veto poster, gold arena test). Held to about 10% of a composition.
- **Gold Light** (`gold-light`): the metal catching light. Tracer glow and the KES poster's school line. Never a field, except its own swatch.

### Secondary

- **Legacy Blue** (`legacy-blue`): the arena at depth and the CT side. The 20% plate, the team poster, the blue-steel finish, the CT blue tile in the arena test, the HUD stinger's lead band.
- **CT Lit** (`ct-lit`): Legacy Blue as light. Beam shafts from the left, CT side markers and player rails in the dark arena, the CT key on the cover foot. A tint of the second hue, not a sixth.

### Neutral

- **Arena Black** (`arena-black`): dark-arena ground and plate, the 70% field. Slightly cool, never pure black.
- **Beam Stage** (`beam-stage`): the deeper black behind every rendered plate (cover, smoke, mark stage, radar, key poster).
- **Parchment** (`parchment`): dark-arena ink; warm off-white, never pure white.
- **Engraving Silver** (`engraving-silver`): dark-arena secondary ink: labels, captions, hex values, dead-player names.
- **Ink / Paper** (`ink`, `paper`): the logo and type on white paper (documents, print). Not a page theme.
- **Hairlines and edges** (`hairline-gold`, `plate-edge` and their light pairs): 1px boundaries. Silver edge on plates, bar, buttons, radar and rules; the gold hairline stays inside the HUD.
- **Glass** (`glass-dark` with its edge): reserved for an overlay over live video. Nothing on the page or in the HUD uses it.

### Named Rules

**The Two Sides Rule.** Where two things oppose, blue is CT and sits left or first; gold is T and sits right or second. Beams come blue from the left and gold from the right; rails, scoreboard halves and stinger bands follow. Side is never told by colour alone: position, monogram letter and tag text travel with it.

**The Five Hue Rule.** Only the five hues and their tints. CT Lit, the arena grounds and the hairlines are light and ground, not new hues. A sixth hue is a new identity.

**The No Red, No Green Rule.** The HUD never uses red or green. Loss is shown by emptiness: a dead player's bar empties and turns hollow, the name drops to secondary ink and stays legible, never dimmed by opacity.

**The One Arena Rule.** ISCC is dark. No light theme, no cream ground. Artwork keeps fixed inks: the field tests (Arena, Paper, Gold, CT blue), the swatches, the posters, the 70/20/10 plate.

## Typography

**Display Font:** Big Shoulders Display (embedded subset, 700–900).
**Body Font:** Archivo (embedded subset, 400–700).
**Chinese Display Font:** Noto Serif SC 900 (embedded subset).
**Chinese Body Font:** Noto Sans SC 400/600 (embedded subset).

**Character:** Broadcast gothic beside heavy Song. The condensed gothic shouts the way a scorebug does; the Song gives the Chinese line the literary weight of a championship slogan. All four families are SIL OFL and ship offline.

### Hierarchy

- **Slogan** (Noto Serif SC 900, clamp(64px, 13.2vw, 236px), 1): 百炼成徽 on the cover only, split in two by the cup.
- **Display** (900, clamp(40px, min(6vw, 10.4vh), 88px), 0.92, uppercase, 0.01em): one plate heading each. It names the plate (Lineup mark, Color ratio, Typefaces) with no terminal full stop, `text-wrap: balance`.
- **CN Display** (Noto Serif SC 900, 0.8em of the display, 1.15, 0.02em): the 中文 state of every heading, no terminal 。.
- **Specimen type** (900, viewport-sized up to 400px): MATCH POINT and 红隼对灯笼 on the type plate, 26 on the key poster. Type shown as a specimen, never as a ghost behind content.
- **Headline** (800, clamp(28px, 3.2vw, 46px), uppercase, 0.04em): finish names, swatch names.
- **Lead / Body** (Archivo 400, 17px/1.6 and 15px/1.6; Noto Sans SC 400 at 16–18px/1.8): one line per plate, max 46ch for leads.
- **Caption** (Archivo 500, 13px/1.35, 0.01em, sentence case, tabular numerals): captions, tags, radar labels, the bar's context line. Buttons use Archivo 600 13px. Chinese captions are not letter-spaced.

### Named Rules

**The Plain Caption Rule.** Page captions are sentence-case Archivo at 13px in secondary ink. Tracked caps (Archivo 600, 0.16–0.26em, an 11px floor) belong to broadcast and print artefacts only: the HUD, the overlays and the posters. Chinese is never tracked past 0.04em.

**The Fixed Digits Rule.** Digits that change sit in fixed-width boxes: tabular Archivo for readouts and hex, fixed `.56em` digit cells for Big Shoulders scores and clocks (the face has no tabular figures). Nothing moves when a number ticks.

**The Two Tongues Rule.** Every string exists in English and Chinese, swapped by one toggle with no layout shift; Chinese HUD labels sit in fixed-height nowrap boxes. The cover slogan, couplet and 金杯为证 stay Chinese in both states; "Earn your crest." stays English in both.

## Layout

Nine full-bleed plates in one scroll, each sized to one viewport at 901px and wider (`100svh` minus the 60px bar; plates open 92px from their top). The page gutter is `clamp(16px, 4vw, 56px)`. Compositions are asymmetric two-column splits (mark 1.12/0.88, smoke 4/8, metal 7/5) and full-bleed stages (cover, ratio plate, type specimens); none is a centred heading over an equal grid. The color plate is the ratio itself: a 70 / 20 / 10 column split of Arena Black, Legacy Blue and Cup Gold, with the three neutrals in their own strip beneath so the ratio stays pure. The posters plate is a four-up wall on one bottom hang line, where size carries the order (key art largest); between 901 and 1199px it hangs two by two. The live plate fits a 16:9 HUD frame to the viewport height with the heading and one line beneath it.

Below 900px, splits stack, the poster wall becomes a horizontal snap strip at 78vw per poster, and the HUD switches tier. The HUD frame is authored at 1920 with a 48px margin on an 8px grid and scales by one design pixel (`--p`) through three tiers: L 1920, M 1280, S 480 (4:5 portrait).

## Elevation & Depth

No drop shadows anywhere. Depth is rendered light, tonal stages and materials, and the only `box-shadow` values in the build are 1px inset hairlines.

- **Beams** (WebGL): blue shafts from the left, gold from the right, converging on the cup low-centre; drifting haze and dust. They light the cover and the key poster only. Light adds onto Beam Stage.
- **Smoke** (WebGL): drifting fbm volume, light-marched toward a key light, punched open by tracer fire. Tracers follow the authored spray pattern from a 30-round magazine at 96ms per round, reloading after 1.4s; each hit opens a hole with a ring that heals. On touch, firing waits 140ms and a swipe cancels it, so the plate still scrolls.
- **Cup** (WebGL): raymarched lathe form on a transparent canvas in four finishes: polished and brushed Cup Gold, black chrome, blue steel. The pointer turns it on the metal plate.
- **Grain**: zero-mean film grain in every shader. No page-wide noise overlay.
- **Fallback**: without WebGL, beam and smoke hosts paint conic and radial gradients in the same hues on the stage token.

### Named Rules

**The Flat Plate Rule.** A surface declares its boundary once: a 1px hairline, a tonal stage, or its own material light. Nothing lifts on hover, and nothing casts a shadow.

**The Light Behind Ink Rule.** Light sits behind reading text. Smoke may sit over artwork (the 金杯为证 specimen, the map, display type under the smoke plate), never over reading text; readouts that sit on rendered plates (round counter, cover foot) carry a solid stage ground.

## Shapes

Square corners (0px) on plates, stages, buttons, bar, radar, toast, swatches, HUD panels and posters. **Glass alone may be rounded at 14px**, because frost is a material, not a plate; the page uses none. Circles appear only as authored geometry: tracer rings, smoke landing rings, T markers on the map. Hairlines are 1px. Side markers are 22×4px bars; radar pins are 8px squares that rotate 45° when current. The crosshair is the mark's own geometry and stands alone below 48px.

## Components

### Buttons

Engraved, not inflated.

- **Shape:** square (0px), 40px tall, 1px silver edge at 36%.
- **Ghost (default):** transparent, Parchment label in Archivo 600 13px sentence case, 15px stroke icon left with a 10px gap.
- **Hover / Active:** the edge goes Parchment over a 6% (active 12%) Parchment fill. 0.3s on the system ease. Gold is kept for the T side and the logo, not for chrome.
- **Solid:** Cup Gold field, Arena Black label. Reserved for one primary action; the page currently has none.
- **Focus:** 2px Cup Gold outline at 3px offset, everywhere.
- **Icons:** stroke SVG at 1.8 width, square caps. Never glyphs.

### Navigation

- **Bar:** fixed, 60px, ground at 80% with a 14px blur, 1px edge rule below. Left: the full lineup lockup at 120px (its minimum) and a caption-style context line behind a 1px divider. Right: Sections and language buttons. Below 560px the Sections button collapses to its icon and the context line hides.
- **Radar:** the Sections button opens an authored tactical map (280px square, Beam Stage field, silver edge) with a pin per plate, labelled in both tongues and laid in page order: up the mid corridor, down the right lane, up the left. It wipes open by clip-path, closes on outside click or Escape, and the current plate's pin turns gold and rotates. A jump scrolls smoothly (instantly under reduced motion).

### Logo on the page

- **Lockup:** `tools/build.py` inlines `kit/logos/lineup/` full and icon SVGs as symbols (`#lk-full`, `#lk-icon`, and `#lk-x` for the crosshair alone), filled through `--lk-w` (wordmark) and `--lk-a` (stroke and crosshair). It appears in the bar, on the mark stage, at 120px in the size ladder, and as the footer sign-off.
- **Icon:** one CSS variable, `--logo`, on `body`; every `.logo-slot` masks `currentColor` through it, so the icon takes each placement's ink: four field-test tiles, the 48 and 96 ladder rungs, the four posters, the HUD scoreboard centre.

### Swatch

- A flat block of the hue itself with the name in headline type, the Chinese name, a tabular hex and a ratio tag; click copies the hex and toasts. Hover grows the bottom padding instead of lifting.

### Finish List

- Four ruled rows (Polished, Brushed, Black chrome, Blue steel) in headline type with a caption naming hue and surface; the pressed row turns gold and indents 18px. Drives the cup's finish.

### Observer HUD (signature)

- A stack of single-purpose graphics on a 16:9 frame over the tactical map: scoreboard (team halves with side rule, monogram, tag, score; centre logo slot; tab with map-win pips, clock and state label; 24-pip round history), CT and T player rows on the left and right edges, radar, killfeed (max 5, rows expire), focus panel, bomb and defuse bars, freeze-time economy and veto strip, lower third, round-win banner and stinger.
- A deterministic 20s loop derived from elapsed time: freeze, live, kills, plant at 9.5s, defuse, round win, reset. The shell enters once, then persists; motion only marks change; exits run faster than entrances.
- Reduced motion paints one static mid-round frame.

### Poster

- 3:4 plates sized in container units: key art (rendered beams, icon, vertical 百炼成徽, December 2026 and a gold 26), team (Legacy Blue, the KES tag cropped large, school and city in both tongues, roster), veto (the gold reversal for the BO3 grand final in the HUD's order; bans struck, picks plain, decider ruled), CN (Arena Black, vertical couplet, ONE CUP. EVERY NATION. and the icon). Fixed inks.

### Toast

- Ink-on-ground inversion, Archivo 600 13px, fixed bottom centre; rises 16px and holds 1.8s. The single confirmation surface.

### Motion

- **One authored entrance, the cover:** per-glyph clip rise on 百炼成徽 (1.1s, staggered 0.25–0.67s) and a 0.9s wipe on "Earn your crest." at 1s. Other plates do not animate on scroll; the shaders, the spray and the HUD loop are the motion.
- **Easing:** `cubic-bezier(.16,1,.3,1)` for everything.
- **Reduced motion:** all animation and transition off, shaders render a static frame, the HUD paints one static mid-round frame.

## Logo

### The mark: lineup

One stroke tells the whole story. A fine lead-in loops into a written **e** (the school's hand, and esports), then rises in a single throw that lands in a **CS crosshair**. To a player it is a utility lineup: throw, bounce, land. To everyone else it is a confident flourish.

- **Wordmark:** ISCC in Archivo Bold, tracked -6/1000. It sits on the baseline; the stroke runs beneath it and rises to the right of the last C, never through a letter.
- **Stroke:** a tapered brush line (2.2 → 10.7 → 3.6 units on a 190-unit cap height), one smooth Bézier path; the e loop has an open counter.
- **Crosshair:** four bars around a gap, with a round centre. The stroke's tip stops short of the gap, so the shot reads as landing, not as a cross.
- **Icon:** drawn separately for a square, not cropped from the full logo: e loop, throw, crosshair, heavier stroke. Holds at 48px; at 24px and below use the crosshair alone.
- **Colour:** stroke and crosshair in Cup Gold; wordmark in Parchment on dark grounds, Ink on light. One-colour versions in gold, parchment and black. No teal, no gradient, no shadow line.
- **Clear space:** the crosshair's arm length on every side. **Minimum size:** full logo 120px wide; icon 24px.
- **Source:** `tools/lineup_logo.py` builds every lockup as pure-path SVG and transparent PNG into `kit/logos/lineup/`.

### Don't

- Don't redraw the stroke as a dotted arc, add a second swoosh, or put the paper-plane arrow back.
- Don't run the stroke through the letters or let the tip touch the crosshair.
- Don't recolour the stroke outside the five hues, or set the wordmark in Big Shoulders (that face is for display copy, not the logo).

### Slot contract (concept page and overlays)

- The lineup is final, so the concept page no longer offers a logo upload. To test another mark, replace the SVGs in `kit/logos/lineup/` (or `--logo` for the icon) and rebuild.
- Only the silhouette is used; each placement fills it with its own ink.
- OBS overlays take `logo=<url>`; After Effects templates reference the precomp `LOGO (replace me)`.

### Retired directions

The provisional marks (A Face-off, B The Crest, C Counterlight), the blackletter monogram, the 武 / 永 / 中 calligraphy sketches and the 武 block sketch are kept in `archive/` for reference only. They are not part of the system.

## Distribution: the Kit

`kit/` lets people make ISCC material without opening the concept page. Everything in it is concept material.

- **logos/:** the lineup logo (full and icon, five colourways, SVG and PNG, with a preview sheet) and the crosshair alone.
- **fonts/:** the four OFL families as TTF and woff2 with one stylesheet.
- **tokens/:** colour, type, spacing and motion tokens as CSS, JSON and SCSS; `.ase` and `.gpl` swatches.
- **plates/:** 4K rendered beam plates in three ratios, transparent smoke plates, transparent cup renders in the four finishes.
- **ornaments/:** spray, utility arcs, tactical map, crop marks, grain tile, 70/20/10 bar.
- **poster/:** A4 promotion posters, landscape and portrait (self-contained HTML with an editable date, print PDF with and without 3mm bleed, 300dpi PNG), baked from `kit/poster/a4.src.html` by `tools/poster_build.py`; the light behind the cup is rendered by `tools/poster_rays.py`.
- **banners/:** social and platform banners at 1142×240, 700×210 and 800×800 (plus @2x) in the poster's style: backlit rays, gold glitter 百炼 / 成徽 with a chromatic reflection, grey serif title and info line, vertical side credits. Rebuilt by `tools/banner_build.py`.
- **overlays/:** eleven transparent 1920×1080 OBS browser-source pages driven by URL parameters and `ISCC.update`, reading the same tokens as the page HUD.
- **ae/:** ExtendScript builders for 62 After Effects template comps. They have been validated against a mock runtime only, not inside After Effects.

Broadcast rules adopted for the HUD and overlays are in `docs/broadcast-research.md`.

### A4 poster composition

- **Backlit light.** A bright source sits behind the cup's bowl and is radially blurred outward (volumetric light scattering as a post-process), so the rays grow out from behind the cup and the cup's own silhouette casts the shafts. Blue to the left, gold to the right, warm white straight up. Rendered offline at 300 dpi, not drawn in CSS.
- **The cup** stands on a liquid floor: a mirrored, turbulence-displaced reflection at 0.3 opacity. On screen the light grows out from the cup on load; print gets the final frame.
- **Light tubes** at the left (CT blue) and right (T gold) edges: a hot core, a coloured falloff into the page, uneven output along the length.
- **A ghost 26** behind everything at about 6% ink.
- **Reduced copy, nothing else:** the name (EN plus 国际学校CS2锦标赛) top left; 百炼 | 成徽 split by the cup (landscape) or set vertically either side of it (portrait); "Earn your crest." bottom left in gold; the date alone bottom right; one fine-print Valve disclaimer. No labels above the date, no corner brackets, no glass.

## Do's and Don'ts

### Do:

- **Do** keep the 70/20/10 ratio: Arena Black field, Legacy Blue depth, Cup Gold at about 10%.
- **Do** put CT blue on the left or first and T gold on the right or second, and back colour with position, monogram and tag.
- **Do** show loss by emptiness: hollow bars, secondary ink, legible names.
- **Do** keep light behind reading ink; smoke may cover artwork, never reading text.
- **Do** set page captions in sentence-case Archivo at 13px; keep tracked caps for the HUD, overlays and posters.
- **Do** run every motion on `cubic-bezier(.16,1,.3,1)` and give reduced motion a complete static frame.
- **Do** use the kit's lineup artwork for every logo placement (the inlined symbols, `--logo`, `logo=`, the AE precomp).
- **Do** label everything concept and invent every team, school, player, map and result.

### Don't:

- **Don't** add a sixth hue, red or green in the HUD, gradient text, or a drop shadow.
- **Don't** round anything except glass (14px).
- **Don't** place a kicker or eyebrow above a heading, or write "N things, one thing" headlines in either language.
- **Don't** centre plate headings over equal grids; headings are left-set.
- **Don't** write plate headings as slogans or end them with a full stop; a heading names its plate.
- **Don't** put ghost words or numerals behind content, scroll-fired ornaments, decorative glass cards or a page-wide noise layer on the page.
- **Don't** use Valve or other third-party IP: no game logos, weapons, skins, agents or map art.
- **Don't** set the mark or logotype in a font, or ship it with text, `font-family` or `currentColor`.
