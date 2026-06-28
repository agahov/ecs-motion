# ADR: Test split by feature tag (don't drop unit tests)

Status: accepted
Date: 2026-06-27

## Context
Open question from the brief: keep unit tests per plugin, or rely on e2e for whole feature pipes ("maybe remove unit test?"). Pure plugin logic is cheap to unit-test; emergent gameplay is only observable when systems run together.

## Decision
Split by tag — do **not** drop unit tests:
- **engine** → **unit** (Vitest): pure logic — rotation clamp, timer tick. Fast, deterministic.
- **mechanic** → **headless-sim e2e** (Vitest): init data → tick N frames → assert ECS component state. No browser.
- **ui** → **Playwright** (real browser).
- **fx** → **visual / snapshot**.
- **undefined** → optional.

Two e2e kinds: **headless sim** for mechanic logic (fast), **Playwright** for ui + render.

## Consequences
- Engine bugs caught fast + cheap at the unit level.
- Emergent gameplay validated where it's observable (composition).
- Browser only where it's actually needed (render/ui).

## Alternatives
- **e2e only, drop unit** — rejected: slow feedback, can't isolate engine logic bugs.
- **unit only** — rejected: misses emergent composition behavior.
- **Playwright for all e2e** — rejected: too slow for mechanic logic that needs no browser.
