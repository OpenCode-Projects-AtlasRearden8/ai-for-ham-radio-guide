# Status

## What was built

A complete beginner field manual for newly licensed US amateur radio operators, published as Markdown docs plus a generated static HTML site.

- **Manual:** 11 Markdown documents in `docs/` totaling **11,778 words**, covering first-month setup, AI-assisted license study, jargon decoding, band plans and privileges, antenna and shack planning, contact logging, rule verification against ARRL/FCC, safety checklists, and beginner projects.
- **Static site:** `site/` is generated from the docs by `tools/build.js` with no third-party dependencies. It includes a shared stylesheet, navigation, a license page, and a print stylesheet.
- **Printables:** three self-contained, print-optimized HTML pages in `printable/`: a band-plan quick card, a contact log sheet, and a station safety checklist. They are also copied into `site/printables/` at build time.
- **Tooling:** a dependency-free Markdown-to-HTML build script (`tools/build.js`) and a small local static server (`tools/serve.js`).
- **Tests:** `test/content.test.js` uses the built-in Node test runner and validates the Step 0 gate, word count, local links, README usage commands, exact license line, build output, generated links, printable completeness, absence of unfinished markers, and absence of obvious secrets.
- **Licensing and credit:** `LICENSE` is MIT with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`. The README credits Asdale Dynamics, LLC.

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

To read or print the printables without building, open `printable/band-plan-card.html`, `printable/log-sheet.html`, and `printable/safety-checklist.html` directly in a browser.

## Verification results

- `npm test`: **12 of 12 tests pass** (offline, no network access).
- `npm run build`: **11 documents** built into `site/`.
- Manual word count: **11,778 words** across 11 docs (requirement: 3+ docs and 3,000+ words).
- Local Markdown links: all resolve to real files.
- Generated site links: all resolve; no `.md` links leak into the HTML.
- Local server: `/`, `/styles.css`, and `/printables/log-sheet.html` return HTTP 200; a missing path returns 404.
- Exact MIT copyright line present in `LICENSE`.
- No unfinished markers, filler text, secrets, API keys, or personal data found by the content scan.
- No `.github/workflows` files were added.

## Known gaps

- **Not legal advice.** Privileges and band plans are summarized at an orientation level, not reproduced as the full official charts. Rules, frequencies, and local coordination change; always verify against the current FCC Part 97 and ARRL sources.
- **US-focused.** The manual does not cover other countries' licensing or band plans.
- **No interactive logbook.** Logging is a paper sheet plus habit guidance; there is no database or app.
- **No site search.** Navigation is a flat chapter list; the site is intentionally small and offline-first.
- **Accessibility is basic but not audited.** The site uses semantic HTML, a skip link, visible focus styles, and reduced-motion support, but it has not been tested with a screen reader or a formal audit.
- **No automated HTML validator.** Tests check structure, links, and required content, not full W3C conformance.
- **Content is a snapshot.** The technical and regulatory details were written carefully, but they should be re-verified before any future publication or sale.
- **No CI pipeline by design.** Tests are run locally with `npm test`; no workflow files are included.
