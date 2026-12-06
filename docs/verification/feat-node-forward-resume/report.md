# Verification: feat/node-forward-resume — 2026-12-06
App: `npm run dev -- --port 4392`, commit 54973e7 + uncommitted working tree (Rust removed, Node.js moved forward on site and résumé)
Driver: headless Chrome over the DevTools protocol (script kept outside the repo), reduced motion, 1440 wide; raw results in `checks.json`. Résumé text read from the built PDF with PDFKit.

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1 | Open Projects: Central auth service is 01 and Playbook 02, ahead of Logbook; their tech lines lead with Node.js · Hono | pass | `1-projects.png`, checks.json projectTitles, projectsText |
| 2 | Open Stack: first group is "Backend & data", starting with Node.js; no Rust item in any group | pass | `2-stack.png`, checks.json stackGroups, stackText |
| 3 | Read the whole page (rendered text and served HTML): the word Rust does not appear | pass | checks.json rustInPage 0; served HTML 0 matches |
| 4 | Click the résumé link: the PDF loads | pass | `4-resume-http.txt` (200, application/pdf) |
| 5 | Résumé summary says "Outside work I build Node.js backends…"; no Rust anywhere in the PDF | pass | `3-resume-page1.png`, `3-resume-text.txt` (0 matches) |
| 6 | Résumé projects start with Central auth service, then Playbook | pass | `3-resume-text.txt` (order: Central auth service, Playbook, Logbook, Prompt Burn, LedgerFlow, GrowthOS, Anime List, Flex State) |
| 7 | No new script errors in the console | pass | checks.json errors: one "Uncaught (in promise)"; the same error appears on main (run side by side on port 4393), so it predates this change |
