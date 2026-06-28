# Architecture Decision Records

One file per decision. `adr_<slug>.md`. Captures the **why** — docs (DESIGN/AGENTS/...) hold the *what/how*.

## Format

```
# ADR: <title>
Status: accepted | superseded by adr_<x>.md | proposed
Date: <yyyy-mm-dd>
## Context
<the forces/problem driving the decision>
## Decision
<what we chose>
## Consequences
<trade-offs, what this enables/costs>
## Alternatives
<what we rejected and why>
```

## Versioning

Don't edit an accepted decision in place. To change one: write a new `adr_<slug>_v2.md`, set old file `Status: superseded by ...`, link both.

## Index

- [adr_ecs_owns_loop.md](adr_ecs_owns_loop.md) — ECS owns the loop, Vue is overlay
- [adr_physics_vs_kinematic.md](adr_physics_vs_kinematic.md) — kinematic movement, matter = collision only
- [adr_vocab_ladder.md](adr_vocab_ladder.md) — Force → Pattern → Implementation → Plugin
- [adr_patterns_catalog_separate.md](adr_patterns_catalog_separate.md) — PATTERNS.md = GoF catalog, plugins separate
- [adr_unit_vs_e2e.md](adr_unit_vs_e2e.md) — test split by tag
- [adr_subagents_vs_skills.md](adr_subagents_vs_skills.md) — skills first, subagents dropped
