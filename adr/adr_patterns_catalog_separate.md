# ADR: PATTERNS.md is a GoF-style catalog; plugins live separately

Status: accepted
Date: 2026-06-27

## Context
Need somewhere to record reusable ECS approaches AND somewhere for concrete deliverables. Mixing both in one file would bloat the catalog and couple abstract ideas to concrete code.

## Decision
- **PATTERNS.md** = catalog of ECS design patterns only, GoF-style. Entry: Name, Force/Intent, Idea, Structure, ECS mechanics, Known plugins.
- **Plugins** = own dir `src/plugins/<name>/` (components/systems/init/plugin/test/README). Each names the pattern(s) it uses.

## Consequences
- Patterns stay abstract, language-agnostic, reusable across plugins.
- A pattern lists its known plugins; a plugin points back to its patterns. Two-way trace.
- groom searches PATTERNS.md to decide reuse vs novel; novel forces promote a new catalog entry (the gate).

## Alternatives
- **One file holds both** — rejected: bloat, couples idea to implementation, hard to scan.
