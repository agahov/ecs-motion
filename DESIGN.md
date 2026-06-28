# Design

Architecture of the ECS 2D web game. Terms defined in [GLOSSARY.md](GLOSSARY.md).

## High-level

```
┌─────────────────────────────────────────────┐
│ Vue overlay (DOM)  — HUD, menu               │
│   reads  ← snapshot store  (one-way ECS→Vue) │
│   writes → command queue   (one-way Vue→ECS) │
├─────────────────────────────────────────────┤
│ pixi.js canvas — rendered by ECS render phase│
├─────────────────────────────────────────────┤
│ miniplex world  — OWNS the loop (rAF)        │
│   matter-js — collision/sensor only          │
└─────────────────────────────────────────────┘
```

## Vue ↔ ECS boundary

- **ECS owns the loop** (`requestAnimationFrame`). Deterministic, no Vue reactivity in the hot path (reactivity over thousands of entities = death).
- **Vue is a DOM overlay** — HUD/menu only. Sits on top of the canvas.
- **Bridge:**
  - **Snapshot store** — ECS publishes a small reactive snapshot each tick; Vue reads it. One-way ECS→Vue.
  - **Command queue** — Vue writes commands; ECS drains them in the `input` phase. One-way Vue→ECS. Keeps writes ordered + testable.
- **Render** — ECS render-phase systems write the pixi stage directly, never through Vue.

## Movement & physics — hybrid kinematic

- **Movement is kinematic.** Systems set position/angle directly (via Steering accumulator). matter-js does **not** integrate.
- **matter-js = collision/sensor only.** Kinematic bodies are `isSensor`/`isStatic`; matter reports overlaps, we react.
- This gives precise game-feel (e.g. "yellow pulses near blue") without fighting a physics integrator.

### Position source of truth

- Physics-backed entities: matter body is truth → `sync` phase mirrors body into ECS read-only `Transform`.
- Pure-ECS entities (UI markers, triggers): ECS `Transform` is truth directly, no body.

## Steering accumulator

Behavior systems don't move entities directly. They write desired deltas into `Steering {dx, dy, dAngle}`. One `integrate`-phase system applies the accumulator. Behaviors stack cleanly (seek + avoid + wander all contribute).

## Phase pipeline

Fixed ordered phases. Plugins slot systems via `{ phase, system }`.

```
input          drain command queue
spawn          create entities
behavior       write Steering / state transitions
integrate      apply Steering → position/angle
physics        matter step (collision/sensor)
sync           matter body → ECS Transform mirror
collision-react react to overlaps from matter
lifetime       tick timers, expire entities
render         ECS → pixi stage
cleanup        remove dead entities, reset frame state
```

## Plugin structure

Every reusable bundle is a plugin. See [GLOSSARY.md](GLOSSARY.md#plugin), [PATTERNS.md](PATTERNS.md).

```
src/plugins/<plugin-name>/
  components.ts    # zod-typed component defs
  systems.ts       # system fns
  init.ts          # spawn/config helpers
  plugin.ts        # register(world, pipeline): slots systems into phases
  plugin.test.ts   # unit (engine) / headless-sim (mechanic)
  README.md        # Force, Patterns used, Init example, Acceptance
```

- `plugin.ts` exports `register(world, pipeline)` → pushes `{phase, system}` entries.
- Engine boot = load plugin list → call each `register`.

## Config

Runtime config in [game-config.json](game-config.json): game size, background, physics gravity, grid cell size, debug flags. Loaded + zod-validated at boot.
