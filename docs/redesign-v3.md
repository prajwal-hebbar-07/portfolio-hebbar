# Redesign v3: direction and decisions

Paper file: **Portfolio by Hebbar**, page `design`. One artboard per theme, with light on the left and dark on the right.
Started 2026-12-01. Replaces "The Work Ledger" look entirely. No ledger, bookcloth, Zilla Slab, Public Sans or off-white × red.

## Brief (user's words, condensed)

- Purpose: market Prajwal as a full-stack engineer to **interviewers, senior engineers and contract clients**.
- Positioning: not a UI designer. He **architects, system-designs and builds applications end to end**.
- Every theme ships **light + dark**, because the site keeps its `prefers-color-scheme` behaviour and the nav toggle.
- Content comes only from `src/data/portfolio.ts`. No invented metrics, clients or quotes. No phone number.

## Step 1: five themes (done 2026-12-01; awaiting pick)

| # | Artboard | Mood | Light | Dark | Type | Systems-thinking device |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 01 Schematic | drafting table | #FFFFFF / ink #0E1726 / cobalt #2747E8 | #0A0D14 / #E8ECF5 / #8094FF | IBM Plex Sans + Plex Mono | architecture diagram Client → API → Data → Ship |
| 2 | 02 Signage | transit wayfinding | #FFFFFF / #111111 / chrome yellow #FFC400 | #0B0B0B / #F5F5F0 / #FFC400 | Archivo (112% width, 800) | route line Brief → … → Prod; departures-board project row |
| 3 | 03 Instrument | vehicle dashboard | #FFFFFF / #141414 / amber #A35F00 | #0C0C0B / #EDE6D6 / amber LED #FFB000 | Geist + Geist Mono | readout gauges plus a "running process" status row |
| 4 | 04 RFC | gallery editorial | #FFFFFF / #111111 / cadmium #D92B1F | #111111 / #F2F2F2 / #FF5A47 | Instrument Serif + Inter Tight | decision record (context / decision / consequence) for the auth service |
| 5 | 05 Maritime | harbour log | fog #E7EAED / navy #14213D | graphite #13161A / #E6E9ED / steel #9DB8E0 | Newsreader + Hanken Grotesk | release log of the forms platform v3 → v2 → v1 |

Headlines tried:
- 1: "I architect and build enterprise software, end to end."
- 2: "Requirements in. Production out."
- 3: "Built end to end. Running in production."
- 4: "I write the decision down, then I build it."
- 5: "I don't just ship v1. I stay for v3."

## Step 2: Instrument variants (done 2026-12-01; awaiting pick)

User leaned to 03 Instrument and asked for 5 more design-system options around it. Same content, layout and light | dark split; each changes palette, type, shape and gauge device. Artboards now on Paper page `explore palettes`.

| # | Artboard | Mood | Light | Dark | Type | Gauge device |
| --- | --- | --- | --- | --- | --- | --- |
| 3a | 03a Avionics | glass cockpit | #FFFFFF / #0D1117 / magenta #B4127F; gauges on dark screen inset | #06080B / #E6EBF2 / #FF4FD2 | Space Grotesk + Space Mono | altitude-tape tick scales |
| 3b | 03b Hi-Fi | vintage receiver | #FFFFFF / #17130E / dial blue #1D4FD6; alu panel #F3F1EC | walnut #120E0A / #EFE7D8 / ice blue #7CC6FF | Hanken Grotesk + Michroma labels | VU-meter needles, pill buttons |
| 3c | 03c Chronograph | horology | #FFFFFF / navy #0E1A3A / seconds red #C2261C | #0A0D14 / #E9ECF3 / lume #D4F7A1 | Fraunces (italic line 2) + JetBrains Mono | subdial rings, 2×2 |
| 3d | 03d Control Room | industrial SCADA | #FFFFFF / #111214 / safety orange #E25600 | #0F1011 / #ECEDEE / #FF7A1F | IBM Plex Sans Condensed caps + Plex Mono | annunciator lamps + 10-block bars, square corners |
| 3e | 03e LCD | pocket calculator | LCD #C6CBB3 / segment ink #1A1E14, no accent | #0A0D08 / #DCEBC6 / EL green #B6F06A | Doto + Chivo Mono | LCD segments with ghost cells |

## Step 3: full-page layouts (done 2026-12-01; picked L5)

Paper page `full layouts`. All five use only the 03d Control Room palette and fonts (IBM Plex Sans Condensed / Plex Mono / Plex Sans); the layout and how the colours are combined change. Content from `src/data/portfolio.ts`; no phone number.

| # | Artboard | Layout | Colour mix |
| --- | --- | --- | --- |
| L1 | L1 Console | dark sticky left rail (nav + status) + white main; product rows with RUN/DONE; 2-col project tiles; orange contact block | white main, dark rail |
| L2 | L2 Night Shift | 150px headline, gauge strip, experience as Gantt timeline 2022→now, big project rows, chip stack | all dark, orange for live items |
| L3 | L3 Safety Orange | full-bleed orange hero, black label-bar section heads, product cards with black header strips, 4-col numbered projects | orange + ink heavy, white body, dark footer |
| L4 | L4 Split Shift | dark left half (identity, 2×2 gauges, contact) + white right half (experience ladder, projects, stack) | half dark / half light |
| L5 | L5 Event Log | system-readout panel, experience as event log table (incl. promotion event), project and stack tables | panel grey ground, ink table heads, orange for status |

## Decisions

- Step 1 shortlist: 03 Instrument (2026-12-01)
- Chosen theme: **03d Control Room** (2026-12-01) = the design system. Paper page `design` holds only that artboard; all other themes and variants moved to page `explore palettes`.
- Full layout: **L5 Event Log** (2026-12-01), light + dark on Paper page `full layouts`. L1–L4 moved to `explore palettes`.
- Code: L5 Event Log implemented with light + dark and the nav theme toggle (branch `feat/control-room`, 2026-12-01).
- Dropped from the page in this design: per-product bullet points and tech lists, the phone number (still in `src/data/portfolio.ts`).
- **Superseded (2026-12-19):** Control Room is replaced by the navy/blue design now in Paper (pages `Portfolio (/)`, `Contract (/auth|/desktop|/ops|/web|/mobile)`; the old themes sit in `Legacy Archive`). Built on branch `feat/auth-page` with the theme in `src/styles/tokens.css` and shared components in `src/components/`. The theme still follows the OS with the nav toggle, though Paper labels Dark as primary.
