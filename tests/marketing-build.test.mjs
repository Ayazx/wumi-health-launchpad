import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(repo, 'dist');
const base = 'https://wumihealth.com';
const pages = new Map([
  ['/', 'index.html'], ['/security', 'security.html'], ['/about', 'about.html'],
  ['/contact', 'contact.html'], ['/request-demo', 'request-demo.html'], ['/404', '404.html'],
]);
const read = (name) => fs.readFileSync(path.join(dist, name), 'utf8');

for (const [route, file] of pages) {
  test(route + ' ships the marketing shell, valid destinations and a static-host equivalent', () => {
    const html = read(file);
    assert.match(html, /class="wumi-wordmark"/);
    assert.match(html, /id="main-content"/);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    const fallbackFile = route === '/' ? 'home.html' : route.slice(1) + '/index.html';
    // The error file itself is the static-host fallback.
    if (route !== '/404') assert.equal(read(fallbackFile), html);

    for (const [, raw] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      const link = new URL(raw, base + route);
      if (link.origin !== base || !['https:', 'http:'].includes(link.protocol)) continue;
      const clean = link.pathname.replace(/\/$/, '') || '/';
      const target = pages.get(clean) ?? clean.slice(1);
      assert.ok(fs.existsSync(path.join(dist, target)), 'Missing local destination ' + raw);
      if (/^\/assets\/.+\.(css|js)$/.test(clean)) {
        const content = fs.readFileSync(path.join(dist, target));
        const revision = createHash('sha256').update(content).digest('hex').slice(0, 12);
        assert.equal(link.searchParams.get('v'), revision, 'Stale asset revision in ' + raw);
      }
      if (link.hash && pages.has(clean)) {
        assert.ok(read(target).includes('id="' + decodeURIComponent(link.hash.slice(1)) + '"'),
          'Missing anchor ' + raw);
      }
    }
  });
}

test('legacy advertised entry points keep their intended destinations', () => {
  const { redirects } = JSON.parse(fs.readFileSync(path.join(repo, 'vercel.json'), 'utf8'));
  for (const [source, destination] of [
    ['/product', '/#product'],
    ['/signin', 'https://app.wumihealth.com/login'],
    ['/signup', 'https://app.wumihealth.com/register'],
  ]) {
    assert.ok(redirects.some(rule => rule.source === source && rule.destination === destination));
    assert.ok(read(source.slice(1) + '/index.html').includes('href="' + destination + '"'));
  }
});
