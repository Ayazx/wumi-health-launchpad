# UI Resource Catalog — full sweep, verdicts

Every resource from the brief, each with an explicit verdict. Nothing skipped
silently: "PORT" = pattern hand-ported into `src/` (no dependency), "DEP" =
installed, "REF" = inspiration/reference only, "SKIP" = explicitly not used,
with reason.

## Component / pattern libraries

| Resource | Verdict | Where it shows up |
|---|---|---|
| collectui.com | REF | pattern-reference for form/CTA details |
| cuedesign.space | REF | best-in-class bar for future blocks |
| ui.aceternity.com | PORT (done) + PORT | border beam, grid backdrop, spotlight-card pointer glow → DashboardPreview |
| watermelon.sh | REF | minimal/fast ethos |
| 21st.dev | REF | community block reference |
| shadcnstudio.com (800+ blocks) | REF | dashboard block anatomy reference |
| reactbits.dev | PORT | animated text reveal (hero lines), counter patterns |
| motion-primitives.com | PORT | staggered mask reveal, ease-out contract |
| fancycomponents.dev | REF | "fun/weird" — too loud for clinical trust; revisit for launch page |
| pro.ui-layouts.com | REF | full-layout anatomy |
| number-flow.barvian.me | DEP `@barvian/number-flow` | replaces NumberTicker on build stats |
| component.gallery | REF | cross-system pattern cross-check |
| reui.io/components | REF | data-grid/kanban anatomy for dashboard mock |
| coss.com/ui (Cal.com design system) | REF | own-your-components ethos (already shadcn-based) |
| designsystemchecklist.com | REF | token discipline checklist |
| designsystems.one | REF | downloadable design.md convention — our system documented in this repo |
| utopia.fyi | PORT (done) | fluid clamp() type scale already in tokens |
| open-props.style | REF | we keep our own token layer; easing/shadow values cross-checked |
| interfaces.rauno.me | PORT | interaction checklist applied: focus-visible ring, press states, arrow nudges, spring-free easing |
| bg.ibelick.com | PORT | SVG noise grain overlay on canvas |
| kinetics.colorion.co | PORT | spring-free CSS motion values used in reveal/press |
| animatedbuttons.colorion.co | PORT | shine sweep + press scale on CTAs |
| circleloaders.dominikakissi.com | REF | loading states (forms already use spinner) |
| vibeindex.dev | REF | directory |
| 404.colorion.co | PORT | NotFound page gets the pattern on next pass |
| findergit.app | SKIP | macOS desktop tool, not web UI |
| mantine.dev | SKIP | foreign design system — would break token coherence |
| threeui.com (ThreeUI) | SKIP | 3D = costume for a clinical trust product; also removed the old Spline brain |
| kokonut UI | REF | animated components reference |
| motion.dev / anime.js | REF | CSS + tiny rAF covers our motion budget; no runtime dep |
| particles casberry | SKIP | particles read gimmick for health data |
| lottiefiles (icons) | SKIP | Lottie runtime for 3 icons = bloat; lucide + CSS covers |
| iconsax animated | REF | animated-icon grammar |
| fontawesome animate | SKIP | we're not on FA |
| lucide-animated.com | PORT | icon nudge/tumble patterns |
| itshover.com | PORT | hover micro-interaction grammar |
| shadcn/ui | IN USE | base components |
| Magic UI | PORT (done) | BlurFade, BorderBeam, ticker (ticker now → NumberFlow) |
| Origin UI | REF | accessible form patterns |
| Preline / DaisyUI | SKIP | foreign systems |
| React Icons | SKIP | lucide already covers, one icon system |
| TanStack Query / RHF / Zod / React Scan / React Email / MDX | ALREADY/N-A | app-stack concerns, present or not needed on marketing surface |
| Tremor / Recharts / React Flow / Excalidraw | SKIP (deps) | dashboard mock charts hand-rolled as SVG — zero-dep, style-locked |
| gooey.jakubantalik.com | REF | liquid effect too playful for clinical register |
| beam.jakubantalik.com | PORT (done) | border beam already shipped |
| metal.jakubantalik.com | SKIP | liquid-metal border = wrong register |
| orbs.jakubantalik.com | REF | thinking-orb pattern reserved for AI-scribe feature page, later |
| iconcreator.dev | REF | custom icon design when brand icons are drawn |
| vibeprompts.dev | REF | section-prompt library |
| hero galleries (supahero, seesaw, saaspo, searchsystem, same.energy) | REF | hero art direction references |

## What actually changed in the build (summary)

1. **NumberFlow** on the 4 build stats (free, MIT, zero config).
2. **Pointer-tracking spotlight glow** on the dashboard frame (Aceternity card).
3. **Noise grain** canvas overlay (bg.ibelick pattern, inline SVG, no dep).
4. **Staggered line-mask reveal** on hero headline (motion-primitives/reactbits pattern, CSS-only).
5. **Interaction checklist applied** (rauno): consistent press, focus, nudge.
6. **Spline brain removed** — decorative 3D was template residue, not product story.

## The actual slop fix (not libraries — grammar)

- Eyebrow chips removed from every section (one deliberate kicker max).
- Icon-in-rounded-container above cards banned; inline icon + title rows.
- Identical centered 3-col grids replaced by asymmetric editorial rows,
  a real numbered sequence (only where order is real), oversized stat
  typography, and a left/right alternating section rhythm.
