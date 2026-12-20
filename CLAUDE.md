# PROJECT_NAME — Project Guide

## What is this project

<!-- One paragraph: what the game is, what state it's in. -->

Documentation:
- `/docs/design.md` - Implementable spec. **Read this to develop.**
- `/docs/backlog.md` - Future ideas, not to implement now.
- `/docs/notes.md` - Design reasoning, decisions taken and why.

## Stack

- **Rendering**: <!-- DOM, Canvas, etc. -->
- **Language**: <!-- JS, TS, etc. -->
- **Build**: <!-- None, Vite, etc. -->
- **Dependencies**: <!-- Zero, or list them -->
- **Target**: <!-- Browser, Node, etc. -->

## Project structure

```
/
├── CLAUDE.md          # This file
├── docs/
│   ├── design.md      # Implementable spec
│   ├── backlog.md     # Future ideas
│   └── notes.md       # Design reasoning
├── src/               # Game code
│   └── ...
├── test/              # Unit tests
└── tools/             # Scripts, simulators, utilities
```

## Rules

- **Max ~150 lines per file — ENFORCED**. If a change pushes a file over 150, split before committing. 150-170 is acceptable ONLY if the file has a single responsibility and splitting would create meaningless modules. Above 170, no exceptions. To split: identify a secondary responsibility (data, helper, sub-feature) and move it to a new file. Don't compress code (no one-liners, no whitespace removal) — split.
- **Every exported pure function must have tests — ENFORCED**. If you add or modify an exported testable function, write the test in the same commit. Tests go in `test/` with naming `<module>.test.js`.
- **Run tests after every change**: `node --test 'test/*.test.js'`
- **No unbounded arrays**. Every array that grows over time must have an explicit cap (`.shift()` when over max).

## Code conventions

### Naming
- **Variables and functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Files**: `kebab-case.js`
- **No classes** unless strictly necessary. Prefer plain objects and functions.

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
- **Never make design decisions** — if something is ambiguous, leave it and flag it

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
