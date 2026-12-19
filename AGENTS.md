# portfolio-hebbar

Astro 6 static portfolio (Vercel adapter): the home page plus five contract pages (`/auth`, `/desktop`, `/ops`, `/web`,
`/mobile`). Design from Paper: navy/white panels, blue accent with green/amber/rose tones, Inter Tight + Inter + JetBrains Mono,
light/dark via `prefers-color-scheme` + nav toggle.

Contract pages are sent to clients directly: they are **never linked from the home page** and carry `noindex`.
Linking from a contract page back to `/` is fine.

## Layout

| Path | What |
| --- | --- |
| `src/pages/index.astro` | home: top bar, hero + glance panel, impact strip, experience, projects, capabilities, contact |
| `src/pages/[offer].astro` | every contract page, one per entry in `src/data/contracts/index.ts`; optional sections drop out, bands alternate |
| `src/layouts/Layout.astro` | `<head>` (`noindex` prop), Google Fonts, global CSS, theme + motion bootstrap |
| `src/layouts/ContractLayout.astro` | contract shell: top bar, hero, glance panel (rate rows from pricing), footer |
| `src/components/ui/` | primitives: `Button`, `Tag`, `StatusPill`, `Section`, `SectionHeader`, `Card`, `RuleItem`, `Grid`, `NumberedList`, `ProjectCard` |
| `src/components/layout/` | `SiteHeader`, `ThemeToggle`, `SiteFooter`, `Hero`, `GlancePanel`, `CtaBand` (home and contract pages) |
| `src/components/contract/` | contract sections: `Situations`, `ToneCards`, `Deliverables`, `Pricing` (`RateBoard` / `PlanCards` / `Examples`), `WorkGrid`, `Process`, `About` |
| `src/components/home/` | home-only sections |
| `src/data/home.ts` | home page copy |
| `src/data/contracts/` | one file per offer + `shared.ts` (booking link, overlap, footer) + `types.ts`; kept out of the assistant grounding |
| `src/data/portfolio.ts` | `profile` + full experience/projects/skills + assistant grounding strings |
| `src/lib/rates.ts` | contract pricing: weekly = hourly × 20 − $50, monthly = weekly × 4 − $75; every price is derived here |
| `src/scripts/motion.ts` | headline pop, scroll reveals (`.reveal`), progress rule (`motion` library); skipped for reduced-motion users |
| `src/styles/tokens.css` | the theme: colours (Paper token pairs via `light-dark()` + `[data-theme]`), tone classes, fonts, type, radii |
| `src/styles/global.css` | reset, base type, `.container`, `.label`, motion pre-hide; component styles live in each component |
| `src/config/`, `src/lib/form-engine.ts` | standalone form-engine demo; not rendered |
| `public/` | favicon, résumé PDF (generated) |
| `resume/` | `resume.html` = résumé source, `build.sh` = Chrome headless → PDF in `public/` |
| `docs/verification/` | `/verify` reports and screenshots, one folder per branch |
| `docs/redesign-v3.md` | v3 redesign brief, 5 candidate themes, decisions log — read before design work |
| `docs/requirements.md` | what was asked, in the person's words |
| `docs/design.md` | decisions implementation needs in order to match the design |

## Where a change goes

| Change | Edit |
| --- | --- |
| Home copy | `src/data/home.ts` (profile facts in `src/data/portfolio.ts`) |
| Contract page copy | `src/data/contracts/<offer>.ts`; shared lines in `shared.ts` |
| Contract rates | the track's `hourly` in `src/data/contracts/<offer>.ts`; the retainer formula in `src/lib/rates.ts` |
| New contract page | add a data file and register it in `src/data/contracts/index.ts` |
| Résumé | `resume/resume.html`, then `sh resume/build.sh` |
| Colours, fonts, radii | `src/styles/tokens.css` |
| A section's layout | its component in `src/components/` |

## Commands

- `npm run dev` — local server
- `sh resume/build.sh` — rebuild résumé PDF (needs Google Chrome)
- `npm run build` — only check available (no lint/typecheck configured)

<!-- paper-target:start -->
## Paper design target

Design work in this repo reads from one Paper file and page. Before any Paper
MCP read, call `open_file` with these, then confirm with `get_basic_info`.

- File: `Portfolio by Hebbar` — fileId `01M2JGWD6MR48ZMF47H5GFWKVR`
- Page: `Portfolio (/)` — pageId `1-0` (home, dark + light)
- Page: `Contract (/auth)` — pageId `p-3-0`
- Page: `Contract (/desktop)` — pageId `Pa5`
- Page: `Contract (/ops)` — pageId `Pa6`
- Page: `Contract (/web)` — pageId `Pa7`
- Page: `Contract (/mobile)` — pageId `Pa8`
- Page: `Legacy Archive` — pageId `p-2-0` (old Control Room themes; reference only)
- Confirmed: `2026-12-19` via `get_basic_info`

Pass `fileId` on every Paper tool call. If `get_basic_info` reports a different
file or page, re-open the target — do not read the focused one. An explicit
`file=` / `page=` in the user's message overrides this block; a stale block is
fixed by re-running `paper-target`, never by silently using another file.
<!-- paper-target:end -->
