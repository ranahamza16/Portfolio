# Hamza Rana · Architecture

[DESIGN.md](DESIGN.md), [WIREFRAME.md](WIREFRAME.md), [AGENTS.md](AGENTS.md) and [MODULES.md](MODULES.md) jointly govern every module. The following contracts apply throughout. Build the Swiss editorial terminal layout of agentcommunity.org/goalcup from scratch. ranahamza16.github.io supplies verified content only. No legacy UI, styles or scripts.

## Build targets

Next.js 15/16 App Router, React 19, strict TypeScript 5, Tailwind CSS v4, shadcn CLI 3.0 and pnpm. Render the page as static Server Components with small interactive client boundaries. No request-time APIs, server actions, runtime secrets or remote data requirements. Keep the same root-relative paths on preview and GitHub Pages.

```ts
// next.config.ts contract
const pages = process.env.GITHUB_PAGES === "true"
export default {
  output: pages ? "export" : undefined,
  images: { unoptimized: pages },
  experimental: { optimizePackageImports: ["@phosphor-icons/react"] },
}
```

Run `pnpm build` with the flag unset for normal previews. With `GITHUB_PAGES=true pnpm build` serve `out/` at the domain root, preserving `_next/`. Check asset paths and hydration in both builds.

## Repository map

| Path | Responsibility |
|---|---|
| `rand.md` | Original consolidated reference. Module order and strict constraints here supersede earlier alternatives. |
| `DESIGN.md` · `ARCHITECTURE.md` · `AGENTS.md` | Visual tokens, system boundaries and gates |
| `WIREFRAME.md` · `MODULES.md` | Slot geometry and ordered work ledger |
| `package.json` · `pnpm-lock.yaml` · `.gitignore` | Scripts, pinned dependency graph and generated file exclusions |
| `tsconfig.json` · `next-env.d.ts` · `eslint.config.mjs` · `postcss.config.mjs` | Strict types, generated Next declarations, lint and CSS build |
| `next.config.ts` · `components.json` | Target switch and registry aliases |
| `public/resume.pdf` · `public/profile.jpeg` · `public/leadmap.jpg` · `public/eduig.jfif` | Verified assets copied from the content source |
| `src/app/layout.tsx` · `src/app/page.tsx` | Font variables, global CSS, provider root and ordered server composition |
| `src/lib/utils.ts` | Shared class merging via clsx and tailwind-merge |
| `src/styles/tokens.css` | Only semantic value definitions. Light default, dark parity, Goal Cup yellow with optional orchid and chart aliases 1–5 |
| `src/styles/globals.css` | Import tailwindcss, lenis/dist/lenis.css and tokens. Map via @theme inline. Pulse and caret keyframes stop under reduced motion |
| `src/data/portfolio.ts` | Strict types and all copy, metadata, accessible names, contacts, links and chart rows |
| `src/components/providers/app-providers.tsx` | Client preferences and frame subscription |
| `src/components/shell/site-header.tsx` | 00 sticky nav, command menu, theme and line rail |
| `src/components/sections/hero-section.tsx` | 01 client shader boundary, pause, clocks and CTAs |
| `src/components/sections/work-section.tsx` | 02 client dialogs, terminal, workflow steps and guarded deck |
| `src/components/sections/services-section.tsx` | 03 server matrix and SSR icons |
| `src/components/sections/systems-section.tsx` | 04 server abstract, diagrams, figure and accessible table |
| `src/components/diagrams/leadmap-flow.tsx` | SeeCode JSON-driven client trace |
| `src/components/diagrams/eduig-flow.tsx` · `src/components/diagrams/eduig-rig.tsx` | Anatomy server geometry and single client controller respectively |
| `src/components/charts/figure.tsx` | Client visibility gate, dynamic imports, loading and retry |
| `src/components/sections/process-section.tsx` | 05 lifecycle tabs |
| `src/components/sections/profile-faq-section.tsx` | 06 portrait, studies, skills, affiliations, activity and disclosures |
| `src/components/sections/contact-footer.tsx` | 07 contact, clipboard and sitemap |
| `src/components/ui/*` · `src/components/kokonutui/*` · `src/components/charts/*` | Local registry source. Exact normalized destinations by module in MODULES.md |

## Registry contract

`components.json` after initialization

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/styles/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "@magicui": "https://magicui.design/r/{name}.json",
    "@kokonutui": "https://kokonutui.com/r/{name}.json",
    "@bklit": "https://ui.bklit.com/r/{name}.json",
    "@unlumen": "https://ui.unlumen.com/r/{name}.json"
  }
}
```

In M1 use `pnpm add motion lenis @phosphor-icons/react clsx tailwind-merge`, `pnpm add --save-exact @paper-design/shaders-react@0.0.84` and `pnpm dlx shadcn@3.0 init`. Apply the config above. Add primitives only in the owning module via `pnpm dlx shadcn@3.0 add <verified-name-or-URL>`. Normalize local paths before import.

### Slug and source checklist

These are candidates from the brief. Record actual resolution and check each item in its module.

- [ ] Inspect registry JSON or shadcn search for @magicui/{scroll-progress,number-ticker,dot-pattern,blur-fade,terminal,border-beam,bento-grid}, @kokonutui/card-stack and @bklit/{bar-chart,sparkline}.
- [ ] Confirm @unlumen/progressive-blur and Command Menu against ui.unlumen.com installation docs, including @unlumen vs @unlumen-ui. Resolve any namespace mismatch before add.
- [ ] Resolve Kokonut Uptime Card (CD-14) and AI Tool Calls via kokonutui.com/mcp. Verify public access, props and dependencies.
- [ ] Check `https://motion-primitives.com/c/{name}.json` for animated-background, morphing-dialog and text-scramble. Verify sliding-number and disclosure via Motion Primitives CLI before import.
- [x] Inspect SmoothUI button-copy only. Reject any GSAP dependency, including transitive ones.
- [ ] Inspect every generated file and lockfile diff. Validate licenses, React 19 props, local paths, keyboard semantics and Tailwind v4 tokens. Strip hardcoded colors and gradients. Require zero `@bklitui/ui/charts` imports. Report unresolved items before substitution.

### M3 registry resolutions

All four JSON endpoints returned HTTP 200 with the expected item names. shadcn 3.0 installed the verified payloads in staging. Only the adapted TSX files under `src/components/ui/` entered the application. The registry install did not change M1 CSS or dependencies.

| Registry item | Verified source | Local adaptation |
|---|---|---|
| `@magicui/dot-pattern` | [dot-pattern.json](https://magicui.design/r/dot-pattern.json) | `dot-pattern.tsx` tiles a static SVG on the server without random animation or client measurement. |
| `@magicui/blur-fade` | [blur-fade.json](https://magicui.design/r/blur-fade.json) | `blur-fade.tsx` uses motion/react-m and keeps first paint readable. |
| Motion Primitives sliding-number | [sliding-number.json](https://motion-primitives.com/c/sliding-number.json) | `sliding-number.tsx` uses tabular digits and percentage translation in place of react-use-measure. |
| `@unlumen-ui/progressive-blur` | [progressive-blur.json](https://ui.unlumen.com/r/progressive-blur.json) | The [shadcn directory](https://ui.shadcn.com/r/registries.json) calls the registry `@unlumen-ui`. The configured `@unlumen` alias resolves this slug to the same URL. `progressive-blur.tsx` masks only overflowing edges using semantic tokens. |

The M3 motion preference hook subscribes to changes using the same media query as M1. The installed Motion 12 hook alone snapshots the initial setting. Only explicit user choices update `hamza.pause`.

### M4 registry resolutions

The Motion Primitives `morphing-dialog` and `text-scramble` JSON endpoints returned the requested public items. The Magic UI `terminal` and `border-beam` and Kokonut UI `card-stack` registry JSON endpoints also returned the requested item names. `pnpm dlx shadcn@3.0 add` installed all six verified payloads in a disposable staging app. The first sandboxed install could not fetch shadcn's neutral color metadata because network DNS was unavailable; the same staging command then completed with network access. No dependency or lockfile changes were made to the portfolio.

| Registry item | Verified source and declared dependencies | Local adaptation |
|---|---|---|
| Motion Primitives `morphing-dialog` | [morphing-dialog.json](https://motion-primitives.com/c/morphing-dialog.json), declares `motion` and a local click-outside hook. | `src/components/ui/morphing-dialog.tsx` uses native `<dialog>`, measured `getBoundingClientRect()` FLIP transforms, a full-viewport backdrop surface that catches clicks outside the centered panel, M2's focus-trap pattern, native focus return, `data-lenis-prevent`, `useLenis()` plus overflow locking. Removed `layoutId`, projection, portal and Lucide import. Uses DESIGN.md's 320ms/150ms easings and instant reduced-motion close. |
| Motion Primitives `text-scramble` | [text-scramble.json](https://motion-primitives.com/c/text-scramble.json), declares `motion`. | `src/components/ui/text-scramble.tsx` keeps final accessible text in the DOM, runs only on mount or fine-pointer hover, uses 30ms intervals capped at 390ms, and disables on coarse touch or reduced motion. Uses no animation package API. |
| `@magicui/terminal` | [terminal.json](https://magicui.design/r/terminal.json), no registry-declared dependencies; source imports React, `motion/react` and the project `cn` utility. | `src/components/ui/terminal.tsx` retains the terminal slot with three muted dots, a data-owned path, JetBrains Mono, and the existing reduced-motion-safe `.caret-blink`. Removed sequence measurement and animation code. |
| `@magicui/border-beam` | [border-beam.json](https://magicui.design/r/border-beam.json), declares `motion`. | `src/components/ui/border-beam.tsx` emits one `--accent-mark` outline pass on card hover/focus and returns no animation under reduced motion. Removed the infinite loop and hardcoded color defaults. |
| `@kokonutui/card-stack` | [card-stack.json](https://kokonutui.com/r/card-stack.json), declares `lucide-react` and `motion`; its source also imports Radix icons, includes default commerce cards and a custom RAF physics loop. | `src/components/kokonutui/card-stack.tsx` is rendered only behind `portfolio.archive.length > 0`. It has no default/demo cards, custom RAF, or color props; it supports touch swipe, arrow keys, previous/next buttons and disabled endpoints. |
| Kokonut UI `ai-tool-calls` | Public `search_components` and `get_component` were resolved through [Kokonut UI's MCP](https://kokonutui.com/mcp); item `ai-tool-calls`, source v1.1.0, MIT. Upstream props: optional `prompt`, `calls`, `answer`, `className`; `ToolCallItem` has `id`, `tool`, `running`, `done`, `detail`, `result`, `state`, `error`, `duration`, `icon`. Registry source declares `lucide-react` and `motion` and also imports Radix icons. | `src/components/kokonutui/ai-tool-calls.tsx` preserves the tool-call state and call fields used by this portfolio but removes demo prompts/answers, fake duration playback, and all icon dependencies. M4 passes only the data-owned illustrative queue, Places lookup and scoring steps; no external AI service is implied. Empty, pending and error states remain available for local fixtures. |

Every local M4 component was audited for direct `framer-motion`, `lucide-react`, GSAP, animejs, measurement hooks, hardcoded color values and registry defaults. The local files use existing React, Motion, Lenis and `cn` dependencies only; the M4 package and lockfile diff is empty.

### M5 registry resolution

| Registry item | Verified source and declared dependencies | Local adaptation |
|---|---|---|
| `@magicui/bento-grid` | `https://magicui.design/r/bento-grid.json`, verified with `pnpm dlx shadcn@3.0 add https://magicui.design/r/bento-grid.json --yes` in a disposable staging project. The payload declares `@radix-ui/react-icons` and registry dependency `button`. | `src/components/ui/bento-grid.tsx` retains only the presentational grid and item slots. The action card, icon, button and motion styles were removed; no registry dependency remains in the app. Local React and `cn` are used with semantic `--hairline` and `--surface` tokens. No package or lockfile changes. |

`src/components/sections/services-section.tsx` is a static Server Component. It uses SSR Phosphor duotone icons, the four data-owned proposed capabilities and skill tags, and a shared 1px grid seam. The cells contain no controls, destinations, hover affordance or client dependency. Commercial `[TODO]` values are kept in `src/data/portfolio.ts` outside the rendered service records.

### M6 sources and rendering

All four public sources resolved. The diagram projects are authoring tools. Their interaction and drawing conventions are implemented locally in React with original SVG geometry.

| Source | Audit and adaptation |
|---|---|
| [SeeCode](https://github.com/Aryanutkarsh/seecode) · [MIT](https://github.com/Aryanutkarsh/seecode/blob/HEAD/LICENSE) | The ordered LeadMap steps drive a hover trace, numbered route and detail panel. Section and dialog use separate ID prefixes. |
| [Anatomy](https://github.com/wheresryan22/anatomy) · [MIT](https://github.com/wheresryan22/anatomy/blob/HEAD/LICENSE) | EduIG uses a server-rendered four-tone isometric stack. One client rig receives it as children and matches layer IDs with stage buttons. Both routes share selection logic. |
| [@bklit/bar-chart](https://ui.bklit.com/r/bar-chart.json) · [MIT](https://github.com/bklit/bklit-ui/blob/main/LICENSE) | Declares motion plus registry chart-context, chart-animation, grid, chart-tooltip, patterns, chart-parent-size and gradients. Retained single-series band layout and a zero baseline. |
| [@bklit/sparkline](https://ui.bklit.com/r/sparkline.json) · [MIT](https://github.com/bklit/bklit-ui/blob/main/LICENSE) | Declares d3-shape and motion plus registry chart-context and chart-animation. Retained ordered points, linear scaling and a line path. |

Both registry JSON requests returned HTTP 200 in disposable staging. The React 19 adaptations use tokenized inline SVG and typed rows. They omit the upstream animation, tooltip, D3 and lazy-child introspection code. No dependencies were added. Each series assumes comparable units. The server omits the figure when rows are empty. Otherwise each panel observes a 240px viewport margin, reserves 192px and retains its server-rendered table. A failed import reveals the table. Retry requests the module directly to bypass the cached lazy result.

### M7 registry resolutions

| Component | Source and audit | Local behavior |
|---|---|---|
| Motion Primitives `disclosure` | [Registry JSON](https://motion-primitives.com/c/disclosure.json) returned HTTP 200 before the shadcn 3.0 staging install. It declares only `motion`. | A native button controls a stable answer ID. Local `motion/react-m` animates height and opacity under domAnimation without projection. Reduced motion sets zero duration. A noscript paragraph exposes the answer. |
| Kokonut CD-14 `uptime-card` | [MCP](https://kokonutui.com/mcp) search_components and get_component resolved [uptime-card](https://kokonutui.com/r/uptime-card.json), v1.0.0, MIT, @dorianbaffier. Optional title, services (names, incidents and missing days), days, endDate, className and div props. Declares lucide-react. | The server slot accepts only sourced activity counts within 90 days of the latest record. Missing days carry no uptime claim. No demo data, incident defaults, Lucide or Radix. The page omits the slot entirely when activity is empty. |

The process tabs reuse the existing animated-background without changes. The profile reads study dates, campus records and skill tiers directly from portfolio data. The portrait stays at its original path (85,463 bytes, progressive JPEG). No dependency changes.

### M8 registry resolution

The [SmoothUI Button Copy documentation](https://smoothui.dev/docs/components/button-copy) and [public button-copy JSON](https://smoothui.dev/r/button-copy.json) identify the component. The JSON declares motion and lucide-react. Its registry dependencies are smooth-button (Base UI React, class-variance-authority and motion), lib (motion) and tokens (no packages). The recursive registry audit and a disposable npm lock resolution with scripts disabled found no GSAP. The installed pnpm graph and project lockfile also contain no GSAP.

The local adaptation uses the existing Phosphor CopyIcon, motion/react-m and native Clipboard API. It removes SmoothButton, Base UI, CVA, Lucide, upstream styles, icon animation and artificial loading delays. A synchronous guard and disabled pending state prevent concurrent writes. A polite status announces success with a 2,000ms reset timer. Failure leaves the address selectable and provides retry and manual instructions. Only this control needs a client boundary in the footer.

## Runtime boundaries

**Theme and type.** Load only Inter Tight, Inter and JetBrains Mono via `next/font/google`. Never commit or subset Fontshare. Match DESIGN.md for all tokens and contrast, including --muted-strong on cards. No raw hex or arbitrary color brackets in TSX. Use @phosphor-icons/react for clients and @phosphor-icons/react/ssr on servers. Hide decorative icons and label controls. No lucide-react in custom code.

**One frame subscription.** Nest `<MotionConfig reducedMotion="user">`, `<LazyMotion features={domAnimation}>`, theme state and `<ReactLenis root options={{ autoRaf: false, lerp: 0.1, duration: 1.2 }} ref={lenisRef}>`. Use `import * as m from "motion/react-m"` and Motion controls from `motion/react`. Register `frame.update(update, true)` once. Pass its millisecond timestamp to `lenisRef.current?.lenis?.raf(timestamp)`. Call `cancelFrame(update)` on cleanup and on reduced motion, bypass Lenis and keep native anchors. Never add another RAF, gsap, animejs or a direct framer-motion dependency. Use measured transforms and opacity for shared transitions within domAnimation.

**ShaderBackdrop.** Start with @magicui/dot-pattern over --bg for SSR. After mount probe `document.createElement("canvas").getContext("webgl2")` inside try/catch. Guard Dithering or DotGrid with an error boundary and handle context loss, restoring the static pattern on failure. Read and write the explicit motion opt-out under `localStorage["hamza.pause"]` defensively, falling back to memory. Derive `frozen = paused || reduced || !active`, where active means mouse hover or focus inside the whole hero. Use `speed = frozen ? 0 : 0.18` and `frame = frozen ? ((paused || reduced || !hasPlayed) ? 4200 : undefined) : undefined`. The first idle and explicit opt-out/reduced states render frame 4200; after motion has run, hover exit holds the reached frame with speed 0 and no frame prop. Keep one persistent Dithering instance for the ready phase; hover only changes speed/frame and never remounts or re-probes it. Coarse pointer, hidden tab and window blur clear active. Never overwrite the saved choice with an OS setting.

**Clocks.** Hydrate stable placeholders first. Use one shared instant per tick and native Intl.DateTimeFormat only. Compare Multan (Asia/Karachi, UTC+5), visitor (resolved timezone), San Francisco (America/Los_Angeles), New York (America/New_York), London (Europe/London) and Dubai (Asia/Dubai). Fall back to UTC for an invalid zone. Clear timers on unmount. Avoid live announcements each second. No moment or date wrappers.

**Systems.** In M6 use SeeCode (Aryanutkarsh/seecode) for LeadMap. Share the trace with the M4 dialog. Connect FastAPI, Celery tasks, Google Places lookup and configurable scoring. Label the terminal and Kokonut AI Tool Calls preview as illustrative workflow steps without implying an AI service. Use Anatomy (wheresryan22/anatomy) for EduIG-Pipeline collection, processing and visualization. Pass static four-tone SVG from eduig-flow as children to one thin `"use client"` eduig-rig. Use stable IDs for focus, hover and tap. Keep a readable text route.

**Fig. 1.** Define `next/dynamic` imports at module scope in the client figure with `{ ssr: false, loading: () => <HairlineSkeleton /> }`. Mount charts only near the viewport and only with verified data. Reserve the final dimensions. Keep a sibling `<table className="sr-only">` immediately after each chart in server output, with caption, scoped headers, units and identical rows. Preserve the table through loading and failure, offer retry and a visible table fallback. No fabricated telemetry.

## Content contract

In `src/data/portfolio.ts` type identity, studies, skills, affiliations, projects, services, process, FAQ, contacts and optional records separately. Preserve rand.md section 1 including Hamza Rana, Multan, Pakistan, BS Computer Science at FAST NUCES Peshawar (2024–2028 expected), earlier education, coursework, AWS basic and Docker learning. Check semester and availability before publishing. AWS Cloud Club Co-Lead and MLSA Society MEDIA contributor (Sep 2025–Jun 2026), NUTECH volunteer (Nov 2024) are campus roles. Participation is separate from professional certification.

Keep LeadMap and EduIG-Pipeline URLs null until verified. Never emit # placeholders. Attribute the reported 80% result only to LeadMap test users if used. Keep archive, employment, certifications, testimonials and activity hidden without evidence. Keep service scope, pricing and SLA as `[TODO]` internally. Retain ranahamxa098@gmail.com, +92 329-7846113, https://github.com/ranahamza16, https://linkedin.com/in/hamza-rana16 and /resume.pdf.
