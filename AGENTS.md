# portfolio-hebbar

Astro 6 static single-page portfolio (Vercel adapter). Visual world: "The Work Ledger": a ruled
ledger leaf on red bookcloth, Zilla Slab + Public Sans, light/dark via `prefers-color-scheme` + nav toggle.

## Layout

| Path | What |
| --- | --- |
| `src/pages/index.astro` | page: Nav, then the leaf (Hero, Experience incl. background, Projects, Stack, Contact), Footer |
| `src/layouts/Layout.astro` | `<head>`, Google Fonts (Zilla Slab, Public Sans), global CSS, motion bootstrap |
| `src/components/` | one component per section; `Icon.astro` = inline SVG icons |
| `src/data/portfolio.ts` | all content (`profile`, `experiences`, `projects`, `skillGroups`) + assistant grounding strings |
| `src/scripts/motion.ts` | headline pop, scroll reveals, progress rule (`motion` library); skipped for reduced-motion users |
| `src/styles/tokens.css` | colour/font vars, dark mode |
| `src/styles/portfolio.css` | all component styles |
| `src/config/`, `src/lib/` | standalone form-engine demo; not rendered |
| `public/` | favicon, résumé PDF (generated) |
| `resume/` | `resume.html` = résumé source, `build.sh` = Chrome headless → PDF in `public/` |
| `docs/verification/` | `/verify` reports and screenshots, one folder per branch |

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

- File: `portfolio` — fileId `01KYWJTEE9F0EF8ZPFBKN5XAY1`
- Page: `v2-design` — pageId `4-0`
- Confirmed: `2026-08-17` via `get_basic_info`

Pass `fileId` on every Paper tool call. If `get_basic_info` reports a different
file or page, re-open the target — do not read the focused one. An explicit
`file=` / `page=` in the user's message overrides this block; a stale block is
fixed by re-running `paper-target`, never by silently using another file.
<!-- paper-target:end -->
