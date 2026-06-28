# ADR: ECS owns the loop, Vue is a DOM overlay

Status: accepted
Date: 2026-06-27

## Context
pixi (render) + matter (physics) + miniplex (ECS) + vue (ui) all in one app. Need one owner of the game loop and a defined way for UI to talk to the simulation. Vue reactivity over thousands of entities is a performance killer.

## Decision
ECS owns the loop (`requestAnimationFrame`). Vue is a DOM overlay (HUD/menu) on top of the pixi canvas. Bridge:
- **Snapshot store** — ECS publishes a small reactive snapshot each tick; Vue reads. One-way ECS→Vue.
- **Command queue** — Vue writes commands; ECS drains them in the `input` phase. One-way Vue→ECS.
- Render: ECS render-phase writes the pixi stage directly, never through Vue.

## Consequences
- Deterministic loop; no Vue reactivity in the hot path.
- UI writes are ordered + testable (queue).
- Vue only touches a small snapshot — cheap.
- Cost: two worlds to keep in sync via the bridge; snapshot shape must be maintained.

## Alternatives
- **Vue owns loop via lifecycle** — rejected: couples sim to component tree, reactivity cost.
- **Two loops synced ad-hoc** — rejected: race-prone, no single truth.
