# Patterns

GoF-style catalog of **ECS design patterns** — the *ideas/approaches* that answer **forces**.
Vocab: [GLOSSARY.md](GLOSSARY.md). Patterns are abstract; concrete **plugins** that use them live in `src/plugins/`.

## Entry format

```
## Pattern: <Name>
Force:     <the problem/cause it answers>
Idea:      <the approach, one paragraph>
Structure: <components (by kind) + systems involved>
ECS:       <miniplex/phase mechanics, gotchas>
Known plugins: <plugins that use it>
```

Groom matches each found force against this catalog. No match → promote: define a new pattern here.

---

## Pattern: Steering-Accumulator
- **Force:** multiple behaviors must influence one entity's movement without overwriting each other.
- **Idea:** behaviors write desired deltas into a shared accumulator; one apply-system integrates once per tick.
- **Structure:** Data `Steering {dx,dy,dAngle}`; many behavior systems (phase `behavior`) write it; one integrate system (phase `integrate`) applies + clears.
- **ECS:** behaviors run before integrate. Clear `Steering` in `cleanup` or at apply.
- **Known plugins:** Mover (bootstrap), SmoothRotation, Acceleration, MoveByTrajectory.

## Pattern: State-Machine
- **Force:** entity behaves differently in distinct modes; transitions are rule-driven.
- **Idea:** a State component holds an enum; a system reads it + conditions, performs the mode's work, and transitions.
- **Structure:** State `XState: a|b|c`; one system per machine (phase `behavior`).
- **ECS:** keep transition logic in one system; other systems read state as a filter.
- **Known plugins:** RotationInPlace (idle/rotating), Mechanics with phases.

## Pattern: Tick-Down-Timer
- **Force:** something must happen after / for a duration.
- **Idea:** a Timer component counts down by `dt`; a system fires/expires at zero.
- **Structure:** Timer `{remaining}`; tick system (phase `lifetime`).
- **ECS:** decrement by frame `dt`; on ≤0 fire effect or remove component/entity.
- **Known plugins:** Lifetime, Cooldown, Pulse (interval).

## Pattern: Mirror-Component
- **Force:** an external engine owns truth that ECS systems/render need to read.
- **Idea:** copy external state into a read-only ECS component each tick.
- **Structure:** Relations/Data ref to external (e.g. `Body`), Data mirror `Transform {x,y,angle}`; sync system (phase `sync`).
- **ECS:** mirror is read-only downstream. Never write back unless this entity is kinematic-driven.
- **Known plugins:** matter-js body → Transform sync.

## Pattern: Relation-Link
- **Force:** an entity's behavior depends on another entity.
- **Idea:** store a reference to the other entity in a Relations component; systems resolve + read it.
- **Structure:** Relations `Target {entity}` / `Parent {entity}`.
- **ECS:** miniplex has no native relations — store entity ref or stable id. Handle dangling refs (target despawned).
- **Known plugins:** Seek/FaceTarget, Sensor pairing, Pulse-near-X.

## Pattern: Sensor-Overlap
- **Force:** detect proximity/contact without physical blocking.
- **Idea:** matter sensor body reports overlaps; a system reacts (tag, event, state change).
- **Structure:** Data `Body` (isSensor), Marker on overlap; collision-react system (phase `collision-react`).
- **ECS:** read matter collision events in `physics`/`collision-react`; translate pairs to ECS markers/relations.
- **Known plugins:** Sensor, Collide, proximity mechanics.

---

## Movement & collision plugins → patterns (seed map)

| Plugin | Force | Pattern(s) |
|--------|-------|-----------|
| RotationInPlace | must rotate without moving | State-Machine + Steering-Accumulator |
| SmoothRotation | must face target gradually | Steering-Accumulator + Relation-Link |
| MoveByTrajectory | must follow a path over time | Steering-Accumulator + Tick-Down-Timer |
| Acceleration | must speed up/slow over time | Steering-Accumulator + Data |
| Collide | must block overlap | Sensor-Overlap (+ kinematic reposition) |
| Sensor | must detect proximity | Sensor-Overlap + Relation-Link |
