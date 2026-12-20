# redB — Design Notes

> Reasoning, doubts, decisions taken and why. Not for coding sessions.

---

## Architecture: vanilla JS with global state (2024-12-18)

> ✅ Decision taken.

Chose zero-dependency vanilla HTML/CSS/JS with a single global state
object `G`. No build step, no framework. The game is small enough that
this keeps things simple and fast to iterate. Script tags loaded in
dependency order.

Rejected: ES modules (would need a server or bundler for local dev),
React/Vue (massive overkill), Canvas (DOM is fine for this UI style).

---

## Revealing module pattern for singletons (2024-12-18)

> ✅ Decision taken.

Each major subsystem (Narrator, Story, Log, Sfx, Reactions, Controls)
is an IIFE returning a public API. This gives encapsulation without
classes or a module system.

---

## Async/await story engine (2024-12-18)

> ✅ Decision taken.

The story is a linear async chain. Each chapter awaits player actions
via promises. `waitFor(action)` sets a callback on `G.waitingFor`;
control interactions resolve it. This makes the story flow readable
and sequential while handling async user input.

Race conditions handled via `raceActions()` for timeout/wrong-answer
branching.

---

## Three endings design (2024-12-18)

> ✅ Decision taken.

Three endings cover the three player archetypes:
1. **PREDICTABLE** — most players will press it (the "normal" path).
2. **SUSPICIOUSLY COMPLIANT** — contrarians who resist get a twist.
3. **IRREDEEMABLE** — chaotic players who can't stop get cut short.

The twist: none of the endings reward the player. The narrator wins.

---

## Sound via Web Audio oscillators (2024-12-18)

> ✅ Decision taken.

All sounds synthesized with Web Audio API. No audio files to load.
Simple oscillator tones for clicks, switches, success, error, alarm,
big press. Keeps the project zero-dependency and instantly loadable.

---

## Red button rebel resolver (2024-12-18)

> ✅ Decision taken.

`G.redRebelResolve` allows the red button to resolve a story promise
even during narrator monologue. Pressing red mid-speech has immediate
consequences, which feels responsive and dramatic. Without this, the
button would feel "dead" during text, breaking immersion.
