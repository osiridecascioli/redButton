// Tests for Narrator interrupt lock behavior
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));

// ---- stubs ----
global.wait = async () => {};
global.Log = { add: () => {} };
global.document = {
  getElementById: () => ({
    textContent: '',
    innerHTML: '',
    classList: { add: () => {}, remove: () => {} },
    addEventListener: () => {},
  }),
};

// Load narrator.js
const src = readFileSync(join(__dir, '../src/js/narrator.js'), 'utf8');
const modSrc = src.replace('const Narrator', 'export const Narrator') + '\nexport default Narrator;';
const dataUri = 'data:text/javascript;base64,' + Buffer.from(modSrc).toString('base64');
const { Narrator } = await import(dataUri);
Narrator.init();

// Helper: yield to microtask queue
async function tick() {
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
}

describe('Narrator interrupt lock', () => {
  beforeEach(() => {
    // Reset any lingering interrupt by calling a fresh init equivalent
    // (re-use module instance; just ensure no dangling lock from prior test)
  });

  it('say() blocks while interrupt lock is held', async () => {
    const handle = Narrator.interrupt();

    let resolved = false;
    const p = Narrator.say('hello', 0).then(() => { resolved = true; });

    await tick();
    assert.equal(resolved, false, 'say() should be blocked while lock is held');

    handle.release();
    await p;
    assert.equal(resolved, true, 'say() should resolve after release()');
  });

  it('handle.say() does NOT block (no deadlock)', async () => {
    const handle = Narrator.interrupt();

    // If handle.say() checked the lock, this would hang — it should not
    await handle.say('x', 0);

    // say() (without handle) is still blocked
    let blocked = true;
    const p = Narrator.say('x', 0).then(() => { blocked = false; });
    await tick();
    assert.equal(blocked, true, 'say() still blocked while lock held');

    handle.release();
    await p;
    assert.equal(blocked, false, 'say() unblocked after release');
  });

  it('after release(), say() resumes normally', async () => {
    const handle = Narrator.interrupt();
    handle.release();

    let resolved = false;
    await Narrator.say('line B', 0).then(() => { resolved = true; });

    assert.equal(resolved, true, 'say() resolves after lock is released');
  });

  it('without interrupt, say() works normally', async () => {
    let resolved = false;
    await Narrator.say('hello', 0).then(() => { resolved = true; });
    assert.equal(resolved, true, 'say() resolves without interrupt');
  });
});
