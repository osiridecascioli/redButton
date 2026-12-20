# redB — Project Guide

## What is this project

A short narrative browser game about NOT pushing the red button. You play as
a new operator at Monitoring Station 7B. A sardonic AI narrator guides you
through console tasks while forbidding the red button. Three endings, all
unflattering. Working prototype — all 6 chapters and 3 endings playable.

Documentation:
- `/docs/design.md` - Implementable spec. **Read this to develop.**
- `/docs/backlog.md` - Future ideas, not to implement now.
- `/docs/notes.md` - Design reasoning, decisions taken and why.

## Stack

- **Rendering**: DOM
- **Language**: Vanilla JavaScript (no transpilation)
- **Build**: None (static files served directly)
- **Dependencies**: Zero
- **Target**: Modern browsers (Chrome, Firefox, Safari, Edge)

## Project structure

```
/
├── CLAUDE.md              # This file
├── index.html             # Entry point
├── docs/
│   ├── design.md          # Implementable spec
│   ├── backlog.md         # Future ideas
│   └── notes.md           # Design reasoning
├── src/
│   ├── css/               # Stylesheets (one per component)
│   │   ├── base.css       # Reset, body, shared utilities
│   │   ├── narrator.css   # Narrator overlay + typewriter
│   │   ├── title.css      # Title screen
│   │   ├── console.css    # Console layout
│   │   ├── controls.css   # Switches, buttons, keypad
│   │   ├── controls-complex.css  # Lever, dial
│   │   ├── red-button.css # Red button + safety cage
│   │   ├── log.css        # Transmission log panel
│   │   └── gameover.css   # Game over overlay
│   └── js/                # Game logic
│       ├── state.js       # Global state object G
│       ├── log.js         # Transmission log module
│       ├── narrator.js    # Typewriter narrator module
│       ├── sounds.js      # Web Audio sound effects
│       ├── reactions.js   # Off-script red button handler
│       ├── controls.js    # Control event handlers
│       ├── console-build.js    # Console DOM builder
│       ├── console-parts.js    # Switches, buttons, keypad
│       ├── console-parts2.js   # Lever, dial, red button
│       ├── story.js       # Story engine (waitFor, run)
│       ├── story-intro.js # Intro + Chapter 1
│       ├── story-ch2.js   # Chapter 2: Simon says
│       ├── story-ch3.js   # Chapter 3: Keypad code
│       ├── story-ch4.js   # Chapter 4: Multi-step
│       ├── story-ch5.js   # Chapter 5: Memory test
│       ├── story-ch6.js   # Chapter 6: Rapid switch
│       ├── story-red.js   # Red button finale
│       ├── story-endings.js  # Ending sequences
│       ├── gameover.js    # Game over screen
│       ├── title.js       # Title screen
│       └── main.js        # Bootstrap
├── test/              # Unit tests
└── tools/             # Scripts, simulators, utilities
```

## Rules

- **Max ~150 lines per file — ENFORCED**. If a change pushes a file
  over 150, split before committing. 150-170 is acceptable ONLY if
  the file has a single responsibility and splitting would create
  meaningless modules. Above 170, no exceptions.
- **Every exported pure function must have tests — ENFORCED**. Tests
  go in `test/` with naming `<module>.test.js`.
- **Every bugfix must have a regression test — ENFORCED**. If you
  fix a bug, write a test that fails without the fix and passes with it.
- **Run tests after every change**: `node --test 'test/*.test.js'`
- **No unbounded arrays**. Every array that grows over time must have
  an explicit cap (`.shift()` when over max).

## Code conventions

### Naming
- **Variables and functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Files**: `kebab-case.js`
- **No classes** unless strictly necessary. Prefer plain objects/functions.

### Style
- Use semicolons explicitly
- `const` by default, `let` only if necessary, never `var`
- Arrow functions for callbacks, `function` for top-level declarations
- Early return to reduce nesting
- JSDoc for all exported functions
- Inline comments only where the "why" is not obvious

## Workflow: design → prompt → code

This project uses a strict separation:

### Design sessions (analysis)
- Read `docs/`, play the game, reason about mechanics
- Produce: updates to `docs/notes.md`, prompt files in `docs/prompt-*.md`
- **Never write code** — only analysis and prompts

### Coding sessions (implementation)
- Read `docs/design.md` and any `docs/prompt-*.md` files
- Implement what the prompts ask, run tests
- Delete prompt files after completing them
- **Never make design decisions** — if ambiguous, leave it and flag it

### Prompt files
- `docs/prompt-*.md` are inter-session communication
- A design session writes them, a coding session consumes and deletes them
- Each prompt is small, focused, with clear constraints

## Useful commands

```bash
# Serve locally
npx serve . -p 8080

# Run tests
node --test 'test/*.test.js'
```

## What NOT to do

- Don't add dependencies unless absolutely necessary
- Don't optimize prematurely — the game is small
- Don't implement features not in the current spec
- Don't make design decisions in coding sessions
