# redB

> A short game about NOT pushing the red button.

You are the new operator at Monitoring Station 7B — Sector 4. A sardonic AI narrator will guide you through your console tasks. There is a big red button. You must not press it. You will want to.

## Play

```bash
npx serve . -p 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Structure

```
├── CLAUDE.md       # Project rules for AI-assisted development
├── index.html      # Entry point
├── docs/
│   ├── design.md   # Implementable spec — the source of truth
│   ├── notes.md    # Design reasoning, decisions and why
│   └── backlog.md  # Future ideas, not to implement now
├── src/
│   ├── css/        # Stylesheets (one per component)
│   └── js/         # Game logic modules
├── test/           # Unit tests
└── tools/          # Build scripts, simulators, utilities
```

## Development

This project uses a **design → prompt → code** workflow:

1. **Design sessions** produce analysis and update `docs/`
2. **Coding sessions** read `docs/` and implement
3. Design sessions never write code; coding sessions never make design decisions

See `CLAUDE.md` for all conventions and rules.
