# Hamza Rana · Module tracker

Complete one module at a time in order. Record evidence, mark its checkbox, report and stop for explicit approval. [AGENTS.md](AGENTS.md) governs every module. Follow [DESIGN.md](DESIGN.md), [ARCHITECTURE.md](ARCHITECTURE.md) and [WIREFRAME.md](WIREFRAME.md) together.

## Shared files and gates

Every module updates `MODULES.md`. In M2–M8 edit `src/app/page.tsx` for composition and `src/data/portfolio.ts` for copy, accessible names and verified records as needed. For each registry addition record resolution in `ARCHITECTURE.md` and update `package.json` and `pnpm-lock.yaml` if dependencies change. Paths below are normalized local filenames. Confirm registry slugs, props, licenses, imports and dependencies before adding any primitive. A display name or local filename does not establish an upstream slug.

**G1–G4** apply in full to each of M1–M8.

1. **G1** · `npx -p @google/design.md designmd lint DESIGN.md` returns zero errors and warnings.
2. **G2** · `pnpm typecheck && pnpm lint` both pass.
3. **G3** · `npx @e18e/cli` finds zero redundant legacy dependencies. Check generated source and lockfile for gsap, animejs, direct framer-motion, moment, date wrappers, custom lucide-react and private @bklitui/ui/charts imports. Reject prohibited additions.
4. **G4** · `GITHUB_PAGES=true pnpm build` emits `out/` with static export and unoptimized images. Serve at domain root and verify assets, anchors and zero SSR or hydration errors.

For M2–M8 test each new section on desktop and at 390px, dark and light, keyboard and touch, with and without reduced motion. Check hover, focus-visible, active, disabled, loading, empty and recoverable failure wherever applicable. Test conditional controls with isolated fixtures only. Keep unverified data out of the published build.

## M0 · Architecture, governance and structural wireframes

- [x] M0 complete
- **Files** · Create `DESIGN.md`, `ARCHITECTURE.md`, `AGENTS.md`, `WIREFRAME.md` and `MODULES.md` from `rand.md`. Keep the source intact.
- **Acceptance** · Ten ordered design sections with nested YAML, both build contracts, registry checklist, four governance gates, 16 layouts covering 00–07 and nine sequential modules. Documentation only.
- **Verify** · G1 and five-file consistency audit covering paths, tokens, registry names, prohibited packages, export and content guards. No scaffold or application gates.
- **Result** · Design lint passed with 0 errors and 0 warnings. Five-file audit passed. Registry installation checks remain with their owning modules.

## M1 · Core scaffold, tokens, fonts, schema and providers

- [x] M1 complete
- **Result** · Design lint, strict typecheck, ESLint, normal build and Pages export passed. Verified all four GitHub asset hashes, registry JSON, content guards and zero TSX color literals. Headless Brave at 1440px and 390px passed font, theme, motion change, reload and hydration checks. No interactive sections in M1.
- **Dependency review** · No redundant legacy direct dependencies. The additional e18e analyze command reported nine transitive duplicate-version warnings. pnpm dedupe --check and pnpm peers check passed. No incompatible version overrides applied.
- **Create** · `package.json`, `pnpm-lock.yaml`, `.gitignore`, `tsconfig.json`, `next-env.d.ts` (generated), `eslint.config.mjs`, `postcss.config.mjs`, `next.config.ts`, `components.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/utils.ts`, `src/styles/tokens.css`, `src/styles/globals.css`, `src/data/portfolio.ts`, `src/components/providers/app-providers.tsx`. Copy verified `public/resume.pdf`, `public/profile.jpeg`, `public/leadmap.jpg` and `public/eduig.jfif`.
- **Acceptance** · Next.js 15/16 App Router, React 19, strict TypeScript 5, Tailwind v4 and shadcn CLI 3.0. Match registry JSON and Phosphor optimization. Pin @paper-design/shaders-react@0.0.84. Load only Inter Tight, Inter and JetBrains Mono via next/font/google. Mirror dark, light and orchid tokens. Use MotionConfig and LazyMotion domAnimation, one Motion frame.update subscription for Lenis with autoRaf false, native reduced-motion scroll and cleanup.
- **Verify** · G1–G4 plus `pnpm build` with flag unset. Test provider remount and motion preference changes. Compare typed facts with rand.md. Check null project URLs, hidden optional arrays, separate affiliations and internal `[TODO]` service fields.

## M2 · 00 Shell, sticky navigation, command menu and gutter

- [x] M2 complete
- **Registry** · shadcn 3.0 installed Magic UI scroll-progress and number-ticker, Motion Primitives animated-background and UI.Unlumen command-menu from verified JSON. The documented @unlumen-ui and configured @unlumen resolve to the same /r/command-menu.json endpoint. Local adaptations reuse M1 preferences, Motion and Phosphor with native dialog controls. No new dependencies.
- **Result** · Design lint, TypeScript, ESLint, TSX color scan and Pages export passed. Brave at 1440px and 390px passed keyboard, focus, theme, navigation and reduced-motion checks, including 1023/1024px collapse. Clipboard success and denial used test doubles. Nine inherited transitive duplicate warnings remain unchanged.
- **Create** · `src/components/shell/site-header.tsx`, `src/components/ui/animated-background.tsx`, `src/components/ui/command-menu.tsx`, `src/components/ui/scroll-progress.tsx`, `src/components/ui/number-ticker.tsx`.
- **Acceptance** · Sticky .hamza dev header, theme switch, Unlumen Command Menu, Motion Primitives selection and Magic UI progress. Show the 40px rail only from 1024px. Only mounted sections receive links.
- **Verify** · G1–G4. Check 001–168 bounds, 1023/1024px collapse, skip link, ⌘K / Ctrl+K, no matches, arrows, Enter, Escape, focus trap and return. Recheck anchors as sections mount.

## M3 · 01 Pauseable shader hero and timezone sync

- [x] M3 complete
- **Result** · Design lint returned 0 errors and 0 warnings. Strict typecheck, ESLint, TSX color/import scans, preview and Pages builds passed. The e18e source analysis repeated the nine inherited transitive version warnings without new findings or overrides. The lockfile and existing portfolio records are unchanged. Registry resolutions are in ARCHITECTURE.md.
- **Browser evidence** · Headless Brave on the local export at 1440, 1024, 1023 and 390px passed theme and orchid changes, keyboard focus, pause persistence, motion preference changes, anchor offsets, résumé download and overflow checks. Mobile touch, disabled-link fixtures, blocked storage, WebGL2 absence, failed initialization, context loss and retry passed. The shader reported 0 at frame 4200 when frozen and 0.18 on resume. January/July offsets and invalid-zone UTC fallback matched fixtures. The development remount cleared its first clock interval and left one active. No browser console errors. Availability stays hidden and 02–07 remain temporary targets.
- **Create** · `src/components/sections/hero-section.tsx`, `src/components/ui/dot-pattern.tsx`, `src/components/ui/blur-fade.tsx`, `src/components/ui/sliding-number.tsx`, `src/components/ui/progressive-blur.tsx`.
- **Acceptance** · One H1, four facts, guarded status and CTAs, six native Intl.DateTimeFormat clocks. WebGL2 guard with @magicui/dot-pattern fallback. Persist explicit pause in localStorage independently of OS settings.
- **Verify** · G1–G4. Test reload, blocked storage, missing WebGL2, context loss, `speed={0}` at `frame={4200}`, resume at 0.18, UTC fallback, timezone offsets, timer cleanup and résumé download.

## M4 · 02 Selected work, dialogs and Throw Deck

- [x] M4 complete
- **Accepted M3 visual deviation** · The hero’s Dithering shader renders as a masked lower band, leaving the text and project facts clear while preserving the animated backdrop.
- **M4 asset prep** · Re-encoded public/leadmap.jpg as a 1536 × 1024 progressive JPEG at q80 with metadata removed. Size 13,821,446 → 378,809 bytes (97.3% smaller). SHA-256 d2d436082a40ddfd26ec150e56bc83abbf83b0731f2d438a893617ef9e956489 → 39d825be7af8814060f0cade6a2166b8cd569e8d9c241c8da1db8ae5a194f757. JPEG SOF2 verified and no APP metadata segments. public/eduig.jfif is 5,752 bytes, unchanged, so no optimization needed.
- **M4 registry** · Motion Primitives morphing-dialog and text-scramble, Magic UI terminal and border-beam, Kokonut card-stack and MCP-resolved AI Tool Calls verified and adapted; exact payload URLs, props, dependencies and changes are recorded in ARCHITECTURE.md. No application dependency changes.
- **Create** · `src/components/sections/work-section.tsx`, `src/components/ui/morphing-dialog.tsx`, `src/components/ui/text-scramble.tsx`, `src/components/ui/terminal.tsx`, `src/components/ui/border-beam.tsx`, `src/components/kokonutui/ai-tool-calls.tsx`, `src/components/kokonutui/card-stack.tsx`.
- **Modify** · `src/app/page.tsx`, `src/data/portfolio.ts`, `ARCHITECTURE.md`, `MODULES.md`.
- **Acceptance** · LeadMap and EduIG-Pipeline open separate accessible case studies. Label LeadMap workflow illustrative. No project links until verified, no empty archive. Reserve the trace integration for M6.
- **Verify** · G1–G4. Check Explore Work destination, image failure, dismissal, focus restoration, touch scramble suppression and deck swipe, arrows and endpoints with fixture data. Confirm no placeholder links in export.
- **Result** · Post-fix G1 design lint: 0 errors and 0 warnings (one informational note). G2 `pnpm typecheck && pnpm lint`: passed. G3 `npx @e18e/cli analyze` reports 9 inherited transitive duplicate-version warnings and exits 1; there are no dependency or lockfile changes from M4. G4 `GITHUB_PAGES=true pnpm exec next build --webpack`: passed and emitted static `/` and `/_not-found`. The default Turbopack build cannot bind its worker process in this sandbox (`binding to a port - Operation not permitted`); the authorized webpack build path succeeds. Running `npx @e18e/cli` without `analyze` prints usage only.
- **Browser evidence** · The exported root was checked at 1440, 1024, 1023 and 390px; work cards reflowed without document overflow, and light/dark plus orchid theme controls worked. Both case studies rendered their own verified copy, the LeadMap result retained “test users,” and the modal locked background scroll, focused Close on open, and returned focus after Escape and Close. The updated full-screen backdrop handler covers the viewport. At 390px the dialog retained 16px side gutters and scrollable content. The unmounted archive stayed absent; TSX scans found no raw hex colors or prohibited imports, and the export has no `href="#"`.
- **State checks** · The loading and `onError` image fallback, coarse-pointer and reduced-motion scramble guards, reduced-motion modal/beam paths, and empty/pending/error tool-call branches were reviewed in source. An isolated deck fixture passed swipe, arrow-key and disabled-endpoint checks.
- **M4 supplemental browser matrix** · Chromium ran at 1440, 1024, 1023 and 390px in dark, light and orchid. All 12 combinations had zero horizontal overflow; the work cards used 2/2/2/1 columns. Explore Work landed at `#work`, with the section top at 72.1px and the sticky header bottom at 64px.
- **Image-failure fixtures** · `/leadmap.jpg` and `/eduig.jfif` were intercepted separately on the static export. Both kept the descriptive `role="img"` fallback, project title, summary and tags. Measured card bounds changed by 0px in each case.
- **Dialog and focus fixtures** · Real pointer clicks at `(20, 400)` on both scrims closed the dialog and returned focus to the triggering case-study control. Tab and Shift+Tab stayed inside the open dialog. Browser-measured panel animations were 320ms enter and 150ms exit; under reduced motion the panel had zero animations and closing completed in under 100ms.
- **Scramble, beam and terminal fixtures** · Fine-pointer hover changed the Google Places API tag and restored it in 275ms with 30ms steps; the implementation caps at 13 steps / 390ms. A coarse-touch context (`any-pointer: coarse`, one touch point) and a reduced-motion context left the text unchanged. Hover and focus each retained one border-beam rectangle with neutral `--hairline-strong` stroke (`rgb(58, 58, 58)`), distinct from `--dot`; reduced motion rendered zero beam rectangles. The terminal showed exactly three matching monochrome dots; its caret used `caret-blink` normally and `animation-name: none` under reduced motion.
- **Deck fixture** · A real touch swipe moved Fixture Two to Fixture One; ArrowRight and ArrowLeft moved between both cards. Next and Previous mouse clicks now work, and each endpoint disables its corresponding button. This caught and fixed parent pointer capture swallowing button clicks: `pointerDown` now ignores events originating inside a button.
- **Console** · Zero page errors, console errors or hydration errors across the normal responsive/theme, dialog, touch and reduced-motion runs. The intentionally blocked image requests produce expected network-failure messages; Chromium also emitted non-error Next LCP, reduced-motion info and headless WebGL driver warnings.
- **Implementation and content audit** · The card-to-dialog morph uses measured `getBoundingClientRect()` FLIP transforms and opacity with `LazyMotion domAnimation`; it uses neither `domMax` nor `layoutId`. Scroll locking coordinates `data-lenis-prevent`, `useLenis().stop()/start()` and root overflow, with no second RAF. The `8003dda..67db077` content diff only appends `work` copy in `src/data/portfolio.ts`; dates, designations, affiliations and availability are untouched.

| Registry resolution | Verified source and slug | M4 adaptation |
| --- | --- | --- |
| Motion Primitives · `morphing-dialog` | `https://motion-primitives.com/c/morphing-dialog.json` | Measured FLIP dialog with native `<dialog>` and focus restoration. |
| Motion Primitives · `text-scramble` | `https://motion-primitives.com/c/text-scramble.json` | 30ms fine-pointer scramble with touch and reduced-motion guards. |
| Magic UI · `terminal` | `https://magicui.design/r/terminal.json` | Three neutral dots and reduced-motion-safe caret. |
| Magic UI · `border-beam` | `https://magicui.design/r/border-beam.json` | One neutral one-shot pass; no `--dot` stroke. |
| Kokonut UI · `card-stack` | `https://kokonutui.com/r/card-stack.json` | Empty-data-safe touch, keyboard and button navigation; no demo cards or custom RAF. |
| Kokonut UI MCP · `ai-tool-calls` | `https://kokonutui.com/mcp` · `search_components` + `get_component`; slug `ai-tool-calls`, v1.1.0, MIT | Verified source item adapted to data-owned illustrative steps with empty, pending and error states. |

## M5 · 03 Services hairline matrix

- [x] M5 complete
- **Create** · `src/components/sections/services-section.tsx` and `src/components/ui/bento-grid.tsx`. **Edit** `src/app/page.tsx` (replace the services placeholder only), `src/data/portfolio.ts` (capability descriptions, existing skill tags and accessible names), `ARCHITECTURE.md` (registry resolution) and `MODULES.md` (M5 evidence).
- **Acceptance** · Render four proposed capabilities from portfolio data in a static Server Component. Use 24px duotone Phosphor SSR icons, full labels at all widths, shared 1px seams and `--muted-strong` descriptions. Keep service scope, pricing and SLA as `[TODO]` in `src/data/portfolio.ts` only and absent from rendered/exported output. No offers, clients, metrics, guarantees, destinations, hover affordance or focusable matrix cells.
- **Verify** · G1 design lint; G2 typecheck and lint; G3 e18e analysis with inherited duplicate warnings separated; G4 normal build attempt plus served static Pages export. Scan TSX for raw hex/arbitrary colors and banned imports. Browser matrix at 1440/1024/1023/390px × dark/light/orchid: 4/4/2/1 columns, full labels stay visible and wrap where needed without overflow, exactly shared 1px seams, readable `--muted-strong` contrast, no matrix tab stops or hydration/console errors, and readable with JavaScript disabled. Grep export for TODO and placeholder text.
- **Registry** · `pnpm dlx shadcn@3.0 add https://magicui.design/r/bento-grid.json --yes` succeeded in a disposable staging project. The registry declares `@radix-ui/react-icons` and `button`; the adapted static grid strips the action card and both unused dependencies. Repository package and lockfile are unchanged.
- **Gates** · G1 `npx -p @google/design.md designmd lint DESIGN.md`: 0 errors, 0 warnings, 1 informational token summary. G2 `pnpm typecheck && pnpm lint`: passed. G3 `npx @e18e/cli analyze`: exit 1 only for nine inherited duplicate-version advisories (`semver`, `hookified`, `hashery`, `@eslint-community/eslint-utils`, `eslint-visitor-keys`, `postcss`, `ignore`, `glob-parent`, `picomatch`); no M5 dependency or override. G4 `GITHUB_PAGES=true pnpm exec next build --webpack`: passed and emitted static `/` and `/_not-found`. Both `pnpm build` and `GITHUB_PAGES=true pnpm build` hit Turbopack's sandbox `binding to a port: Operation not permitted` while processing CSS; webpack completed.
- **Browser matrix** · Chromium served the export at 1440, 1024, 1023 and 390px in dark, light and orchid (12 combinations). All matched 4/4/2/1 columns, had zero overflow and shared 1px seams, and kept all four full labels. The long label wraps at 390px. `--muted-strong` contrast measured 9.98:1 in dark/orchid and 7.17:1 in light. Matrix items have no tab stops, pointer cursor or hover change; reduced-motion reports 0s transition. No-JS output stays readable; page, console and hydration errors: 0.
- **Content and previews** · No raw hex/arbitrary-color classes or banned imports in M5 TSX. The export has no `TODO` or “coming soon”; the Services section has no placeholder/TBD copy. A whole-export search for the word `placeholder` still finds the existing command-menu search input attribute and framework strings. `pnpm dev` is running at `http://localhost:3000`; the static export is served at `http://localhost:4173`.

## M6 · 04 Systems, diagrams and Fig. 1

- [x] M6 complete
- **Create** · `src/components/sections/systems-section.tsx`, `src/components/diagrams/leadmap-flow.tsx`, `src/components/diagrams/eduig-flow.tsx`, `src/components/diagrams/eduig-rig.tsx`, `src/components/charts/figure.tsx`, `src/components/charts/bar-chart.tsx`, `src/components/charts/sparkline.tsx`. **Edit** `src/components/sections/work-section.tsx` to share the trace.
- **Acceptance** · SeeCode LeadMap trace in both locations with unique IDs. Anatomy EduIG-Pipeline server SVG passed to a single client wrapper. Verified data only for @bklit/bar-chart and @bklit/sparkline. Client next/dynamic with ssr false, hairline skeleton and sibling sr-only table per chart.
- **Verify** · G1–G4. Test hover, focus, tap, text routes, no chart requests before viewport proximity, empty data, chunk failure and retry. Compare captions, units and rows with charts. Verify zero private chart imports.

- **Frame** · Prep commit `1851e6b` removed the extra rail inset and restored Services anchor focus. Header, hero, work and services shared left edges of 64/64/140px at 1024/1280/1440px respectively.
- **Gates** · Design lint returned 0 errors and 0 warnings. Typecheck and ESLint passed. TSX scans found no hex, arbitrary colors, banned imports or private chart imports. e18e analyze exited 1 with the same nine inherited duplicate advisories as M5. No package or lockfile changes. Normal Turbopack could not bind the CSS worker port in the sandbox. `GITHUB_PAGES=true pnpm exec next build --webpack` prerendered the root and not-found routes successfully.
- **Export** · Chromium at 1440/1024/1023/390px in dark, light and orchid passed all 12 runs with aligned frames, no horizontal overflow, no console or hydration errors and no requests for either chart chunk. Empty chartRows omitted Fig. 1. Both ordered routes and details were readable with JavaScript disabled. Hover, focus, Tab, Enter pin, Escape clear and touch on lists and SVG worked with instant selection including reduced motion. With LeadMap open, IDs stayed unique, scroll locked, focus wrapped both ways and returned to the trigger. Normal motion measured 320/150ms enter/exit.
- **Isolated chart fixture** · A disposable webpack preview outside the repository rendered an empty case and two synthetic rows. Only the populated figure appeared. Both immediate sibling tables were present in server HTML. Captions, scoped headers, units and values matched the SVGs. Zero chart requests preceded viewport approach, then two chunks loaded. Blocking both revealed both tables and retry controls. Restoring network and retrying restored both charts and sr-only tables. Source audit in ARCHITECTURE.md.

## M7 · 05 Process and 06 Profile, affiliations and FAQ

- [x] M7 complete
- **Create** · `src/components/sections/process-section.tsx`, `src/components/sections/profile-faq-section.tsx`, `src/components/kokonutui/uptime-card.tsx` and `src/components/ui/disclosure.tsx`. Reuse `src/components/ui/animated-background.tsx` unchanged.
- **Acceptance** · Four process tabs, portrait, studies, skills, CV, separate campus roles and five disclosures. Keep the Uptime Card (CD-14) hidden without verified activity.
- **Verify** · G1–G4. Test roving focus, Home/End, tabpanel associations, Enter/Space and expanded states. Check missing portrait, absent history, Multan base, FAST NUCES Peshawar BS CS 2024–2028 expected and affiliation dates.

- **Gates** · G1 design lint returned 0 errors and 0 warnings. G2 typecheck and ESLint passed. G3 e18e analyze exited 1 with nine inherited duplicate warnings (zero delta). No dependency, lockfile or animated-background changes. TSX scans found no raw hex, arbitrary colors or banned imports. G4 normal Turbopack could not bind its CSS worker port in the sandbox. `GITHUB_PAGES=true pnpm exec next build --webpack` passed and prerendered the root.
- **Browser evidence** · Chromium at 1440/1024/1023/390px in dark, light and orchid passed all 12 combinations. Spec started selected. Left/Right wrapped, Home/End selected endpoints, Enter/Space activated, one tab remained tabbable and the associated panel and selected tab stayed visible. All five disclosures began closed and retained focus through Enter/Space toggles. Reduced motion, visible focus rings and 44px minimum targets passed. No horizontal overflow, console, page or hydration errors in normal runs. With scripting disabled at 390px, all four stages and five answers were readable.
- **Records and guards** · Verified education and campus strings against portfolio.ts, AWS basic, Docker learning and the three profile links. Blocking the 85,463-byte portrait retained the name and study details inside the reserved 4:5 frame. The export omitted the activity card, unverified history headings and TODO text. An isolated React server render returned nothing for empty activity and limited 91 synthetic days to 90. Both preview roots returned HTTP 200 with M7 present. Registry audits are in ARCHITECTURE.md.

## M8 · 07 Contact, footer and release audit

- [ ] M8 complete
- **Create** · `src/components/sections/contact-footer.tsx` and `src/components/ui/button-copy.tsx`.
- **Acceptance** · Verified email, phone and socials, SmoothUI button-copy with zero GSAP and four sitemap groups. Polite confirmation lasts 2000ms. Manual copy and retry remain available on failure.
- **Verify** · G1–G4 plus normal `pnpm build`. Test clipboard success, denial and unavailable API. Audit all sections in desktop Chrome and Safari and at 390px. Check keyboard order, menu, deck, dialogs, contrast, screen-reader tables, reduced motion, WebGL2 fallback and hydration. Recheck availability, semester, links, no TSX color literals, registry sources and dependency graph before reporting.
