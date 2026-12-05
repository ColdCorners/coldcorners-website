import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const directory = new URL('../src/i18n/', import.meta.url);
const readCatalog = name => JSON.parse(readFileSync(new URL(name, directory), 'utf8'));
const english = readCatalog('en.json');

// Word order may vary. Named links, the support address and screenshot placeholders
// must still reach the same destinations when the translated sentence is rendered.
function references(message) {
  return Array.from(message.matchAll(/\]\((\w+)\)|\{(\w+)\}/g), match => match[0]).sort();
}

for (const file of readdirSync(directory).filter(file => file.endsWith('.json'))) {
  test(`${file} has the complete catalog and preserves inline references`, () => {
    const catalog = readCatalog(file);
    assert.deepEqual(Object.keys(catalog).sort(), Object.keys(english).sort());
    for (const [section, entries] of Object.entries(english)) {
      assert.deepEqual(Object.keys(catalog[section]).sort(), Object.keys(entries).sort(), section);
      for (const [key, source] of Object.entries(entries)) {
        const message = catalog[section][key];
        const field = section + '.' + key;
        assert.equal(typeof message, 'string', field);
        assert.ok(message.trim(), field);
        assert.equal((message.match(/\*\*/g) ?? []).length % 2, 0, field);
        assert.deepEqual(references(message), references(source), field);
      }
    }
  });
}
