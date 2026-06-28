# AGENTS.md

How the agent works in this repo. Vocab is defined once in [GLOSSARY.md](GLOSSARY.md) — reference it, don't re-define.

## Mental model

Design ladder: **Force → Pattern → Implementation → Plugin**.
- **Force** = the problem/cause. **Pattern** = GoF-style ECS idea answering it ([PATTERNS.md](PATTERNS.md)). **Implementation** = concrete components+systems. **Plugin** = registerable bundle.

Architecture: ECS owns the loop, Vue is a DOM overlay, bridged by command queue (Vue→ECS) + snapshot store (ECS→Vue). Movement is kinematic; matter-js is collision/sensor only. See [DESIGN.md](DESIGN.md). Stack in [tech.md](tech.md).

## Workflow pipeline

```
1. SPEC      author prose, pick tag
2. GROOM     find forces → map force→pattern (reuse/novel) → fill spec, write plan.md + tasks.md
              novel force → promote: add pattern to PATTERNS.md  [gate]
3. PLAN      (groom output) plan + tasks + test list
4. IMPLEMENT subagent per plugin: components+systems+init+test; parent verifies
5. TEST      unit | headless-sim | playwright | visual (by tag)
6. RETRO     log friction → doc/RETRO.md + follow-up tasks
```

Skills exist for the decision-heavy stages: **`/groom`** and **`/retro`**. The thin stages (spec, implement, test) run as plain prose-driven steps for now — promote to skills only when retro shows they hurt.

Artifacts: `doc/features/<name>/{spec,plan,tasks}.md`. Durable.

## Tags & routing

| Tag | Produces | Flow |
|-----|----------|------|
| **engine** | new Pattern or engine-level plugin (movement, collision) | full: spec→groom→plan→implement→**unit** |
| **mechanic** | gameplay composing existing plugins ("yellow pulse near blue") | light: spec→groom(mostly init/config)→implement→**headless-sim e2e** |
| **ui** | Vue HUD/menu + store binding | spec→component→**playwright** |
| **fx** | visual only (pixi tween/particle), no logic | spec→render system→**visual check** |
| **undefined** | not-ready-to-classify OR one-shot action | spec(prose)→implement→(opt) test. **No groom, no pattern/plugin.** Escape hatch; re-tag later if it recurs. |

## Spec template

Superset — fill only props that fit the tag. `Description` always allowed.

```
# Feature: <name>
Tag: engine|mechanic|ui|fx|undefined
Intent: <one line player-facing>
Description: <free text — always optional>
Forces: <engine/mechanic — guessed by author, confirmed at groom>
Entities: <archetypes touched>
Plugins: <reuse existing | NEW>
Init data: <entities spawned + config>
Acceptance: <observable, e.g. "yellow pulses when <2 cells from blue">
Test: <unit | headless-sim | playwright | visual>
```

Prose-first is fine: write `Description` only; **groom is router + promoter** — it fills structure or promotes a novel force to a new pattern.

## Retro

After each feature: review friction (missing pattern? unclear doc? repeated code?). Log to `doc/RETRO.md`, open follow-up tasks (update PATTERNS.md, refactor, amend AGENTS.md, tune skills). **Retro proposes; human applies.** This is where "constantly improve" compounds.

## Conventions

- TypeScript everywhere. Component data + config validated with **zod**.
- Plugin dir layout fixed (see [DESIGN.md](DESIGN.md#plugin-structure)).
- Systems slot into the fixed **phase** enum via `{phase, system}` — never hardcode cross-phase ordering inside a system.
- Behaviors write `Steering`; never move entities directly outside the `integrate` phase.
- matter-js bodies are sensor/static (kinematic) — don't rely on its integrator.
- Physics gravity = 0 by default (top-down).
