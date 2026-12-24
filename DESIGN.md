---
name: Hamza Rana — Swiss Terminal Portfolio
colors:
  primary: "#f5f5f5"
  secondary: "#c4c4c4"
  tertiary: "#f23a2f"
  neutral: "#0a0a0a"
  surface: "#1a1a1a"
  on-surface: "#f5f5f5"
  error: "#ef4444"
  light:
    bg: "#ffffff"
    surface: "#f5f5f5"
    fg: "#111111"
    fg-soft: "#222222"
    muted-strong: "#525252"
    muted: "#737373"
    hairline: "#e5e5e5"
    hairline-strong: "#d4d4d4"
    dot: "#e1261c"
    dot-strong: "#c41e15"
    error: "#dc2626"
    warn: "#d97706"
    orchid-accent: "#a82496"
  dark:
    bg: "#0a0a0a"
    surface: "#1a1a1a"
    fg: "#f5f5f5"
    fg-soft: "#e5e5e5"
    muted-strong: "#c4c4c4"
    muted: "#7a7a7a"
    hairline: "#2a2a2a"
    hairline-strong: "#3a3a3a"
    dot: "#f23a2f"
    dot-strong: "#ff4a3e"
    error: "#ef4444"
    warn: "#f59e0b"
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
  button-primary:
    backgroundColor: "{colors.dark.fg}"
    textColor: "{colors.dark.bg}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.dark.fg-soft}"
    textColor: "{colors.dark.bg}"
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
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted-strong}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  terminal-canvas:
    backgroundColor: "{colors.neutral}"
  light-button-primary:
    backgroundColor: "{colors.light.fg}"
    textColor: "{colors.light.bg}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  light-button-primary-hover:
    backgroundColor: "{colors.light.fg-soft}"
    textColor: "{colors.light.bg}"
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
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.muted-strong}"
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

A Swiss-editorial terminal portfolio engineered for Hamza Rana (@ranahamza16), directly inspired by the stark, high-trust visual grammar of agentcommunity.org/goalcup and the Agent Community brand system. The aesthetic fuses dark-first IDE precision—numbered editorial sections (01–07), hairline structural grids, live timezone synchronization, monospace telemetry tickers, and interactive architecture diagrams—with unhurried typographic clarity. Every visual element earns its pixel budget: neutral grayscale surfaces carry structure and hierarchy, while a single invariant red signal dot marks live status, the brand period, and input carets. No generic SaaS purple gradients, no floating glass blobs, and no decorative noise.

## Colors

The system defaults to Dark Mode (colors.dark.*) with full Light Mode parity (colors.light.*) via semantic CSS custom properties in src/styles/tokens.css. Never write raw hex values or arbitrary Tailwind bracket colors (bg-[#...]) inside .tsx files.
- Canvas & Surfaces (--bg, --surface): Near-black (#0a0a0a dark / #ffffff light) for the page canvas; subtle tonal step (#1a1a1a dark / #f5f5f5 light) for cards, terminal frames, and diagram panels.
- Typography Hierarchy (--fg, --fg-soft, --muted-strong, --muted): Primary headlines and key metrics use --fg (#f5f5f5 dark / #111111 light, >18:1 contrast on canvas). Body copy uses --fg-soft (#e5e5e5 / #222222). Secondary copy and ALL card subtitles sitting on --surface MUST use --muted-strong (#c4c4c4 dark = 9.98:1; #525252 light = 7.17:1). Reserve --muted (#7a7a7a / #737373) strictly for tertiary line numbers and ticks on --bg, as it dips below 4.5:1 on --surface.
- Structural Lines (--hairline, --hairline-strong): 1px borders (#2a2a2a / #e5e5e5) define every card, table, and section seam; --hairline-strong (#3a3a3a / #d4d4d4) marks active hover/focus borders.
- Signature Accent (--dot, --dot-strong): #f23a2f (dark) / #e1261c (light) is reserved exclusively for (1) the invariant . period in the .hamza dev wordmark, (2) the pulsing live availability dot, (3) active terminal carets, and (4) the single active focal point inside technical diagrams. Use --dot-strong (#ff4a3e dark / #c41e15 light) if short red text ever appears on --surface. Never apply red to button backgrounds or large card fills.
- Orchid is the default on first load (data-accent="orchid"). Toggle to grayscale (data-accent="default"). Remember the choice in hamza.accent after mount, with in-memory fallback. Use --accent only for the active nav link, reading-progress hairline, gutter syntax markers, section eyebrow indices outside the hero, hero shader ink, fifth chart series and service indices, selected tab indicator and label, open disclosure plus, active diagram node and edge, one border-beam pass, status badge text and link hover underlines.
- Keep grayscale surfaces, focus rings and geometry unchanged. No gradients or red button or panel fills. Require 4.5:1 minimum for orchid against the adjacent surface. Dark uses orchid.s500 (#db60ca, 6.16:1 on #0a0a0a). Light mode MUST step down to orchid.s700 (#a82496, 6.25:1 on #ffffff and 5.74:1 on #f5f5f5). If #db60ca is ever used as a pill fill, pair strictly with #111111 ink (5.88:1), never white text (3.21:1).
- Orchid swatches document the palette only. Rule, dot and mark backgrounds describe isolated strokes or glyphs. Pair error and warning marks with readable text and shape cues.
- Chart Tokens (--chart-1 .. --chart-5): Data visualizations in Bklit UI use grayscale tiers (--fg, --muted-strong, --muted, --hairline-strong) plus a single focal series (one diagram point only).

## Typography

Load all three families exclusively via next/font/google (SIL OFL / Apache 2.0) to guarantee zero layout shift and clean licensing for public GitHub hosting. Never commit or subset Fontshare ITF-licensed fonts into this repository.
- Display (Inter Tight, weights 500, 600, 700): Hero H1 (clamp(2.5rem, 6vw, 4.25rem)), section H2 (2rem–2.5rem), and project H3 (1.25rem–1.5rem). Apply tight tracking (-0.035em on hero H1, -0.025em on H2) and tight line height (1.02–1.15).
- Body (Inter, weights 400, 500): Long-form descriptions, case-study abstracts, service details, and FAQ answers at 16px (1rem, line-height: 1.6), constrained to a maximum reading measure of 65ch.
- Technical & Metadata (JetBrains Mono, weights 400, 500): Section indices (01–07), terminal tickers (1>_, 168EOF), line-progress counter (042 / 168), live PKT/visitor timestamps, stack tags (FastAPI · Celery · React), keyboard shortcuts (⌘K), and CLI commands. Always enable font-variant-numeric: tabular-nums on timers, counters, and metrics so digits never jitter.

## Layout

Strict 12-column desktop grid centered inside max-width: 1200px with 24px horizontal gutters on desktop (16px on mobile) and a dedicated 40px left editorial rail (hidden below lg: 1024px) displaying vertical terminal line indices synced to scroll progress.
- Spacing Scale: Strict 8px baseline grid (8px, 16px, 24px, 32px, 48px, 64px) with a 4px micro-step reserved for icon-to-label alignment and badge padding.
- Section Rhythm: Major numbered bands (01–07) separate with a full-bleed 1px solid var(--hairline) divider and 96px–112px vertical padding on desktop (64px on mobile). Every section opens with a left-aligned two-line eyebrow: monospace index + uppercase category (02 / SELECTED WORK) directly above an Inter Tight H2 and a concise 1–2 line thesis.
- Responsive Collapse:
- >= 1024px (lg): 12-column split grids (2-up flagship project cards, 4-column service matrix, sticky top jump bar and left terminal gutter rail).
- 768px–1023px (md): 2-column grids; hero timezone bar wraps cleanly into a horizontally scrollable strip with progressive edge blur.
- < 768px (sm): Single-column stack, swipeable Throw Deck (card-stack) for secondary project artifacts, compact sticky mobile header with 44px × 44px minimum touch targets.

## Elevation & Depth

Zero drop shadows in dark mode; tonal layers and 1px hairlines carry all visual separation.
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
- Hero Shader Control: @paper-design/shaders-react Dithering fills section 01 including the clock strip behind a 70% --bg legibility veil. Its colorFront uses --accent, defaulting to orchid with a user-selectable grayscale alternative. Within the hero, --muted resolves to --muted-strong for dial contrast. Light grayscale maps hero --muted-strong to --fg-soft. The shader runs at calm speed={0.18}. An explicit, keyboard-accessible Pause background button in the hero bottom corner toggles speed={0} at frame={4200}, persisted in localStorage and auto-paused under reduced motion.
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
- Action Labels: Literal verbs with directional typographic arrows (Explore LeadMap ↗, Source code ↗, Download CV ↓, Copy address, Pause background).

## Components

Every interactive component MUST implement five explicit states: default, hover, focus-visible (2px solid var(--fg) with 2px offset), active/pressed, and disabled or loading/error where asynchronous.
- Primary Button (button-primary): Monochrome inverted solid (bg-fg text-bg), 4px radius, 44px height, monospace 14px label. Zero red backgrounds.
- Secondary Button (button-secondary): Canvas fill (bg-bg), 1px solid var(--hairline-strong), shifts to --surface on hover.
- Hairline Matrix Card (card-surface): --surface background, 1px solid var(--hairline), transitions border to --hairline-strong on hover. Contains top monospace index + status badge, Inter Tight title, --muted-strong description, stack tags, and footer action row.
- Interactive Terminal Window: Top bar with three muted monochrome dots (never macOS red/yellow/green dots) + illustrative monospace path (~/leadmap/lead-research.sh), JetBrains Mono body, blinking --dot cursor.
- Copy Email Control: Inline monospace email + Copy icon button that morphs to Copied ✓ for 2000ms with aria-live="polite" confirmation.
- Accordion (FAQ): Hairline-separated rows (border-b border-hairline), left monospace index (01–05), Inter Tight question, rotating + icon, smooth height collapse.

## Do's and Don'ts


- DO use CSS semantic tokens (var(--bg), var(--surface), var(--fg), var(--muted-strong), var(--hairline), var(--dot)) exclusively across every component.
- DO verify Pause background freezes WebGL shaders to speed={0} and render a crisp CSS dot-grid fallback if WebGL2 fails to initialize.
- DO use @phosphor-icons/react (regular for 16px chrome, duotone for 24–32px feature icons) with aria-hidden="true" on decorative icons and explicit aria-label on icon-only buttons.
- DO keep all verified links (ranahamxa098@gmail.com, github.com/ranahamza16, linkedin.com/in/hamza-rana16, /resume.pdf) intact and never fabricate metrics, employers, or testimonials.
- DON'T put red (--dot) on button backgrounds, card fills, or section banners.
- DON'T mix Neo-brutalist thick borders, Retro UI shadows, unDraw cartoon illustrations, or generic purple-pink SaaS hero gradients into this interface.
- DON'T install GSAP, Anime.js, Moment.js, or Lucide duplicates alongside Motion and Phosphor Icons.
- DON'T place --muted (#737373 / #7a7a7a) text onto --surface cards (#f5f5f5 / #1a1a1a); promote card secondary text to --muted-strong.

Follow [ARCHITECTURE.md](ARCHITECTURE.md) for the binding stack, providers, content and registry contracts. See [WIREFRAME.md](WIREFRAME.md) for each state and breakpoint.
