// Tests for persistence.js
// Runs in Node.js — polyfill localStorage with an in-memory store.
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// ---- localStorage polyfill ----
let _store = {};
const localStorage = {
  getItem: (k) => Object.prototype.hasOwnProperty.call(_store, k) ? _store[k] : null,
  setItem: (k, v) => { _store[k] = v; },
  removeItem: (k) => { delete _store[k]; },
};
global.localStorage = localStorage;

// ---- inline persistence module (re-implement for testability) ----
// We load the module source directly to avoid browser globals.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(__dir, '../src/js/persistence.js'), 'utf8');
// Convert const Save = (() => { ... })(); to an ES module export
const modSrc = src.replace('const Save', 'export const Save') + '\nexport default Save;';
const dataUri = 'data:text/javascript;base64,' + Buffer.from(modSrc).toString('base64');
const { Save } = await import(dataUri);

// ---- tests ----
describe('Save', () => {
  beforeEach(() => {
    _store = {};
    Save.reset();
  });

  it('returns defaults when no data exists', () => {
    const d = Save.get();
    assert.equal(d.totalGames, 0);
    assert.equal(d.totalPresses, 0);
    assert.deepEqual(d.endings, []);
  });

  it('addGame increments totalGames and totalPresses', () => {
    Save.addGame('PREDICTABLE', 100, 0);
    Save.addGame('COMPLIANT', 50, 1);
    const d = Save.get();
    assert.equal(d.totalGames, 2);
    assert.equal(d.totalPresses, 1);
    assert.deepEqual(d.endings, ['PREDICTABLE', 'COMPLIANT']);
  });

  it('endings array is capped at 50', () => {
    for (let i = 0; i < 55; i++) Save.addGame('PREDICTABLE', 0, 0);
    const d = Save.get();
    assert.equal(d.endings.length, 50);
  });

  it('corrupted JSON returns defaults', () => {
    _store['redB'] = '{not valid json%%}';
    const d = Save.get();
    assert.equal(d.totalGames, 0);
    assert.deepEqual(d.endings, []);
  });

  it('wrong version returns defaults', () => {
    _store['redB'] = JSON.stringify({ v: 99, totalGames: 7, totalPresses: 3, endings: ['X'] });
    const d = Save.get();
    assert.equal(d.totalGames, 0);
  });

  it('reset clears everything', () => {
    Save.addGame('PREDICTABLE', 100, 0);
    Save.reset();
    const d = Save.get();
    assert.equal(d.totalGames, 0);
    assert.deepEqual(d.endings, []);
  });

  it('getGameCount returns count', () => {
    assert.equal(Save.getGameCount(), 0);
    Save.addGame('COMPLIANT', 80, 0);
    assert.equal(Save.getGameCount(), 1);
  });
});
