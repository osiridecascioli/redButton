// Tests for reveal.js
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));

// DOM stub — tracks calls to querySelector
const _elements = {};
function makeEl(id) {
  return {
    id,
    _classes: new Set(),
    style: {},
    classList: {
      add: function(c) { this._el._classes.add(c); },
      remove: function(c) { this._el._classes.delete(c); },
      contains: function(c) { return this._el._classes.has(c); },
      _el: null,
    },
    get className() { return [...this._classes].join(' '); },
  };
}
// Pre-populate elements for all known group IDs
const ALL_GROUPS = [
  'color-buttons','switches','keypad','lever','dial',
  'flip-switches','throttle','freq','leds','rotary',
];
ALL_GROUPS.forEach(id => {
  const el = makeEl(id);
  el.classList._el = el;
  _elements[id] = el;
});

global.document = {
  querySelector: (sel) => {
    // sel is like '[data-control-group="color-buttons"]'
    const m = sel.match(/data-control-group="([^"]+)"/);
    return m ? (_elements[m[1]] || null) : null;
  },
};
global.requestAnimationFrame = (fn) => fn();

const src = readFileSync(join(__dir, '../src/js/reveal.js'), 'utf8');
const modSrc = src.replace('const Reveal', 'export const Reveal') + '\nexport default Reveal;';
const dataUri = 'data:text/javascript;base64,' + Buffer.from(modSrc).toString('base64');
const { Reveal } = await import(dataUri);

describe('Reveal', () => {
  beforeEach(() => {
    Reveal.hideAll();
    // Reset element states
    ALL_GROUPS.forEach(id => {
      _elements[id]._classes.clear();
      _elements[id].style = {};
    });
  });

  it('revealGroup adds to shown set', () => {
    Reveal.revealGroup('color-buttons');
    assert.ok(Reveal.shown.has('color-buttons'));
  });

  it('revealGroup is idempotent', () => {
    Reveal.revealGroup('switches');
    Reveal.revealGroup('switches');
    assert.equal(Reveal.shown.size, 1);
  });

  it('revealForTask reveals all required groups', () => {
    const task = { controls: ['color-buttons', 'switches'] };
    Reveal.revealForTask(task, 0);
    assert.ok(Reveal.shown.has('color-buttons'));
    assert.ok(Reveal.shown.has('switches'));
  });

  it('revealForTask at tier boundary (index 2) reveals extras', () => {
    const task = { controls: ['color-buttons'] };
    Reveal.revealForTask(task, 2);
    // At index 2: 2 extra groups besides what task needs
    assert.ok(Reveal.shown.size >= 3);
  });

  it('hideAll clears shown set', () => {
    Reveal.revealGroup('color-buttons');
    Reveal.revealGroup('switches');
    Reveal.hideAll();
    assert.equal(Reveal.shown.size, 0);
  });

  it('revealTier reveals correct number of groups', () => {
    Reveal.revealTier(1);
    assert.ok(Reveal.shown.size >= 1);
    Reveal.revealTier(2);
    assert.ok(Reveal.shown.size >= 2);
  });
});
