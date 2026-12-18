import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('.', import.meta.url).pathname, '..');

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

test('README.md exists', () => {
  assert.ok(fs.existsSync(path.join(root, 'README.md')));
});

test('README.md has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README missing "## Usage" section');
  assert.ok(/```bash/.test(readme), 'README missing bash code block');
});

test('LICENSE exists with exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README does not credit Asdale Dynamics, LLC');
});

test('docs/ contains at least 3 markdown files', () => {
  const docsDir = path.join(root, 'docs');
  const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));
  assert.ok(files.length >= 3, `expected >=3 docs, found ${files.length}`);
});

test('docs contain at least 3000 words total', () => {
  const docsDir = path.join(root, 'docs');
  const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));
  let words = 0;
  for (const f of files) {
    const text = read(`docs/${f}`);
    words += text.split(/\s+/).filter(t => t.length > 0).length;
  }
  assert.ok(words >= 3000, `docs total ${words} words, expected >=3000`);
});

test('static HTML site exists with index.html', () => {
  assert.ok(fs.existsSync(path.join(root, 'site', 'index.html')), 'site/index.html missing');
});

test('site pages are valid HTML and link locally', () => {
  const siteDir = path.join(root, 'site');
  const pages = fs.readdirSync(siteDir).filter(f => f.endsWith('.html'));
  assert.ok(pages.length >= 1, 'no html pages in site/');
  for (const page of pages) {
    const html = read(`site/${page}`);
    assert.ok(/<html[^>]*>/i.test(html), `${page} missing <html>`);
    assert.ok(/<\/html>/i.test(html), `${page} missing </html>`);
    // local links should reference existing site files, not external URLs
    const hrefs = html.match(/href="([^"]+)"/g) || [];
    for (const href of hrefs) {
      const target = href.match(/href="([^"]+)"/)[1];
      assert.ok(!/^https?:\/\//.test(target), `${page} has external link ${target}`);
      if (target.endsWith('.html')) {
        assert.ok(fs.existsSync(path.join(siteDir, target)), `${page} links to missing ${target}`);
      }
    }
  }
});

test('no stubs, TODOs, or placeholders in docs', () => {
  const docsDir = path.join(root, 'docs');
  const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));
  const bad = [];
  for (const f of files) {
    const text = read(`docs/${f}`);
    if (/\bTODO\b|\bFIXME\b|Lorem ipsum|\[placeholder\]|stub content|XXX/i.test(text)) bad.push(f);
  }
  assert.deepStrictEqual(bad, [], `stubs/TODOs found in: ${bad.join(', ')}`);
});

test('no .github/workflows directory', () => {
  assert.ok(!fs.existsSync(path.join(root, '.github', 'workflows')), '.github/workflows should not exist');
});
