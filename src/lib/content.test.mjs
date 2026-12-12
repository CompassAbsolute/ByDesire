import test from 'node:test';
import assert from 'node:assert/strict';
import { SECTIONS, DEFAULTS, cleanSection } from './content.js';

const UPLOADS = 'https://x.supabase.co/storage/v1/object/public/site/';

test('every section has defaults that pass its own rules unchanged', () => {
  assert.deepEqual(Object.keys(DEFAULTS), Object.keys(SECTIONS));
  for (const section of Object.keys(SECTIONS)) {
    assert.deepEqual(cleanSection(section, DEFAULTS[section], UPLOADS), DEFAULTS[section]);
  }
});

test('rejects bad input and drops unknown fields', () => {
  const { faq, hero, reviews } = DEFAULTS;
  assert.throws(() => cleanSection('constructor', {}, UPLOADS), /Unknown section/);
  assert.throws(() => cleanSection('faq', { ...faq, title: ' ' }, UPLOADS), /Heading: this can’t be empty/);
  assert.throws(() => cleanSection('faq', { ...faq, items: [] }, UPLOADS), /at least one question/);
  assert.throws(() => cleanSection('faq', null, UPLOADS));
  assert.throws(() => cleanSection('reviews', { ...reviews, items: [{ ...reviews.items[0], stars: 6 }] }, UPLOADS), /Stars/);
  for (const before of ['https://evil.example/a.jpg', 'javascript:alert(1)', '/assets/../x', '']) {
    assert.throws(() => cleanSection('hero', { ...hero, before }, UPLOADS), /Before photo/);
  }
  assert.equal(cleanSection('hero', { ...hero, before: `${UPLOADS}a.jpg`, extra: 1 }, UPLOADS).extra, undefined);
});
