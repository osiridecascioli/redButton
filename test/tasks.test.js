// Tests for tasks.js
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(__dir, '../src/js/tasks.js'), 'utf8');
const modSrc = src.replace('const Tasks', 'export const Tasks') + '\nexport default Tasks;';
const dataUri = 'data:text/javascript;base64,' + Buffer.from(modSrc).toString('base64');
const { Tasks } = await import(dataUri);

describe('Tasks', () => {
  beforeEach(() => Tasks.reset());

  it('pick(1) returns a task with group === 1', () => {
    const t = Tasks.pick(1);
    assert.equal(t.group, 1);
    assert.equal(typeof t.id, 'string');
  });

  it('pick(2) returns a task with group === 2', () => {
    const t = Tasks.pick(2);
    assert.equal(t.group, 2);
  });

  it('pick(4) returns a task with group === 4', () => {
    const t = Tasks.pick(4);
    assert.equal(t.group, 4);
  });

  it("pick('N') returns a task with 2-7 actions", () => {
    // Run several times to get statistical confidence
    for (let i = 0; i < 20; i++) {
      Tasks.reset();
      const t = Tasks.pick('N');
      assert.ok(t.actions.length >= 2 && t.actions.length <= 7,
        `actions.length = ${t.actions.length}`);
    }
  });

  it('no-repeat logic: does not return same task id twice in a row (within pool size)', () => {
    const pool = Tasks._pool[1];
    const seen = new Set();
    for (let i = 0; i < pool.length; i++) {
      const t = Tasks.pick(1);
      assert.ok(!seen.has(t.id), `Duplicate task id: ${t.id}`);
      seen.add(t.id);
    }
  });

  it('after pool exhausted, picks reset and allow repeats', () => {
    const pool = Tasks._pool[1];
    // exhaust the pool
    for (let i = 0; i < pool.length; i++) Tasks.pick(1);
    // next pick should work (doesn't throw, returns a valid task)
    const t = Tasks.pick(1);
    assert.equal(t.group, 1);
  });

  it('all tasks have required fields', () => {
    for (const group of [1, 2, 4, 'N']) {
      for (const task of Tasks._pool[group]) {
        assert.ok(task.id, `missing id in group ${group}`);
        assert.equal(typeof task.group, group === 'N' ? 'string' : 'number');
        assert.ok(Array.isArray(task.actions), `missing actions in ${task.id}`);
        assert.ok(Array.isArray(task.controls), `missing controls in ${task.id}`);
        assert.ok(task.instructionKey, `missing instructionKey in ${task.id}`);
      }
    }
  });

  it('pick returns a copy, not the pool object', () => {
    const t1 = Tasks.pick(1);
    t1.id = 'mutated';
    Tasks.reset();
    const t2 = Tasks.pick(1);
    assert.notEqual(t2.id, 'mutated');
  });
});
