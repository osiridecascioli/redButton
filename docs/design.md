# redB — Game Design Document

> Implementable spec. Coding sessions read ONLY this file.
> Future ideas in `backlog.md`, reasoning in `notes.md`.

---

## 1. Concept

A short narrative browser game where you play as a new operator at
"Monitoring Station 7B — Sector 4." A sardonic AI narrator guides you
through console tasks while explicitly forbidding you from touching a
big red button. The entire game is a psychological trap building toward
that irresistible temptation. Tone: dry, dark humor — The Stanley
Parable meets Portal's GLaDOS.

**Genre**: Narrative / Puzzle / Comedy
**Platform**: Browser (vanilla HTML/CSS/JS)
**Duration**: 5–10 minutes per playthrough

---

## 2. Core Loop

```
Title Screen
    ↓
Narrator Intro (typewriter text)
    ↓
┌─────────────────────────────────┐
│  Chapter N: Console Task        │
│  - Narrator gives instructions  │
│  - Player interacts with        │
│    controls (buttons, switches, │
│    keypad, lever, dial)         │
│  - Score awarded/deducted       │
│  - Red button always visible    │
└─────────────────────────────────┘
    ↓ (repeat × 6 chapters)
Red Button Finale
    ↓
Ending (1 of 3)
    ↓
Game Over Screen → Restart
```

---

## 3. Mechanics

### 3.1 Narrator (typewriter)
- Text appears character-by-character (35ms per char).
- Click anywhere to skip to full text instantly.
- All narrator lines are logged to the side panel.
- Narrator overlay covers top of screen with gradient fade.

### 3.2 Action Matching
- Global state holds a `waitingFor` callback.
- Story sets expected action (e.g. `'btn:green'`).
- Any control interaction calls `checkAction(action)`.
- If action matches, the story promise resolves.

### 3.3 Race Conditions
- `raceActions()` resolves on: expected action, wrong action, or timeout.
- Narrator responds differently to mistakes vs. inaction.

### 3.4 Reactive Interruptions
- `Reactions` module watches for off-script red button/cage interactions.
- Escalating warnings on unauthorized red button presses.
- After 6 unauthorized presses → hijacks story into IRREDEEMABLE ending.

### 3.5 Rebel Resolver
- `G.redRebelResolve` lets the red button resolve a promise during
  narrator monologue.
- Pressing red button mid-speech immediately triggers the ending.

### 3.6 Scoring
- Points added for correct actions, deducted for wrong/slow actions.
- Displayed in status bar at bottom of console.

### 3.7 Sound (Web Audio API)
- Oscillator-based: clicks, switches, success, error, alarm, big-press.
- No external audio files needed.

---

## 4. Progression

### Chapter 1 — Green Button
Press the green button when told. Wrong-answer and timeout handling.

### Chapter 2 — Simon Says
Color sequence: green → blue → yellow. Gauge animation on success.

### Chapter 3 — Keypad Code
Enter code 4823 on numeric keypad. Retry loop on wrong code.

### Chapter 4 — Multi-Step Procedure
AUX switch → dial to 7 → BACKUP switch. Sequential operations.

### Chapter 5 — Memory Test
Watch 5-button flash sequence, then repeat it from memory.

### Chapter 6 — Rapid Switching
Toggle switches on/off/on/off quickly. Narrator commentary.

### Red Button Finale
Obedient vs rebel path branching. The ultimate temptation.

---

## 5. UI

### Layout
```
┌────────────────────────────────────────┬──────────┐
│  Narrator overlay (top, gradient fade) │          │
│                                        │  Trans-  │
│  ┌────────────────────────────────┐    │  mission │
│  │  Console                      │    │  Log     │
│  │  ┌────────┐ ┌────┐ ┌───────┐ │    │  Panel   │
│  │  │Switches│ │ RED│ │Buttons│ │    │  (280px) │
│  │  │Lever   │ │ BTN│ │Keypad │ │    │          │
│  │  │Dial    │ │    │ │       │ │    │          │
│  │  └────────┘ └────┘ └───────┘ │    │          │
│  │  ┌────────────────────────────┐│    │          │
│  │  │  Status Bar (score, phase) ││    │          │
│  │  └────────────────────────────┘│    │          │
│  └────────────────────────────────┘    │          │
└────────────────────────────────────────┴──────────┘
```

### Screens
1. **Title Screen** — "redB" logo (red "B"), subtitle, START button.
2. **Console** — Main game view with all controls.
3. **Game Over** — Full-screen overlay: classification, score, restart.

### Controls
- **3 toggle switches** (MAIN, AUX, BACKUP) — on/off with green lit.
- **3 color buttons** (green, blue, yellow) — circular, hover glow, lit.
- **Numeric keypad** — 3×4 grid with display, CLEAR and ENTER keys.
- **Lever** — Draggable, 4 positions (0–3), with markers.
- **Rotary dial** — Click to rotate, 10 positions (0–9), red marker.
- **Red button** — Large, radial gradient, pulsing glow, safety cage
  cover, "DO NOT PRESS" label.

---

## 6. Aesthetics

- **Theme**: Dark terminal/industrial console.
- **Background**: Near-black (`#0a0a0a`).
- **Text**: Monospace (`Courier New`), muted greens and grays.
- **Accents**: Green for active/success, red for danger, blue/yellow.
- **Red button**: Radial gradient with animated glow pulse.
- **Audio**: Synthesized (Web Audio oscillators), no external files.

---

## 7. Timing

- **Total playthrough**: 5–10 minutes.
- **Narrator typing speed**: 35ms per character.
- **Timeouts**: Varies per task (encourages swift action).
- **Pacing**: Chapters increase in complexity; tension builds.

---

## 8. Endings

### PREDICTABLE
Player presses the red button in the finale. Screen flash + narrator
monologue reveals it was never connected. The narrator knew.

### SUSPICIOUSLY COMPLIANT
Player never presses the red button. Narrator says that's worse — an
operator who blindly follows orders is more dangerous.

### IRREDEEMABLE
Player compulsively presses during tasks (6+ unauthorized presses).
Early termination — narrator gives up entirely.
