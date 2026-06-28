# Feature: bootstrap

Tag: engine

Intent: Blank game world renders, one entity moves, HUD shows it live.

Description: Walking skeleton. Wires the whole stack end-to-end (Vue + pixi + miniplex + matter + loop + phase pipeline + command queue + snapshot store) and dogfoods the workflow on it. Proves the architecture before any real gameplay.

Forces:
- must run a deterministic frame loop with ordered system phases
- must let UI read sim state without reactivity in the hot path
- must let UI send commands into the sim
- must move an entity via accumulated steering (validate behavior→integrate→render)

Entities:
- `Mover` archetype: Transform + Velocity + Steering + Sprite

Plugins:
- NEW `Mover` (Steering-Accumulator) — trivial constant-velocity mover to validate the pipeline.
- Engine core (not a plugin): world, loop, phases, config, bridge, pixi, matter.

Init data:
- game-config.json drives canvas size, background, grid cell, debug.
- Spawn 1 Mover entity at center with a small constant Steering.

Acceptance:
- Blank canvas renders at configured size + background.
- One entity spawns at center and moves each frame.
- Vue HUD shows live entity count from the snapshot store (reads 1).

Test:
- unit (Vitest): Mover integrate system — given Steering, Transform advances by expected delta; Steering cleared after apply.
