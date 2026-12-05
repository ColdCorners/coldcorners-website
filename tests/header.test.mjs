import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const build = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path, build), 'utf8');
const sitemap = read('sitemap-0.xml');
const paths = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]).pathname);

function header(html, path) {
  const markup = html.match(/<header\b[^>]*class="site-header"[^>]*>[\s\S]*?<\/header>/)?.[0];
  assert.ok(markup, path + ' must contain the shared header');
  // Language links lead to the current page and navigation marks the active page.
  return markup.replace(/href="[^"]+"(?= hreflang=)/g, 'href="#"').replace(/ aria-current="page"/g, '');
}

test('every public page uses the same header as its localized homepage', () => {
  const homeHeaders = new Map();
  // The homepage has the shortest URL for each language.
  for (const path of paths.toSorted((a, b) => a.length - b.length)) {
    const html = read(path.slice(1) + 'index.html');
    const lang = html.match(/<html lang="([^"]+)"/)[1];
    const markup = header(html, path);
    const code = new Intl.Locale(lang).language.toUpperCase();
    assert.match(markup, new RegExp('<summary[^>]*>' + code + '</summary>'), path);
    if (!homeHeaders.has(lang)) homeHeaders.set(lang, markup);
    assert.equal(markup, homeHeaders.get(lang), path);
  }
  assert.equal(header(read('404.html'), '/404'), homeHeaders.get('en'));
});
