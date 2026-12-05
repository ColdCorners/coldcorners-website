import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import test from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const catalogs = new URL('../src/i18n/', import.meta.url);
const scenes = ['display-map', 'block-timer', 'saved-setups', 'keyboard-shortcut'];

function imagePaths(page) {
  const html = readFileSync(new URL(page, dist), 'utf8');
  return new Set(html.match(/\/(?:screenshots\/[\w/-]+\.(?:webp|jpg)|corner-map\.webp)/g));
}

for (const file of readdirSync(catalogs).filter(file => file.endsWith('.json'))) {
  const locale = file.slice(0, -5);
  test(`${locale} pages use the available screenshot set at every size`, () => {
    const language = locale === 'en' ? '' : `${locale}/`;
    const localized = locale !== 'en' && existsSync(new URL(`screenshots/${language}`, dist));
    const images = localized ? `/screenshots/${language}` : '/screenshots/';
    const gallery = scenes.flatMap(scene => ['-240', '-960', ''].map(size => images + scene + size + '.webp'));
    const home = imagePaths(language + 'index.html');
    const faq = imagePaths(language + 'faq/index.html');
    assert.deepEqual(home, new Set([...gallery, images + 'hero-map-800.webp',
      images + 'hero-map-1440.webp', images + 'coldcorners-social.jpg']));
    assert.deepEqual(faq, new Set([localized ? images + 'corner-map.webp' : '/corner-map.webp',
      images + 'shortcut-settings.webp']));
    for (const path of [...home, ...faq]) {
      assert.ok(statSync(new URL(path.slice(1), dist)).isFile(), path);
    }
  });
}
