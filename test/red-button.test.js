// Tests for red button state logic (from reactions.js + state.js)
// We test the pure state-tracking parts; DOM/narrator are stubbed.
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));

// ---- minimal stubs ----
global.document = {
  getElementById: () => ({ textContent: '', classList: { add: () => {}, remove: () => {} } }),
};
global.requestAnimationFrame = (fn) => fn();
global.showGameOver = (type, score) => { global._lastGameOver = { type, score }; };

// Minimal G state (mirrors state.js relevant fields)
function makeG() {
  return {
    phase: 'playing',
    redPresses: 0,
    cageOpens: 0,
    inPunishmentPause: false,
    cageOpen: false,
    score: 0,
    timers: [],
    waitingFor: null,
  };
}
global.clearTimers = () => { global.G.timers = []; global.G.waitingFor = null; };
global.G = makeG();

// Minimal Sfx stub
global.Sfx = { alarm: () => {}, bigPress: () => {} };
global.Countdown = { start: () => {}, stop: () => {}, init: () => {} };
global.setInterval = () => 0;
global.setTimeout = (fn, ms) => { fn(); return 0; };
global.clearTimeout = () => {};
global.clearInterval = () => {};

// Minimal Narrator stub
global.Narrator = {
  sayKey:    async () => {},
  say:       async () => {},
  clear:     () => {},
  skip:      () => {},
  interrupt: () => ({ release: () => {}, say: async () => {} }),
};
global.wait = async () => {};

// Minimal Phrases stub — getRaw returns arrays for keys used by reactions.js
global.Phrases = {
  getRaw: (key) => {
    const data = {
      'red.cage_open':    ['Cage line 1', 'Cage line 2', 'Cage line 3',
                           'Cage line 4', 'Cage line 5', 'Cage line 6'],
      'red.first_press':  ['You pressed it.', 'During a TASK.'],
      'red.second_press': ['Again.', 'You pressed it again.'],
    };
    return data[key] || null;
  },
  get: (key) => key,
};

// Minimal Finale stub (kept for story-finale usage)
global.Finale = {
  endGame: async (type) => {
    global._lastGameOver = { type, score: global.G.score };
  },
};

// RedEnding stub — reactions.js delegates _secondPress here
global.RedEnding = {
  run: async () => {
    global._lastGameOver = { type: 'IRREDEEMABLE', score: global.G.score };
  },
};

// Load reactions.js
const src = readFileSync(join(__dir, '../src/js/reactions.js'), 'utf8');
// strip the IIFE assignment and export Reactions
const modSrc = src.replace('const Reactions', 'export const Reactions') + '\nexport default Reactions;';
const dataUri = 'data:text/javascript;base64,' + Buffer.from(modSrc).toString('base64');
const { Reactions } = await import(dataUri);

// ---- tests ----
describe('Red button state', () => {
  beforeEach(() => {
    global.G = makeG();
    global._lastGameOver = null;
  });

  it('initial state has 0 red presses', () => {
    assert.equal(G.redPresses, 0);
  });

  it('first press increments G.redPresses to 1', async () => {
    // Stub punishment pause to resolve immediately via timeout
    global.G.waitingFor = null;
    // Override _punishmentPause indirectly: set waitingFor resolver to fire timeout
    const origSTO = global.setTimeout;
    global.setTimeout = (fn, ms) => { fn(); return 0; };
    await Reactions.onRedPressed();
    global.setTimeout = origSTO;
    assert.equal(G.redPresses, 1);
  });

  it('cage opens do not increment redPresses', async () => {
    await Reactions.onCageTouched();
    assert.equal(G.redPresses, 0);
    assert.equal(G.cageOpens, 1);
  });

  it('cage open increments cageOpens', async () => {
    await Reactions.onCageTouched();
    await Reactions.onCageTouched();
    assert.equal(G.cageOpens, 2);
  });

  it('after 2 presses, game over is triggered', async () => {
    G.redPresses = 1; // simulate 1 press already counted
    await Reactions.onRedPressed();
    assert.equal(global._lastGameOver?.type, 'IRREDEEMABLE');
  });

  it('disable() prevents reactions', async () => {
    Reactions.disable();
    await Reactions.onRedPressed();
    assert.equal(G.redPresses, 0);
    Reactions.enable();
  });

  it('no reaction when phase is not playing', async () => {
    G.phase = 'title';
    await Reactions.onRedPressed();
    assert.equal(G.redPresses, 0);
  });

  it('reentrant red press is blocked', async () => {
    // Start first press — will execute fully (setTimeout fires immediately in stubs)
    const p1 = Reactions.onRedPressed();
    // Second call while first may still be processing
    await Reactions.onRedPressed();
    await p1;
    assert.equal(G.redPresses, 1, 'only 1 press counted despite reentrant call');
  });

  it('second press during punishment triggers game over', async () => {
    // Stubs fire setTimeout immediately, so punishment resolves as 'timeout'
    // First press: redPresses goes to 1, punishment pause resolves, resume plays
    await Reactions.onRedPressed();
    assert.equal(G.redPresses, 1, 'first press registered');
    // Second press: redPresses goes to 2, _secondPress fires
    await Reactions.onRedPressed();
    assert.equal(global._lastGameOver?.type, 'IRREDEEMABLE');
  });
});
