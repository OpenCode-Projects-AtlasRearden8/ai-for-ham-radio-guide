'use strict';

const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { build, ROOT, DOCS_DIR, SITE_DIR } = require('../tools/build.js');

const PRINTABLE_DIR = path.join(ROOT, 'printable');
const README_PATH = path.join(ROOT, 'README.md');
const LICENSE_PATH = path.join(ROOT, 'LICENSE');
const IDEA_PATH = path.join(ROOT, 'idea.md');
const PACKAGE_PATH = path.join(ROOT, 'package.json');

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else if (entry.isFile()) results.push(full);
  }
  return results;
}

function markdownDocs() {
  return fs
    .readdirSync(DOCS_DIR)
    .filter((name) => name.endsWith('.md'))
    .sort();
}

function wordCount(markdown) {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, ' ');
  const withoutLinkTargets = withoutCode.replace(/\]\([^)]*\)/g, ']');
  const plain = withoutLinkTargets.replace(/[#>*_`|\-]/g, ' ');
  return plain.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;
}

function markdownLinks(markdown) {
  const links = [];
  const pattern = /\]\(([^)\s]+)\)/g;
  let match;
  while ((match = pattern.exec(markdown)) !== null) links.push(match[1]);
  return links;
}

function htmlLinks(html) {
  const links = [];
  const pattern = /href="([^"]+)"/g;
  let match;
  while ((match = pattern.exec(html)) !== null) links.push(match[1]);
  return links;
}

function isExternal(href) {
  return /^(https?:|mailto:|#)/i.test(href);
}

function resolveLocal(baseDir, href) {
  if (isExternal(href)) return null;
  const clean = href.split('#')[0];
  if (!clean) return null;
  return path.resolve(baseDir, clean);
}

before(() => {
  build();
});

test('idea.md passes the Step 0 gate', () => {
  assert.ok(fs.existsSync(IDEA_PATH), 'idea.md must exist');
  const idea = read(IDEA_PATH);
  for (const label of ['Problem:', 'Who:', 'Today:', 'Alternatives:', 'Why this wins:', 'VERDICT:']) {
    assert.ok(idea.includes(label), 'idea.md must include ' + label);
  }
  assert.match(idea, /^VERDICT: BUILD$/m, 'idea.md must record a BUILD verdict');
});

test('the manual has at least three substantive documents and 3000+ words', () => {
  const docs = markdownDocs();
  assert.ok(docs.length >= 3, 'expected at least three documents, found ' + docs.length);

  let total = 0;
  for (const doc of docs) {
    const words = wordCount(read(path.join(DOCS_DIR, doc)));
    total += words;
    assert.ok(words >= 150, doc + ' should be substantive, found only ' + words + ' words');
  }
  assert.ok(total >= 3000, 'manual should total at least 3000 words, found ' + total);
});

test('every relative Markdown link resolves to a real file', () => {
  const docs = markdownDocs();
  for (const doc of docs) {
    const sourceDir = DOCS_DIR;
    for (const href of markdownLinks(read(path.join(DOCS_DIR, doc)))) {
      const target = resolveLocal(sourceDir, href);
      if (!target) continue;
      assert.ok(fs.existsSync(target), doc + ' has a broken link: ' + href);
    }
  }
});

test('README links resolve and README has a Usage section with copy-paste commands', () => {
  const readme = read(README_PATH);
  assert.match(readme, /^## Usage$/m, 'README must have a Usage section');
  assert.ok(readme.includes('npm run build'), 'Usage must show the build command');
  assert.ok(readme.includes('npm test'), 'Usage must show the test command');
  assert.ok(readme.includes('npm run serve'), 'Usage must show the serve command');

  const usageIndex = readme.indexOf('## Usage');
  const usageSection = readme.slice(usageIndex);
  assert.ok((usageSection.match(/```/g) || []).length >= 2, 'Usage must contain copy-paste code blocks');

  for (const href of markdownLinks(readme)) {
    const target = resolveLocal(ROOT, href);
    if (!target) continue;
    assert.ok(fs.existsSync(target), 'README has a broken link: ' + href);
  }
});

test('LICENSE contains the exact Asdale Dynamics copyright line', () => {
  const license = read(LICENSE_PATH);
  const lines = license.split(/\r?\n/).map((line) => line.trim());
  assert.ok(
    lines.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE must contain the exact copyright line'
  );
});

test('README credits Asdale Dynamics, LLC and links the license', () => {
  const readme = read(README_PATH);
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README must credit Asdale Dynamics, LLC');
  assert.ok(readme.includes('MIT License'), 'README must reference the MIT License');
});

test('package.json exposes an offline test command', () => {
  const pkg = JSON.parse(read(PACKAGE_PATH));
  assert.ok(pkg.scripts && pkg.scripts.test, 'package.json must define a test script');
  assert.match(pkg.scripts.test, /node\s+--test/, 'test script must use node --test');
  assert.equal(pkg.scripts.test.includes('http'), false, 'test script must not depend on the network');
});

test('build produces the expected static site', () => {
  const expected = [
    'index.html',
    'styles.css',
    'license.html',
    'printables/band-plan-card.html',
    'printables/log-sheet.html',
    'printables/safety-checklist.html',
  ];
  for (const file of expected) {
    assert.ok(fs.existsSync(path.join(SITE_DIR, file)), 'missing build output: ' + file);
  }

  const index = read(path.join(SITE_DIR, 'index.html'));
  assert.ok(index.includes('<!doctype html>'), 'index should be a full HTML document');
  assert.ok(index.includes('Start Here'), 'index should contain the first chapter title');
  assert.ok(index.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'site footer should carry the copyright');
  assert.ok(index.includes('Verify before you transmit'), 'site should carry the verification notice');
});

test('generated site links resolve and no Markdown links leak into HTML', () => {
  for (const file of walk(SITE_DIR)) {
    if (!file.endsWith('.html')) continue;
    const html = read(file);
    assert.ok(html.includes('<html lang="en">'), path.basename(file) + ' should declare a language');
    assert.ok(html.trim().endsWith('</html>'), path.basename(file) + ' should close the html element');

    for (const href of htmlLinks(html)) {
      assert.equal(/\.md(#.*)?$/.test(href), false, path.basename(file) + ' leaked a Markdown link: ' + href);
      const target = resolveLocal(SITE_DIR, href);
      if (!target) continue;
      assert.ok(fs.existsSync(target), path.basename(file) + ' has a broken link: ' + href);
    }
  }
});

test('printables are complete, printable, and credited', () => {
  const printables = [
    { file: 'band-plan-card.html', marker: '146.520' },
    { file: 'log-sheet.html', marker: 'Time UTC' },
    { file: 'safety-checklist.html', marker: 'The stop rule' },
  ];
  for (const { file, marker } of printables) {
    const html = read(path.join(PRINTABLE_DIR, file));
    assert.ok(html.includes('<!doctype html>'), file + ' should be a full HTML document');
    assert.ok(html.includes(marker), file + ' should contain ' + marker);
    assert.ok(html.includes('@media print'), file + ' should include print styles');
    assert.ok(html.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), file + ' should carry the copyright');
    assert.ok(html.includes('not a regulation') || html.includes('General education only'), file + ' should carry a scope note');
    assert.equal(html.includes('<input'), false, file + ' should be hand-fillable, not a web form');
  }
});

test('published content contains no unfinished markers or filler', () => {
  const files = [
    ...walk(DOCS_DIR),
    ...walk(PRINTABLE_DIR),
    ...walk(SITE_DIR),
    README_PATH,
    LICENSE_PATH,
    IDEA_PATH,
  ].filter((file) => /\.(md|html|css|txt)$/.test(file));

  const banned = [
    /\bTODO\b/,
    /\bTBD\b/,
    /\bFIXME\b/,
    /lorem ipsum/i,
    /coming soon/i,
    /placeholder/i,
    /\bXXX\b/,
  ];

  for (const file of files) {
    const content = read(file);
    for (const pattern of banned) {
      assert.equal(pattern.test(content), false, path.relative(ROOT, file) + ' contains unfinished content: ' + pattern);
    }
  }
});

test('published content contains no obvious secrets or personal data', () => {
  const files = [
    ...walk(DOCS_DIR),
    ...walk(PRINTABLE_DIR),
    ...walk(SITE_DIR),
    ...walk(path.join(ROOT, 'tools')),
    README_PATH,
    LICENSE_PATH,
    IDEA_PATH,
    PACKAGE_PATH,
  ].filter((file) => /\.(md|html|css|js|json|txt)$/.test(file));

  const secretPatterns = [
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bghp_[A-Za-z0-9]{36}\b/,
    /\bsk-[A-Za-z0-9]{20,}\b/,
    /api[_-]?key\s*[:=]\s*['"][^'"]+['"]/i,
  ];

  for (const file of files) {
    const content = read(file);
    for (const pattern of secretPatterns) {
      assert.equal(pattern.test(content), false, path.relative(ROOT, file) + ' may contain a secret');
    }
  }
});
