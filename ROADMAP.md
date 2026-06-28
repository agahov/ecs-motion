# Roadmap

Top map + current focus. Vocab: [GLOSSARY.md](GLOSSARY.md). Workflow: [AGENTS.md](AGENTS.md).

## Current feature

### `bootstrap` — walking skeleton  (tag: engine)
Wire the whole stack end-to-end and dogfood the workflow on it.

- Vue shell + pixi canvas + miniplex world + matter-js + rAF loop.
- Fixed phase pipeline running.
- Command queue (Vue→ECS) + snapshot store (ECS→Vue).
- `game-config.json` drives size/grid/debug.
- First trivial plugin **Mover** (Steering-Accumulator) to validate behavior→integrate→render.

**Acceptance:**
- Blank canvas renders at configured size.
- One test entity spawns and moves via Mover.
- HUD (Vue) shows live entity count from the snapshot store.

## Next

1. **Movement plugins** (engine): RotationInPlace, SmoothRotation, Acceleration, MoveByTrajectory.
2. **Collision plugins** (engine): Sensor, Collide.
3. **First mechanic** (mechanic): e.g. *yellow point pulses when within 2 cells of blue* — composes Sensor + Relation-Link + Tick-Down-Timer.

## Backlog / ideas

- Menu screen (ui).
- Debug overlay: show colliders, stats (fx/ui).
- Red entity = fast direct movement (mechanic).

## Process

After every feature → **retro** (`doc/RETRO.md`). Patterns discovered get promoted to [PATTERNS.md](PATTERNS.md).
