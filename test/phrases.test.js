// Tests for phrases.js (+ phrases-intro/tasks/red)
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
  loadSrc('src/js/phrases-red.js'),
  'export { Phrases };',
].join('\n');

const dataUri = 'data:text/javascript;base64,' + Buffer.from(combined).toString('base64');
const { Phrases } = await import(dataUri);

describe('Phrases', () => {
  it('get() returns a string from the pool for a known key', () => {
    const result = Phrases.get('intro.welcome');
    assert.equal(typeof result, 'string');
    assert.ok(result.length > 0);
    // must be one of the registered variants
    const variants = Phrases._pool['intro.welcome'];
    assert.ok(variants.includes(result));
  });

  it('get() with unknown key returns the key itself', () => {
    const result = Phrases.get('totally.unknown.key');
    assert.equal(result, 'totally.unknown.key');
  });

  it('multiple calls may return different values (statistical)', () => {
    const seen = new Set();
    for (let i = 0; i < 20; i++) seen.add(Phrases.get('intro.welcome'));
    // With 3 variants and 20 calls, almost certain to see at least 2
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
});
