# Prompt 28 — Fix: narrator interrupt deadlock

## Bug

Prompt 24 added `Narrator.interrupt()` but it deadlocks. Here's why:

```
onCageTouched():
  1. const release = Narrator.interrupt()
     → sets _interruptPromise to a pending Promise
  2. await Narrator.say(lines[idx], 1200)
     → say() checks: if (_interruptPromise) await _interruptPromise
     → DEADLOCK: say() waits on the lock that only release() clears,
       but release() is after the say() that never completes
```

The cage reaction's own `say()` blocks on the lock it created.

## Fix in `src/js/narrator.js`

The interrupt handler needs to call `say()` WITHOUT hitting the
lock. Split the lock into two parts:

1. `skipRequested = true` — instant, skips current typewriter
2. A gate that blocks OTHER callers, but not the interrupt handler

### Approach: `saySafe()` bypasses the lock

```js
let _interruptPromise = null;
let _interruptResolve = null;

function interrupt() {
  skipRequested = true;
  _interruptPromise = new Promise(r => { _interruptResolve = r; });
  // Return both release AND a say that bypasses the lock
  return {
    release() {
      if (_interruptResolve) _interruptResolve();
      _interruptPromise = null;
      _interruptResolve = null;
    },
    /** Say text without checking the interrupt lock. */
    say(text, pause, instruction) {
      return _sayCore(text, pause, instruction);
    },
  };
}
```

Extract the core say logic into `_sayCore()` (private, no lock
check). The public `say()` does the lock check then calls
`_sayCore()`:

```js
async function _sayCore(text, pause, instruction) {
  if (typeof pause === 'undefined') pause = 800;
  show();
  typing = true;
  skipRequested = false;
  el.innerHTML = '<span class="cursor"></span>';

  for (let i = 0; i < text.length; i++) {
    if (skipRequested) {
      el.innerHTML = text;
      break;
    }
    el.innerHTML = text.slice(0, i + 1) + '<span class="cursor"></span>';
    await wait(SPEED);
  }

  el.innerHTML = text;
  typing = false;

  if (text !== '...') Log.add(text, !!instruction);

  if (pause > 0) {
    await wait(pause);
  }
}

async function say(text, pause, instruction) {
  if (_interruptPromise) {
    await _interruptPromise;
  }
  return _sayCore(text, pause, instruction);
}
```

## Update `src/js/reactions.js`

### `onCageTouched()` — use `handle.say()`:

```js
async function onCageTouched() {
  if (!enabled || G.phase !== 'playing') return;
  G.cageOpens++;

  const handle = Narrator.interrupt();

  const lines = Phrases.getRaw('red.cage_open');
  const idx = Math.min(G.cageOpens - 1, lines.length - 1);
  await handle.say(lines[idx], 1200);

  Countdown.start();
  await wait(1500);
  handle.release();
}
```

### `_firstPress()` — use `handle.say()`:

```js
async function _firstPress() {
  const handle = Narrator.interrupt();
  _interruptAll();
  G.inPunishmentPause = true;

  const lines = Phrases.getRaw('red.first_press');
  for (const line of lines) {
    await handle.say(line, 1200);
  }

  const resolved = await _punishmentPause(30000);
  G.inPunishmentPause = false;
  handle.release();

  // Resume lines use normal say (lock is released now)
  if (resolved === 'red') return;
  if (resolved === 'timeout') {
    await Narrator.sayKey('red.timeout_resume', 1000);
  } else {
    await Narrator.sayKey('red.resume', 1000);
  }
}
```

## Update test stubs

In `test/red-button.test.js`, update the Narrator stub:

```js
global.Narrator = {
  sayKey:    async () => {},
  say:       async () => {},
  clear:     () => {},
  skip:      () => {},
  interrupt: () => ({
    release: () => {},
    say: async () => {},
  }),
};
```

## Regression test

In `test/narrator-interrupt.test.js` (from prompt-27), verify:

1. `say()` blocks when interrupt lock is held
2. `handle.say()` does NOT block (no deadlock)
3. After `handle.release()`, blocked `say()` resumes
4. Without interrupt, `say()` works normally

Update prompt-27 test expectations to use the `handle.say()`
pattern.

## Constraints
- Max 150 lines per file
- Run `node --test 'test/*.test.js'` after changes
- Test manually: open cage during intro → reaction plays fully →
  pause → intro resumes. No freeze.
