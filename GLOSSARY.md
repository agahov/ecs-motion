# Glossary

Canonical term definitions. All other docs reference these — do not re-define elsewhere.

## Core vocabulary

These four terms form the design ladder: **Force → Pattern → Implementation → Plugin**.

### Force
The **reason/cause** a behavior must exist. The problem. Plain-language pressure on the design.
Analogous to *the problem a GoF design pattern solves*.
- Example: "thing must face its target gradually, not snap."
- Forces are named, catalogued, and discovered/refined during **groom**.
- Not code. Design-time concept.

### Pattern
The **idea/approach** that answers a force. GoF-style, but for ECS. Abstract, language-agnostic recipe.
- Example: *Steering-Accumulator*, *State-Machine*, *Tick-Down-Timer*, *Mirror-Component*.
- Catalogued in [PATTERNS.md](PATTERNS.md).
- Not code. Just "the approach".

### Implementation
The **concrete code** applying a pattern. Creates/uses real Components + Systems with the pattern's idea.
- May copy another plugin using the same pattern as an example.

### Plugin
The **registerable deliverable bundle**. Self-registering. Contains implementation(s) (components + systems) + init data + test.
- Example: `SmoothRotation` is a plugin, built from patterns (Steering-Accumulator + maybe State-Machine).
- Lives in `src/plugins/<name>/`. See [DESIGN.md](DESIGN.md).

## Component kinds

The taxonomy for the "components" half of a pattern. Every component is one of these five kinds:

- **Data** — plain values only. `Velocity {x,y}`, `Health {hp}`.
- **State** — enum / FSM. `MovementState: idle|moving|rotating`.
- **Marker** — tag, no data. `IsPlayer`, `IsDead`. Drives query filters.
- **Relations** — entity→entity link. `Target {entity}`, `Parent {entity}`. (miniplex has no native relations — store entity ref/id.)
- **Timer** — countdown. `Lifetime {remaining}`, `Cooldown {t}`. Tick-down system.

## Engine terms

- **Steering** — accumulator component `Steering {dx, dy, dAngle}`. Behavior systems write desired deltas; one `integrate`-phase system applies them. Lets behaviors stack (seek + avoid + wander).
- **Phase** — named slot in the fixed system pipeline. Plugins declare `{phase, system}`. Order:
  `input → spawn → behavior → integrate → physics → sync → collision-react → lifetime → render → cleanup`.
- **Command queue** — ordered queue Vue writes to and the ECS drains each tick. Only path for UI→ECS writes.
- **Snapshot store** — small reactive store ECS publishes for Vue to read (HUD/menu). One-way ECS→Vue. No Vue reactivity in the ECS hot path.
- **Mirror** — read-only ECS component copied from an external engine. `Transform` mirrors matter-js body each tick.
- **archetype** — a named set of components defining an entity kind (spawn template).
- **cell** — grid unit. `grid.cell` px in [game-config.json](game-config.json). Acceptance criteria measured in cells (e.g. "<2 cells from blue").

## Feature/workflow terms

- **Feature** — the thing being built. **Spec** = its description. Same subject.
- **Tag** — routes a feature through the workflow: `engine | mechanic | ui | fx | undefined`. See [AGENTS.md](AGENTS.md).
- **Groom** — router + promoter step: finds forces, maps force→pattern (reuse or define new), writes plan + tasks.
- **Retro** — post-feature step: logs friction to `doc/RETRO.md`, opens follow-up tasks. Where "constantly improve" lives.
