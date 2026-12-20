// Tests for pure helpers in new control files
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));

// Load clampFreq from console-freq.js
const freqSrc = readFileSync(join(__dir, '../src/js/console-freq.js'), 'utf8');
const freqMod = freqSrc
  .replace('function clampFreq', 'export function clampFreq')
  .replace('function buildFreqSelector', 'export function buildFreqSelector');
const freqUri = 'data:text/javascript;base64,' + Buffer.from(freqMod).toString('base64');
const { clampFreq } = await import(freqUri);

describe('clampFreq', () => {
  it('leaves valid values unchanged', () => {
    assert.equal(clampFreq(121.5), 121.5);
    assert.equal(clampFreq(100.0), 100.0);
    assert.equal(clampFreq(999.9), 999.9);
  });

  it('clamps below minimum to 100.0', () => {
    assert.equal(clampFreq(50), 100.0);
    assert.equal(clampFreq(-10), 100.0);
  });

  it('clamps above maximum to 999.9', () => {
    assert.equal(clampFreq(1500), 999.9);
  });

  it('rounds to 1 decimal place', () => {
    assert.equal(clampFreq(123.456), 123.5);
    assert.equal(clampFreq(200.14), 200.1);
  });
});
