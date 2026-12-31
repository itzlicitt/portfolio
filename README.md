# itzlicitt.dev — portfolio

The personal portfolio for **itzlicitt**: independent developer, solo builder, open-source enthusiast.  
Theme: *Quiet Frequency / Violet Signal* — near-black aubergine, deep violet ambient light, oversized display type with serif italic accents, one interactive signal field and a warm paper/cobalt interlude for StorOS.

Built as a static site with **Astro**, **TypeScript** and hand-written CSS. No UI framework, no CSS framework, no animation library.

## Pages

| Route            | What it is                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `/`              | Single-narrative home: hero, selected work (SONORA, StorOS), about, toolkit, lab, contact.   |
| `/work/sonora/`  | SONORA case study — early prototype, what exists, what is still being built, notes.          |
| `/work/storos/`  | StorOS case study — features, data model, clinic-diary related workflow, notes.               |
| `/404.html`      | Custom not-found page.                                                                        |

## Stack

- **Framework:** Astro 7 (static output, `trailingSlash: 'always'`), TypeScript strict.
- **Styling:** hand-authored CSS design system (`src/styles/base.css`, `home.css`, `pages.css`), custom properties for tokens.
- **Interaction:** small vanilla TypeScript modules (`src/scripts/`) — no runtime dependencies in the browser.
- **Fonts:** self-hosted in `public/fonts/` — Space Grotesk, Manrope, Instrument Serif, JetBrains Mono (all SIL Open Font License).
- **Imagery:** inline SVG/CSS artwork, plus the real StorOS app icon (`public/images/storos-icon.webp`). No stock photos, no fake screenshots.
- **Testing (dev only):** `playwright-core` driving system Chromium and `@axe-core/playwright`.

## Getting started

```bash
pnpm install
pnpm dev          # local dev server
pnpm check        # astro check (TypeScript + Astro diagnostics)
pnpm build        # astro check + static build into dist/
pnpm preview      # serve dist/ locally
```

Node 22+ is recommended (built and tested on Node 26). The build output in `dist/` is fully static and can be served from any static host or CDN.

### Optional contact email

The site deliberately ships **without** a contact form and **without** an email address by default. To show an email card in the contact section and an Email link in the footer, set a real address at build time:

```bash
# .env  (or your host's build environment)
PUBLIC_CONTACT_EMAIL=you@example.com
```

- Only a syntactically valid address is rendered.
- It is read at build time (`import.meta.env.PUBLIC_CONTACT_EMAIL`) and baked into the static HTML.
- `.env.example` documents the variable; `.env` is git-ignored.
- With no value set, the contact section shows only the four social profiles.

## Tests

`tests/smoke.mjs` runs 75 browser checks against a built preview:

```bash
pnpm build
pnpm preview --port 4321 &          # or any static server serving dist/
pnpm test                            # BASE_URL defaults to http://localhost:4321
```

Override `BASE_URL` and `CHROMIUM_PATH` if needed (`/usr/bin/chromium` is used by default). The suite covers:

- titles, descriptions, canonicals, OG images, single `h1`, no console/page errors on every route;
- horizontal overflow at 1440 / 1024 / 768 / 390 / 360 px;
- every internal link resolves, external new-tab links use `rel="noopener"`;
- nav scroll, scroll-spy `aria-current`, stack tabs (click + arrow keys), scroll reveals, painted 2D signal canvas;
- page veil transition home → SONORA, and detail page → `/#work` navigation;
- mobile menu dialog: open, focus containment, Escape, link closes + scrolls;
- custom cursor, contextual label, magnetic button offsets, aura, ripple, card tilt;
- reduced-motion behaviour and a no-JavaScript pass (content readable, no hidden reveals, no blocking preloader);
- dark/light header handoff on the StorOS paper hero;
- axe-core scans (WCAG 2.1 A/AA + best practices) on `/`, both case studies and `/404.html`;
- no `mailto:`/email CTA when `PUBLIC_CONTACT_EMAIL` is unset.

The email CTA with `PUBLIC_CONTACT_EMAIL` set was verified separately with a second build (`mailto:` link and footer link appear; the copy changes to “No forms, no autoresponders — just a real inbox.”).

## Interaction & motion

All motion is progressive enhancement layered on readable static HTML:

- **Signal field** (`signal-field.ts`): a single 2D canvas of drifting particles that link to the pointer and respond with a swirl; it pauses when the tab is hidden, throttles on coarse pointers, drops to a static star field for `prefers-reduced-motion` or `Save-Data`, and lowers particle counts on small screens.
- **Custom cursor + ambient aura** (`interactions.ts`): only on fine-pointer devices; ring follows with easing, grows on interactive targets, shows contextual labels (`data-cursor`).
- **Magnetic buttons, ripple, tilt + spotlight**: transform-only effects for pointers; all disabled for touch/reduced motion.
- **Signal Dial hero**: layered SVG (tick ring, orbiting arcs, animated waveform bars) reacting to pointer position with 3D tilt and an on-click pulse.
- **Reveals**: IntersectionObserver adds `.is-visible` to `[data-reveal]` items, staggered inside `[data-reveal-group]`. Without JS or with reduced motion, nothing is hidden.
- **Stack explorer**: WAI-ARIA tabs with automatic activation and Arrow/Home/End keys.
- **Page transitions**: a violet veil slides over internal page changes; skipped for hash links, modifier clicks, new tabs and reduced motion.
- **Preloader**: only on the first visit in a session (CSS animation, auto-dismisses even if JS fails).
- **Ambient layers**: CSS-animated glows, grain, ticker, cursor aura — all GPU-friendly transforms/opacity.

`prefers-reduced-motion: reduce` collapses all animation/transition durations, hides the custom cursor and preloader, shows all reveals immediately and disables magnetic/tilt effects.

### No-JavaScript behaviour

- Content, navigation and links all work.
- `[data-reveal]` items are never hidden because the reveal class is only applied by JS.
- The first stack panel is visible; other panels stay hidden until JS activates the tabs (tabs are real buttons).
- The preloader only displays once the `js` class is present, and animates itself away regardless.

## Accessibility notes

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, logical heading order.
- Skip link, visible focus rings (tokens adapt to the paper theme), `aria-current` on active section, modal mobile menu via native `<dialog>` (focus trap + Escape built in, focus restored to trigger).
- Decorative artwork is `aria-hidden`; the concept-artwork disclaimer is also written as page text.
- The concept artwork/illustration panels carry visible “Concept artwork — not a screenshot” labels.
- Colour contrast was checked by axe on every route; if you change tokens, re-run `pnpm test`.

## Content honesty

Everything on the site is limited to facts supplied for the project:

- **SONORA** is actively developed in `SONORA-native` with C++20, Qt 6 / Qt Quick / QML, CMake, Ninja and GStreamer `playbin3`. It is presented as an **early prototype**: local file selection, format filters (MP3, FLAC, WAV, OGG, Opus, M4A), GStreamer integration and a basic playback UI exist; reliable playback and the wider player are unfinished. Earlier Kotlin/Compose experiments are described as a separate architecture.
- **StorOS** is presented as built with Flutter, Dart, SQLite and `sqflite_common_ffi`, with the listed features and five tables. Its Microsoft Store appearance is mentioned without a link. The clinic/patient-diary workflow is shown as a **related, separate workflow**, not as StorOS features.
- **Experiments** (Spotube UI exploration, GENESIS, Linux setup) are labelled as exploration/concept/ongoing, with no ownership or completion claims.
- **No unverified links:** there is no email, repository, download or store URL for SONORA/StorOS in the site. Only the four confirmed profiles and GitHub are linked. Add links deliberately when they are public and verified.
- **Artwork:** SONORA and StorOS visuals are hand-built concept artwork, not screenshots. The only real asset is the StorOS icon.
- No invented metrics, testimonials, dates, clients or credentials.

## Project structure

```text
├── astro.config.mjs
├── public/
│   ├── fonts/                  # 4 self-hosted woff2 files
│   ├── images/storos-icon.webp # real StorOS icon
│   ├── og/                     # 1200×630 Open Graph images
│   ├── favicon.svg, apple-touch-icon.png, site.webmanifest
│   └── robots.txt, sitemap.xml
├── src/
│   ├── components/             # Header, Footer, Hero, SignalDial, ProjectArt, Work, About, Stack, Lab, Contact, DetailHero, ProjectNav, BackgroundFX, Icon, Logo
│   ├── data/                   # site.ts (identity, socials, nav, contact email), content.ts (projects, toolkit, experiments, principles)
│   ├── layouts/BaseLayout.astro# meta, OG/Twitter, JSON-LD (Person + WebSite), fonts preload
│   ├── lib/links.ts
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   └── work/{sonora,storos}/index.astro
│   ├── scripts/                # main.ts, interactions.ts, signal-field.ts
│   └── styles/                 # base.css, home.css, pages.css
├── tests/smoke.mjs
├── .env.example
└── README.md
```

## Editing content

- **Socials, nav, contact email, default meta:** `src/data/site.ts`.
- **Projects, toolkit groups, hardware, environment, experiments, principles:** `src/data/content.ts`.
- **Design tokens (colours, fonts, spacing, easing):** `:root` in `src/styles/base.css`.
- **OG images:** static PNGs in `public/og/` (1200×630) referenced from the pages.

## Deployment notes

- Publish `dist/` to any static host; HTTPS, clean URLs and directory index (`index.html`) serving are assumed.
- `404.html` at the site root is picked up by Netlify, Cloudflare Pages, Vercel and most static hosts. GitHub Pages works too, though unknown paths will redirect to `404.html`.
- Pages are pre-rendered, so there is no server runtime; the only build-time input is `PUBLIC_CONTACT_EMAIL`.
- All third-party URLs are limited to the confirmed GitHub / Instagram / Twitch / YouTube profiles and open in a new tab with `rel="me noopener noreferrer"`.

## Credits

- Typefaces: Space Grotesk (Florian Karsten), Manrope (Mikhail Sharanda), Instrument Serif (Instrument), JetBrains Mono (JetBrains) — SIL Open Font License 1.1.
- StorOS application icon: from the StorOS project.
- Everything else — design, code, copy, artwork — built for this site.
