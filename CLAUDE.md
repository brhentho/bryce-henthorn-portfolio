# CLAUDE.md — repo working agreement

## What this repo is

A Next.js 16 + React 19 + Tailwind 4 portfolio for Bryce Henthorn (Senior Product Designer, Windows AI at Microsoft — the title and the About level history match the resume; keep them in step). The selected direction is **Synthesis + ASCII**, promoted from the explorations at `f88faeb`. It retains the editorial typography, mono labels, figure chrome and readable case-study rail, with a living ASCII homepage and story-specific product motion. Home, Agents, Recall, Teams and About belong to one visual family, but do not share an identical page outline or background-change sequence.

`/copilot-actions` is a review draft: `noindex`, not linked from the home page, and kept out of publication until original visuals and confirmed ownership exist (see `docs/copilot-actions-review.md`). Case-study copy keeps the team voice ("we"); individual scope is stated once in the hero ledger. The approved Synthesis implementation and `docs/portfolio-content-review.md` are the current visual/editorial references. The `.dc.html` files and previous exploration plans are historical, not an instruction to undo the selected direction. The exploration archive remains available for comparison.

Public composition lives in `components/portfolio/` with shared styles in `app/portfolio-foundation.css`, `app/portfolio-primitives.css`, `app/portfolio.css` and page-specific `app/portfolio-pages.css`. Compatibility wrappers preserve archived imports. Main-route links never lead to review concepts. Planned-media slots have stable request IDs and remain visible in development and production-mode local review builds; they are not shipped product evidence or permission to deploy.

## Required reading before touching case study pages

Before editing any of these files:
- `app/recall/page.tsx`
- `app/agents-in-windows/page.tsx`
- `app/teams-for-education/page.tsx`
- `components/manual/*.tsx`

…read **`docs/layout-direction.md`** first. It defines:
- §1 Composition principles (10 imperative rules)
- §2 Section-type vocabulary (13 named layout primitives)
- §3 Per-page narrative outlines (current state → proposed sequence, with visual content audits)
- §4 Anti-patterns to avoid
- §5 Open questions where copy is too thin to support a non-stacked layout

The layout-direction document is the spec. Do not modify §2 (the primitive vocabulary) without raising it in chat first — extending the vocabulary affects all three case studies.

## Canonical editorial visual system

The August 2026 token lock was intentionally superseded by the editorial
visual-system revision. Preserve these roles across all production routes:

- **Material:** selected Synthesis uses the `--fn-*` foundation (`#0B0D12` ink,
  `#EFEDE6` paper), coordinated environment/foreground outputs and story-specific
  tones. The legacy manual material tokens listed below remain intact for archived
  routes and the unpublished draft. Do not recolor those routes during promotion.
- **Typography:** Inter Tight 500 for display, Inter 400 for body, and
  JetBrains Mono for navigation, labels, captions, and system status.
- **Display geometry:** oversized responsive type, tight negative tracking,
  and `0.92–0.95` line height (tokenized; see Leading below).
- **Hero motion:** stable words resolve left-to-right with clipping. Never
  scramble glyphs or simulate a typewriter.
- **Route motion:** public pointer navigation uses a full-screen editorial ink
  wipe, with visible hero words resolving backward on exit and the destination's
  existing left-to-right reveal after uncovering. One coordinator owns scroll,
  hash targeting and focus; do not layer native artifact morphs over the wipe.
  Keyboard/reduced-motion navigation is direct; local anchors stay local.
  Archived routes retain their existing transition behavior.
- **Chapter motion:** the mechanical aperture is reserved for `CoverPlate`.
  Do not apply it to ordinary `Figure` components.
- **Texture and chrome:** retain subtle paper texture, alpha rules,
  registration marks, numbered figures, and the 13 layout primitives.

### Where tokens live

**Every design token is defined exactly once, in `:root` in `app/globals.css`.**
`.manual` in `app/recall/recall.css` used to shadow a near-identical second set;
that duplication is gone. `.manual` now carries layout declarations only and
inherits its tokens like everything else. Never reintroduce a token definition
there, and never introduce a local colour literal — if a value is worth using
twice it is worth a token.

The canonical names:

The selected foundation's static `--fn-black`, `--fn-white`, accent and rhythm
tokens also live in this root block. Environment variables on a page are derived
runtime state; archived exploration palette parameters remain compatibility data.

- **Material** — `--ink` `#0B0B0C`, `--paper` `#E8E5DC`
- **Rules** — `--rule-hairline` / `--rule` / `--rule-strong` (paper at 12 / 22 / 48%)
- **Text** — `--text-primary` `--text-secondary` `--text-tertiary` `--text-faint`
  `--text-body`
- **Accents** — `--accent-trace` `#FF4D00` is the state indicator and the only
  accent that may move; `--accent-schematic` `--accent-signal` `--accent-alert`
  `--accent-warning` are for schematics and diagrams
- **Aliases** — `--bg` `--fg` `--ring`, and `--font-display` / `--font-body` /
  `--font-mono`
- **Motion** — `--ease-out-expo` (entrances), `--ease-in-expo` (exits),
  `--ease-in-out-sine` (mechanical apertures), `--ease-travel` (the route wipe and control
  fills/lines; aliases the sine curve), `--ease-out-quad` (short UI state);
  `--duration-fast-ui` 180ms, `--duration-normal-ui` 300ms, `--duration-enter`
  500ms, `--duration-slow-ui` 700ms, `--duration-ambient` 3000ms;
  `--duration-route` / `--duration-hero` 500ms, `--stagger-word` 32ms,
  `--stagger-eyebrow` 220ms. Timings are deliberately ceremonial; don't shorten
  them without asking.
- **Hero clip** — `--hero-clip-hidden` / `--hero-clip-shown`. Shared by the CSS
  reveal and the route-exit animation in `lib/page-transition.ts`. The shown
  window must stay at ≥0.5em vertical / 0.25em horizontal overhang or glyphs
  get shaved. `--reveal-clip-hidden` / `--reveal-clip-shown` are the block-sized pair for scroll
  reveals and hero arrivals; the 4rem overhang clears media shadows.
- **Leading** — `--leading-display-xl` 0.92, `--leading-display` 0.94,
  `--leading-heading-1/2/3`, `--leading-body` 1.6, `--leading-mono`. Display
  leading never drops below 0.92.
- **Rhythm** — `--space-room`, `--space-section`, `--space-block`

The token block must stay reachable from OUTSIDE `.manual`: `PageTransitionOverlay`
is a sibling of `{children}` in `app/layout.tsx`, and `::selection`, `body` and the
global focus ring are outside it too. That is why the tokens sit at `:root`.

`@theme inline` is deliberately down to three entries. `--color-border` and
`--color-ring` are load-bearing — `* { @apply border-border outline-ring/50 }` in
`@layer base` is a compile-time dependency on them, so removing either breaks the
build. Note that `--color-border` is the 12% `--rule-hairline` tier, not `--rule`.

The approved ASCII idle/pointer treatment is intentional. Do not add cursor replacement,
unsolicited marquees or competing decorative scenes. Never reintroduce opaque section bands
as a substitute for the selected continuous page environment.

### Controls and motion grammar (December 2026)

Public routes have **three control types and one motion**. Everything interactive is one of
these; do not add a fourth or give one control its own effect.

- **Text link** (prose, captions, sources, footer email; the wordmark is the same link with no
  resting rule): a 1px `--rule-strong` rule at rest; on hover/focus a 1px `currentColor` line
  draws left to right over it and, on leave, carries out to the right.
- **Action** (`PortfolioAction`, exported from `Blocks` as `Action`): square, 1px `--rule-strong`
  hairline, transparent, mono label voice (same as `.fn-label`) plus a direction arrow
  (→ page, ↓ anchor, ↗ external). On hover/focus a `--text-primary` fill wipes in from the left,
  the label inverting along the fill's edge, and on leave carries out to the right. No press
  offset. Hovering a home project image fills its paired action; the image has no effect of its
  own. The YouTube play mark is the same square fill.
- **Index** (header navigation and the case chapter rail): stationary mono labels; the current
  entry holds a 1px `--text-primary` line, a hovered or focused entry draws one left to right.
- **Focus:** one ring, 2px `--surface-accent` (the environment's ground-aware accent; `--ring`
  fails 3:1 on paper) at 3px offset. The `.fn-environment[data-crossing]` override to
  `--text-primary` stays.
- **Arrival:** everything that arrives resolves left to right behind a clip, as the hero words
  do after the route wipe: scroll reveals (`PortfolioReveals`), home project copy and images,
  the case hero deck and product, and the About portrait. Same `--duration-enter`,
  `--ease-out-expo` and `--stagger-word` / `--stagger-eyebrow` as the hero. No vertical rises,
  scale-ins, tilts or parallax.
- **Curves:** `--ease-out-expo` arrives, `--ease-in-expo` leaves, `--ease-travel` crosses (the
  route panel and every control fill or line). Control responses run over `--duration-normal-ui`.
- Reduced motion: controls change state without travel; arrivals are static.

### Navigation frame (December 2026)

- **One header, mounted once.** `PortfolioFrame` (`components/portfolio/Navigation.tsx`) renders the
  skip link and header from `app/layout.tsx`, outside the pathname-keyed `RouteTransitionBoundary`,
  on every route except `/explore/*` and `/experiments/*`. Pages (`PortfolioShell`, the public
  `FinalHome`) no longer render a header or skip link of their own; do not add one back.
- **The page wipes under it.** The live header is sticky on the page's ground, under the grain and
  the wipe panel; an `inert` copy on ink is fixed above the panel, and `transitionPortfolioTo`
  unclips it in step with the panel. The header stays put and only its ground changes along the
  wipe edge. The page `Environment` mirrors its ground onto `[data-pf-frame-ground]`.
  `--pf-header-height` is set on `<html>`. Keep the two copies' markup identical (`HeaderFace`).
- **Scrolled header:** the page's own ground, with no tint and no rule. It must not read as a card.
- **Index:** `00 Work`, `01 Lab`, `02 About` (numbers hidden from assistive tech and below 540px). Lab is `/#lab` on the home page. From a case
  page, Work returns to that project on the home page (`/#work-{slug}`). Contact is a `mailto:` text
  link outside the index, in the label voice with no resting rule (like the wordmark).
- **Case opening:** a mono document index above the title, `Work NN / Name · Years`. The number is
  the project's position in `PORTFOLIO_PROJECTS`; the years come from the page's own ledger.
- **Case close:** `NextCase` (in `Blocks`) is a compact plate with the next project's name, its home
  page thesis and an Action, plus "All work" back to this project in the index. The last case leads
  to About. Order and theses come from `lib/portfolio/routes.ts`; do not hard-code them per page.
- **Not found:** `app/not-found.tsx` uses the same shell, with one Action back home.

### Lab (December 2026)

- **Where:** a chapter on the home page between Work and The approach (`components/portfolio/Lab.tsx`,
  data in `lib/portfolio/lab.ts`, styles in `app/portfolio-lab.css`). Tone `ink`. Case studies stay
  real pages; Lab pieces are not pages.
- **Studies wall:** three columns, one per Approach principle (State, Control, Trust), eight studies
  each; the first four of each column show, and "Show all" adds the rest in place. Order in
  `LAB_STUDIES` is wall order, so the dialog's Previous and Next walk the wall. Tiles are 3:2 crops
  of 16:9 loops; the 720p loop plays muted while mostly on screen (`createVideoPlayback`, with
  `setHeld` for the Lab's Pause loops and for an open dialog). The tile has no hover effect of its
  own; the name's text-link line draws.
- **Dialog:** one native `<dialog>` for every study. Each study has its own link, `/#lab-<slug>`
  (the tile's id), pushed on open so Back closes it; Previous/Next replace it, and a study beyond
  the featured four opens the full wall. Opening wipes the scrim in on `--ease-travel` while the
  loop travels from its tile to the stage; notes resolve left to right. Closing carries the scrim
  out to the right. Enlarge moves the stage to fill the screen. Reduced motion: no travel, and loops
  start paused on their posters.
- **What may be shown:** cards on black, and in-product loops in Windows window chrome, which Bryce
  cleared on Dec 20, 2026. Never a loop whose sample figures read as real results (counting-impact,
  live-number-ticker; a test holds this). Lab copy is first person ("I"); case studies keep "we".
- **Builds:** an index of rows under the wall. Every build links to something public that runs or reads.

### Sharing previews and metadata (December 2026)

- **One source:** `lib/portfolio/meta.ts`. Each public route (home, About, the three cases) sets
  `metadata = pageMetadata(key)` and has its own `opengraph-image.tsx` calling `pageImage(key)`.
  Headline, description and years there are the page's own on-page copy (a test keeps them in
  step); do not write separate marketing copy for previews.
- **Titles:** `Page | Bryce Henthorn` through the root template; the home page is
  `Bryce Henthorn | Senior Product Designer, Windows AI`. Child layouts give the page name only.
- **Open Graph and Twitter do not merge across layouts**, so `pageMetadata` states both in full.
  The root layout holds only site defaults; routes without their own entry (archive, drafts,
  404) fall back to the home image and are `noindex` (`/explore`, `/experiments`,
  `/copilot-actions`, not-found).
- **Images** (`lib/portfolio/og.tsx`) are static at build: ink ground, mono label, the page
  headline in Inter Tight, a ruled name line. Satori cannot read WOFF2 or variable fonts, so
  `InterTight-Medium-latin.ttf` and `JetBrainsMono-Regular-latin.ttf` are static instances cut
  from the self-hosted variable files beside them (fontTools `varLib.instancer`, `wght` 500 and
  400). Regenerate them if the variable files change.
- **One black:** `SITE_INK` (`--fn-black`, `#0b0d12`) for `theme-color`, the manifest and
  generated images. **Icons:** the BH monogram from `app/icon.tsx` (32, 192, 512) and
  `app/apple-icon.tsx` (180), each drawn at its real size; `app/manifest.ts` replaces the old
  `public/manifest.json`. The v0 starter icons and placeholders are removed.

The shiny pill links, gooey navigation highlight, pointer image tilt, case-hero tilt-to-flat and
layered vertical project entrances were replaced by this grammar on public routes. They remain
only in the archived `/explore/*` routes; do not bring them back to public pages.

### Retired in the August 2026 revision

These were previously locked-in and are now gone. Do not reintroduce them:

- **`§ NN / LABEL` section eyebrows.** `SectionLabel` renders the title alone; `number` and `label` survive as optional props purely to document document order at the call site.
- **The rule under section headings.** `SectionLabel` no longer emits `<hr className="rule" />`.
- **The `§ NN / TT` header counter** and the `[data-section]` IntersectionObserver that fed it. The manual `TopBar` that replaced it was dead code and is deleted; the public header is `PortfolioFrame` (see "Navigation frame" above). Case studies remain children of Work.
- **The `NOW READING` chip.** `components/manual/NowReading.tsx` is deleted — it derived its label from the eyebrows. Retired alongside the earlier `RevisionHeader` + `ManualNav` + fixed `ProgressIndicator` triple.
- **`CoverPlate`'s `§ NN / TT` pagination line.** The plate carries its title alone; `total` is now an unused optional prop.
- **`SpecSheet` borders.** No frame, no per-row rules — rows separate on spacing alone. (The About page follows suit as of December 2026: its sections, Experience `<dl>` rows and prior-work block separate on spacing alone.)
- **The `lede` class.** It was never defined in CSS and is no longer referenced.

Strip rules that frame a *pull-quote or a heading*. Keep rules that are *figure chrome* — the Recall latency strip, the Recall constraints closer, the Agents state lexicon, and the Teams field-interview grid all keep their framing because the designs show it.

## Standing behavioral rules

When restructuring or editing case study sections:

1. **Map every section to a §2 primitive.** If a section doesn't fit any primitive, the primitive vocabulary is incomplete — raise it in chat rather than inventing a one-off layout.

2. **Verify every layout claim against actual copy in the source file.** Do not propose "two-up comparison" if the body doesn't actually contrast two states. Do not propose "stage rail" if there isn't a real sequence in the copy.

3. **Flag weak content; don't paper over it.** If a section is too thin (3 short paragraphs, no figure, no contrast) to support a non-stacked layout, stop and report it in the §5 *Open Questions* format — page, section, what's missing, recommended fix. Do not pad thin sections to match the height of dense ones.

4. **Suggest new diagrams where the proposed primitive needs one.** When a §3 outline calls for a figure that doesn't exist (e.g., Recall §06 latency strip, Teams §00 hero schematic), write a one-paragraph SVG drawing brief covering: subject, anchor elements, leader/registration treatment, dimensions, and which existing primitive it should visually rhyme with (`HeroSchematic`, `Fig1_1`, etc.). Do not silently invent diagrams without surfacing the brief.

5. **Never deploy more than one accent-orange element per visible viewport.** This includes figure labels, margin pull-quotes, active stage indicators, and CTA-style chips.

6. **Cap the `Margin` primitive at one occurrence per two body sections.** Used everywhere it stops being marginalia.

7. **One section's worth of changes per turn, then stop.** When restructuring, edit one section, show the diff, and wait for review before moving to the next. Do not batch-edit a whole page. *Exception:* when implementing a design handoff that spans multiple pages, batch by phase (shared components → homepage → per-page) and stop for review between phases — confirm that framing with the user first.

8. **Keep figure chrome purposeful.** Framed evidence plates use hairlines, registration marks and figure numbering. Explicit floating-artifact exceptions in `docs/layout-direction.md` remain unboxed. "Full-bleed" means edge-to-container, not edge-to-viewport. Public homepage images omit captions and synthetic device bars; archived project plates retain their original chrome.

## Slash commands

- `/restructure [page] [section]` — restructure a single case study section against `docs/layout-direction.md`. See `.claude/commands/restructure.md` for the workflow.

## Stack notes

- Next.js 16 App Router, React 19, Tailwind 4 (`@tailwindcss/postcss`), TypeScript 5.7
- **Tailwind 4 writes movement to `translate` / `scale` / `rotate`, not to `transform`.** An
  arbitrary transition list that names `transform` will silently fail to ease a `-translate-y-*`
  or `scale-*` hover state — the state still applies, it just snaps. Name the real property
  (`transition-[border-color,translate,box-shadow]`) or use `transition-transform`, which Tailwind
  expands to `transform, translate, scale, rotate` for you.
- Tokens live in the global CSS as CSS variables; class utilities (`t-display-xl`, etc.) are defined alongside Tailwind in the same stylesheet
- shadcn/ui under `components/ui/` — case study pages do not consume these directly; they use the `components/manual/` primitives instead
- Storybook is configured for the manual primitives (`components/manual/Figure.stories.tsx`, etc.) — keep stories current when changing primitives
- Type-check via `pnpm tsc --noEmit`; tests via `pnpm test`; dev server via `pnpm dev`. `pnpm lint` has no ESLint config yet. pnpm is the only package manager (no `package-lock.json`).
- After any type or motion change, run `scripts/audit-text-clipping.js` in the browser on every route at 1440/1024/390px; it must return `[]`.
