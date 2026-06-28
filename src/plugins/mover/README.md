# Plugin: Mover

Force: must move an entity via accumulated steering (validate behavior→integrate→render).

Patterns used: [Steering-Accumulator](../../../PATTERNS.md#pattern-steering-accumulator).

Components:
- Data `Transform {x,y,angle}`
- Data `Steering {dx,dy,dAngle}` (accumulator)
- Data `moverStep {dx,dy}` (constant per-frame push — bootstrap only)

Systems (phase):
- `moverBehaviorSystem` (behavior) — write `moverStep` into `Steering`
- `integrateSystem` (integrate) — apply `Steering` to `Transform`, then clear
- `renderSystem` (render) — ensure pixi sprite, mirror `Transform`

Init example:
```ts
spawnMover(ctx, { dx: 1, dy: 0.5 })
```

Acceptance: spawned entity moves each frame; HUD entity count = 1.

Test: unit — integrate advances Transform by Steering and clears it; behavior→integrate moves by constant step over N frames.
