# Portfolio redesign: calm bento — design

**Status:** approved by owner on 2026-12-22 ("go ahead with this design and build it"), based on the reviewed mockup `bento-calm-v6.html`.

## Intent
Make the portfolio look current and make it easy for recruiters to scan. The owner liked a bento "dashboard" style, but the first version was too crowded and it was unclear how to open a project or its GitHub. Keep the existing brand colors and fonts.

## Goals
- First screen shows only 3 tiles: intro (name, one line, 2 buttons), availability (with location and live Israel time), and skills.
- Projects, About and Contact each get their own section with a clear heading.
- Every project card shows a screenshot of the inside of the app, plus explicit buttons: **Live site ↗** (lime) and **GitHub** (with the GitHub icon). Hardware projects get a drawn board graphic, a GitHub button, and "Hardware project, no live demo".
- Works flawlessly on phones (360–430px): no sideways scroll, ≥44px tap targets, readable text (≥13px), nothing hidden until scroll.
- English and Hebrew (RTL) both work, including on phones.

## Non-goals
- No new dependencies, no framework or styling-library change (stay on React + Vite + plain CSS).
- No change to the server-wake ping, Google tag, favicon or the language system's mechanics.

## Anti-goals
- Crowding the first screen again; made-up stats/activity; all-caps tracked labels; 01/02 numbering; animating blurred layers (stalls phones).

## Constraints
- Colors: bg #0e0e0e, tile #161616, line #2a2a2a, ink #f0ece4, muted #9a978f, lime #c8f542, ember #ff6b35, teal #2d8a78.
- Fonts: Instrument Serif (display, italic) + Syne (UI), Noto Hebrew fallbacks kept.
- All copy lives in `src/i18n/translations.js`; `en` and `he` stay structurally identical.

## Approaches considered
- **A. Editorial / kinetic** — big type, marquees, hover previews. Strong personality; works best with lots of imagery.
- **B. Bento dashboard** — tiles of varied size; fast to scan. **Picked**, then simplified ("calm bento") after owner feedback that v1 was crowded and project links were unclear.
- **C. Sticky split sidebar** — clean and proven, least distinctive.

## Design (as decided)
- Sticky blurred nav: logo, pill links (Projects / About / Contact; active section highlighted), EN/עב switch. On phones only the logo, "Projects" and the language switch remain.
- Hero: 3-column grid (2/1 split): intro tile with static brand glow (no blur animation), availability tile, skills tile. Collapses to 2 columns ≤960px and 1 column ≤640px.
- Projects: wide featured card (Full-Stack To-Do) + React To-Do in row 1; Zit Web, IoT, ESP in row 2. Screenshots in a small browser frame showing the site URL.
- About: story tile (span 2) + "Off the clock" enduro tile.
- Contact: full-width lime banner with Email, GitHub, LinkedIn, Resume.
- Footer: copyright + "Source on GitHub".
- Lime spotlight border follows the pointer on devices with a fine pointer only; all motion off under `prefers-reduced-motion`.
- Removed: unused custom-cursor code, global `a:hover { scale(1.2) }`.

## Screenshots
Captured from the live apps into `public/projects/` (1280×800 JPEG). The to-do apps' login/registration currently fail on the server (400/500), so the inside views were captured by loading the real deployed front ends with sample task data supplied to the browser; no data was written to the owner's server.

## Left to the builder
Component split, exact CSS organisation, Hebrew wording of new strings (keep natural Hebrew, mirror layout with logical CSS properties).
