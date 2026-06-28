---
name: groom
description: Groom a feature spec for the ECS game — find forces, map each force to an existing pattern (reuse) or promote a novel one (update PATTERNS.md), then write plan.md + tasks.md. Use after a spec is drafted, before implementing. Router + promoter step of the workflow.
---

You groom one feature. Vocab: GLOSSARY.md (Force → Pattern → Implementation → Plugin). Architecture: DESIGN.md. Catalog: PATTERNS.md. Rules: AGENTS.md.

Input: a feature spec at `doc/features/<name>/spec.md` (may be prose-only). If only prose, read it and proceed.

## 1. Find forces

Read the spec. Extract every **force** — the plain-language causes/problems the feature demands ("must face target gradually", "must detect proximity", "must speed up over time"). List them. Confirm/refine the spec's guessed Forces.

## 2. Map each force → pattern (reuse-hunt)

For each force, search inline:
- Read PATTERNS.md — does a pattern's **Force** genuinely answer it? (semantic match, not keyword)
- Grep `src/plugins/**` for an existing plugin implementing that pattern — a copy-from example.

Verdict per force:
- **REUSE** — pattern + plugin exist; just configure/init.
- **EXTEND** — pattern fits; build a new plugin from it.
- **NOVEL** — no pattern answers it.

Be skeptical of shallow matches. Prefer NOVEL over a forced fit.

## 3. Promote novel forces  [gate]

For each NOVEL force: define a new pattern in PATTERNS.md using the entry format (Name, Force, Idea, Structure, ECS, Known plugins). This is the promotion gate — don't skip it. Confirm the new pattern with the user before writing if it's non-obvious.

## 4. Fill spec + write plan + tasks

- Update `spec.md`: fill structured fields (Forces, Entities, Plugins reuse/NEW, Init data, Acceptance, Test) per the tag.
- Write `doc/features/<name>/plan.md`: plugins to build/reuse, patterns each uses, system→phase wiring, init data.
- Write `doc/features/<name>/tasks.md`: one task per plugin + tests, ordered.

## Output

Summarize: forces found, reuse/extend/novel breakdown, any patterns promoted, files written. Flag anything ambiguous for the user.
