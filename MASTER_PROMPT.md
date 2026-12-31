# Master Implementation Prompt — `itzlicitt.dev`

**For:** an AI coding agent working in the empty portfolio workspace.  
**From:** itzlicitt.  
**Central philosophy (never dilute it):** **itzlicitt — Independent by choice. Building by curiosity.**

> **How to use this prompt:** Treat this document as the product brief, creative direction, content source, technical specification, and definition of done. Build the real website to this standard. Where a fact is not in this document, do not invent it. Where an input is missing (especially the contact email and form endpoint), ask the owner before shipping a non-working contact section.

---

## 0. Role, Mission, and Operating Rules

### 0.1 Your role

Act as a senior product designer, creative director, frontend architect, and accessibility-minded engineer in one. You are building a bespoke personal portfolio for **itzlicitt**, an independent developer and solo builder. The result must look and feel like a carefully art-directed product, not a themed template, a component-library demo, or an "AI-generated portfolio."

### 0.2 The mission

Build a fast, accessible, dark-first portfolio that:

1. Makes itzlicitt's identity unmistakable in the first five seconds: independent developer, solo builder, curious technologist, practical maker.
2. Proves capability through **SONORA** and **StorOS**, presented honestly and beautifully.
3. Makes it easy and comfortable for a potential client or collaborator to start a conversation.
4. Sends interested visitors to the real GitHub and social profiles.
5. Feels memorable because of its art direction, writing, and point of view, not because of animation volume or visual effects.

### 0.3 Non-negotiable prime directives

- **Authenticity over augmentation.** Use only the confirmed facts in this document. Do not invent clients, testimonials, statistics, followers, GitHub activity, years of experience, job history, awards, pricing, availability windows, locations, personal details, project metrics, release dates, download counts, user numbers, revenue, or credentials.
- **No fake functionality.** Every form, link, and control must perform a real action. Never create a form that pretends to submit, a "live" indicator that is not live, a button that goes nowhere, or a project link that does not resolve.
- **No fake screenshots.** No real product screenshots were supplied. Use the coded concept artwork specified here and label it as concept artwork. Never build a realistic fake dashboard and present it as a screenshot of StorOS or SONORA.
- **Bespoke design over assembled components.** No generic card grids, gradient hero blobs, pill clouds, bento boxes, timeline clichés, fake terminal windows, or decorative code rain.
- **Conversion without desperation.** The site should read as a confident independent builder's studio, not a sales funnel. Clear calls to action, no pop-ups, no exit-intent tricks, no urgency timers, no cookie banner unless a real tracking tool requires one (it will not by default).
- **Accessibility and performance are design constraints, not cleanup tasks.** Meet every requirement in Sections 8 and 10.
- **Content integrity beats extra content.** If a section feels thin, improve composition and writing; do not fill it with invented material.

### 0.4 Inputs to request from the owner before building contact and links

Ask the owner once, concisely, at the start. Continue all non-blocked work if answers are pending.

| Input | Needed for | If not supplied |
|---|---|---|
| **Contact email address** | `mailto:` link, copy-email action, form fallback | **Launch blocker.** Do not invent an email. Ask before finalizing the contact section. |
| **Form delivery endpoint** (e.g., Formspree form endpoint, or preferred provider) | Working inquiry form | Build the email-only contact variant (no form). A `mailto:` contact is functional and acceptable; a dead form is not. |
| **Verified external project URLs** — SONORA repo/demo (if public), StorOS Microsoft Store listing, StorOS/SONORA GitHub repos (only if they exist) | Project link buttons | Omit those buttons. The project detail pages and concept artwork still stand on their own. Never guess URLs. |
| **Real product screenshots or recordings** (optional) | Replacing/augmenting concept artwork | Use the coded concept artwork in this brief and label it honestly. |
| **Analytics preference** (optional) | Privacy-friendly analytics, if desired | Ship with no analytics and no third-party scripts. |

Also request only if the owner raises them: preferred contact-form provider, extra project links, an existing logo. Do not ask for information already in this document.

If, at handoff, no contact email exists, leave the contact section visibly unfinished only in the sense that it is clearly documented as a launch blocker; do not show a broken button. Report it prominently.

### 0.5 Working process

1. **Confirm inputs** (Section 0.4) without stalling independent work.
2. **Plan briefly**: stack, file structure, component boundaries, risks.
3. **Scaffold** the static Astro project and design tokens.
4. **Build the home page top to bottom**, then the two project pages, 404, metadata, assets.
5. **Add interactions last**, progressively enhanced, then verify reduced-motion and keyboard behavior.
6. **Test and fix** across the viewports, browsers, and quality gates in Section 13.
7. **Report** exactly what is complete, what was measured, and what remains blocked or unverified (Section 15).

Do not stop at "scaffold complete." Deliver the fully implemented, polished site.

---

## 1. Source of Truth

Everything in this section is confirmed by the owner. Nothing outside it may be treated as a fact about him or his work.

### 1.1 Identity

- **Handle / brand:** `itzlicitt` (always lowercase in the wordmark and prose; never `Itzlicitt`, `ItzLicitt`, or `Itz Licitt`).
- **Identity:** independent developer, solo builder, technology enthusiast, curious problem solver, builder of practical software and experiments.
- **Approach:** prefers working independently over relying on a large team; learns by building; experiments across languages and domains; interested in open source and the developer ecosystem.
- **Not this:** a corporate software engineer, an imaginary senior developer, an agency, or a finished commercial studio.
- **Domain:** `https://itzlicitt.dev` (canonical, no `www`).
- **Personal motto (use verbatim):** “Jack of all trades, master of none, but still better than master of one.”
- **Central brand line:** `Independent by choice. Building by curiosity.`

### 1.2 Official links (exact URLs — do not "correct" them)

| Platform | Label | URL |
|---|---|---|
| GitHub | GitHub | `https://github.com/itzlicitt` |
| Instagram | Instagram | `https://instagram.com/itzlicitt` |
| Twitch | Twitch | `https://twitch.tv/itzlicitt` |
| YouTube | YouTube | `https://youtube.com/@itslicitt` |
| Website | itzlicitt.dev | `https://itzlicitt.dev` |

Note: the YouTube handle is **`@itslicitt`** (no `z`), as provided. Keep the URL exactly as written. Do not display handles or follower counts anywhere unless a handle is explicitly listed above; platform names as link labels are sufficient.

### 1.3 Confirmed projects

#### SONORA — flagship, in development

- **Name:** `SONORA` (all caps).
- **Concept:** “The audiophile experience by itzlicitt.”
- **Tagline (use verbatim):** “Hear every bit. Own every detail.”
- **What it is:** a music-player project focused on a polished, high-quality listening experience. An evolving project — **present it as in development, never as a finished commercial product.**
- **Vision and areas of exploration (not a confirmed shipped-feature list):**
  - High-fidelity audio playback
  - A modern music-player interface
  - Music discovery
  - Playlist management
  - Playback controls
  - Audio visualizations
  - A detailed listening experience
  - Local music playback
  - Exploration of music-service integrations and APIs
- **Technical exploration:** native desktop development; C++, Qt; GStreamer; Kotlin-based development.
- **Visual direction:** premium, modern, immersive, music-oriented; deep black-violet with a signal/frequency motif.
- **Truth guardrails:** Do not say lossless, bit-perfect, hi-res, gapless, "available now," "release date," "streaming integrations included," or that every vision item is implemented. Frame the feature list as **direction / what it is aiming for**, except where clearly labeled "exploring."

#### StorOS — flagship, practical application

- **Name:** `StorOS` (exact capitalization).
- **What it is:** a business-management and patient-operations application built with Flutter and Dart, intended for everyday business operations and record management.
- **Confirmed features / areas:**
  - Customer management
  - Product management
  - Sales management
  - Payment tracking
  - Sales history
  - Business overview
  - Custom business entries
  - Persistent application settings
  - Theme customization
  - Cross-platform interface design (desktop, tablet, mobile considerations)
- **Data:** SQLite-based local data storage.
- **Marketplace fact:** it has appeared on the **Microsoft Store**. Do not link to a store listing unless the owner supplies the exact URL.
- **Truth guardrails:** No user counts, revenue, ratings, download numbers, "trusted by," compliance certifications (HIPAA, GDPR, etc.), encryption claims, cloud sync claims, invoicing features, barcode scanning, or invented modules. Do not add details about patient data beyond the supplied phrase "patient-operations."

#### Experiments — ongoing explorations, not named products

- Linux customization and dotfiles; Hyprland configurations.
- Desktop application development.
- Music-player architecture; audio pipelines (GStreamer).
- Open-source projects and the developer ecosystem.
- UI/UX redesigns.
- Developer productivity tools.
- AI-assisted development workflows.
- Experimental software ideas.
- **Truth guardrails:** These are explorations, not production products. Do not invent project names, repositories, screenshots, or links for them. Present them as a compact "workbench" of interests.

### 1.4 Confirmed tools and environment

- **OS:** Arch Linux (primary).
- **Desktop:** Hyprland on Wayland.
- **Shell:** Zsh.
- **Terminal:** Kitty.
- **Editor:** Neovim.
- **Version control:** Git and GitHub.
- **Linux tooling**, terminal-first workflow, enjoyment of customization and configuration.
- **Languages:** Dart, Kotlin, C++.
- **Frameworks / UI:** Flutter, Jetpack Compose, Qt.
- **Audio / media:** GStreamer. **Data:** SQLite. **Build:** Gradle, CMake.

Do not add skill percentages, ratings ("expert," "advanced"), proficiency bars, years of use, or languages/frameworks not listed (e.g., TypeScript/React are valid tools for building this website, but they are not part of itzlicitt's stated personal toolkit and must not appear in the skills section).

### 1.5 Hard "do not invent" list

Never add any of the following, even as placeholders in production:

- Email addresses, phone numbers, addresses, time zones, ages, legal names, pronouns, photos of a person, résumé/CV downloads.
- Client names, logos, testimonials, quotes, project counts ("50+ projects"), satisfaction rates, revenue, user counts, GitHub stars/followers/commits, coding hours, years of experience, "senior" or "expert" labels.
- Availability windows ("2 slots open for Q1"), response-time guarantees, pricing, packages, booking links, Calendars, Discord servers.
- Awards, certificates, degrees, job titles at companies, employment history.
- Claims that either project is open source, licensed, funded, or actively maintained on a schedule, unless the owner separately confirms it.
- Fake terminal output, fake commit logs, fake system monitors, fake analytics counters, fake "live" statuses.

When a link URL is unknown, omit the link rather than using `#`, `javascript:void(0)`, `example.com`, or an invented URL.

---

## 2. Creative Direction & Visual System

### 2.1 Concept: “Quiet Frequency”

The site is designed like a late-night independent studio: **near-black aubergine, deep violet light, oversized editorial typography, precise hairline structure, and one living signal.**

The name “Quiet Frequency” is the internal name for the art direction, not copy to display on the site. The idea connects the brand's worlds without turning the page into a gimmick:

- **Music / SONORA:** a waveform rendered as fine filaments of light.
- **Code / bits:** evenly spaced vertical lines like a barcode made of light.
- **Independent craft:** restraint. One strong idea, executed precisely, rather than a pile of effects.

The page should feel **composed, warm, nocturnal, sharp, and human**. Premium comes from typography, spacing, rhythm, and confidence. Deep violet is a light source and an accent, not wallpaper. Most of the page is quiet black; the violet appears where it means something.

**The one deliberate contrast:** SONORA lives in the dark. StorOS breaks the page open with a full-width **warm paper band** (soft lavender-white) that reads like a clean work ledger: practical, ordered, daylight. This single light interlude gives the page rhythm, differentiates the two flagship projects, and reflects StorOS's practical domain and theme customization. The rest of the site stays dark; do not add more light sections.

### 2.2 Signature devices (use consistently, sparingly)

1. **The signal field** — an interactive canvas of fine vertical violet filaments in the hero (details in Section 6). It is the only animated background on the site.
2. **The violet square / dot** — the brand's punctuation motif. It appears as the trailing dot in the wordmark, the dot over the `i` in the favicon, a tiny square before mono eyebrow labels, and the violet period in the hero headline. Never scatter it randomly.
3. **Hairline rules with tick marks** — section boundaries can carry a thin 1px line with a few small tick marks like a ruler or audio timeline. One or two ticks, not a full measurement chart everywhere.
4. **Editorial typography contrast** — bold/medium grotesk display against italic serif phrases and small uppercase mono metadata. This contrast is the site's visual signature, not gradient text.
5. **Numbered mono eyebrows** — `01 / SELECTED WORK`, `02 / ABOUT`, `03 / TOOLKIT`, `04 / THE WORKBENCH`, `05 / CONTACT`. At mobile sizes the eyebrow may stack or shorten to `01 / WORK`. Use small violet square + mono uppercase text with generous letter spacing.

### 2.3 Brand mark and favicon

- **Primary wordmark:** lowercase `itzlicitt` set in Bricolage Grotesque 600, tight tracking. Append a small violet square (about 0.14em, aligned on the baseline) that reads as a period / terminal cursor: visually `itzlicitt.` It is one tasteful nod to the terminal, not a fake command prompt.
- **Header wordmark:** height approximately 26–28px; links to home; `aria-label="itzlicitt — home"`. On the home page, an in-page link to top is fine; from project pages, link to `/`.
- **Standalone mark / favicon:** a compact dark rounded-square tile (`#0B0910`, subtle 1px inner border) containing a lowercase ivory `i` whose dot is a violet square. Provide `favicon.svg` plus PNG fallback `favicon-32x32.png` and `apple-touch-icon.png` (180×180, opaque dark background). Do not use an emoji, gradient orb, monogram initials, or code brackets.
- **No separate image logo** is needed; the wordmark is HTML/CSS/SVG so it stays crisp and accessible.

### 2.4 Color system

All colors are defined once as CSS custom properties in `src/styles/tokens.css`. Components consume tokens, never raw hex values (artwork files may use documented local tokens). Verify contrast with a contrast checker after choosing final values.

#### Dark surfaces and text

| Token | Value | Role |
|---|---|---|
| `--color-void` | `#07060A` | Deepest background, footer, hero base |
| `--color-bg` | `#0B0910` | Primary page background, header when scrolled |
| `--color-surface` | `#120E1A` | Raised bands, form panel, environment panel |
| `--color-surface-2` | `#1A1326` | Subtle hover / inset |
| `--color-plum` | `#1E0F33` | Decorative deep-purple ground for artwork and gradients only |
| `--color-violet` | `#8B5CF6` | Decorative light, canvas filaments, non-text accents |
| `--color-violet-deep` | `#6F46F5` | Filled accent surfaces with white text only (5.4:1 with white; 3.65:1 on dark, so never use it for text on dark) |
| `--color-violet-text` | `#A98BFF` | Links, active states, accent text on dark (7.4:1 on `--color-bg`) |
| `--color-violet-soft` | `#CBB6FF` | Bright accent, hover fills, italic hero word, focus ring on dark (11:1 on `--color-bg`) |
| `--color-violet-pale` | `#E4D8FF` | Rare highlight on dark artwork |
| `--color-text` | `#F5F1FA` | Primary text on dark (17.8:1 on `--color-bg`) |
| `--color-text-muted` | `#AFA4C0` | Secondary body, captions on dark (8.4:1) |
| `--color-text-subtle` | `#8F83A3` | Tertiary metadata only (5.6:1); never use for long body copy |
| `--color-line` | `rgba(245, 241, 250, 0.10)` | Hairline dividers, default borders |
| `--color-line-strong` | `rgba(245, 241, 250, 0.20)` | Hover borders, input outlines, stronger dividers |
| `--color-scrim` | `rgba(7, 6, 10, 0.86)` | Header backdrop when scrolled (near-solid; no glass blur required) |

#### Paper interlude (StorOS only)

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `#EFEAF6` | Full-width StorOS band background |
| `--color-paper-raised` | `#F7F4FB` | Artwork plate, inset panels |
| `--color-paper-ink` | `#16101F` | Primary text on paper (15.7:1) |
| `--color-paper-muted` | `#5E546B` | Secondary text on paper (6.0:1) |
| `--color-paper-line` | `rgba(22, 16, 31, 0.14)` | Hairlines and input borders on paper |
| `--color-paper-accent` | `#5B2FC9` | Links, focus ring, accents on paper (6.6:1) |
| `--color-paper-accent-strong` | `#4320A8` | Hover accent on paper |

The paper band must remap semantic text/line/action tokens locally (e.g., a `.theme-paper` scope) so the same Button and TagList components work on both grounds without one-off overrides.

#### Actions, semantic, and state colors

- **Primary button (dark sections):** background `#F5F1FA`, text `#0B0910`; hover/focus-visible background `#CBB6FF`, text `#0B0910`. This crisp light-on-dark action is more distinctive than a default purple button.
- **Primary button (paper band):** background `#16101F`, text `#F5F1FA`; hover background `#4320A8`, text `#FFFFFF`.
- **Secondary button (dark):** transparent, 1px `--color-line-strong`, text `--color-text`; hover border `--color-violet-text`, background `rgba(169, 139, 255, 0.08)`.
- **Secondary button (paper):** transparent, 1px `--color-paper-line`, text `--color-paper-ink`; hover border `--color-paper-accent`, background `rgba(91, 47, 201, 0.06)`.
- **Focus ring:** 2px solid `#A98BFF` on dark; 2px solid `#4320A8` on paper; 2px offset; never remove outlines without a visible replacement. Ensure the ring is visible against adjacent surfaces and inside the paper band.
- **Success text/dot (dark):** `#8CE3B5`. **Error text (dark):** `#FFB3C0`; error border `#FF8FA3`. Verify ≥ 4.5:1 on the surfaces where they appear. Do not rely on color alone; pair with icons/text.
- **Text on violet fills:** only use white on `#6F46F5` or darker; never put white on `#8B5CF6` for normal-sized text.

#### Gradient and glow rules

- Gradients are allowed only as **atmospheric light pools** (a single soft radial glow in the hero, faint violet light behind SONORA artwork, a subtle warm haze near the contact section) and inside project artwork.
- No gradient text. No gradient buttons. No rainbow/multi-hue gradients. No glowing borders around every card. No heavy box-shadows; depth comes from value shifts, hairlines, and light pools. Do not use glassmorphism (`backdrop-filter`) for cards or panels. The header may use a near-opaque background without blur.

### 2.5 Typography

Self-host fonts. Use Fontsource variable packages (or self-hosted WOFF2 with the same families) and load only the Latin subset and weights listed. No Google Fonts runtime requests, no icon fonts.

| Role | Family | Weights / styles | Use |
|---|---|---|---|
| Display | **Bricolage Grotesque** (variable) | 500–700, normal | Hero headline, section H2s, project wordmarks, large statements |
| Body / UI | **Instrument Sans** (variable) | 400–600, normal | Paragraphs, buttons, navigation, labels, form fields |
| Editorial accent | **Instrument Serif** | 400 italic only | “what if”, project taglines, the motto, one or two pull phrases. Never for body copy or buttons. |
| Technical labels | **JetBrains Mono** (variable or 400/500) | 400–500, normal | Uppercase eyebrows, meta labels, spec tables, captions, status text. 11–13px at desktop; uppercase tracking `0.08em–0.12em` |

Fallback stacks: display `"Bricolage Grotesque", "Trebuchet MS", system-ui, sans-serif`; body `"Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif`; serif `"Instrument Serif", Georgia, "Times New Roman", serif`; mono `"JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace`. Tune fallback metrics or use the font tooling available so font swap does not cause a noticeable layout shift.

**Type scale (tokens; fluid via `clamp()`; final values may move ±10% for optical fit):**

| Token | Size | Line height | Tracking | Use |
|---|---|---|---|---|
| `--text-xs` | `0.75rem` (12px) | 1.4 | `0.09em` uppercase | Mono eyebrows, captions |
| `--text-sm` | `0.875rem` (14px) | 1.5 | `0.01em` | Meta values, small labels, footer legal |
| `--text-base` | `1.0625rem` (17px) | 1.65 | `-0.005em` | Body copy; never below 16px on mobile inputs |
| `--text-lg` | `clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)` | 1.55 | `-0.01em` | Lead paragraphs, intro |
| `--text-xl` | `clamp(1.375rem, 1.15rem + 0.8vw, 1.875rem)` | 1.3 | `-0.02em` | Subheads, experiment titles, step titles |
| `--text-2xl` | `clamp(1.75rem, 1.3rem + 1.6vw, 2.75rem)` | 1.12 | `-0.03em` | H3, artwork wordmarks, process heading |
| `--text-3xl` | `clamp(2.25rem, 1.5rem + 3vw, 4rem)` | 1.03 | `-0.035em` | About statement / large statements |
| `--text-4xl` | `clamp(2.5rem, 1.75rem + 4vw, 4.75rem)` | 0.98 | `-0.04em` | Section H2 |
| `--text-hero` | `clamp(2.75rem, 10.8vw + 0.25rem, 7.75rem)` | 0.9 | `-0.045em` | Hero H1 only |

**Rules:** Display headings use `font-weight: 600`, `text-wrap: balance` where supported (verify no awkward orphan on mobile). Body paragraphs max-width `62–68ch`, `text-wrap: pretty`. Buttons and nav: Instrument Sans 500, letter spacing `-0.01em`. Mono labels are uppercase in CSS with original sentence text in HTML where it reads better for screen readers. Never use all-caps for long sentences. Do not center long paragraphs. Do not use justified text.

### 2.6 Spacing, grid, shape, texture

- **Spacing scale:** 4px base — `4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128, 160, 192` as tokens (`--space-1` …). Section vertical padding: `clamp(96px, 12vw, 176px)` on home; project pages slightly tighter (`clamp(72px, 9vw, 128px)`). Generous negative space is mandatory; do not compress sections to fit more above the fold.
- **Container:** `width: min(100% - 2 * var(--gutter), 1320px)` centered, with `--gutter: clamp(20px, 4vw, 56px)`. At 320px viewport content width must be at least 280px.
- **Grid:** 12 columns desktop, 8 tablet, 4 mobile; gap `clamp(16px, 2vw, 32px)`. Use CSS Grid for section layouts and subgrid only when beneficial; avoid fragile absolute positioning for text layout.
- **Header height:** 72px desktop, 64px mobile (fixed values, never change height on scroll to avoid layout shift). Set `scroll-padding-top` and section `scroll-margin-top` to header height + 24px.
- **Radii:** buttons and inputs 6px; artwork plates 14px; large panels 16px; chips/tags no filled pills (render tech tags as mono text separated by `·` or `/`). Avoid rounding everything into bubbles.
- **Borders:** default 1px hairlines; use full borders on artwork plates, inputs, and the environment panel. Avoid four-sided boxes around every text block. Prefer top rules and whitespace to separate content.
- **Texture:** a single static, low-opacity grain (inline SVG `feTurbulence` data URI or small tiled PNG) at 2–4% opacity over dark backgrounds only, `pointer-events: none`, excluded from the paper band if it muddies it. No animated noise, no scanlines, no grid backgrounds across body copy.
- **Icons:** hand-authored minimalist inline SVGs via a single `Icon.astro` component: `arrow-right`, `arrow-up-right`, `arrow-down`, `arrow-left`, `copy`, `check`, `menu`, `close`, `github`, `instagram`, `twitch`, `youtube`, `mail`. Stroke 1.5–1.75px, 20px grid, `currentColor`, `aria-hidden="true"` unless the icon is the only content of a link (then the link gets an accessible label). No icon libraries.

### 2.7 Art direction by section (summary)

- **Header:** bare, quiet, editorial. Wordmark left; small nav; GitHub text link with arrow icon; compact light CTA. Solid dark when scrolled.
- **Hero:** black field, soft violet light pool to the right/bottom, huge typographic statement, the living signal field mostly bottom-right, no card. Meta rail at the bottom like the footer of a poster.
- **Selected Work / SONORA:** dark, cinematic, vinyl-sleeve energy. Square-ish artwork plate left, content right, generous breathing room. Violet light leaks from behind the plate.
- **Selected Work / StorOS:** full-bleed warm paper band. Ink typography, pale ledger artwork, dark primary button. It should feel like walking into daylight for one section, then returning to the dark.
- **About:** quiet, typographic, editorial magazine spread. Large statement; pull quote in serif italic; no portrait. Process is a clean four-step ruled band, not cards.
- **Toolkit:** technical ledger plus a restrained environment panel. Looks like a well-designed spec sheet, not a logo wall.
- **Experiments:** compact, list-led, light on chrome. A "workbench index" of curiosity.
- **Contact:** dark, spacious, the strongest conversion moment. Big invitation on the left, flat form column (or direct email panel) on the right, social rail below. A subtle violet glow rises from the bottom edge.
- **Footer:** compact and confident. Wordmark, signature line, links, legal line. No giant empty space.

### 2.8 Explicit anti-patterns (reject and redesign if you see these)

- Generic AI portfolio composition: centered hero with badge pill, gradient blob, three identical feature cards, logo marquee, percentage skill bars, timeline, testimonial slider, "Let's work together!" band with a gradient border.
- Purple gradients applied to text or every surface; neon outlines; glass cards; heavy drop shadows; floating 3D blobs; particle starfields; custom cursors; scroll-jacking; preloader percentages; fake terminal boot sequences; typing effects; matrix rain; constant pulsing dots; wobbling icons.
- Stock photography, AI-generated faces, fake app screenshots, fake dashboards with invented revenue numbers, memojis, emojis as icons.
- Filling space with pills. Using rounded cards for every content unit. Centering everything. Using more than one accent hue.

### 2.9 Design quality test

Before calling the design done, look at the home page at 1440px and 390px and ask:

1. Could this screenshot belong to any other developer? If yes, push the typography, layout, and signal motif further.
2. Is the client's eye led from “who is this?” → “can they build?” → “what have they built?” → “do I trust them?” → “how do I start?” without friction?
3. Is every violet accent earning its place? Is the StorOS paper band a deliberate, well-crafted contrast?
4. Is all text effortlessly readable at 100% and 200% zoom? Is any effect interfering with reading?
5. Does the site feel confident and friendly rather than “hacker-themed” or corporate?

---

## 3. Information Architecture & Navigation

### 3.1 Routes

| Route | Purpose | Canonical URL |
|---|---|---|
| `/` | Single-narrative home page: hero, work, about, toolkit, experiments, contact | `https://itzlicitt.dev/` |
| `/work/sonora/` | SONORA project file | `https://itzlicitt.dev/work/sonora/` |
| `/work/storos/` | StorOS project file | `https://itzlicitt.dev/work/storos/` |
| `/404.html` | Custom not-found page | No canonical; `noindex` |
| `/sitemap-index.xml` (actual generated sitemap name may vary) | XML sitemap | — |
| `/robots.txt` | Crawl directives + sitemap reference | — |

Use trailing slashes consistently (`trailingSlash: 'always'`, directory build format). Home anchors:

- `#work` — Selected Work
- `#about` — About (includes the process sub-block)
- `#toolkit` — Toolkit (capabilities + daily-driver environment)
- `#experiments` — The Workbench / Experiments
- `#contact` — Contact

Do not create extra routes for individual experiments, a blog, a uses page, a résumé, or a privacy page unless the owner explicitly asks. No placeholder routes.

### 3.2 Navigation model

- **Desktop / tablet (≥ 900px):**
  - Left: wordmark (`itzlicitt.`).
  - Right: primary links `Work`, `About`, `Toolkit`, `Experiments`; a text link `GitHub` with external-link icon (→ `https://github.com/itzlicitt`); a compact primary button `Start a project` → Contact.
  - Do not add a separate nav item for Contact; the CTA is the contact entry point. On the home page, the CTA may receive a subtle active treatment when `#contact` is in view.
  - Use `aria-current="location"` on the active section link (scroll-spy), never on more than one; remove it when no section is active. Scroll-spy must not force-scroll or trap focus.
- **Mobile / narrow (< 900px):**
  - Wordmark left, 44×44px menu button right with `aria-label="Open menu"`, `aria-expanded`, `aria-controls`.
  - Use a native `<dialog>` as a full-height navigation sheet (near-black background, subtle top-right violet light, no glass blur). It opens with `showModal()` for native focus containment and Esc-to-close. Include a 44×44 close button, large links (`Work`, `About`, `Toolkit`, `Experiments`, `Contact`), social links (`GitHub`, `Instagram`, `Twitch`, `YouTube`), and a primary `Start a project` button. Clicking any in-page link closes the dialog before scrolling. Lock body scroll while open; return focus to the menu button on close.
  - Progressive enhancement: if JavaScript is unavailable, hide the menu button and show a compact wrap of the main anchor links (via `<noscript>` styles or a no-JS-visible fallback). Never leave mobile visitors with no navigation.
- **Header behavior:** sticky at top, full width, `z-index: 60`. At page top it is transparent over the dark hero with no border. Once the page is scrolled past 16px, apply near-solid `--color-scrim`/`--color-bg` background and a bottom hairline, transitioning 200ms. No height change, no backdrop blur required. The header stays dark even when over the StorOS paper band (test contrast). Never auto-hide the header on scroll.
- **Anchor behavior:** href helper outputs `#section` on `/` and `/#section` from project/404 pages. Use native anchors with CSS `scroll-behavior: smooth` (disabled under reduced motion) and `scroll-padding-top`. Do not hijack wheel/touch scrolling. On project pages, `Work`/`About`/etc. navigate back to the home anchors.
- **Brand link:** home page → `#top` (hero wrapper id `top`), project pages → `/`.
- **Project-page header:** identical; CTA points to `/#contact`; nav links point to `/#work`, `/#about`, etc. The `GitHub` link remains external.
- **Focus:** logical DOM order (wordmark → menu/links → GitHub → CTA). Dialog traps focus natively; initial focus goes to the close button or first link; trigger focus restored on close.

### 3.3 Home page section order and rhythm

1. Header (sticky)
2. Hero — dark, 1 column of oversized type over signal field
3. Selected Work — dark SONORA feature, then full-width paper StorOS feature
4. About — dark; independent philosophy, motto, solo process
5. Toolkit — dark, slightly raised band (`--color-surface` or subtle gradient), capability ledger + daily-driver panel
6. Experiments / The Workbench — dark, compact workbench index
7. Contact — dark with rising violet ambient light, big invitation + functional contact method
8. Footer — deepest black, compact

The order is deliberate: identity → proof → trust/personality → capability → curiosity → conversation. Do not reorder without a strong reason.

### 3.4 Project detail pages ("project files")

They are concise, honest, editorial project files, not fabricated corporate case studies. Each contains:

1. Header.
2. Back link `← Back to selected work` → `/#work`.
3. Project hero: status line, H1 project name, descriptor, tagline/serif line, short intro, data rail (status/stack/platforms), concept artwork (or owner-supplied real media), verified external links if any.
4. Two or three short content sections (specified in Section 4.6).
5. Conversion band: an invitation relevant to the project type, primary CTA `Start a project` → `/#contact`.
6. Footer.

No invented problem/solution/result narratives, no fake timelines, no invented metrics, no fabricated testimonials, no "challenge/solution/impact" boilerplate. Use the "project file" data-sheet motif: mono labels, ruled rows, large display title.

---

## 4. Copy Deck and Section-by-Section Requirements

**Copy rules:** The strings below are the approved baseline. Use them closely; only minor adjustments are allowed to fit line lengths or fix grammar. Do not add claims, numbers, credentials, or marketing superlatives. Keep American English, first-person voice, sentence case for headings, and exact product spellings. When code and copy conflict, copy facts win.

**Voice:** plainspoken, precise, curious, quietly confident, a little dry. Short sentences do real work. Use contractions naturally. Avoid exclamation marks, emoji, buzzwords, and over-polished "agency" language. Avoid the banned phrases from the brief: “passionate developer crafting innovative solutions,” “turning dreams into digital reality,” “building the future one line of code at a time,” and anything in that family. Also avoid: “seamless,” “cutting-edge,” “robust solutions,” “unleash,” “elevate,” “journey,” “digital experiences,” “let’s build something amazing,” “code is poetry,” “ninja/rockstar,” “full-stack wizard,” “crafting,” and excessive rule-of-three lists or em dashes. One or two memorable lines per page are enough.

### 4.1 Header

Copy:

- Wordmark: `itzlicitt` + violet square dot (decorative, `aria-hidden="true"`).
- Primary nav: `Work`, `About`, `Toolkit`, `Experiments`.
- External link: `GitHub` + arrow-up-right icon.
- CTA: `Start a project` + arrow-right icon.
- Mobile dialog heading (visually hidden or small mono): `Menu`; close button `Close menu`; socials: `GitHub`, `Instagram`, `Twitch`, `YouTube`; CTA `Start a project`.

Requirements:

- Wordmark must be text (not an image) for crispness and accessibility.
- Header links have a minimum 44px touch/click height on mobile; desktop nav links can use 40–44px hit areas.
- Hover/focus: links shift from muted/ivory to ivory/violet with a subtle underline; CTA uses the shared button component.
- Test the header at widths 900px, 1024px, and 1280px so the nav never wraps or overlaps.

### 4.2 Hero (`#top`)

**Purpose:** Establish itzlicitt's identity and point of view in one glance; drive visitors to Contact or Work.

**Baseline copy (exact):**

- Eyebrow: `Independent developer / Solo builder` (uppercase mono via CSS, separated by a thin slash or tiny square).
- H1 (three lines on desktop; wrap naturally on mobile):
  ```
  I take ideas
  from what if
  to it works.
  ```
  Styling: `from` in display; `what if` in Instrument Serif italic, `--color-violet-soft`; `to it works` in display, `--color-text`; final period in `--color-violet`.
- Lead paragraph:
  > I'm itzlicitt, an independent developer who likes to understand the whole problem and build the whole thing. I work across desktop, mobile, and the Linux tools in between, turning rough ideas into software people can actually use.
- Actions:
  - Primary: `Start a project` → `#contact` with arrow-right.
  - Secondary: `See selected work` → `#work` with arrow-down.
  - Tertiary text link: `or browse my GitHub` → `https://github.com/itzlicitt` with arrow-up-right (external).
- Bottom meta rail (three items, mono label above value, separated by vertical hairlines on desktop):
  - `Currently` / `Building SONORA` (link to `/work/sonora/`; subtle arrow on hover)
  - `Daily driver` / `Arch Linux + Hyprland`
  - `Open to` / `Freelance & development inquiries` (link to `#contact`; value in `--color-violet-text` or with violet square marker)

**Composition:**

- Full-bleed dark section (`--color-void`/`--color-bg` blend) with a single soft violet radial light pool anchored to the right/bottom; static grain overlay. `overflow: clip`.
- Desktop: `min-height: calc(100svh - var(--header-h))`, but content-driven with generous top/bottom padding (`clamp(56px, 9vh, 112px)` top; bottom space for meta rail). All key content (eyebrow, H1, lead, all three actions) must be visible without scrolling at 1440×900 and 1280×720 should show at least through the primary/secondary CTAs; verify and tune. Do not use `100vh` without a `svh` fallback.
- Eyebrow row at top. H1 spans up to 11 of 12 columns; line lengths controlled with explicit line spans that collapse cleanly on mobile. Under the H1: two-column row — lead paragraph left (columns 1–6, max ~52ch), actions right (columns 8–12) aligned start/bottom at desktop; on mobile everything stacks. Tertiary GitHub link sits under or beside the actions, visually quieter.
- Meta rail sits at the bottom of the hero with a top hairline and tick marks; three equal columns desktop, stacked compact rows or 2-column grid on mobile (all three visible; no hidden essentials).
- **Signal field canvas:** absolutely positioned behind content, weighted to the right and lower half (e.g., `right: -6%; bottom: -8%; width: min(72vw, 1100px); height: 86%;`), low-opacity violet filaments. Add a left/bottom gradient scrim or mask so the copy area stays readable. `pointer-events: none`, `aria-hidden="true"`. Details in Section 6.2. It must be visibly present at rest on a desktop screenshot, not an almost-invisible easter egg, but never compete with the H1.
- **Mobile:** H1 roughly 44–52px, left-aligned, no centered layout. Buttons may stack, primary first. Keep hero from becoming three full screens: tighten spacing while keeping CTAs visible near the first viewport on a 390×844 screen. Canvas still renders a single static frame (or very quiet animation if performance allows); never hide it entirely without replacing with a static CSS/SVG signal so the hero does not lose its character.

**Acceptance:** No fake "available now" pulse. No stats. No hero image. LCP is the H1 text (not a delayed JS animation). Hero looks complete with JS disabled (static canvas absent is acceptable, but gradient/grain/layout remain intentional) and with reduced motion.

### 4.3 Selected Work (`#work`)

**Purpose:** Prove itzlicitt can carry real software from idea to usable product, while keeping the distinction between an evolving project and a shipped app honest.

**Section header copy:**

- Eyebrow: `01 / Selected work`
- H2: `Built to be used, not just demoed.`
- Intro (max ~58ch, aligned right or in a second column on desktop):
  > Two long-running builds with very different jobs: one is about listening closely, the other about keeping a business in order.

**Layout:** Section header in an asymmetric editorial row (H2 left ~7 cols, intro right ~4 cols aligned toward bottom). Then two large project features. No enclosing cards, no rounded containers wrapping entire projects, no drop shadows. Hairline rules and spacing separate them. SONORA sits on the dark page. StorOS spans the full viewport width inside a paper-colored band that breaks out of the main container (`width: 100vw; margin-left: calc(50% - 50vw)` technique or a full-bleed wrapper outside the container) while its inner content uses the same container/grid.

#### 4.3.1 SONORA feature

**Content (baseline):**

- Status: `In development` (small square + uppercase mono, not a pill).
- Index/kicker (optional, mono): `01 / Music player`
- H3: `SONORA` (huge display, linked to `/work/sonora/`). Make the wordmark the loudest element in the feature.
- Descriptor: `The audiophile experience by itzlicitt.`
- Tagline (Instrument Serif italic, violet-soft): `Hear every bit. Own every detail.`
- Body:
  > SONORA is my take on a music player that puts the listening first. It's an evolving, native-desktop exploration of high-fidelity playback, local music, playlists, discovery, playback controls, and audio visualization, with music-service integrations and APIs part of the exploration.
- Mini-list label: `The direction`
  - `High-fidelity playback`
  - `Local music playback, playlists, and discovery`
  - `Playback controls and audio visualizations`
  - `Music-service integrations and APIs (exploring)`
- Stack label: `Stack` → `C++` · `Qt` · `GStreamer` · `Kotlin` (plain mono/text tokens; no filled logo chips).
- Actions:
  - Primary (or text/arrow CTA): `Open project file` → `/work/sonora/` with arrow-right.
  - Optional verified button: `View on GitHub` → real repo URL, only if the owner supplies a verified SONORA repository URL in project data. Never default this to the profile URL while labeling it as the project repo.
- Artwork caption (visible, small mono, muted): `Concept artwork · not a product screenshot.`

**Layout:**

- 12-column grid. DOM order is semantic: content heading/descriptor/tagline, artwork figure, remaining body content, CTAs. Use named grid areas so on desktop the artwork spans columns 1–5 (about 500px wide, `aspect-ratio: 4 / 5`) and the content occupies columns 6–12, vertically centered with the artwork. On tablet/mobile it stacks in a sensible reading order: status + title + descriptor + tagline → artwork → body/list/stack/actions.
- Section spacing: give SONORA a strong opening (`padding-top` larger than usual) and enough bottom space before the paper band. Add a soft, static violet radial glow behind the artwork, clipped by the section; artwork plate has 1px `--color-line-strong` border and 14px radius, with subtle inner vignette. On hover (fine pointers only), the artwork plate responds with a gentle 1.01 scale on inner layers and a faint pointer-tracked light sheen; no bounce, no tilt that harms legibility.
- Keep the H3 large (`clamp(3.25rem, 7vw, 6.75rem)`), tracking tight, line-height 0.9. Ensure it never collides with the descriptor or overflows at 320px.

**SONORA concept artwork (`SonoraArtwork.astro`, coded SVG/CSS — no bitmap):**

- A premium, music-oriented "record sleeve" composition, not a fake app UI: deep aubergine-to-black background `#0D0716` → `#170B2B`; a soft violet radial bloom (no blue/cyan/pink rainbow) off-center; 60–90 fine vertical filaments rising from the bottom edge into a calm waveform silhouette (inline SVG paths/lines with gradient opacity from `#CBB6FF`/`#8B5CF6` to transparent); a few concentric fine arcs or a minimal horizon line if it helps depth (keep restrained).
- Typography inside the art: small top-left mono `SONORA / 001`; top-right mono `IN DEVELOPMENT`; large `SONORA` display text set across the lower third or upper-middle in ivory with tight tracking; serif italic line `Hear every bit. Own every detail.` beneath it; tiny ruler tick marks along one edge. Use real HTML/SVG text (or paths) with the same display/serif fonts; if font loading in inline SVG is complex, build the art with HTML/CSS + inline SVG for the filaments so it inherits site fonts. Ensure text in the art scales with the container (use `cqw` container query units or JS-free responsive `clamp`/SVG viewBox; container query units with a clamp fallback are acceptable).
- Hover: pointer parallax of bloom and filament layers by a few pixels using CSS custom properties (JS optional, ≤ 8px); reduced motion = static.
- `role="img"` with `aria-label="Concept artwork for SONORA: a deep violet record-sleeve composition with a field of fine light filaments and the line 'Hear every bit. Own every detail.'"`; visible caption as specified. No invented album covers, fake track titles, fake artists, or play controls that pretend to work.

#### 4.3.2 StorOS feature (paper interlude)

**Content (baseline):**

- Status: `On the Microsoft Store` (ink square + uppercase mono; factual, no fake star rating).
- Index/kicker (optional, mono): `02 / Business operations`
- H3: `StorOS` (huge display, linked to `/work/storos/`).
- Descriptor: `Business management & patient operations, built with Flutter.`
- Serif line (ink/paper accent): `A clearer handle on the everyday.` (editorial line; do not present it as a customer quote).
- Body:
  > StorOS is a practical business-management and patient-operations app built with Flutter and Dart. It brings everyday records and workflows together: customers, products, sales, payments, sales history, a business overview, custom entries, and persistent settings with theme customization. Data is stored locally in SQLite, and the interface is designed across desktop, tablet, and mobile.
- Mini-list label: `Inside`
  - `Customer & product management`
  - `Sales, payments, and history`
  - `Business overview & custom entries`
  - `Persistent settings & themes`
- Stack label: `Stack` → `Flutter` · `Dart` · `SQLite`
- Actions:
  - Primary (dark button on paper): `Open project file` → `/work/storos/` with arrow-right.
  - Optional verified button: `View on Microsoft Store` → real listing URL, only if the owner supplies it. If no URL is supplied, do not render this button; the `On the Microsoft Store` status remains.
- Artwork caption (visible mono, paper-muted): `Concept artwork · not a product screenshot.`

**Layout:**

- Full-viewport-width paper band (`--color-paper`), 1px paper-line top/bottom borders. Inner container matches the main container. Section padding generous (e.g., `clamp(88px, 11vw, 152px)` block), with maybe small ruler tick marks in the paper-line at the top edge.
- Desktop: content left, columns 1–7; artwork right, columns 8–12 (5 cols, `aspect-ratio: 4 / 5`), vertically centered. This mirrors SONORA and creates a satisfying zigzag. DOM order stays semantic; use grid areas. Mobile stacks title block → artwork → body/list/stack/actions.
- Typography remaps to paper tokens: H3 in `--color-paper-ink`, body in ink/paper-muted, serif line in `--color-paper-accent`, buttons via the shared component under `.theme-paper`. Hairlines `--color-paper-line`. No dark text on dark or light text accidentally inherited on paper. Check every element in the band.
- Optional subtle hover on artwork: the "ledger rows" shift by 2–4px in a staggered way and a violet marker slides into place; disabled for touch/reduced motion. No fake data counting.

**StorOS concept artwork (`StorOsArtwork.astro`, coded SVG/CSS — no bitmap):**

- Editorial "well-kept ledger / record cards" abstraction on a pale paper plate (`--color-paper-raised`) with 1px `--color-paper-line`, 14px radius, subtle paper grain. It should feel like a beautifully organized business system, not a fake dashboard screenshot: no fake revenue figures, customer names, patient data, charts with invented numbers, or tiny illegible app controls.
- Composition: large lowercase/uppercase `StorOS` display wordmark in ink at the top/left; mono micro-labels for real modules (`CUSTOMERS`, `PRODUCTS`, `SALES`, `PAYMENTS`, `HISTORY`, `SETTINGS`) arranged as a ruled ledger with 5–6 rows; each row has a small index mark, a thin horizontal rule, a short abstract bar or block representing an entry, and one violet accent block or indicator. A single bold geometric shape (e.g., a stacked "record" block or a ruler-like vertical index strip) can anchor the right side. Use only paper, ink, paper-muted, violet accents (`#5B2FC9`, `#8B5CF6`, lilac tints). No gradients beyond a faint paper-light falloff; no neon.
- Include tiny footer line inside art: `BUSINESS, KEPT IN ORDER.` (or omit if it clutters). Keep the type large enough to read at 360px-wide rendering; decorative micro text may become unreadable at small sizes, so keep labels ≥ 10px equivalent after scaling and rely on module words for meaning.
- `role="img"` with an accurate `aria-label` describing the ledger concept; visible caption as specified.

**End-of-work link (below the paper band, back on dark):**

- A quiet right-aligned line with top hairline: `Working on something different?` followed by a text link `Tell me about it` → `#contact` with arrow-right. Not a full CTA band; this is a gentle hand-off to About/Contact.

**Work section acceptance:** Project facts match Section 1.3 exactly; no missing links or fake buttons; the two features feel visually distinct yet part of the same system; the paper band is fully readable and passes contrast checks; both project files are linked; concept artwork is labeled and accessible.

### 4.4 About (`#about`)

**Purpose:** Build trust and likability. Show how itzlicitt thinks, why he works solo, and how a project moves from idea to delivery — without corporate biography or invented history.

**Baseline copy:**

- Eyebrow: `02 / About`
- H2: `Independent by choice. Building by curiosity.` (Display. `Building by curiosity.` may be set in Instrument Serif italic for contrast, or both sentences in display with the second phrase in violet-soft. Choose the stronger result; keep H2 as the accessible heading text.)
- Lead paragraph:
  > I'm itzlicitt, a solo developer who would rather understand the whole problem than stay in one lane.
- Body paragraphs:
  > I like taking an idea from a vague “what if” through requirements, interface design, code, and the unglamorous parts that make software hold together. Working independently means fewer hand-offs and more ownership: the person you talk to is the person shaping and building the thing.
  >
  > That also means choosing tools for the job instead of a label. Flutter when an app needs to travel across desktop, tablet, and mobile. C++ and Qt when it should sit close to the desktop. GStreamer when there's audio to handle properly. Kotlin when the idea calls for it. I'd rather stay useful across the stack than defend one corner of it.
  >
  > Most days start on Arch Linux with Hyprland running on Wayland, Zsh in Kitty, and Neovim open. I enjoy customizing my setup, poking at open-source projects, and falling down whatever technical rabbit hole the current idea opens up.
- Motto pull quote (large, Instrument Serif italic, exact wording):
  > “Jack of all trades, master of none, but still better than master of one.”
  - Caption beneath in mono: `Operating principle`

**Layout:**

- No portrait, no stock photo, no avatar. This is a typographic section.
- Desktop: 12-col grid. Eyebrow at top left. H2 spans columns 1–10, large (`--text-3xl` or slightly larger, max-width ~16ch–20ch/line balanced). Below, the lead paragraph sits columns 1–5 (sticky is optional; avoid sticky if it causes overlap/awkward heights), while body paragraphs sit columns 7–12. Alternatively, a clean editorial flow: H2 → two-column text (lead + first body left; other paragraphs right). Choose one composition and execute with generous whitespace. The motto sits as a full-width or right-offset pull quote between text and process, separated by hairlines and a few signal ticks. A giant decorative quotation-mark glyph is not necessary.
- Do not box the paragraphs in cards. Use column widths, whitespace, and one hairline above the pull quote.

**Process sub-block (inside `#about`, below the text; heading id optional `process` not in main nav):**

- Kicker: `How a project moves`
- H3: `From rough idea to real build.`
- Intro: `A straightforward loop for getting from “someone should build this” to something that runs.`
- Four steps in order (desktop: 4 columns connected by a hairline rail with small square nodes; tablet: 2×2; mobile: stacked with a left vertical rail):
  1. **Understand** — `What's the real problem, who is it for, and what has to be true for this to be useful? I ask first, then build.`
  2. **Shape** — `Turn requirements into a clear scope and an interface that makes sense. Decide what belongs in version one and what can wait.`
  3. **Build** — `Work in visible increments and test as I go, so surprises show up early instead of at the end.`
  4. **Hand over** — `Polish the edges, document what matters, and make sure you can run and understand what you've got.`
- Use mono step numbers `01`–`04` and display step names (`--text-xl`); body copy in muted text. No cards, no icons unless custom simple line glyphs clearly help (prefer none). These are honest working principles, not service-tier promises or legal guarantees.
- Do not add CTA buttons inside About; the page’s header and contact section handle conversion.

### 4.5 Toolkit (`#toolkit`)

**Purpose:** Give visitors and search engines a clear, honest view of technical capabilities and developer environment. No ratings, no fake proficiency indicators, no logo soup.

**Baseline copy:**

- Eyebrow: `03 / Toolkit`
- H2: `The tools I reach for.`
- Intro: `No percentage bars or made-up proficiency levels. Just the languages, frameworks, and tools I actually use to get things built.`
- **Capability ledger** (semantic `<dl>` or table-like list; rows separated by hairlines):
  - `Languages` — `Dart` · `Kotlin` · `C++`
  - `Frameworks & UI` — `Flutter` · `Jetpack Compose` · `Qt`
  - `Audio & media` — `GStreamer`
  - `Data` — `SQLite`
  - `Build & version control` — `Gradle` · `CMake` · `Git` · `GitHub`
  - `Platforms` — `Linux desktop` · `Desktop` · `Tablet` · `Mobile`
- **Environment panel:** heading (H3): `The daily driver`
  - Copy: `Arch Linux, tuned by hand. Hyprland on Wayland, Zsh inside Kitty, Neovim for almost everything. It's a terminal-first setup I've shaped around how I think, down to the last config file.`
  - Spec rows (mono label → value):
    - `OS` — `Arch Linux`
    - `Compositor` — `Hyprland on Wayland`
    - `Shell` — `Zsh`
    - `Terminal` — `Kitty`
    - `Editor` — `Neovim`
    - `Version control` — `Git + GitHub`
  - Footnote: `Also nearby: Gradle, CMake, and Linux tooling I'm still learning to leave alone.` (Warm, self-aware; optional if it feels too cute — alternative: `Also nearby: Gradle, CMake, and plenty of Linux tooling.`)
- Do not add TypeScript, Astro, React, or any web technology used to build this site to the owner's personal toolkit. Do not add skills not listed in Section 1.4. Do not add ratings like "90%" or labels like "Expert / Advanced / Intermediate."

**Layout:**

- Section background subtly lifted (`--color-bg` → `--color-surface` band or a barely perceptible gradient) with top/bottom hairlines so it reads as a technical interlude. No cards floating with shadows.
- Desktop: header row (H2 left, intro right aligned bottom) like Work. Below, 12 columns: capability ledger spans columns 1–7; environment panel spans columns 8–12 (or 8–12 with a 1-column gap), aligned top.
- Capability ledger: each row is a 2-col mini-grid: label (mono, muted, ~28–32% width) and values (display/body medium, larger than body, ~18–22px). Hairline top on each row, last row hairline bottom. Generous vertical padding (20–24px). Values are readable text, not images. Optional subtle hover: the row label shifts to `--color-text` and a tiny violet square appears — but rows are not links, so no pointer cursor and no arrow.
- Environment panel: flat surface `--color-surface` (or `#0F0B16` on the band), 1px `--color-line`, 14–16px radius, padding `clamp(24px, 3vw, 40px)`. Heading, short paragraph, then compact spec rows with hairlines. A single small decorative detail is allowed: a tiny row of vertical signal ticks in violet at the panel bottom or an "ARCH / WAYLAND" mono footer; no fake terminal prompt lines, no fake `neofetch`, no ASCII art, no animated cursor, no copyable fake commands.
- Tablet: capability ledger full width or 2 cols, environment panel full width below. Mobile: stack everything; capability rows become label above value; spec rows remain two columns (label/value) with wrapping for long values. Touch targets: no interactive rows, so spacing just needs to read cleanly.

### 4.6 Experiments / The Workbench (`#experiments`)

**Purpose:** Show curiosity, range, and personality without inflating side projects into products. This is the "and I genuinely enjoy this" section.

**Baseline copy:**

- Eyebrow: `04 / The workbench` (nav label remains `Experiments`; section `id="experiments"`).
- H2: `Curiosity, off the clock.`
- Intro: `Not everything needs a product page. These are the ideas and rabbit holes I keep returning to between builds.`
- Five entries (desktop list; each row has index marker, title, description, mono tags at right; no cards, no links per row):
  1. **Linux, tuned by hand** — `Hyprland configurations, Wayland quirks, dotfiles, and the endless business of making a desktop feel like mine.` · `Arch Linux` `Hyprland` `Dotfiles`
  2. **Audio, from the inside** — `Music-player architecture, GStreamer pipelines, and what has to line up for playback to feel effortless.` · `GStreamer` `Audio` `Architecture`
  3. **Interfaces, rebuilt** — `UI/UX redesigns and small desktop experiments that ask whether a familiar flow can work better.` · `UI/UX` `Desktop` `Mobile`
  4. **Tools that get out of the way** — `Small developer-productivity ideas and AI-assisted workflows for moving from an idea to a working build with less friction.` · `Developer tools` `AI workflows` `Productivity`
  5. **Open source, in the open** — `Learning from, tinkering with, and keeping an eye on the open-source projects and developer ecosystem around me.` · `Open source` `Developer ecosystem`
- Outro text link: `Follow along on GitHub` → `https://github.com/itzlicitt` with arrow-up-right icon.

**Layout & interaction:**

- Keep this section lighter and more compact than Work/About. Dark background (no paper). Header block; then a ruled list. Each row: 1px top hairline, grid columns `[marker 3ch] [title 4 cols] [description 5 cols] [tags 3 cols]` on desktop; padding-block 28–36px. Marker is a small violet square or mono `A–E` / `+` — not both. Title in display `--text-xl` or `--text-2xl` weight 500; description in muted body (max 46ch); tags as mono text separated by thin dots, allowed to wrap.
- Hover/focus is irrelevant if rows aren't links. Do not make rows look clickable (no pointer cursor, no arrow, no hover lift). A very subtle background tint on hover is acceptable but not required. On mobile, stack title → description → tags, reduce padding to 24px, keep entries scannable.
- Do not invent project names, repositories, dates, version numbers, or "coming soon" badges. Only the real GitHub profile is linked. No logos (Arch, Hyprland, Neovim, etc.) as a decorative icon strip here.

### 4.7 Contact (`#contact`)

**Purpose:** The primary conversion moment. Make it genuinely easy to start a freelance or development conversation, and never fake a form.

**Mode A — when `PUBLIC_CONTACT_ENDPOINT` is configured (preferred):** render the form plus direct email rail.  
**Mode B — when no endpoint is configured but `PUBLIC_CONTACT_EMAIL` exists:** no form is rendered; render a strong direct-email panel with copy-email action and social links.  
**If neither is configured:** stop and ask the owner. Do not create dead buttons. Document as a launch blocker.

**Baseline copy:**

- Eyebrow: `05 / Contact`
- H2: `Have something you want built?`
- Lead:
  > Tell me what you're making, what's getting in the way, or where you're starting from. I'm open to freelance and development inquiries, from a focused desktop tool to a cross-platform app. Your message comes straight to me.
- Static availability line (mono, violet square, no pulsing animation, not a fake real-time indicator): `Open to freelance & development inquiries`
- Form labels and microcopy (Mode A):
  - Name: label `Your name`; placeholder `How should I address you?` (optional; labels always visible, never placeholder-only); autocomplete `name`; required; max 80 chars.
  - Email: label `Email address`; placeholder `you@company.com`; autocomplete `email`; inputmode `email`; required; max 254 chars; 16px+ font size on mobile.
  - Message: label `What are you building?`; placeholder `A desktop app, a messy workflow that needs taming, a half-formed idea…`; required; min 10 chars (after trim), max 4000 chars; show a quiet character counter only if it does not add clutter (optional; if omitted, rely on `maxlength` and server validation).
  - Honeypot field: hidden off-screen, `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"`, not announced; do not use `display:none` alone.
  - Privacy microcopy under the button: `I'll only use your details to reply. No newsletter, no lists.`
  - Submit button: `Send inquiry` (with arrow-up-right icon). While submitting: `Sending…`, disabled with `aria-busy="true"`.
  - Validation messages (inline, next to fields, announced):
    - Name: `Please add your name.`
    - Email empty: `Please add your email address.`
    - Email invalid: `That email address doesn't look right.`
    - Message too short: `Tell me a little more — at least 10 characters.` (use an en dash or colon if em dash styling is inconsistent)
  - Error summary (form-level): `That didn't send.` followed by `Something went wrong on the way. Try again in a moment, or email me directly at {email}.` Email is a real `mailto:` link. Shown in an assertive live region for submit failures; preserve all fields.
  - Success state: replace the form fields with a focused success panel (`tabindex="-1"`), announce politely. Heading `Message sent.` Body `Thanks for reaching out. I'll get back to you as soon as I can.` Include a quiet email fallback line: `Need to add something? Email {email}.` Keep it simple. Only show success after a confirmed 2xx response.
- Direct contact rail (always present in Mode A; primary in Mode B):
  - Label: `Prefer email?` (Mode A) / `Email me directly` (Mode B).
  - The real email address as a `mailto:` link (large, clear, underlined on hover/focus) + a `Copy address` button with copy icon. On success the button label changes to `Copied` for 2 seconds and a polite live region announces `Email address copied.` On failure, select/show the address and show `Copy failed. Select the address to copy it.` Do not use `window.prompt`.
  - Social row label: `Elsewhere` → `GitHub`, `Instagram`, `Twitch`, `YouTube` (all real URLs, external-link icons, new tab with `rel="me noopener noreferrer"` and accessible new-tab indication).
- Mode B copy (no form):
  - Keep eyebrow, H2, lead, availability line.
  - Right column becomes a flat, spacious email panel: `Prefer to skip the form?` (or omit that phrase in Mode B since there is no form) → heading `Email me directly.` Body `Tell me what you're building and where you're starting from. I'll take it from there.` Large `mailto:` button `Email {email}` and `Copy address` secondary button; social links below. No empty form-shaped shell, no disabled inputs, no fake submit.
- Do not invent a phone number, booking link, Discord, WhatsApp, pricing, or response-time promise. Do not require a company name or budget field.

**Layout:**

- Dark section with a subtle violet ambient glow rising from the bottom edge and a top hairline. Generous padding.
- Desktop: 12 columns. Left (cols 1–6): eyebrow, H2 large (may wrap 2–3 lines, `max-width: 12ch–14ch`), lead paragraph, availability line. Right (cols 7–12 or 8–12): Mode A form column with a top rule rather than a floating card — or a very subtle flat surface panel with 1px border and 16px radius if it improves grouping; avoid heavy shadows/glass. Fields stacked, comfortable 48–52px input height, labels above, inline error text below. Button full-width on mobile, auto width or full-width within column on desktop. Direct email rail below the lead/social row or spanning the bottom of the section; design it so it does not crowd the form. 
- Mode B: right side is a spacious editorial panel with the email CTA, no form.
- Use real `<form>`, `<label for>`, `<input>`, `<textarea>`, `<button type="submit">`. Do not build inputs out of divs. Visible focus rings. 16px minimum input font on mobile to prevent iOS zoom.
- Mobile: single column; H2 → lead → availability → form/direct email → socials. Ensure the primary action is reachable comfortably. Contact section must not be taller than necessary; keep generous but not cavernous spacing on a 390×844 screen.

### 4.8 Footer

**Baseline copy:**

- Wordmark: `itzlicitt` with violet square dot.
- Signature line: `Independent by choice. Building by curiosity.`
- Explore links: `Work`, `About`, `Toolkit`, `Experiments`, `Contact` (proper home/subpage anchor handling).
- Elsewhere links: `GitHub`, `Instagram`, `Twitch`, `YouTube` (external, accessible new-tab labels).
- Legal line: `© {current year} itzlicitt. Built and maintained by me, on Arch Linux.` (year computed at build time; no fake company name). If email is configured, optionally include `Email` in the contact links.
- Back-to-top link: `Back to top` with arrow-up → `#top` (or home top on subpages).

**Layout:** Deepest background `--color-void`, top hairline, compact padding `clamp(56px, 7vw, 88px)`. Desktop: brand block left (wordmark + signature ~4 cols), Explore and Elsewhere link columns right. Bottom row separated by hairline: legal line left, `Back to top` right. Mobile: brand, two link columns side by side or stacked, legal, back-to-top. No oversized empty footer, no newsletter form, no fake social counters, no "made with ❤️".

### 4.9 Project detail page copy

Both pages use the shared Header, Footer, buttons, tokens, and artwork. Add a `noindex`-free canonical, unique title/description, and Open Graph metadata per Section 9. Each includes a visible `← Back to selected work` link to `/#work`.

#### 4.9.1 SONORA project file (`/work/sonora/`)

- **H1:** `SONORA`
- **Descriptor:** `The audiophile experience by itzlicitt.`
- **Serif line:** `Hear every bit. Own every detail.`
- **Status:** `In development`
- **Intro:**
  > SONORA is a music-player project built around a simple question: what would a listening app look like if every control, transition, and detail existed to keep you closer to the music? It's an evolving project, shaped through experiments in native desktop development rather than a finished, boxed product.
- **Data rail (mono labels / values):**
  - `Status` — `In development`
  - `Focus` — `Music player`
  - `Stack` — `C++ · Qt · GStreamer · Kotlin`
  - `Release` — `No release date set`
- **Section: `What it's aiming for`**
  - Intro: `These are the areas shaping SONORA right now. It's a work in progress, so treat this as direction rather than a finished feature list.`
  - Feature list (exact wording):
    - `High-fidelity audio playback`
    - `A modern music-player interface`
    - `Local music playback`
    - `Playlist management`
    - `Music discovery`
    - `Playback controls`
    - `Audio visualizations`
    - `A detailed listening experience`
  - Separate sub-label: `On the bench` → `Exploring music-service integrations and APIs.`
- **Section: `Built through experiments`**
  - Copy: `SONORA has been a way to learn the native desktop stack from the inside: interface work with Qt and C++, audio pipelines through GStreamer, and Kotlin-based experiments along the way. The stack is part of the point: use what the problem needs, then learn what you don't know yet.`
- **Section: `Where it stands`**
  - Copy: `SONORA is still in development. Features are taking shape, and there is no release date to share. For whatever I'm building next, GitHub is the place to look.` (Link `GitHub` to the real profile with external indicator. Do not imply a dedicated project repo exists.)
- **Optional verified links:** if the owner supplies a SONORA repository or live demo, render a clearly labeled external button near the data rail (`View source on GitHub` / `Open live demo`) with `rel="noopener noreferrer"`. If none are supplied, omit these buttons entirely; `Open project file` on the home page still leads here.
- **Conversion band (at bottom before footer):**
  - Eyebrow: `Have something in the same orbit?`
  - H2 (smaller): `Have an idea in the same orbit?` — choose one; do not duplicate the eyebrow text. Use eyebrow `Next` and H2 `Have an idea in the same orbit?`
  - Body: `A music app, a desktop tool, or something else that needs building properly. Tell me what you have in mind.`
  - Button: `Start a project` → `/#contact`.

#### 4.9.2 StorOS project file (`/work/storos/`)

- **H1:** `StorOS`
- **Descriptor:** `Business management & patient operations, built with Flutter.`
- **Serif line:** `A clearer handle on the everyday.`
- **Status:** `On the Microsoft Store`
- **Intro:**
  > StorOS is a practical business-management and patient-operations app for the daily work of keeping records straight. Built with Flutter and Dart, it brings customers, products, sales, payments, and history into a single cross-platform interface, with data kept locally in SQLite.
- **Data rail:**
  - `Status` — `On the Microsoft Store`
  - `Built with` — `Flutter · Dart`
  - `Storage` — `SQLite (local)`
  - `Platforms` — `Desktop · Tablet · Mobile`
  - `External link` — only if verified listing URL supplied, render `View on Microsoft Store` button.
- **Section: `What's inside`**
  - Intro: `StorOS covers the everyday areas a small business needs to keep track of.`
  - Nine items, each with a title and one plain sentence (do not expand with invented features):
    - `Customer management` — `Keep customer details and records organized.`
    - `Product management` — `Manage the products a business works with.`
    - `Sales management` — `Record and review sales in one place.`
    - `Payment tracking` — `Keep track of payments alongside sales.`
    - `Sales history` — `Look back through past sales.`
    - `Business overview` — `See the business at a glance.`
    - `Custom business entries` — `Add custom entries specific to the business.`
    - `Persistent settings & themes` — `Keep preferences between sessions and adjust the theme.`
    - `Cross-platform design` — `Designed with desktop, tablet, and mobile layouts in mind.`
- **Section: `Built for real workflows`**
  - Copy: `StorOS is built with Flutter and Dart and stores its data locally using SQLite. The interface considers desktop, tablet, and mobile rather than treating smaller screens as an afterthought. It's meant for the ordinary, repetitive work that keeps a small business moving.`
- **Section: `Where it stands`**
  - Copy: `StorOS has appeared on the Microsoft Store.` If a verified listing URL exists, add `View on Microsoft Store` with external icon; otherwise render no store button and do not invent one.
- **Optional screenshots:** if the owner supplies real screenshots, add them to the page with descriptive alt text and captions; they must be real product images, optimized via Astro's image pipeline. Until then, use `StorOsArtwork.astro` labeled `Concept artwork · not a product screenshot.`
- **Conversion band:** eyebrow `Next`; H2 `Need something practical built?`; body `A business tool, an internal workflow, or a cross-platform app with real-world constraints. Tell me what you're trying to get done.`; button `Start a project` → `/#contact`.

### 4.10 404 page (`/404.html`)

- Shared header and footer; `meta robots="noindex, follow"`; minimal metadata.
- Eyebrow: `404 / Wrong turn`
- H1: `This page doesn't exist.`
- Body: `The link may be old, or I may have moved something. The work is still this way.`
- Actions: primary `Back to home` → `/`; secondary `See selected work` → `/#work`.
- No jokes about lost data, no fake terminal error dump, no animation. Keep it centered/asymmetric editorial and short.

<!-- NEXT_CHUNK -->
