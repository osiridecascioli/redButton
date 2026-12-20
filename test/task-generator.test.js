// Tests for task-generator.js + task-generators-data.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));

// ---- stub G ----
globalThis.G = {
  switches:    { aux: false, backup: false, override: false },
  lever:       0,
  dial:        0,
  flipSwitches: { alpha: false, omega: false },
  throttle:    0,
  freq:        100.0,
  leds:        '000000',
  rotary:      'A',
};

// ---- load both modules concatenated into one data URI ----
// (browser loads them as globals in sequence; Node ESM data URIs are isolated,
//  so we merge them to share scope)
const dataSrc = readFileSync(join(__dir, '../src/js/task-generators-data.js'), 'utf8');
const genSrc  = readFileSync(join(__dir, '../src/js/task-generator.js'), 'utf8');
const combined = dataSrc.replace('const ACTION_GENERATORS', 'export const ACTION_GENERATORS') + '\n' + genSrc.replace('const TaskGen', 'export const TaskGen');
const dataUri = 'data:text/javascript;base64,' + Buffer.from(combined).toString('base64');
const { TaskGen, ACTION_GENERATORS } = await import(dataUri);

// ---- tests ----

test('generate(1) returns exactly 1 action', () => {
  const task = TaskGen.generate(1);
  assert.equal(task.actions.length, 1);
  assert.equal(task._matches.length, 1);
});

test('generate(4) returns exactly 4 actions', () => {
  const task = TaskGen.generate(4);
  assert.equal(task.actions.length, 4);
});

test('generate(1) instruction is a non-empty string', () => {
  const task = TaskGen.generate(1);
  assert.ok(typeof task.instruction === 'string');
  assert.ok(task.instruction.length > 0);
});

test('generate(4) uses different control types', () => {
  const task = TaskGen.generate(4);
  const types = task.actions.map(a => a.type);
  const unique = new Set(types);
  assert.equal(unique.size, 4);
});

test('each action has required fields', () => {
  const task = TaskGen.generate(2);
  for (const action of task.actions) {
    assert.ok('type' in action, 'action missing type');
  }
  for (const m of task._matches) {
    assert.ok(typeof m === 'string' && m.length > 0, 'match must be non-empty string');
  }
});

test('controls array lists unique group IDs', () => {
  const task = TaskGen.generate(2);
  const unique = new Set(task.controls);
  assert.equal(unique.size, task.controls.length);
});

test('instruction sentence count equals action count', () => {
  const task = TaskGen.generate(3);
  // Each action text ends with '.', joined by ' '.
  // Split by '. ' gives 3 parts for 3 sentences.
  const parts = task.instruction.split('. ');
  assert.equal(parts.length, 3);
});

test('flip switch match string is lowercase', () => {
  G.flipSwitches = { alpha: false, omega: false };
  const flipGen = ACTION_GENERATORS.find(g => g.type === 'flip-switches');
  const result = flipGen.generate();
  assert.ok(/^flip:[a-z]+:(on|off)$/.test(result.match),
    'flip match should be lowercase, got: ' + result.match);
});

test('switch action targets opposite of current state (aux=false → on)', () => {
  G.switches.aux = false;
  let found = null;
  for (let i = 0; i < 100 && !found; i++) {
    const task = TaskGen.generate(1);
    if (task.actions[0].type === 'switch' && task.actions[0].target === 'aux') {
      found = task.actions[0];
    }
  }
  if (found) {
    assert.equal(found.value, 'on');
  }
});
