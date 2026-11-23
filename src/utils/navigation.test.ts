import test from 'node:test';
import assert from 'node:assert/strict';
import { pickActiveSection, resolveExternalLink } from './navigation';

test('resolveExternalLink rejects null, empty, hash, and placeholder values', () => {
  assert.deepEqual(resolveExternalLink(null), { isAvailable: false, href: undefined });
  assert.deepEqual(resolveExternalLink(undefined), { isAvailable: false, href: undefined });
  assert.deepEqual(resolveExternalLink(''), { isAvailable: false, href: undefined });
  assert.deepEqual(resolveExternalLink('#'), { isAvailable: false, href: undefined });
  assert.deepEqual(resolveExternalLink('[ADD URL]'), { isAvailable: false, href: undefined });
  assert.deepEqual(resolveExternalLink('TODO: add url'), { isAvailable: false, href: undefined });
});

test('resolveExternalLink accepts valid https and mailto links', () => {
  assert.deepEqual(resolveExternalLink('https://github.com/Zikra48'), {
    isAvailable: true,
    href: 'https://github.com/Zikra48',
  });
  assert.deepEqual(resolveExternalLink('mailto:hello@example.com'), {
    isAvailable: true,
    href: 'mailto:hello@example.com',
  });
});

test('pickActiveSection picks highest-ratio visible section or falls back cleanly', () => {
  assert.equal(
    pickActiveSection([
      { id: 'home', ratio: 0.1, top: -200 },
      { id: 'projects', ratio: 0.65, top: 80 },
      { id: 'contact', ratio: 0, top: 700 },
    ], 'home'),
    'projects'
  );

  assert.equal(
    pickActiveSection([
      { id: 'home', ratio: 0, top: -900 },
      { id: 'about', ratio: 0, top: -200 },
      { id: 'skills', ratio: 0, top: 240 },
    ], 'home'),
    'about'
  );
});
