# Verification: test-impeccable (uncommitted ledger redesign) — 2026-12-01
App: `npm run dev -- --port 4321`, commit c55a77d + working tree. Driven with headless Chrome over CDP; raw results in `checks.json`.

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1 | Open the site at 1440 wide: red cloth, ledger leaf, headline and the contact slip with "Get in touch" (mailto) all in the first screen | pass | 1-first-viewport-desktop.png |
| 2 | Click "Résumé (PDF)" on the slip: the PDF loads | pass | checks.json c2 (200, application/pdf) |
| 3 | Click the "Forms platform v3" row: it opens and shows its 4 points | pass | 3-product-row-open.png |
| 4 | Click the "Logbook" project row: it opens and shows its GitHub link | pass | 4-project-row-open.png |
| 5 | Click the theme button: the page switches theme and the button's pressed state follows | pass | 5-theme-toggled.png, checks.json c5 |
| 6 | Open on a 390-wide phone: nav fits one line, no sideways scroll, "Get in touch" in the first screen | pass | 6-mobile-first-viewport.png (the rows metric in checks.json counts the taller toggle as a second row; the screenshot shows one line) |
| 7 | Block the motion script: content still appears within 4 seconds | pass | 7-motion-blocked-content-visible.png, checks.json c7 |
