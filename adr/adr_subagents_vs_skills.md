# ADR: Skills first, subagents dropped (for now)

Status: accepted
Date: 2026-06-27

## Context
The workflow (spec→groom→plan→implement→test→retro) can be built as user-invokable **skills** or auto-delegated **subagents** (`.claude/agents/*.md`). Subagent files for `reuse-hunter` and `plugin-implementer` were drafted, then reconsidered. The flow is still unproven — visibility and explicit control matter more than context savings right now.

## Decision
Start with **skills only**. Build skills for the decision-heavy stages: **`/groom`** and **`/retro`**. groom does reuse-hunt inline (no subagent). Thin stages (spec, implement, test) run as plain prose-driven steps until retro shows they hurt. Subagent files removed.

## Consequences
- User drives explicitly via `/groom`, `/retro`; full visibility while the flow is young.
- Less moving parts to maintain early.
- Skills can spawn subagents later, once the flow stabilizes — revisit then (would be a v2 of this ADR).
- Cost: groom runs in the main context (no context isolation yet).

## Alternatives
- **Subagents now (reuse-hunter, plugin-implementer)** — rejected: auto-delegation hides work, flow unproven, premature.
- **Skill per stage + /feature orchestrator** — deferred: most stages too thin to justify a skill yet; promote only when retro flags pain.
