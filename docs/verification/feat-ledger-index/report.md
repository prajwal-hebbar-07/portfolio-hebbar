# Verification: feat/ledger-index — 2026-12-01
App: `npm run dev -- --port 4321`, commit 6e4d1c9 + working tree. Driven with headless Chrome over CDP; raw results in `checks.json`.

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1 | Experience shows the forms platform as one strip with stops v1, v2, v3; v3 is marked current | pass | 1-lineage-strip.png, checks.json c1 |
| 2 | Click the strip: v3, v2, v1 details open, newest first; the plus turns to × | pass | 2-lineage-open.png, checks.json c2 |
| 3 | Other product rows are one line each (54px) and open to their points | pass | checks.json c3 |
| 4 | Projects show two groups, "Shipped · 4" and "Built / in progress · 4", in two columns | pass | 4-projects-grouped.png, checks.json c4 |
| 5 | Open Logbook: GitHub link shows; open Central auth service: "Private repository" shows | pass | 5-projects-open.png, checks.json c5 |
| 6 | On a 390-wide phone, projects stack in one column with no sideways scroll | pass | 7-mobile-projects.png, checks.json c7 |
