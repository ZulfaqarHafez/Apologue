# Memory — One Fact Per File

Durable lessons live here in the Fable memory convention: each memory is one file holding
one fact, indexed by `MEMORY.md`. Maintained by `/apologue-memory`.

## File format

```markdown
---
name: <short-kebab-case-slug>
description: <one-line summary — used to decide relevance during recall>
metadata:
  type: user | feedback | project | reference
---

<the fact. For feedback/project types, follow with:>
**Why:** <the reason this matters>
**How to apply:** <the concrete behavior change>
<Link related memories with [[their-name]].>
```

## Types

- **user** — who the user is: role, expertise, preferences.
- **feedback** — guidance on how to work (corrections *and* confirmed approaches); always
  include the why.
- **project** — ongoing work, goals, constraints not derivable from code or git history;
  convert relative dates to absolute.
- **reference** — pointers to external resources: URLs, dashboards, tickets.

## Rules

- `MEMORY.md` is the index: one line per memory (`- [Title](file.md) — hook`), never
  content. It is what gets loaded first; files load on demand.
- Link liberally with `[[name]]` — a link to a memory that doesn't exist yet marks
  something worth writing later, not an error.
- **Update, don't duplicate:** before saving, check for an existing file that covers it.
- **Delete when wrong:** memories that turn out false are removed, not annotated.
- **Never store** what the repo already records (code structure, git history, CLAUDE.md
  content) or what only matters to the current session. If asked to remember one of those,
  ask what was non-obvious about it and save that instead.
- Recalled memories reflect what was true when written — verify named files/flags still
  exist before acting on them.
