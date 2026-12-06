# Verification: feat/two-page-resume — 2026-12-06
App: `npm run dev -- --port 4394`, commit 7a6cd02 + uncommitted working tree (résumé cut from 3 pages to 2)
Driver: curl against the dev server; the PDF served at the page's résumé link was read and rendered with PDFKit.

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1 | Click the résumé link on the site: the PDF loads | pass | `1-resume-http.txt` (200, application/pdf) |
| 2 | The résumé is 2 pages; page 2 starts with the Projects heading, nothing left alone at the bottom of page 1 | pass | `2-page1.png`, `2-page2.png` |
| 3 | Summary, Experience, Skills and Education are all present; Anime List and Flex State appear under "Also building" | pass | `3-resume-text.txt` |
| 4 | Still no Rust anywhere, summary still leads outside work with Node.js backends | pass | `3-resume-text.txt` (0 matches for Rust) |
