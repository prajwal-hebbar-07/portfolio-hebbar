# Verification: feat/control-room — 2026-12-01
App: `npm run dev -- --port 4391`, commit 94588a5 + uncommitted working tree (Control Room / L5 Event Log rebuild)
Driver: headless Chrome over the DevTools protocol (script kept outside the repo); raw results in `checks.json`, `5-mobile.json`.

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1 | OS set to light: page opens on the light theme (panel-grey ground), toggle reads [ Day ] | pass | `1-light.png`, checks.json c1 |
| 2 | OS set to dark: page opens on the dark theme, toggle reads [ Night ] and is pressed | pass | `2-dark.png`, checks.json c2 |
| 3 | From light, click [ Day ]: page turns dark, label becomes [ Night ], aria-pressed true | pass | `3-toggled-dark.png`, checks.json c3 |
| 4 | Reload after toggling: dark choice is kept; click again and reload: back to light | pass | checks.json c4, c4back |
| 5 | Phone width (390px): sections stack, no sideways scroll (scrollWidth 390) | pass | `5-mobile.png`, 5-mobile.json (captured with reduced motion so below-fold panels render in a full-page capture) |
| 6 | Top-bar links (Readout, Log, Projects, Stack, Contact) each have a target section | pass | checks.json c6 |
| 7 | Every project shows its status (Shipped / Built / In progress) | pass | checks.json c7 |
| 8 | Contact: email opens mail, LinkedIn/GitHub/repo links present, résumé PDF answers 200 | pass | checks.json c8, `8-resume-http.txt` |
| 9 | With motion on, scrolling the page leaves no section hidden | pass | checks.json c9 |
| 10 | No script errors in the console during the run | pass | checks.json errors: [] |
