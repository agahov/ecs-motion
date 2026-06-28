# ADR: Vocabulary ladder — Force → Pattern → Implementation → Plugin

Status: accepted
Date: 2026-06-27

## Context
The reuse strategy needs precise shared terms. Early drafts conflated "force" with "system" and "pattern" with "implementation". Without a clean ladder, PATTERNS.md and the groom step stay vague and the agent can't pattern-match reliably.

## Decision
Four distinct layers (GoF analogy):
- **Force** — the reason/cause. The problem. Named, catalogued, found at groom. ("must face target gradually.") = *the problem a design pattern solves*.
- **Pattern** — the idea/approach answering a force. GoF-style but for ECS. Abstract. Not code. Catalogued in PATTERNS.md.
- **Implementation** — concrete code applying a pattern (real components + systems). May copy an example plugin.
- **Plugin** — the registerable deliverable bundle (components + systems + init + test). e.g. `SmoothRotation`.

Components are typed by 5 **kinds**: Data, State, Marker, Relations, Timer.

Flow: **Force → choose Pattern(s) → Implement → ship as Plugin.**

## Consequences
- Groom = find forces, then map force→pattern (reuse or promote novel).
- PATTERNS.md stays abstract; plugins live separately (see adr_patterns_catalog_separate.md).
- Shared language across docs, skills, specs.

## Alternatives
- **"Force" = a steering system / Vec2** — rejected: collapses cause and code into one word.
- **"Pattern" = the concrete plugin** — rejected: loses the abstract/reusable layer.
