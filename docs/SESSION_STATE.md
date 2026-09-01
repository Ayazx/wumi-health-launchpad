# WUMI WEBSITE — SESSION STATE (2026-09-01)

## Where things stand

### Live site (wumihealth.com — Vercel, auto-deploy from github.com/Ayazx/wumi-health-launchpad)
- Deployed at commit `9bc1d26` + `5015a53`: Lagoon Ink palette (dark `#09181b` canvas, acid
  `#c7ff2e` signal, tide `#00cec9`), The Seasons serif + Satoshi body, pill navbar,
  /security page added, blog/waitlist/see-demo/auth-debug routes CUT, one conversion path
  (request-demo). Dashboard frame overlaps hero fold. NumberFlow stats in acid block.
- Docs on disk: `docs/DESIGN_SPEC.md`, `docs/DESIGN_SYSTEM.md`, `docs/STRUCTURE.md`,
  `docs/CONTENT.md`, `docs/MOTION.md` (creative-director choreography script),
  `docs/UI_RESOURCES.md` (full resource catalog w/ verdicts).
- User's verdict on current site: 5/10, "toddler with AI built it". Wants Apple/Google/
  Oracle/Cerner-class premium. GSAP + Lenis intended for scroll work (NOT yet installed).

### Instatic CMS (local, `/Users/mac/instatic-founder-os`)
- Site "wumi" created. Owner account: user reset DB (old DB backed up in
  `~/instatic-db-backup/`), new credentials known only to user.
- Run manually: `cd /Users/mac/instatic-founder-os && bun run dev` → admin
  `localhost:5173/admin`, published site `localhost:3001`. Bun 1.4.0 installed via brew.
- **MCP integration (KEY GATE):** MCP endpoint `http://localhost:3001/_instatic/mcp`,
  PAT (WRITE-scoped): `imcp_pat_TdmpGyxNCQjV7B5nyjrUCxLsZm8X2HmBxW_NhcEs8q4`.
  (Config `~/.config/opencode/opencode.json` mcp.instatic updated to WRITE PAT
  `imcp_pat_Tdmp...` — the old read-only PAT `imcp_pat_hR-...` is dead.)
  51 tools incl. mutations. **CRITICAL: mutations only work when the user has the Site
  editor tab open + signed in** (`siteConnected:true` in get_context; else tools return
  "Open the Site editor in a browser" error). MCP added to
  `~/.config/opencode/opencode.json` under mcp.instatic (loads next OpenCode session).
- Helper: `/tmp/imcp.py` — python `call(name,args)` for raw JSON-RPC over HTTP.
  **/tmp clears on reboot — recreate if lost** (pattern: POST JSON-RPC with bearer,
  Accept "application/json, text/event-stream", parse last `data:` line).
- Site color/font/type-scale tokens SET (Variant A values, CSS vars `--background` etc.).
- Pages created: "Variant A — Midnight Precision" (incomplete per user — renders white
  because page relied on site tokens while site theme is light), "Variant B — Clinic
  Editorial" (renders correctly, hardcoded hex).

### The active task (interrupted, next session continues)
**12 full in-depth design-system variant pages in Instatic, each with COMPLETE component
inventory** (user: "a design system contains all components of the site too"). Not just
swatches: buttons (primary/secondary/ghost/pill), inputs (text/select/textarea/toggle/
checkbox), badges (Live/In flight/Alert), cards, tables, nav pill, tabs, breadcrumbs,
pagination, alerts, toasts, modal mock, empty state, tooltip, progress, spinner, stat
block, dashboard frame (sidebar+queue), consent-ledger entry, CNIC input, QR card mock,
hero, editorial rows, CTA band, footer, marquee, do/don't rules, principles, palette,
type scale, spacing/radii/elevation.
- Approach settled: **self-contained pages** (hardcoded hex inline styles per section —
  NOT site tokens) so each variant renders its theme regardless of site theme. This was
  the root cause of Variant A's white bg.
- Helper drafts exist: `/tmp/themer.py` (palette_row + page_sections builder, keys:
  f_disp/f_ui/f_mono, hw, ls, rbtn/rcard/rbadge, radii/elev/space labels, pal list,
  principles, do/dont, signature html, meta), `/tmp/variants.py` (V01 full spec),
  `/tmp/vgen.py` (skeleton). **Recreate cleanly in one file next session.**
- Variant list (12): 01 Midnight Precision (dark/Inter/acid-single), 02 Clinic Editorial
  (paper/serif/emerald), 03 Terminal Ledger (pure black, mono, phosphor green, 0 radii),
  04 Console (GitHub-dark #0d1117, purple), 05 Oracle Enterprise (white/blue/red/dense),
  06 Soft Clinical (mint/teal/20px), 07 Brutalist Ledger (white, 2px black, hard shadows),
  08 Night Circuit (navy/cyan glow), 09 Sandstone (warm beige/bronze), 10 Ink Press
  (pure B/W serif), 11 Hospital Blue (deep blue/teal, Cerner-class), 12 Acid Max
  (black/acid-drenched).
- Old prototype pages to DELETE first: `KxMKYk1ySmNncdP9PdsSp` (variant-a),
  `v9VoGU0gR7nWLUV4tEiS9` (variant-b). Then create variant-01..12, publish
  (publishedPages count confirms), links `localhost:3001/variant-NN`.
- Component catalog fetched via webmcp (Aceternity/Kibo/21st.dev/Skiper/watermelon/
  fancycomponents/motion-primitives — reactbits returned empty). Should be written to
  `docs/COMPONENT_CATALOG.md` (not yet written).

### End of session next steps (ordered)
1. Recreate `/tmp/imcp.py` helper (pattern above).
2. Ask user to open `localhost:5173/admin/site` (signed in) → verify `siteConnected:true`.
3. Delete 2 old prototype pages via `site_delete_page`.
4. Write ONE self-contained generator (themes + full component builders), run: 12 pages.
5. Publish → open `localhost:3001/variant-01..12`.
6. Write `docs/COMPONENT_CATALOG.md` from webmcp crawl data.
7. User picks a variant → implement on wumihealth.com (install gsap+lenis, port motion
   script from docs/MOTION.md, rebuild tokens/components to chosen system).

## Hard-won lessons
- Instatic mutations = editor-attached. No editor tab open → all writes fail.
- Site tokens are global; per-variant pages must hardcode their own colors.
- User's taste: Linear/Apple-grade restraint + product-first; hates: eyebrow chips,
  timid type, icon-in-box cards, "AI slop" cadence, white bg leaking into dark variants.
- Wumi facts (never fabricate): 6/13 phases, 748 assertions, 40 RLS tables, 26 audit
  tables, PHI encrypted at rest, CNIC-anchored, consent-governed, Pakistan→MENA,
  founders Musa (Ph.D. CS) + Awan MD (basic info only on site).
