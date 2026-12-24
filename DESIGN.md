---
name: Hamza Rana — Swiss Terminal Portfolio
colors:
  primary: "#f7dc43"
  secondary: "#d2c5ef"
  tertiary: "#e1261c"
  neutral: "#f6f3ec"
  surface: "#fffdf7"
  on-surface: "#171813"
  error: "#b0362c"
  reference:
    # https://agentcommunity.org/goalcup — Chromium, 2026-12-24
    paper: "#f6f3ec"
    surface: "#fffdf7"
    soft: "#eceae2"
    ink: "#171813"
    muted: "#66685e"
    line: "#d7d5cc"
    line-strong: "#a9a79d"
    yellow: "#f7dc43"
    mint: "#d5e7d0"
    lav: "#d2c5ef"
    sky: "#cfe0ef"
    peach: "#f6cdb4"
    on-accent: "#171813"
    on-accent-paper: "#f6f3ec"
    good: "#4f7a43"
    warn: "#a2670a"
    bad: "#b0362c"
    focus: "#8c78ca"
    brand-dot: "#e1261c"
    body: "#ffffff"
    body-ink: "#111111"
    research: "#fffefb"
    rail: "#121210"
    dark-paper: "#1b1d18"
    dark-surface: "#22251e"
    dark-soft: "#2a2d26"
    dark-ink: "#f5f2e8"
    dark-muted: "#b8bbaf"
    dark-line: "#42453c"
    dark-line-strong: "#6a6e62"
    dark-good: "#8fbf82"
    dark-warn: "#e2b04f"
    dark-bad: "#ef8a7f"
  light:
    bg: "#f6f3ec"
    surface: "#fffdf7"
    fg: "#171813"
    fg-soft: "#171813"
    muted-strong: "#66685e"
    muted: "#66685e"
    hairline: "#d7d5cc"
    hairline-strong: "#8f8d84"
    dot: "#e1261c"
    dot-strong: "#c41e15"
    error: "#b0362c"
    warn: "#9b630a"
    orchid-accent: "#a82496"
  dark:
    bg: "#1b1d18"
    surface: "#22251e"
    fg: "#f5f2e8"
    fg-soft: "#f5f2e8"
    muted-strong: "#b8bbaf"
    muted: "#b8bbaf"
    hairline: "#42453c"
    hairline-strong: "#6b6f63"
    dot: "#f23a2f"
    dot-strong: "#ff4a3e"
    error: "#ef8a7f"
    warn: "#e2b04f"
    orchid-accent: "#db60ca"
  orchid:
    s50: "#fdf2fb"
    s100: "#fbe5f8"
    s200: "#f5c7ef"
    s300: "#eda1e3"
    s400: "#e47cd6"
    s500: "#db60ca"
    s600: "#cd2db7"
    s700: "#a82496"
    s800: "#851e77"
    s900: "#651b5b"
    s950: "#42103b"
typography:
  headline-display:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 700
    lineHeight: "1.02"
    letterSpacing: "-0.035em"
  headline-lg:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: "1.08"
    letterSpacing: "-0.025em"
  headline-md:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.015em"
  body-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "-0.005em"
  body-md:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.55"
    letterSpacing: "0em"
  label-lg:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.4"
    letterSpacing: "0.02em"
  label-md:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: "1.35"
    letterSpacing: "0.06em"
  label-sm:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: "1.3"
    letterSpacing: "0.08em"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  s2xl: "48px"
  s3xl: "64px"
  section: "112px"
rounded:
  none: "0px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
motion:
  state-change:
    duration: "180ms"
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  surface-enter:
    duration: "320ms"
    timingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
  surface-exit:
    duration: "150ms"
    timingFunction: "cubic-bezier(0.4, 0, 1, 1)"
components:
  light-card-caption:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.muted-strong}"
  dark-card-caption:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted-strong}"
  # Reference swatches document the source, including unmodified comparison values.
  reference-swatch-paper:
    backgroundColor: "{colors.reference.paper}"
  reference-swatch-surface:
    backgroundColor: "{colors.reference.surface}"
  reference-swatch-soft:
    backgroundColor: "{colors.reference.soft}"
  reference-swatch-ink:
    backgroundColor: "{colors.reference.ink}"
  reference-swatch-muted:
    backgroundColor: "{colors.reference.muted}"
  reference-swatch-line:
    backgroundColor: "{colors.reference.line}"
  reference-swatch-line-strong:
    backgroundColor: "{colors.reference.line-strong}"
  reference-swatch-yellow:
    backgroundColor: "{colors.reference.yellow}"
  reference-swatch-mint:
    backgroundColor: "{colors.reference.mint}"
  reference-swatch-lav:
    backgroundColor: "{colors.reference.lav}"
  reference-swatch-sky:
    backgroundColor: "{colors.reference.sky}"
  reference-swatch-peach:
    backgroundColor: "{colors.reference.peach}"
  reference-swatch-on-accent:
    backgroundColor: "{colors.reference.on-accent}"
  reference-swatch-on-accent-paper:
    backgroundColor: "{colors.reference.on-accent-paper}"
  reference-swatch-good:
    backgroundColor: "{colors.reference.good}"
  reference-swatch-warn:
    backgroundColor: "{colors.reference.warn}"
  reference-swatch-bad:
    backgroundColor: "{colors.reference.bad}"
  reference-swatch-focus:
    backgroundColor: "{colors.reference.focus}"
  reference-swatch-brand-dot:
    backgroundColor: "{colors.reference.brand-dot}"
  reference-swatch-body:
    backgroundColor: "{colors.reference.body}"
  reference-swatch-body-ink:
    backgroundColor: "{colors.reference.body-ink}"
  reference-swatch-research:
    backgroundColor: "{colors.reference.research}"
  reference-swatch-rail:
    backgroundColor: "{colors.reference.rail}"
  reference-swatch-dark-paper:
    backgroundColor: "{colors.reference.dark-paper}"
  reference-swatch-dark-surface:
    backgroundColor: "{colors.reference.dark-surface}"
  reference-swatch-dark-soft:
    backgroundColor: "{colors.reference.dark-soft}"
  reference-swatch-dark-ink:
    backgroundColor: "{colors.reference.dark-ink}"
  reference-swatch-dark-muted:
    backgroundColor: "{colors.reference.dark-muted}"
  reference-swatch-dark-line:
    backgroundColor: "{colors.reference.dark-line}"
  reference-swatch-dark-line-strong:
    backgroundColor: "{colors.reference.dark-line-strong}"
  reference-swatch-dark-good:
    backgroundColor: "{colors.reference.dark-good}"
  reference-swatch-dark-warn:
    backgroundColor: "{colors.reference.dark-warn}"
  reference-swatch-dark-bad:
    backgroundColor: "{colors.reference.dark-bad}"
  button-primary:
    backgroundColor: "{colors.reference.yellow}"
    textColor: "{colors.reference.ink}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.reference.ink}"
    textColor: "{colors.reference.yellow}"
  button-secondary:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg}"
  card-surface:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg}"
    rounded: "{rounded.md}"
    padding: "24px"
  badge-status:
    backgroundColor: "{colors.reference.yellow}"
    textColor: "{colors.reference.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  terminal-canvas:
    backgroundColor: "{colors.neutral}"
  light-button-primary:
    backgroundColor: "{colors.reference.ink}"
    textColor: "{colors.reference.yellow}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  light-button-primary-hover:
    backgroundColor: "{colors.reference.yellow}"
    textColor: "{colors.reference.ink}"
  light-button-secondary:
    backgroundColor: "{colors.light.bg}"
    textColor: "{colors.light.fg}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  light-button-secondary-hover:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg}"
  light-card-surface:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg}"
    rounded: "{rounded.md}"
    padding: "24px"
  light-badge-status:
    backgroundColor: "{colors.reference.yellow}"
    textColor: "{colors.reference.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  dark-body:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.fg-soft}"
  dark-line-counter:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.muted}"
  dark-section-rule:
    backgroundColor: "{colors.dark.hairline}"
  dark-active-rule:
    backgroundColor: "{colors.dark.hairline-strong}"
  dark-live-dot:
    backgroundColor: "{colors.dark.dot}"
  dark-signal-label:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.dot-strong}"
  dark-error-mark:
    backgroundColor: "{colors.dark.error}"
  dark-warning-mark:
    backgroundColor: "{colors.dark.warn}"
  dark-orchid-point:
    backgroundColor: "{colors.dark.orchid-accent}"
  light-body:
    backgroundColor: "{colors.light.bg}"
    textColor: "{colors.light.fg-soft}"
  light-line-counter:
    backgroundColor: "{colors.light.bg}"
    textColor: "{colors.light.muted}"
  light-section-rule:
    backgroundColor: "{colors.light.hairline}"
  light-active-rule:
    backgroundColor: "{colors.light.hairline-strong}"
  light-live-dot:
    backgroundColor: "{colors.light.dot}"
  light-signal-label:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.dot-strong}"
  light-error-mark:
    backgroundColor: "{colors.light.error}"
  light-warning-mark:
    backgroundColor: "{colors.light.warn}"
  light-orchid-point:
    backgroundColor: "{colors.light.orchid-accent}"
  orchid-swatch-50:
    backgroundColor: "{colors.orchid.s50}"
  orchid-swatch-100:
    backgroundColor: "{colors.orchid.s100}"
  orchid-swatch-200:
    backgroundColor: "{colors.orchid.s200}"
  orchid-swatch-300:
    backgroundColor: "{colors.orchid.s300}"
  orchid-swatch-400:
    backgroundColor: "{colors.orchid.s400}"
  orchid-swatch-500:
    backgroundColor: "{colors.orchid.s500}"
    textColor: "{colors.light.fg}"
  orchid-swatch-600:
    backgroundColor: "{colors.orchid.s600}"
  orchid-swatch-700:
    backgroundColor: "{colors.orchid.s700}"
  orchid-swatch-800:
    backgroundColor: "{colors.orchid.s800}"
  orchid-swatch-900:
    backgroundColor: "{colors.orchid.s900}"
  orchid-swatch-950:
    backgroundColor: "{colors.orchid.s950}"
---

## Overview

A Swiss-editorial terminal portfolio engineered for Hamza Rana (@ranahamza16), directly inspired by the stark, high-trust visual grammar of agentcommunity.org/goalcup and the Agent Community brand system. The aesthetic fuses light-first IDE precision—numbered editorial sections (01–07), hairline structural grids, live timezone synchronization, monospace telemetry tickers, and interactive architecture diagrams—with unhurried typographic clarity. Every visual element earns its pixel budget: warm paper and charcoal surfaces carry structure and hierarchy, while a single invariant red signal dot marks live status, the brand period, and input carets. No generic SaaS purple gradients, no floating glass blobs, and no decorative noise.

## Colors

Source · [Goal Cup](https://agentcommunity.org/goalcup), Chromium at 1440px on 2026-12-24. The reference block records the loaded --gc-* values and sampled surfaces. The outer body is white. Use the event shell’s paper as the portfolio canvas. Light is the initial theme. The reference dark variables define the other theme. Store runtime values only in src/styles/tokens.css and expose utilities through @theme inline.

- --bg and --surface use paper and raised paper. --fg and --fg-soft use ink. --muted and --muted-strong use the measured secondary ink. Decorative separators use --hairline. Use --hairline-strong or ink for functional boundaries.
- --accent is Goal Cup yellow, a single named hue without a dedicated ramp. --accent-ink is the dark ink for yellow fills. --accent-soft uses the measured soft paper. Mint, lavender, sky and peach provide secondary fills. The default CTA pairs ink with yellow, reversing on hover. Clock digits sit on ink. Use --accent-text for small highlights and --accent-mark for rules, charts and the beam.
- Use accent for primary actions, current navigation, reading progress, syntax markers, badges, stack tags, selected stage, expanded plus, active nodes and edges, chart focal values, beam, link hover and full-bleed hero shader. Orchid is an optional persisted legacy variant. No gradients, shadows or red fills.
- Preserve --dot and --dot-strong in both themes. Use signal red only for the wordmark period, live pulse, terminal caret and one diagram focal point. The reference brand dot is red.
- Focus uses --focus. Text needs 4.5:1, large display text and meaningful graphics need 3:1. For functional colors use the first passing whole-percent sRGB mix toward the theme ink. Hero bounds include a one-channel rounding allowance. Preserve original decorative rules.

| Application | Original | Backdrop | Original ratio | Adjusted | Ratio |
| --- | --- | --- | ---: | --- | ---: |
| Yellow text and numbered nodes | #f7dc43 | #f6f3ec | 1.24 | #7c7029 | 4.505 |
| Yellow rules and chart marks | #f7dc43 | #f6f3ec | 1.24 | #9b8c2f | 3.063 |
| Pastel secondary text, worst cell | #66685e | #d2c5ef | 3.50 | #55574e | 4.537 |
| Light control border | #a9a79d | #f6f3ec | 2.18 | #8f8d84 | 3.003 |
| Dark control border | #6a6e62 | #22251e | 2.97 | #6b6f63 | 3.018 |
| Light warning text | #a2670a | #f6f3ec | 4.23 | #9b630a | 4.530 |
| Dark hero labels | #b8bbaf | #5e5726 | 3.76 | #caccc0 | 4.503 |
| Dark hero focus | #8c78ca | #5e5726 | 1.97 | #ad9ed3 | 3.002 |
| Light orchid hero labels | #66685e | #deb4d1 | 3.12 | #4e5048 | 4.505 |
| Light orchid hero focus | #8c78ca | #deb4d1 | 2.04 | #6f609c | 3.018 |
| Light hero focus | #8c78ca | #f5e696 | 2.94 | #8a76c6 | 3.033 |
| Dark orchid hero focus | #8c78ca | #693860 | 2.42 | #9d8ccf | 3.034 |

## Typography

Load all three families exclusively via next/font/google (SIL OFL / Apache 2.0) to guarantee zero layout shift and clean licensing for public GitHub hosting. Never commit or subset Fontshare ITF-licensed fonts into this repository.
- Display (Inter Tight, weights 500, 600, 700): Hero H1 (clamp(2.5rem, 6vw, 4.25rem)), section H2 (2rem–2.5rem), and project H3 (1.25rem–1.5rem). Apply tight tracking (-0.035em on hero H1, -0.025em on H2) and tight line height (1.02–1.15).
- Body (Inter, weights 400, 500): Long-form descriptions, case-study abstracts, service details, and FAQ answers at 16px (1rem, line-height: 1.6), constrained to a maximum reading measure of 65ch.
- Technical & Metadata (JetBrains Mono, weights 400, 500): Terminal tickers (1>_, 168EOF), line-progress counter (042 / 168), live PKT/visitor timestamps, stack tags (FastAPI · Celery · React), keyboard shortcuts (⌘K), and CLI commands. Always enable font-variant-numeric: tabular-nums on timers, counters, and metrics so digits never jitter.

## Layout

Strict 12-column desktop grid centered inside max-width: 1200px with 24px horizontal gutters on desktop (16px on mobile) and a dedicated 40px left editorial rail (hidden below lg: 1024px) displaying vertical terminal line indices synced to scroll progress.
- Spacing Scale: Strict 8px baseline grid (8px, 16px, 24px, 32px, 48px, 64px) with a 4px micro-step reserved for icon-to-label alignment and badge padding.
- Section Rhythm: Major numbered bands (01–07) separate with a full-bleed 1px solid var(--hairline) divider and 96px–112px vertical padding on desktop (64px on mobile). Every section opens with a left-aligned Inter Tight H2 (H1 in the hero) followed by a concise 1–2 line thesis. Sections carry no index/category eyebrow.
- Responsive Collapse:
- >= 1024px (lg): 12-column split grids (2-up flagship project cards, 4-column service matrix, sticky top jump bar and left terminal gutter rail).
- 768px–1023px (md): 2-column grids; hero timezone bar wraps cleanly into a horizontally scrollable strip with progressive edge blur.
- < 768px (sm): Single-column stack, swipeable Throw Deck (card-stack) for secondary project artifacts, compact sticky mobile header with 44px × 44px minimum touch targets.

## Elevation & Depth

Zero drop shadows in either theme; tonal layers and 1px hairlines carry all visual separation.
- Level 0 (Canvas): --bg (#0a0a0a / #ffffff).
- Level 1 (Cards, Terminals, Diagram Frames): --surface (#1a1a1a / #f5f5f5) bounded by 1px solid var(--hairline).
- Level 2 (Interactive Hover / Active Panels): Border intensifies from --hairline to --hairline-strong; no vertical box-shadow bloom.
- Level 3 (Overlays — ⌘K Command Menu & Morphing Case-Study Dialog): --bg surface with 1px solid var(--hairline-strong) and a backdrop scrim (rgba(0, 0, 0, 0.72) + backdrop-filter: blur(8px)).

## Shapes

Architectural sharpness across every container—never puffy pill cards or oversized 24px SaaS corners.
- Cards & Code/Diagram Panels: 8px (--radius-md) or 0px when fused inside a hairline bento matrix where shared inner borders divide cells.
- Buttons & Inputs: 4px (--radius-sm) for tactile precision.
- Status Pills & Live Badges: 9999px (--radius-full) strictly for compact 1-line status tags (SYSTEM: READY, LEADMAP, Available for hire · PKT).
- Portrait Photography: Sharp 4px corners with grayscale editorial treatment (grayscale contrast-105).

## Motion & Micro-interaction

Motion obeys interface-craft restraint: animations must orient the user or demonstrate real system state, never entertain passively. Wrap the root app in `<MotionConfig reducedMotion="user">` and `<LazyMotion features={domAnimation}>`.
- Scroll Engine: Lenis smooth scroll (lerp: 0.1, duration: 1.2) synced to Motion's frame loop (autoRaf: false); automatically bypassed when prefers-reduced-motion: reduce is active.
- Hero Shader Control: @paper-design/shaders-react Dithering fills section 01 including the clock strip behind a theme-specific --bg legibility veil. Its colorFront uses --accent, defaulting to yellow with an optional orchid alternative. Within the hero, --muted resolves to --muted-strong for dial contrast. Use the scoped hero contrast adjustments above. Keep the shader loop at speed 0.6. Pin the visible frame at 4200 initially, release it during fine mouse hover or keyboard focus across the hero and clocks, then hold the reached frame on exit. Coarse pointers stay static. Explain idle and disabled states visibly. Persist both the opt-out and explicit consent to override reduced motion for this shader alone. Use size 3, scale 1.1 and 1.06 overscan for up to 8px of pointer shift per axis. Yellow uses 50% light and 70% dark veils. Orchid uses 70% light and 60% dark.
- Interactive Micro-Timing:
- Hover/focus border transitions: 150ms–180ms CSS transitions (transform, opacity, border-color only).
- Tab/Nav sliding indicators (layoutId): spring { stiffness: 450, damping: 34 }.
- Morphing case-study dialogs: shared-layout transition (320ms enter, 150ms exit) supporting Escape and click-outside dismissal.
- Digits & CLI reveals: odometer digit slides on clock/counters; text-scramble (30ms step, capped at 400ms, disabled on touch devices and reduced motion) solely on hover/mount of monospace tags.

## Voice & Content Strategy

Write like a systems engineer authoring an RFC or technical release note: concise, literal, verifiable, zero fluff.
- Keep all copy in `src/data/portfolio.ts`. Use only facts from ranahamza16.github.io and reuse none of its UI. Keep campus affiliations separate from employment, project URLs empty until verified and service scope, pricing and SLA as `[TODO]`.
- Headlines: Short, declarative sentence case (Selected work, Systems & architecture, How I ship). Avoid exclamation marks and hollow superlatives ("world-class", "passionate guru", "cutting-edge synergy").
- Project Microcopy: Lead with what the system does and the concrete runtime stack (LeadMap uses FastAPI and Celery to handle lead research in the background. It integrates Google Places and lets users configure scoring). Surface real stack labels (FASTAPI, CELERY, POSTGRESQL).
- Action Labels: Literal verbs with directional typographic arrows (Explore LeadMap ↗, Source code ↗, Download CV ↓, Copy address, Disable motion, Enable motion).

## Components

Every interactive component MUST implement five explicit states: default, hover, focus-visible (2px solid var(--focus) with 2px offset), active/pressed, and disabled or loading/error where asynchronous.
- Primary Button (button-primary): Ink and accent pair, 4px radius, 44px height, monospace 14px label. Zero red backgrounds.
- Secondary Button (button-secondary): Canvas fill (bg-bg), 1px solid var(--hairline-strong), shifts to --surface on hover.
- Hairline Matrix Card (card-surface): --surface background, 1px solid var(--hairline), transitions border to --hairline-strong on hover. Contains top monospace index + status badge, Inter Tight title, --muted-strong description, stack tags, and footer action row.
- Interactive Terminal Window: Top bar with three muted monochrome dots (never macOS red/yellow/green dots) + illustrative monospace path (~/leadmap/lead-research.sh), JetBrains Mono body, blinking --dot cursor.
- Copy Email Control: Inline monospace email + Copy icon button that morphs to Copied ✓ for 2000ms with aria-live="polite" confirmation.
- Accordion (FAQ): Hairline-separated rows (border-b border-hairline), left monospace index (01–05), Inter Tight question, rotating + icon, smooth height collapse.

## Do's and Don'ts


- DO use CSS semantic tokens (var(--bg), var(--surface), var(--fg), var(--muted-strong), var(--hairline), var(--dot)) exclusively across every component.
- DO verify the Disable motion control freezes the hero shader by pinning its visible frame and render a crisp CSS dot-grid fallback if WebGL2 fails to initialize.
- DO use @phosphor-icons/react (regular for 16px chrome, duotone for 24–32px feature icons) with aria-hidden="true" on decorative icons and explicit aria-label on icon-only buttons.
- DO keep all verified links (ranahamxa098@gmail.com, github.com/ranahamza16, linkedin.com/in/hamza-rana16, /resume.pdf) intact and never fabricate metrics, employers, or testimonials.
- DON'T put red (--dot) on button backgrounds, card fills, or section banners.
- DON'T mix Neo-brutalist thick borders, Retro UI shadows, unDraw cartoon illustrations, or generic purple-pink SaaS hero gradients into this interface.
- DON'T install GSAP, Anime.js, Moment.js, or Lucide duplicates alongside Motion and Phosphor Icons.
- DON'T use line-number ink for card descriptions. Use --muted-strong.

Follow [ARCHITECTURE.md](ARCHITECTURE.md) for the binding stack, providers, content and registry contracts. See [WIREFRAME.md](WIREFRAME.md) for each state and breakpoint.
