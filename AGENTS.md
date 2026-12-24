# Hamza Rana · Portfolio build rules

Read [DESIGN.md](DESIGN.md), [ARCHITECTURE.md](ARCHITECTURE.md) and [WIREFRAME.md](WIREFRAME.md) first. Their complete contracts bind every module. Follow [MODULES.md](MODULES.md) in order. Stop after each report for explicit approval.

- Build the Goal Cup Swiss terminal design from scratch. Use ranahamza16.github.io for facts only. All copy in `src/data/portfolio.ts`. Separate campus roles from jobs. No invented claims, metrics or URLs. Hide empty records and links. Keep scope, pricing and SLA `[TODO]`.
- Next.js 15/16 App Router, React 19, strict TS 5, Tailwind v4, shadcn CLI 3.0. Pages requires static export and unoptimized images. Retain preview builds.
- Define values only in `src/styles/tokens.css`. No TSX hex or bracket colors. Light first, full dark parity. Goal Cup yellow is default, orchid optional. Card secondary text uses --muted-strong. Reserve --dot for .hamza dev period, live pulses, carets and one diagram point. No red fills on buttons or panels. Respect orchid ink rules.
- Only Inter Tight, Inter and JetBrains Mono via next/font/google. Never commit or subset Fontshare. Phosphor client and /ssr imports with optimizePackageImports. Hide decorative icons and name controls. No custom lucide-react.
- `import * as m from "motion/react-m"` under MotionConfig reducedMotion="user" and LazyMotion domAnimation. Only Motion frame.update drives lenis/react with autoRaf false. Reduced motion uses native scroll. No gsap, animejs, direct framer-motion, moment or date wrappers. Use Intl.DateTimeFormat.
- Pin @paper-design/shaders-react@0.0.84. Guard WebGL2 with @magicui/dot-pattern. Keep the shader loop at speed 0.6. Pin the visible frame at 4200 initially, release it during fine mouse hover or keyboard focus across the hero and clocks, then hold the reached frame on exit. Coarse pointers stay static. Explain idle and disabled states visibly. Persist both the opt-out and explicit consent to override reduced motion for this shader alone.
- Import audited local ui, kokonutui and charts primitives. Verify slugs first. SmoothUI button-copy only, zero GSAP. SeeCode LeadMap and Anatomy EduIG-Pipeline per architecture. Every @bklit chart needs next/dynamic, ssr false, hairline skeleton and sibling sr-only table. Ban @bklitui/ui/charts.
- Cover hover, focus-visible, pressed, disabled, skeleton, empty, retry and reduced motion. Verify keyboard access and focus return.

## Mandatory pre-commit gates

M0 runs the design gate and documentation checks only. From M1 run all four before completion.

1. `npx -p @google/design.md designmd lint DESIGN.md` — zero warnings or errors.
2. `pnpm typecheck && pnpm lint` — both pass.
3. `npx @e18e/cli` — zero redundant legacy dependencies.
4. `GITHUB_PAGES=true pnpm build` — serve the export and verify zero SSR or hydration errors.
