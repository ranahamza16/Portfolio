# Hamza Rana · Structural wireframes

Use [DESIGN.md](DESIGN.md) for tokens, [ARCHITECTURE.md](ARCHITECTURE.md) for runtime and registry checks, [AGENTS.md](AGENTS.md) for gates and [MODULES.md](MODULES.md) for delivery order. The diagrams show reading order and column spans. Brackets indicate controls, “if verified” reserves a conditional slot, and short labels stand for the full copy in `src/data/portfolio.ts`. Omit unavailable optional rows and their spacing.

## Frame and rhythm

- **Desktop ≥1024px.** Reserve a 40px left terminal gutter outside the centered 12-col `max-w-[1200px]` content frame. Allow 24px outer insets and 24px gaps. At full width each track is 78px. Fused cells meet on a shared 1px rule centered in the gap. The rail is continuous through 00–07. Numbers in it are illustrative scroll positions.
- **Tablet 768–1023px.** Hide the rail. Use two equal tracks with 24px insets and gap. Collapse navigation into the command trigger, wrap four-up groups to two and span long text, tabs and clocks across both.
- **Mobile 390px.** Below 768px stack one column with 16px insets (358px usable at 390px), 16px gap and no rail. Only clocks, tabs and the optional deck scroll horizontally within their bounds. Keep controls at least 44px square and wrap long strings.
- **8px rhythm.** Full-bleed `1px solid var(--hairline)` above 01–07. Give each band 112px top and bottom on desktop, 96px tablet and 64px mobile. Start with the heading (H1 in the hero, H2 elsewhere), 16px to thesis, 32px to content. Allow 48px between major groups, 24px card padding, 16px between text blocks and 8px within action groups. Reserve the 4px micro-step for icons and badges.
- **Surfaces.** Section 01 layers a 70% --bg veil between full-bleed Dithering and all content, including the timezone strip. Use --bg canvas, --fg titles and --fg-soft body. Cards use --surface with 1px --hairline and 8px radius, zero for fused cells. All card secondary text uses --muted-strong. Reserve --muted for canvas ticks and line numbers. No shadows. Use --dot only for the .hamza dev period, live pulse, terminal caret and a single diagram focal point. Use Goal Cup paper by default, charcoal in dark mode, tinted service cells, ink clock tiles and yellow badges. Apply the hero contrast adjustments in DESIGN.md.

## Type schedule

Sizes are CSS px at a 16px root, desktop / 390px. Timing and type tokens come from DESIGN.md. Use tabular numbers for clocks, counters and metrics. Keep prose within 65ch.

| Token | Family | Size | Weight | Line height | Tracking | Slot |
|---|---|---:|---:|---:|---:|---|
| headline-display | Inter Tight | 68 / 40 | 700 | 1.02 | -0.035em | H1, fluid `clamp(2.5rem, 6vw, 4.25rem)` |
| headline-lg | Inter Tight | 40 / 32 | 600 | 1.08 | -0.025em | H2 |
| headline-md | Inter Tight | 24 / 20 | 600 | 1.2 | -0.015em | H3, FAQ questions, wordmark |
| body-lg | Inter | 18 | 400 | 1.6 | -0.005em | Hero lead |
| body-md | Inter | 16 | 400 | 1.6 | 0em | Thesis, abstract, answers, descriptions |
| body-sm | Inter | 14 | 400 | 1.55 | 0em | Captions, dates, feedback |
| label-lg | JetBrains Mono | 14 | 500 | 1.4 | 0.02em | Actions, tabs, email, clocks, terminal |
| label-md | JetBrains Mono | 12 | 500 | 1.35 | 0.06em | Index, nav, tags, badges |
| label-sm | JetBrains Mono | 11 | 400 | 1.3 | 0.08em | Rail, ticks |

## Shared state contract

Apply these states to every applicable slot below. Static text and structural cells stay out of the tab order.

| State | Visual and interaction contract |
|---|---|
| default | Primary uses the ink and yellow pair. Secondary --bg with --fg ink and 1px --hairline-strong. Buttons 44px high, 12px × 20px padding, 4px radius. Status badges 4px × 12px, 9999px radius. |
| Accent | Start light with data-accent="default". Restore optional orchid from hamza.accent after mount. Use --accent and --accent-ink for CTAs, badges, tags and clocks, --accent-text for nav, gutter, selected tab, plus and text links, --accent-mark for progress, beam, chart focal series and active edges. The shader follows --accent. |
| hover | Primary reverses ink and accent, secondary becomes --surface. Strengthen interactive borders to --hairline-strong over 180ms. Underline text links with --accent-text. |
| focus-visible | Immediate 2px solid var(--focus) outline, 2px offset, clear of sticky header and clipping. Match pointer disclosures on focus. |
| active / pressed | Strong border and visible underline, check or expanded indicator. Expose current, selected, expanded or pressed semantics as appropriate. Use stiffness 450 and damping 34 for moving selection indicators. |
| disabled / loading | Prevent repeat input, keep readable labels, reserve dimensions with a static hairline skeleton and mark busy regions. |
| empty / error | Hide absent optional records and false destinations. Keep useful static content. Announce failures politely, expose retry for recoverable operations and restore focus. |
| prefers-reduced-motion: reduce | Native scrolling, static shader, instant selection, digits and disclosures. Stop pulse, caret blink, scramble, beam, fades, springs and morphs. Preserve all controls. |

Command Menu and case studies use a centered --bg panel with a 1px --hairline-strong edge, 72% black scrim and 8px backdrop blur. Leave 16px mobile insets. Focus inside on open, trap Tab, dismiss via Escape, close control or outside click, then return to trigger unless navigating. Use Phosphor regular 16px chrome with accessible names. All unlabeled layout and text slots belong to their section file. Vendor display names await the slug checks in ARCHITECTURE.md.

## 00 · Shell and navigation

`src/components/shell/site-header.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|001 | .hamza dev (2)   Work Services Systems Process Profile Contact (8)    |
|    | [Command] [Theme] (2) in same sticky row above at right               |
|    | Progress (12)   001 >_  ...  050 / 168  ...  168 EOF                  |
|    | Overlay (6 centered)   [Search] [Close] / matching destinations       |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| .hamza dev    [Menu] [Theme]      |
| Progress / 050 of 168             |
| Menu opens over page              |
| [Search]                  [Close] |
| Matching destinations             |
+-----------------------------------+
```

**Slots.** Sticky 64px desktop and 56px mobile. Use Motion Primitives `animated-background` for the current anchor, Unlumen Command Menu for ⌘K / Ctrl+K and the mobile menu, `@magicui/scroll-progress` for the 1px progress line and `@magicui/number-ticker` for the counter. The decorative rail spans 001–168. Active nav text, progress hairline and gutter syntax markers use the shared accent roles.

**Behavior.** Skip to main content. Track mounted sections only, offset anchor targets by header height plus 8px. Arrow through matches and press Enter to navigate. Empty search results offer Clear. Retain native links if the menu fails. Theme toggles dark/light with a named pressed state.

## 01 · Hero

`src/components/sections/hero-section.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|023 | Hamza Rana / lead (8)                Dithering across full backdrop   |
|    | Status + Multan, Pakistan (8)             Four short facts (4)        |
|    | [Explore Work] [Download CV] (8)                           [Pause]    |
|    | Multan / Visitor / San Francisco / New York / London / Dubai (12)     |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| Hamza Rana     Status if verified |
| Multan, Pakistan / lead           |
| Four facts                        |
| [Explore Work] [Download CV]      |
|               [Disable motion]    |
| Multan / Visitor / more ->        |
+-----------------------------------+
```

**Slots.** `@paper-design/shaders-react@0.0.84` Dithering across full backdrop with --accent ink behind the veil, `@magicui/dot-pattern` fallback, `@magicui/blur-fade` on entry. Motion Primitives `sliding-number` owns clock digits. `@unlumen/progressive-blur` marks overflowing strip edges. The four facts cover FastAPI, React, IT infrastructure and 3D reconstruction. Keep the hero fact indices neutral above the shader.

**Behavior.** Verify availability before showing the live badge. Link to Work once mounted and serve /resume.pdf. Start with static dots and clock placeholders. Use native Intl.DateTimeFormat for the six zones in ARCHITECTURE.md, UTC on failure. The full hero, including its timezone strip, stays still until a fine pointer hovers it or keyboard focus is inside. Bottom-right Disable motion stores the opt-out in `hamza.pause`; show “Hover to animate” beside the control unless reduced motion or opt-out is active. Reduced motion, opt-out, coarse pointers, hidden tab and window blur keep motion static. First idle and explicit disable/reduced states use `speed={0}` and `frame={4200}`. Hover runs at 0.18; pointer exit stops with `speed={0}` and holds its reached frame without resetting `frame`. Keep one shader instance through hover cycles. On WebGL2 failure retain dots and offer retry.

## 02 · Selected work

`src/components/sections/work-section.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|045 | Heading and thesis (12)                                               |
|    | LeadMap (6)                       | EduIG-Pipeline (6)                |
|    | Image / title / summary / tags    | Image / title / summary / tags    |
|    | [Explore LeadMap]                 | [Explore EduIG-Pipeline]          |
|    | Secondary archive if verified (12)                     [Prev] [Next]  |
|    | Dialog (8 centered)   [Close] / case study / workflow / trace         |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| Heading / thesis                  |
| LeadMap image / summary / tags    |
| [Explore LeadMap]                 |
| EduIG-Pipeline image / summary    |
| Tags / [Explore EduIG-Pipeline]   |
| Archive if verified [Prev] [Next] |
| Dialog overlays stack     [Close] |
+-----------------------------------+
```

**Slots.** Motion Primitives `morphing-dialog` and `text-scramble` own case studies and monospace tags. Use `@magicui/border-beam` for one hover or focus pass. Inside LeadMap, `@magicui/terminal` shows three monochrome dots, path and caret. Kokonut AI Tool Calls illustrates background tasks, lookup and scoring. Add the shared SeeCode trace in M6. `@kokonutui/card-stack` owns the optional Throw Deck. Use --accent-mark for the beam and --accent for status badge fills.

**Behavior.** Reserve 16:9 media for /leadmap.jpg and /eduig.jfif with descriptive fallback. Scramble at 30ms steps up to 400ms on mount or hover, never touch. Dialog enters in 320ms and exits in 150ms. Label workflow examples illustrative. Keep project demo and repository URLs null and controls absent until verified. Hide an empty archive. Support swipe, arrow keys and buttons with disabled endpoints.

## 03 · Services

`src/components/sections/services-section.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|067 | Heading and thesis (12)                                               |
|    | 01 Web (3)      | 02 APIs (3)     | 03 Data (3)     | 04 IT (3)       |
|    | Icon / H3       | Icon / H3       | Icon / H3       | Icon / H3       |
|    | Description     | Description     | Description     | Description     |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| Heading / thesis                  |
| 01 Full-Stack Web Development     |
| 02 Backend APIs & Task Queues     |
| 03 Data Collection & Visualization|
| 04 IT Infrastructure              |
+-----------------------------------+
```

**Slots.** `@magicui/bento-grid` owns four equal fused cells. Each starts with label-md index and a 24px duotone `@phosphor-icons/react/ssr` icon, followed by H3, body-md and verified skill tags. Use the full mobile labels at every width. Service indices use ink on pastel cells.

**Behavior.** Keep capability cells static. Shared seams remain 1px. Omit missing details, including internal `[TODO]` scope, pricing and SLA. No fabricated offers or inactive action rows.

## 04 · Systems and research

`src/components/sections/systems-section.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|089 | Heading (12) + abstract (8)                                           |
|    | LeadMap trace (6)                 | EduIG-Pipeline rig (6)            |
|    | [Node] -> [Node] / details        | [Stage] / isometric SVG / details |
|    | Fig. 1 if verified (12)   chart + table / sparkline + table           |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| Heading / abstract                |
| LeadMap trace / node list         |
| Selected node details             |
| EduIG-Pipeline SVG / stage list   |
| Selected stage details            |
| Fig. 1 if verified                |
| Chart + table / sparkline + table |
+-----------------------------------+
```

**Slots.** SeeCode (`Aryanutkarsh/seecode`) owns the LeadMap hover trace. Anatomy (`wheresryan22/anatomy`) owns the EduIG-Pipeline four-tone server SVG and one client wrapper. `@bklit/bar-chart` and `@bklit/sparkline` own Fig. 1 only with verified data. Use --chart-1 through --chart-5 and text labels. Highlight the active node and edge with --accent-text.

**Behavior.** Focus, hover or tap a node to inspect its route. Pin selection with Enter and clear with Escape. Keep a text path on failure. Load near viewport via `next/dynamic` with `ssr: false` and a hairline skeleton. Each chart has an immediate sibling `sr-only` table with matching units and rows. On error reveal the table and retry. Without rows omit the figure and its imports at runtime.

## 05 · Engineering process

`src/components/sections/process-section.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|111 | Heading and thesis (12)                                               |
|    | 01 Spec (3)     | 02 Build (3)    | 03 Deploy (3)   | 04 Monitor (3)  |
|    | Selected stage (12)   title / explanation / handoff                   |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| Heading / thesis                  |
| [Spec] [Build] [Deploy] [Monitor] |
| Selected stage                    |
| Explanation / handoff             |
+-----------------------------------+
```

**Slots.** Local semantic tablist with Motion Primitives `animated-background`. Map the four tabs to Architecture & Spec, Rapid Prototype, Production Hardening and Handoff & Telemetry. Use H3 for the selected stage and body-md for its proposed process. Use --accent-text for the selected tab and --accent-mark for its indicator.

**Behavior.** Start on Spec. Left/Right and Home/End move and select with roving focus. Keep the selected tab in view and connect it to its tabpanel. If interaction fails keep the ordered text readable. Never present stages as service guarantees.

## 06 · Profile, affiliations and FAQ

`src/components/sections/profile-faq-section.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|133 | Heading and thesis (12)                                               |
|    | Portrait (4)      Biography / education / skills / links (8)          |
|    | Campus affiliations (6)           | 90-day activity if verified (6)   |
|    | FAQ 01-05 (12)   question                                    [+]      |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| Heading / thesis                  |
| Portrait / bio / education        |
| Skills / CV / GitHub / LinkedIn   |
| Campus affiliations               |
| Activity if verified              |
| FAQ 01-05                     [+] |
| Expanded answer                   |
+-----------------------------------+
```

**Slots.** Grayscale /profile.jpeg at 4:5, 4px radius, contrast-105. Local profile and separate campus list. Kokonut Uptime Card (CD-14) owns verified 90-day activity only. Motion Primitives `disclosure` owns five indexed FAQ rows with H3 questions, Phosphor plus and body-md answers. Use --accent-text for the open disclosure plus.

**Behavior.** On image failure retain name and studies. Let affiliations span 12 columns without activity. Never conflate campus roles with employment. Hide empty employment, certification and testimonial arrays. Start disclosures closed. Enter or Space toggles aria-expanded, rotating the plus and expanding the answer while retaining focus.

## 07 · Contact and footer

`src/components/sections/contact-footer.tsx`

```text
Desktop 12-col | 40px rail | spans in parentheses
+----+-----------------------------------------------------------------------+
|155 | Heading and thesis (12)                                               |
|    | [Say hello] (6)                   | Email + [Copy address] (6)        |
|    | Phone / GitHub / LinkedIn (12)                                        |
|    | Navigate (3)    | Projects (3)    | Capabilities (3)| Connect (3)     |
+----+-----------------------------------------------------------------------+

Mobile 390px
+-----------------------------------+
| Heading / thesis                  |
| [Say hello]                       |
| ranahamxa098@gmail.com            |
| [Copy address] / feedback         |
| Phone / GitHub / LinkedIn         |
| Navigate                          |
| Projects                          |
| Capabilities                      |
| Connect                           |
+-----------------------------------+
```

**Slots.** Local mailto CTA, phone and social anchors. SmoothUI `button-copy` only, with Phosphor copy icon and zero GSAP dependencies. The local sitemap uses H3 group names and body-md links. Projects point to internal cases until external destinations are verified. Use --accent-text for link underlines on hover.

**Behavior.** Copy ranahamxa098@gmail.com on activation. Disable duplicate requests while pending. Announce “Copied ✓” via `aria-live="polite"` for 2000ms then restore Copy address. On denial or missing clipboard keep the address selectable and offer manual copy and retry. Hide empty destinations.
