# portfolio-hebbar

Astro 6 static single-page portfolio (Vercel adapter). Visual world: "Control Room" (L5 Event Log): ink-headed data panels on
panel grey, safety-orange status, IBM Plex Sans Condensed + Plex Sans + Plex Mono, light/dark via `prefers-color-scheme` + nav toggle.

## Layout

| Path | What |
| --- | --- |
| `src/pages/index.astro` | page: Nav (top bar + theme toggle), Hero (headline, system readout, gauges), Experience (event log), Projects, Stack, Contact, Footer |
| `src/pages/auth.astro` | `/auth` service page (SSO, passkeys, RBAC offer); reachable by URL only, not linked from home. Copy in `src/data/auth.ts` |
| `src/layouts/Layout.astro` | `<head>`, Google Fonts (IBM Plex Sans, Sans Condensed, Mono), global CSS, theme + motion bootstrap |
| `src/components/` | one component per section; `Icon.astro` = inline SVG icons |
| `src/data/portfolio.ts` | all content (`profile`, `experiences`, `projects`, `skillGroups`) + assistant grounding strings |
| `src/scripts/motion.ts` | headline pop, scroll reveals, progress rule (`motion` library); skipped for reduced-motion users |
| `src/styles/tokens.css` | colour/font vars; light + dark via `light-dark()` and `[data-theme]` |
| `src/styles/portfolio.css` | all component styles |
| `src/config/`, `src/lib/` | standalone form-engine demo; not rendered |
| `public/` | favicon, résumé PDF (generated) |
| `resume/` | `resume.html` = résumé source, `build.sh` = Chrome headless → PDF in `public/` |
| `docs/verification/` | `/verify` reports and screenshots, one folder per branch |
| `docs/redesign-v3.md` | v3 redesign brief, 5 candidate themes, decisions log — read before design work |

## Where a change goes

| Change | Edit |
| --- | --- |
| Copy, jobs, projects, skills | `src/data/portfolio.ts` |
| Hero copy / stats | `src/components/Hero.astro` |
| Résumé | `resume/resume.html`, then `sh resume/build.sh` |
| Colours, fonts | `src/styles/tokens.css` |
| Layout, spacing | `src/styles/portfolio.css` |

## Commands

- `npm run dev` — local server
- `sh resume/build.sh` — rebuild résumé PDF (needs Google Chrome)
- `npm run build` — only check available (no lint/typecheck configured)

<!-- paper-target:start -->
## Paper design target

Design work in this repo reads from one Paper file and page. Before any Paper
MCP read, call `open_file` with these, then confirm with `get_basic_info`.

- File: `Portfolio by Hebbar` — fileId `01M2JGWD6MR48ZMF47H5GFWKVR`
- Page: `design` — pageId `1-0` (design system only: 03d Control Room)
- Page: `explore palettes` — pageId `p-2-0` (rejected themes and variants; reference only)
- Page: `full layouts` — pageId `p-3-0` (chosen page layout: L5 Event Log, light + dark)
- Confirmed: `2026-12-01` via `get_basic_info`

Pass `fileId` on every Paper tool call. If `get_basic_info` reports a different
file or page, re-open the target — do not read the focused one. An explicit
`file=` / `page=` in the user's message overrides this block; a stale block is
fixed by re-running `paper-target`, never by silently using another file.
<!-- paper-target:end -->
