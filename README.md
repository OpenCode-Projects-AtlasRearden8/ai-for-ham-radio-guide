# Ham Radio Beginner Field Manual

A plain-English, offline-first field manual for newly licensed US amateur radio operators who are juggling band plans, antenna notes, and forum threads. It connects AI-assisted study, jargon decoding, band-plan reading, antenna and shack planning, contact logging, rule verification, and safety into one small workflow.

Built and maintained by **Asdale Dynamics, LLC** (Indiana). This is an independent educational project. It never replaces the official rules: always verify current privileges, band plans, and safety requirements with the FCC (47 CFR Part 97) and ARRL.

## At a glance

| Item | Detail |
| --- | --- |
| **Audience** | Newly licensed US Technician and General class operators, roughly their first 6 to 12 months on the air |
| **Scope** | Study, jargon, band plans, antennas, shacks, logging, rule verification, and safety |
| **Format** | Markdown manual in `docs/` plus a generated static HTML site in `site/` |
| **Printables** | Band-plan card, contact log sheet, safety checklist, antenna project worksheet |
| **Runtime** | Node.js 18+ for build, test, and preview; the printables need only a browser |
| **Dependencies** | None — no third-party packages, no network calls |
| **Tests** | `npm test`, built-in Node test runner, fully offline |
| **License** | MIT |

## Why this exists

Most beginner ham radio resources stop at the exam. They get you through the test and then leave you with a call sign, a handheld, and a pile of conflicting advice. The band chart is dense, the forum thread is three years old, the antenna measurements are in a phone notes app, and nobody explains which source actually wins.

This manual is the missing post-license workflow. It keeps the first year small and affordable, teaches you to read the official chart instead of memorizing a screenshot, gives you a place to record antenna experiments, and shows you how to check any claim before you transmit.

## Who this is for

- **Newly licensed Technicians** who passed the exam and now want to operate with confidence.
- **New Generals** who want a plain-English bridge into HF, antennas, and logging.
- **Returning operators** who need a refresher on current bands, habits, and safety.
- **Elmers and club volunteers** who want a printable handout for the next new member.

It is **not** for advanced contesters, non-US licensing questions, or anyone who needs legal advice. For those, use the official sources directly.

## What you get

- **A manual of 12 documents** in `docs/` totaling **13,285 words**, covering the first 30 days, AI-assisted study, jargon, band plans and privileges, antenna and shack planning, contact logging, rule verification, safety, projects, and an antenna notebook.
- **A generated static site** in `site/` with shared navigation, a local stylesheet, a license page, and print styles. No external fonts, scripts, or CDNs.
- **Four printables** in `printable/`: a band-plan quick card, a contact log sheet, a station safety checklist, and an antenna project worksheet. They are self-contained and work without a build.
- **A source-verification habit**, including a forum-thread triage method and a five-minute check against Part 97 and the ARRL chart.
- **A dependency-free toolchain** for building, testing, and previewing the site locally.

## Quick start

| Task | Command |
| --- | --- |
| Build the static site | `npm run build` |
| Run the offline tests | `npm test` |
| Preview at `http://127.0.0.1:8080/` | `npm run serve` |
| Print the band-plan card | open `printable/band-plan-card.html` |

## Usage

Requires Node.js 18 or newer. No `npm install` is needed; there are no third-party dependencies.

### Build the site

```bash
npm run build
```

This reads `docs/*.md`, writes matching HTML pages into `site/`, copies the stylesheet, copies the printables to `site/printables/`, and generates `site/license.html`.

### Run the tests

```bash
npm test
```

This builds first, then runs the full offline suite with `node --test`. The tests validate the content, local links, build output, printables, licensing, disclaimers, and the absence of unfinished markers or secrets.

### Preview locally

```bash
npm run serve
```

Then open <http://127.0.0.1:8080/>. Press `Ctrl+C` to stop. To use a different port:

```bash
PORT=9000 npm run serve
```

### Print the field kit

The printables need no build. Open them directly in a browser and print:

```bash
# Linux
xdg-open printable/band-plan-card.html
xdg-open printable/log-sheet.html
xdg-open printable/safety-checklist.html
xdg-open printable/antenna-worksheet.html
```

```bash
# macOS
open printable/band-plan-card.html
open printable/log-sheet.html
open printable/safety-checklist.html
open printable/antenna-worksheet.html
```

On Windows, open the files from File Explorer or run `start printable\band-plan-card.html`.

After a build, the same files are available under `site/printables/` from the local server.

### Troubleshooting

- **Port already in use:** run `PORT=9000 npm run serve` (or another free port).
- **Node version error:** check `node --version`; install Node 18 or newer.
- **Build fails:** run `npm test` for a clearer failure message, and check that every relative link points to a real file.
- **A printable spills onto a second page:** in the print dialog, reduce the scale slightly and enable background graphics.

## Manual contents

| Chapter | File | What it helps with |
| --- | --- | --- |
| Start Here | `docs/index.md` | Orientation, the ten-minute starter, and the source-of-truth promise |
| 1. Your First 30 Days | `docs/01-getting-started.md` | A small station, a first contact script, and a starter budget |
| 2. AI-Assisted License Study | `docs/02-ai-assisted-license-study.md` | Explain, retrieve, and verify with AI as a tutor, not an oracle |
| 3. Jargon Decoder | `docs/03-jargon-decoder.md` | Plain-English definitions for the words you hear on the air |
| 4. Band Plans and Privileges | `docs/04-band-plans-and-privileges.md` | What is law, what is convention, and how to read the chart |
| 5. Antenna and Shack Planning | `docs/05-antenna-and-shack-planning.md` | Wire math, coax, grounding, RF safety, and a desk shack |
| 6. Contact Logging | `docs/06-contact-logging.md` | What to log, UTC, ADIF, LoTW, backups, and privacy |
| 7. Verifying Rules Against ARRL and FCC | `docs/07-verifying-rules-arrl-fcc.md` | A source hierarchy, forum triage, and a five-minute check |
| 8. Safety-Minded Checklists | `docs/08-safety-checklists.md` | Electrical, RF, antenna, battery, soldering, and field safety |
| 9. Projects and Next Steps | `docs/09-projects-and-next-steps.md` | Eleven beginner projects, nets, clubs, and a six-month path |
| 10. Your Antenna Notebook | `docs/10-antenna-notebook.md` | A repeatable record of measurements, changes, and results |
| Printables | `docs/printables.md` | The four print-ready pages and how to print them well |

Read in order for a guided start, or jump to the chapter you need and print the matching page.

## Project layout

```text
.
├── docs/                 # The manual (12 Markdown documents)
├── printable/            # Self-contained, print-optimized HTML pages
├── site/                 # Generated static site (committed for offline use)
├── assets/               # Shared stylesheet for the generated site
├── tools/
│   ├── build.js          # Dependency-free Markdown-to-HTML build
│   └── serve.js          # Small local static server
├── test/
│   └── content.test.js   # Offline content, link, and build checks
├── idea.md               # Step 0 problem and verdict
├── README.md
├── LICENSE
├── STATUS.md
└── package.json
```

## Printing the field kit

All four printables are designed for US Letter paper. Open one in a browser, choose Print, enable background graphics, and check the preview. The log sheet, safety checklist, and antenna worksheet are portrait; the band-plan card is portrait but also reads well in landscape. Print the band card on card stock if you can, and keep the log sheet and worksheet with your station.

The printables are helpers, not authorities. The band-plan card is a bookmark to the current ARRL chart and Part 97, and the antenna worksheet is a personal record, not a safety certification.

## Accuracy and sources

The manual follows a strict source order:

1. The FCC rules, 47 CFR Part 97.
2. The current ARRL band plan and license-privilege charts.
3. Your local frequency coordinator and repeater owner.
4. A trusted Elmer or club.
5. Forums, videos, and AI answers, which are leads to verify.

Primary starting points:

- [FCC Amateur Radio Service](https://www.fcc.gov/wireless/bureau-divisions/mobility-division/amateur-radio-service)
- [eCFR, 47 CFR Part 97](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97)
- [ARRL band plan](http://www.arrl.org/band-plan)

The manual is a snapshot. Frequencies, privileges, and local coordination change. Verify before you rely on any rule-adjacent claim, especially anything that affects safety or legality.

## Testing and verification

Run the whole suite offline:

```bash
npm test
```

The tests check that:

- The Step 0 gate in `idea.md` records a BUILD verdict.
- The manual has at least three substantive documents and 3,000+ words.
- Every relative Markdown link resolves to a real file.
- The README has a Usage section with copy-paste commands, plus the required sections.
- The LICENSE contains the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- The build produces the expected pages, stylesheet, license page, and printable copies.
- Generated site links resolve and no Markdown links leak into the HTML.
- Every printable is complete, printable, credited, and free of form inputs.
- The required topics and the antenna notebook are present.
- The manual and site carry the "verify the official rules" disclaimer.
- The build is deterministic and the site uses no external scripts or assets.
- No unfinished markers, filler text, secrets, or personal data appear.
- No `.github/workflows` files are present.

## Local-first and accessibility

The site is deliberately small: one local stylesheet, no JavaScript, no web fonts, and no external assets. It works from a file path or a local server. The HTML uses semantic landmarks, a skip link, visible focus styles, reduced-motion support, and print styles. Accessibility has not been formally audited with a screen reader, so treat that as a known gap rather than a guarantee.

## License and credit

Copyright (c) 2026 Asdale Dynamics, LLC. Released under the [MIT License](LICENSE).

This project is an original work by Asdale Dynamics, LLC. It is not affiliated with or endorsed by the ARRL or the FCC. If you find an error, correct it in `docs/`, rebuild, and run `npm test` so the published site stays consistent with the source.
