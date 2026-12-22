# Portfolio calm-bento redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the React portfolio's UI as the approved "calm bento" design, bilingual (EN/HE RTL), flawless on phones.

**Architecture:** Keep the existing component split (App = nav + hero, About, Work, Contact) and the `useLanguage()` i18n context. Replace the CSS with one token-based stylesheet per component; all copy moves into `translations.js`. Project data stays in `Work.jsx` (`projectsMeta`), matched by index to translated text.

**Tech Stack:** React 19, Vite 8, plain CSS, ESLint. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-22-portfolio-bento-redesign-design.md`

## Global Constraints
- Colors: bg #0e0e0e, tile #161616, line #2a2a2a, ink #f0ece4, muted #9a978f, lime #c8f542, ember #ff6b35, teal #2d8a78.
- Fonts: `--serif: 'Instrument Serif', 'Noto Serif Hebrew', Georgia, serif`; `--sans: 'Syne', 'Noto Sans Hebrew', sans-serif`.
- `translations.en` and `translations.he` must have identical shape.
- Use logical CSS properties (`margin-inline-*`, `inset-inline-*`, `padding-inline`) so RTL mirrors without overrides.
- Tap targets ≥ 44px; text ≥ 13px; no horizontal scroll at 360px; all content visible without scrolling triggers; `prefers-reduced-motion` disables motion; pointer spotlight only under `(hover: hover) and (pointer: fine)`.
- No new npm dependencies. Do not commit unless the owner asks.

## Review Focus
1. Hebrew on a 360px phone: nav fits on one row, hero name doesn't overflow, buttons wrap cleanly — verify RTL at 360 and 390.
2. Long Hebrew strings in project cards (two buttons + "no live demo" note) must wrap, not overflow — verify `.acts` wraps at ≤640px.
3. iOS Safari: `backdrop-filter` needs `-webkit-` prefix; `100vh` jumps — use `min-height` with `svh`/no vh on phones.
4. Switching language after load keeps the active nav highlight and doesn't reset scroll.
5. Images: screenshots must have explicit `width`/`height` to avoid layout shift on slow mobile networks, `loading="lazy"` except above the fold.

(No test framework exists and adding one is out of scope; each task verifies with `npm run lint`, `npm run build`, and a Playwright check at 1440 / 768 / 390 / 360 in EN and HE: no console errors, `scrollWidth === innerWidth`, targets ≥ 44px.)

---

### Task 1: Global tokens, nav, hero (App.jsx + App.css)

**Files:** Modify `src/App.jsx`, `src/App.css`, `src/i18n/translations.js`

**Interfaces:**
- Produces: CSS vars above plus `--r: 22px`, `--gap: 18px`; classes `.wrap` (max 1240px, inline padding `max(4vw,16px)`), `.grid` (3 cols → 2 ≤960 → 1 ≤640), `.tile` (+ `::before` spotlight border via `--x/--y`), `.btn .btn-p .btn-g`, `.label`, `.band`, `.head`. Hook `useSpotlight()` in App.jsx attaches pointermove on `.fx` grids (fine pointers only). `useActiveSection(ids: string[]) -> string`.
- Translations added: `nav.projects`, `hero.{role, intro, seeProjects, getInTouch, availTitle, availSub, location, relocation, stackLabel}`.

- [ ] Remove `useCursor`, cursor markup/CSS, global `a:hover{transform:scale(1.2)}`.
- [ ] Nav: logo, pill links (active via `useActiveSection(['work','about','contact'])`), EN/עב buttons (min-height 44px). ≤640px: hide About/Contact links.
- [ ] Hero: intro tile (static radial-gradient glow, no blur/animation), availability tile with live `Asia/Jerusalem` clock (HH:MM, updates every 15s, cleared on unmount), skills chips tile.
- [ ] Verify: lint + build pass; Playwright EN/HE at 390 & 360 shows no overflow.

### Task 2: Projects section (Work.jsx + Work.css)

**Files:** Modify `src/Work.jsx`, `src/Work.css`, `src/i18n/translations.js`; uses `public/projects/{fullstack-todo,react-todo,zit-web}.jpg`

**Interfaces:**
- `projectsMeta[i]`: `{ id, tags: string[], live?: string, gh: string, img?: string, host?: string, hw?: 'one'|'two', wide?: boolean }`, order: fullstack-todo (wide), react-todo, zit-web, iot (hw one), esp (hw two).
- Translations: `work.{label, heading, sub, liveSite, github, noLive}`, `work.projects[i].{title, desc}` (5 items).

- [ ] Card: browser-frame screenshot (`width=1280 height=800`, lazy) or CSS board drawing; title, desc, tags, actions: Live site (lime, `target=_blank rel=noopener`) + GitHub (icon SVG) or "no live demo" note.
- [ ] At ≥961px card 2's shot flexes to fill row height; ≤640 actions wrap.
- [ ] Verify: all 5 GitHub + 3 live hrefs correct; images load; no overflow EN/HE at 360.

### Task 3: About, Contact, footer (About.jsx/.css, Contact.jsx/.css, App.jsx)

**Files:** Modify `src/About.jsx`, `src/About.css`, `src/Contact.jsx`, `src/Contact.css`, `src/App.jsx`, `src/i18n/translations.js`

- Translations: `about.{label, story, more, offLabel, off}`, `contact.{heading, sub, emailMe, github, linkedin, resume, email}`, `footer.{copyright, source}`.
- [ ] About: story tile (span 2) + enduro "off the clock" tile; ≤960 off tile spans 2; ≤640 single column.
- [ ] Contact: lime banner; Email → `mailto:${t.contact.email}`; Resume → `/resume.pdf`; GitHub/LinkedIn existing URLs.
- [ ] Footer: copyright + "Source on GitHub ↗".
- [ ] Verify: lint + build; full Playwright matrix (1440/768/390/360 × EN/HE); final independent review on phones.
