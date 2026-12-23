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
| `src/styles/tokens.css` | Only semantic value definitions. Dark default, light parity, orchid opt-in and chart aliases 1–5 |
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
- [ ] Inspect SmoothUI button-copy only. Reject any GSAP dependency, including transitive ones.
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

## Runtime boundaries

**Theme and type.** Load only Inter Tight, Inter and JetBrains Mono via `next/font/google`. Never commit or subset Fontshare. Match DESIGN.md for all tokens and contrast, including --muted-strong on cards. No raw hex or arbitrary color brackets in TSX. Use @phosphor-icons/react for clients and @phosphor-icons/react/ssr on servers. Hide decorative icons and label controls. No lucide-react in custom code.

**One frame subscription.** Nest `<MotionConfig reducedMotion="user">`, `<LazyMotion features={domAnimation}>`, theme state and `<ReactLenis root options={{ autoRaf: false, lerp: 0.1, duration: 1.2 }} ref={lenisRef}>`. Use `import * as m from "motion/react-m"` and Motion controls from `motion/react`. Register `frame.update(update, true)` once. Pass its millisecond timestamp to `lenisRef.current?.lenis?.raf(timestamp)`. Call `cancelFrame(update)` on cleanup and on reduced motion, bypass Lenis and keep native anchors. Never add another RAF, gsap, animejs or a direct framer-motion dependency. Use measured transforms and opacity for shared transitions within domAnimation.

**ShaderBackdrop.** Start with @magicui/dot-pattern over --bg for SSR. After mount probe `document.createElement("canvas").getContext("webgl2")` inside try/catch. Guard Dithering or DotGrid with an error boundary and handle context loss, restoring the static pattern on failure. Read and write the explicit Pause background preference under `localStorage["hamza.pause"]` defensively, falling back to memory. Derive frozen state from explicit pause OR useReducedMotion(). Use `speed={0}` and `frame={4200}` when frozen, otherwise `speed={0.18}`. Never overwrite the saved choice with an OS setting.

**Clocks.** Hydrate stable placeholders first. Use one shared instant per tick and native Intl.DateTimeFormat only. Compare Multan (Asia/Karachi, UTC+5), visitor (resolved timezone), San Francisco (America/Los_Angeles), New York (America/New_York), London (Europe/London) and Dubai (Asia/Dubai). Fall back to UTC for an invalid zone. Clear timers on unmount. Avoid live announcements each second. No moment or date wrappers.

**Systems.** In M6 use SeeCode (Aryanutkarsh/seecode) for LeadMap. Share the trace with the M4 dialog. Connect FastAPI, Celery tasks, Google Places lookup and configurable scoring. Label the terminal and Kokonut AI Tool Calls preview as illustrative workflow steps without implying an AI service. Use Anatomy (wheresryan22/anatomy) for EduIG-Pipeline collection, processing and visualization. Pass static four-tone SVG from eduig-flow as children to one thin `"use client"` eduig-rig. Use stable IDs for focus, hover and tap. Keep a readable text route.

**Fig. 1.** Define `next/dynamic` imports at module scope in the client figure with `{ ssr: false, loading: () => <HairlineSkeleton /> }`. Mount charts only near the viewport and only with verified data. Reserve the final dimensions. Keep a sibling `<table className="sr-only">` immediately after each chart in server output, with caption, scoped headers, units and identical rows. Preserve the table through loading and failure, offer retry and a visible table fallback. No fabricated telemetry.

## Content contract

In `src/data/portfolio.ts` type identity, studies, skills, affiliations, projects, services, process, FAQ, contacts and optional records separately. Preserve rand.md section 1 including Hamza Rana, Multan, Pakistan, BS Computer Science at FAST NUCES Peshawar (2024–2028 expected), earlier education, coursework, AWS basic and Docker learning. Check semester and availability before publishing. AWS Cloud Club Co-Lead and MLSA Society MEDIA contributor (Sep 2025–Jun 2026), NUTECH volunteer (Nov 2024) are campus roles. Participation is separate from professional certification.

Keep LeadMap and EduIG-Pipeline URLs null until verified. Never emit # placeholders. Attribute the reported 80% result only to LeadMap test users if used. Keep archive, employment, certifications, testimonials and activity hidden without evidence. Keep service scope, pricing and SLA as `[TODO]` internally. Retain ranahamxa098@gmail.com, +92 329-7846113, https://github.com/ranahamza16, https://linkedin.com/in/hamza-rana16 and /resume.pdf.
