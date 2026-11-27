# Status

## What was built

A complete beginner field manual for newly licensed US amateur radio operators, published as Markdown docs plus a generated static HTML site.

- **Manual:** 12 Markdown documents in `docs/` totaling **13,285 words**. It covers the first 30 days, AI-assisted license study, jargon decoding, band plans and privileges, antenna and shack planning, contact logging, rule verification against ARRL/FCC, safety checklists, beginner projects, and an antenna notebook.
- **Forum-thread method:** Chapter 7 includes a six-question forum-thread triage table and a claim-card template, so readers can separate regulation from convention before acting on a post.
- **Antenna notes:** Chapter 10 and the printable antenna worksheet turn measurements, changes, and results into a repeatable record, closing the "juggle antenna notes" part of the brief.
- **Static site:** `site/` is generated from the docs by `tools/build.js` with no third-party dependencies. It includes shared navigation, a local stylesheet, a license page, and print styles.
- **Printables:** four self-contained, print-optimized HTML pages in `printable/`: a band-plan quick card, a contact log sheet, a station safety checklist, and an antenna project worksheet. They are also copied into `site/printables/` at build time.
- **Tooling:** a dependency-free Markdown-to-HTML build script (`tools/build.js`) and a small local static server (`tools/serve.js`).
- **Tests:** `test/content.test.js` uses the built-in Node test runner. It validates the Step 0 gate, word count, local links, README sections and usage commands, exact license line, build output, generated links, printable completeness, required topics, the antenna notebook, disclaimers, build determinism, local-first assets, navigation, absence of workflows, absence of third-party dependencies, and absence of unfinished markers or secrets.
- **Licensing and credit:** `LICENSE` is MIT with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`. The README credits Asdale Dynamics, LLC and carries the same copyright line.

## How to run it

Requires Node.js 18 or newer. There are no third-party dependencies, so no install step is needed.

```bash
npm run build
```

Builds `site/` from `docs/` and copies the printables.

```bash
npm test
```

Builds, then runs the full offline test suite with `node --test`.

```bash
npm run serve
```

Serves `site/` at <http://127.0.0.1:8080/>. Use `PORT=9000 npm run serve` for a different port.

To read or print the printables without building, open `printable/band-plan-card.html`, `printable/log-sheet.html`, `printable/safety-checklist.html`, and `printable/antenna-worksheet.html` directly in a browser.

## Verification results

- `npm test`: **22 of 22 tests pass** (offline, no network access).
- `npm run build`: **12 documents** built into `site/`.
- Manual word count: **13,285 words** across 12 docs (requirement: 3+ docs and 3,000+ words).
- Local Markdown links: all resolve to real files.
- Generated site links: all resolve; no `.md` links leak into the HTML.
- Local server: `/`, `/styles.css`, and `/printables/log-sheet.html` return HTTP 200; a missing path returns 404.
- Build determinism: repeated builds produce identical file sets and hashes.
- Local-first: no external scripts, fonts, or assets in the generated site; one local stylesheet.
- Navigation: every document is linked from the site navigation.
- Printables: all four are complete, credited, print-styled, and free of web form inputs.
- Exact MIT copyright line present in `LICENSE`, the README, and the site license page.
- No unfinished markers, filler text, secrets, API keys, or personal data found by the content scan.
- No `.github/workflows` files were added.
- No third-party dependencies are declared in `package.json`.

## Known gaps

- **Not legal advice.** Privileges and band plans are summarized at an orientation level, not reproduced as the full official charts. Rules, frequencies, and local coordination change; always verify against the current FCC Part 97 and ARRL sources.
- **US-focused.** The manual does not cover other countries' licensing or band plans.
- **No interactive logbook.** Logging is a paper sheet plus habit guidance; there is no database or app.
- **No site search.** Navigation is a flat chapter list; the site is intentionally small and offline-first.
- **Accessibility is basic but not audited.** The site uses semantic HTML, a skip link, visible focus styles, and reduced-motion support, but it has not been tested with a screen reader or a formal audit.
- **No automated HTML validator.** Tests check structure, links, required content, and determinism, not full W3C conformance.
- **Content is a snapshot.** The technical and regulatory details were written carefully, but they should be re-verified before any future publication or sale.
- **No CI pipeline by design.** Tests are run locally with `npm test`; no workflow files are included.
