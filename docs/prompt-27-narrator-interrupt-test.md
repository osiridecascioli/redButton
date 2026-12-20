# Prompt 27 — Test: narrator interrupt lock (cage during sequence)

## Bug

When the player opens the safety cage during a narrator sequence
(intro, inter-task beat, finale), the game freezes. Two concurrent
`Narrator.say()` calls race: the cage reaction and the next line
of the interrupted sequence fight over the narrator element. One
promise never resolves → game freezes.

## Fix (from prompt-24)

`Narrator.interrupt()` creates a lock. While the lock is held,
any other `say()` call waits. The cage handler calls `interrupt()`,
plays its reaction, pauses for dramatic weight, then calls
`release()` to unblock the sequence.

## Required: regression test

Add `test/narrator-interrupt.test.js` that proves:

### Test 1: `say()` blocks while interrupt lock is held

```
1. Call Narrator.interrupt() → get release function
2. Start Narrator.say("hello") — do NOT await yet, store promise
3. Verify say() has NOT resolved (it's blocked on the lock)
4. Call release()
5. Verify say() resolves
```

### Test 2: concurrent `say()` calls don't both run

```
1. Start a say("line A") — simulates intro
2. While it's running, call interrupt() + say("cage reaction")
3. Verify "cage reaction" is what the narrator shows (not "line A")
4. release()
5. Next say("line B") resolves normally after release
```

### Test 3: without interrupt, say() works normally

```
1. await Narrator.say("hello") — resolves without issue
2. Verify no freeze (the promise resolved)
```

### Test 4: multiple interrupts don't deadlock

```
1. interrupt() → release1
2. interrupt() → release2  (second interrupt while first held)
3. release2()
4. say() still blocked (release1 not called)
5. release1()
6. say() resolves
```

## Test setup

The test needs a minimal Narrator that actually implements the
interrupt lock — not a full DOM typewriter, but the promise logic.

Extract the lock logic from narrator.js into testable form:

```js
// Stub wait() as instant
global.wait = async () => {};

// Minimal DOM stub
global.document = {
  getElementById: () => ({
    textContent: '',
    innerHTML: '',
    classList: { add: () => {}, remove: () => {} },
    addEventListener: () => {},
  }),
};
global.Log = { add: () => {} };

// Load narrator.js and test against the real interrupt/say logic
```

Load the actual `narrator.js` (like red-button.test.js loads
reactions.js via data URI). Call `Narrator.init()` with the stub
DOM, then test the real `interrupt()` / `say()` behavior.

## Key assertion pattern for "promise hasn't resolved yet"

```js
let resolved = false;
const p = Narrator.say("test", 0).then(() => { resolved = true; });
await wait(0);  // yield to microtask queue
assert.equal(resolved, false, 'say() should be blocked');

release();
await p;
assert.equal(resolved, true, 'say() should resolve after release');
```

## Constraints
- File: `test/narrator-interrupt.test.js`
- Max 150 lines
- Must pass: `node --test 'test/*.test.js'`
- Tests must FAIL if the interrupt lock is removed from narrator.js
  (that's the regression proof)
