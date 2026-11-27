#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');
const SITE_DIR = path.join(ROOT, 'site');
const PRINTABLE_DIR = path.join(ROOT, 'printable');

const SITE_NAME = 'Ham Radio Beginner Field Manual';
const DISCLAIMER =
  'This manual is independent, educational, and beginner-focused. It never replaces ' +
  'the official rules. Always confirm current privileges, band plans, and safety ' +
  'requirements with the FCC (Part 97) and ARRL before operating.';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function rewriteHref(href) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('#') || href.startsWith('mailto:')) {
    return href;
  }
  let result = href;
  if (result.startsWith('../printable/')) {
    result = 'printables/' + result.slice('../printable/'.length);
  } else if (result.startsWith('./printable/')) {
    result = 'printables/' + result.slice('./printable/'.length);
  } else if (result.startsWith('printable/')) {
    result = 'printables/' + result.slice('printable/'.length);
  }
  result = result.replace(/\.md(#.*)?$/, (match, anchor) => '.html' + (anchor || ''));
  return result;
}

function inline(text) {
  const codes = [];
  let value = String(text).replace(/`([^`]+)`/g, (match, code) => {
    codes.push(code);
    return '\u0000CODE' + (codes.length - 1) + '\u0000';
  });

  value = escapeHtml(value);

  value = value.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (match, label, href, title) => {
    const resolved = rewriteHref(href);
    const titleAttr = title ? ' title="' + escapeHtml(title) + '"' : '';
    return '<a href="' + resolved + '"' + titleAttr + '>' + label + '</a>';
  });

  value = value.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  value = value.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');

  value = value.replace(/\u0000CODE(\d+)\u0000/g, (match, index) => {
    return '<code>' + escapeHtml(codes[Number(index)]) + '</code>';
  });

  return value;
}

function splitRow(line) {
  let value = line.trim();
  if (value.startsWith('|')) value = value.slice(1);
  if (value.endsWith('|')) value = value.slice(0, -1);
  return value.split('|');
}

function isTableSeparator(line) {
  if (!line || !line.includes('|') || !line.includes('-')) return false;
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line);
}

function renderMarkdown(markdown) {
  const lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let paragraph = [];
  let list = null;
  let inCode = false;
  let codeLanguage = '';
  let codeLines = [];
  let index = 0;

  function flushParagraph() {
    if (paragraph.length > 0) {
      out.push('<p>' + inline(paragraph.join(' ').trim()) + '</p>');
      paragraph = [];
    }
  }

  function flushList() {
    if (!list) return;
    out.push('<' + list.type + '>');
    for (const item of list.items) {
      out.push('<li>' + inline(item) + '</li>');
    }
    out.push('</' + list.type + '>');
    list = null;
  }

  function flushAll() {
    flushParagraph();
    flushList();
  }

  while (index < lines.length) {
    const line = lines[index];

    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      if (!inCode) {
        flushAll();
        inCode = true;
        codeLanguage = fence[1];
        codeLines = [];
      } else {
        const langClass = codeLanguage ? ' class="language-' + escapeHtml(codeLanguage) + '"' : '';
        out.push('<pre><code' + langClass + '>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
        inCode = false;
      }
      index += 1;
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      index += 1;
      continue;
    }

    if (line.trim() === '') {
      flushAll();
      index += 1;
      continue;
    }

    if (line.includes('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
      flushAll();
      const header = splitRow(line);
      const alignments = splitRow(lines[index + 1]).map((cell) => {
        const value = cell.trim();
        if (value.startsWith(':') && value.endsWith(':')) return 'center';
        if (value.endsWith(':')) return 'right';
        if (value.startsWith(':')) return 'left';
        return '';
      });
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes('|') && lines[index].trim() !== '') {
        rows.push(splitRow(lines[index]));
        index += 1;
      }
      out.push('<table>');
      out.push('<thead><tr>');
      header.forEach((cell, cellIndex) => {
        const align = alignments[cellIndex] ? ' style="text-align:' + alignments[cellIndex] + '"' : '';
        out.push('<th' + align + '>' + inline(cell.trim()) + '</th>');
      });
      out.push('</tr></thead>');
      out.push('<tbody>');
      for (const row of rows) {
        out.push('<tr>');
        header.forEach((cell, cellIndex) => {
          const align = alignments[cellIndex] ? ' style="text-align:' + alignments[cellIndex] + '"' : '';
          out.push('<td' + align + '>' + inline((row[cellIndex] || '').trim()) + '</td>');
        });
        out.push('</tr>');
      }
      out.push('</tbody></table>');
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = heading[1].length;
      const text = heading[2].trim();
      out.push('<h' + level + ' id="' + slugify(text) + '">' + inline(text) + '</h' + level + '>');
      index += 1;
      continue;
    }

    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      flushAll();
      out.push('<hr>');
      index += 1;
      continue;
    }

    if (/^\s*>/.test(line)) {
      flushAll();
      const quote = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) {
        quote.push(lines[index].replace(/^\s*>\s?/, ''));
        index += 1;
      }
      out.push('<blockquote><p>' + inline(quote.join(' ').trim()) + '</p></blockquote>');
      continue;
    }

    const unordered = line.match(/^\s*[-*+]\s+(.*)$/);
    if (unordered) {
      flushParagraph();
      if (!list || list.type !== 'ul') {
        flushList();
        list = { type: 'ul', items: [] };
      }
      list.items.push(unordered[1].trim());
      index += 1;
      continue;
    }

    const ordered = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (ordered) {
      flushParagraph();
      if (!list || list.type !== 'ol') {
        flushList();
        list = { type: 'ol', items: [] };
      }
      list.items.push(ordered[1].trim());
      index += 1;
      continue;
    }

    flushList();
    paragraph.push(line.trim());
    index += 1;
  }

  flushAll();
  return out.join('\n');
}

function titleOf(markdown) {
  const match = String(markdown).match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : 'Untitled';
}

function listDocs() {
  if (!fs.existsSync(DOCS_DIR)) return [];
  return fs
    .readdirSync(DOCS_DIR)
    .filter((name) => name.endsWith('.md'))
    .sort((a, b) => {
      if (a === 'index.md') return -1;
      if (b === 'index.md') return 1;
      return a.localeCompare(b, 'en', { numeric: true });
    });
}

function navHtml(docs, currentFile) {
  return docs
    .map((doc) => {
      const file = doc.replace(/\.md$/, '.html');
      const active = file === currentFile ? ' aria-current="page"' : '';
      const title = titleOf(fs.readFileSync(path.join(DOCS_DIR, doc), 'utf8'));
      return '<li><a href="' + file + '"' + active + '>' + escapeHtml(title) + '</a></li>';
    })
    .join('\n        ');
}

function pageHtml({ title, body, docs, currentFile, description }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} · ${SITE_NAME}</title>
  <meta name="description" content="${escapeHtml(description || DISCLAIMER)}">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <p class="brand"><a href="index.html">${SITE_NAME}</a></p>
      <nav aria-label="Manual contents">
        <ul>
        ${navHtml(docs, currentFile)}
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" class="wrap">
    <article class="prose">
${body}
    </article>
    <aside class="notice" role="note">
      <h2>Verify before you transmit</h2>
      <p>${escapeHtml(DISCLAIMER)}</p>
    </aside>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <p>An independent, beginner-first field manual for newly licensed amateur radio operators.</p>
      <p>Copyright (c) 2026 Asdale Dynamics, LLC. Released under the <a href="license.html">MIT License</a>.</p>
    </div>
  </footer>
</body>
</html>
`;
}

function licensePageHtml(licenseText) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>MIT License · ${SITE_NAME}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <p class="brand"><a href="index.html">${SITE_NAME}</a></p>
    </div>
  </header>
  <main id="main" class="wrap">
    <article class="prose">
      <h1>MIT License</h1>
      <pre class="license-text">${escapeHtml(licenseText)}</pre>
    </article>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <p>Copyright (c) 2026 Asdale Dynamics, LLC.</p>
    </div>
  </footer>
</body>
</html>
`;
}

function copyDir(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      copyDir(from, to);
    } else if (entry.isFile()) {
      fs.copyFileSync(from, to);
    }
  }
}

function build() {
  const docs = listDocs();
  if (docs.length === 0) {
    throw new Error('No Markdown documents found in docs/. Add content before building.');
  }

  fs.mkdirSync(SITE_DIR, { recursive: true });

  for (const doc of docs) {
    const markdown = fs.readFileSync(path.join(DOCS_DIR, doc), 'utf8');
    const outputFile = doc.replace(/\.md$/, '.html');
    const body = renderMarkdown(markdown);
    const html = pageHtml({
      title: titleOf(markdown),
      body,
      docs,
      currentFile: outputFile,
      description: titleOf(markdown) + ' — ' + SITE_NAME,
    });
    fs.writeFileSync(path.join(SITE_DIR, outputFile), html);
  }

  const stylesPath = path.join(ROOT, 'assets', 'styles.css');
  if (fs.existsSync(stylesPath)) {
    fs.copyFileSync(stylesPath, path.join(SITE_DIR, 'styles.css'));
  }

  if (fs.existsSync(PRINTABLE_DIR)) {
    copyDir(PRINTABLE_DIR, path.join(SITE_DIR, 'printables'));
  }

  const licensePath = path.join(ROOT, 'LICENSE');
  if (fs.existsSync(licensePath)) {
    fs.writeFileSync(path.join(SITE_DIR, 'license.html'), licensePageHtml(fs.readFileSync(licensePath, 'utf8')));
  }

  return { docs, siteDir: SITE_DIR };
}

if (require.main === module) {
  try {
    const result = build();
    console.log('Built ' + result.docs.length + ' documents into ' + path.relative(ROOT, result.siteDir) + '/');
  } catch (error) {
    console.error('Build failed: ' + error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  build,
  renderMarkdown,
  rewriteHref,
  escapeHtml,
  slugify,
  titleOf,
  listDocs,
  ROOT,
  DOCS_DIR,
  SITE_DIR,
};
