# PROJECT_NAME

> One-line description.

## Play

```bash
# How to run the game
npx serve . -p 8080
```

## Structure

```
├── CLAUDE.md       # Project rules for AI-assisted development
├── docs/
│   ├── design.md   # Implementable spec — the source of truth
│   ├── notes.md    # Design reasoning, decisions and why
│   └── backlog.md  # Future ideas, not to implement now
├── src/            # Game code
├── test/           # Unit tests
└── tools/          # Build scripts, simulators, utilities
```

## Development

This project uses a **design → prompt → code** workflow:

1. **Design sessions** produce analysis and update `docs/`
2. **Coding sessions** read `docs/` and implement
3. Design sessions never write code; coding sessions never make design decisions

See `CLAUDE.md` for all conventions and rules.
