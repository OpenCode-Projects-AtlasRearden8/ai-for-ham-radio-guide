# Ham Radio Beginner Field Manual

A plain-English, offline-friendly field manual for newly licensed US amateur radio operators. It connects AI-assisted study, jargon decoding, band-plan reading, antenna and shack planning, contact logging, rule verification, and safety into one small workflow — with printable cards, log sheets, and checklists.

Built and maintained by **Asdale Dynamics, LLC** (Indiana). This is an independent educational project. It never replaces the official rules: always verify current privileges, band plans, and safety requirements with the FCC (47 CFR Part 97) and ARRL.

## What is inside

- `docs/` — the manual, written in Markdown (11 documents, 7,000+ words).
- `site/` — a generated static HTML site built from `docs/`, with no external dependencies.
- `printable/` — three self-contained, print-optimized pages: a band-plan card, a contact log sheet, and a safety checklist.
- `tools/` — a dependency-free build script and a tiny local static server.
- `test/` — offline automated checks for content, links, licensing, and build output.

## Usage

Requires Node.js 18 or newer. No `npm install` is needed; there are no third-party dependencies.

Build the static site from the Markdown docs:

```bash
npm run build
```

Run the full offline test suite (this builds first, then runs `node --test`):

```bash
npm test
```

Preview the site locally:

```bash
npm run serve
```

Then open <http://127.0.0.1:8080/> in your browser. Press `Ctrl+C` to stop the server. To use a different port:

```bash
PORT=9000 npm run serve
```

Open the printables directly in a browser and print them (no build required):

```bash
# Linux
xdg-open printable/band-plan-card.html
xdg-open printable/log-sheet.html
xdg-open printable/safety-checklist.html
```

```bash
# macOS
open printable/band-plan-card.html
open printable/log-sheet.html
open printable/safety-checklist.html
```

On Windows, open the files from File Explorer or run `start printable\band-plan-card.html`.

After a build, the printables are also copied to `site/printables/` so they work from the local server.

## Read the manual

Start with `docs/index.md`, or open `site/index.html` after building. The chapter order is:

1. [Your First 30 Days](docs/01-getting-started.md)
2. [AI-Assisted License Study](docs/02-ai-assisted-license-study.md)
3. [Jargon Decoder](docs/03-jargon-decoder.md)
4. [Band Plans and Privileges](docs/04-band-plans-and-privileges.md)
5. [Antenna and Shack Planning](docs/05-antenna-and-shack-planning.md)
6. [Contact Logging](docs/06-contact-logging.md)
7. [Verifying Rules Against ARRL and FCC](docs/07-verifying-rules-arrl-fcc.md)
8. [Safety-Minded Checklists](docs/08-safety-checklists.md)
9. [Projects and Next Steps](docs/09-projects-and-next-steps.md)
10. [Printable Cards, Log Sheets, and Checklists](docs/printables.md)

## Printing

The printables are designed for US Letter paper. Open one in a browser, choose Print, enable background graphics, and check the preview. The log sheet and safety checklist are portrait; the band-plan card is portrait but also reads well in landscape. Print on card stock for the card you keep by the radio.

## Verification

The test suite checks that:

- All Markdown documents exist and the manual totals at least 3,000 words.
- Every relative Markdown link resolves to a real file.
- The build produces the expected HTML pages, stylesheet, license page, and printable copies.
- `README.md` has a Usage section with copy-paste command blocks.
- The LICENSE contains the exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- No unfinished markers or filler text appear in the published content.

Run it with:

```bash
npm test
```

## Safety and authority

This manual is educational and general. It is not legal advice and is not a substitute for 47 CFR Part 97, the current ARRL band plan, or your local frequency coordinator. Antenna work, electrical work, batteries, and RF energy can be dangerous. Use the safety checklists, follow manufacturer instructions, hire licensed professionals for service-panel work, and call your local emergency number in an emergency.

## License and credit

Copyright (c) 2026 Asdale Dynamics, LLC. Released under the [MIT License](LICENSE).

This project is an original work by Asdale Dynamics, LLC. It is not affiliated with or endorsed by the ARRL or the FCC.
