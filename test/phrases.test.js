// Tests for phrases.js (+ all pool files)
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));

function loadSrc(rel) {
  return readFileSync(join(__dir, '..', rel), 'utf8');
}

// Build a combined module: phrases.js + all pool files
const combined = [
  loadSrc('src/js/phrases.js'),
  loadSrc('src/js/phrases-intro.js'),
  loadSrc('src/js/phrases-tasks.js'),
  loadSrc('src/js/phrases-fail.js'),
  loadSrc('src/js/phrases-beats-1.js'),
  loadSrc('src/js/phrases-beats-2.js'),
  loadSrc('src/js/phrases-red.js'),
  'export { Phrases };',
].join('\n');

const dataUri = 'data:text/javascript;base64,' + Buffer.from(combined).toString('base64');
const { Phrases } = await import(dataUri);

describe('Phrases', () => {
  it('get() returns a value from the pool for a known key', () => {
    // task.wrong has 10 variants, each an array — get() returns one variant
    const result = Phrases.get('task.wrong');
    assert.ok(result !== undefined && result !== null);
    // variant should be an array of strings
    assert.ok(Array.isArray(result), 'variant should be an array');
    assert.ok(result.length > 0);
  });

  it('get() with unknown key returns the key itself', () => {
    const result = Phrases.get('totally.unknown.key');
    assert.equal(result, 'totally.unknown.key');
  });

  it('multiple calls may return different values (statistical)', () => {
    const seen = new Set();
    // Use JSON.stringify to compare array variants
    for (let i = 0; i < 30; i++) seen.add(JSON.stringify(Phrases.get('task.wrong')));
    // With 10 variants and 30 calls, very likely to see at least 2
    assert.ok(seen.size >= 2, `Expected ≥2 distinct values, got ${seen.size}`);
  });

  it('all registered keys have at least 2 variants', () => {
    for (const [key, variants] of Object.entries(Phrases._pool)) {
      assert.ok(
        Array.isArray(variants) && variants.length >= 2,
        `Key "${key}" has fewer than 2 variants`
      );
    }
  });

  it('register() merges new keys into pool', () => {
    Phrases.register({ 'test.custom': ['alpha', 'beta', 'gamma'] });
    const result = Phrases.get('test.custom');
    assert.ok(['alpha', 'beta', 'gamma'].includes(result));
  });

  it('after.1 through after.7 are all registered', () => {
    for (let i = 1; i <= 7; i++) {
      const v = Phrases.get('after.' + i);
      assert.ok(v !== 'after.' + i, `after.${i} not registered`);
    }
  });

  it('success pools for all 4 phases are registered', () => {
    for (const phase of ['condescending', 'grudging', 'nervous', 'unraveling']) {
      const v = Phrases.get('success.' + phase);
      assert.ok(Array.isArray(v), `success.${phase} should return array`);
    }
  });
});
