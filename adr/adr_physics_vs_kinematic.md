# ADR: Kinematic movement, matter-js for collision only

Status: accepted
Date: 2026-06-27

## Context
matter-js can integrate dynamics (forces, velocity, restitution). But target behaviors are script-driven: RotationInPlace, SmoothRotation, MoveByTrajectory, "yellow point pulses near blue". A physics integrator rarely gives the wanted game-feel for these, and fighting it is painful. Both matter and ECS want to own entity transform — a conflict source.

## Decision
**Hybrid, kinematic-first.** Systems set position/angle directly (via the Steering accumulator, applied in the `integrate` phase). matter-js does **not** integrate movement — it provides **collision/sensor detection only**. Kinematic bodies are `isSensor`/`isStatic`; matter reports overlaps, ECS reacts in `collision-react`.

Position truth:
- Physics-backed entities: matter body is truth → `sync` phase mirrors body into read-only ECS `Transform`.
- Pure-ECS entities (markers, triggers): ECS `Transform` is truth, no body.

## Consequences
- Precise, designed game-feel; no fighting the integrator.
- Clear truth rule per entity class.
- Still get robust collision/overlap from matter.
- Cost: we reimplement movement (acceleration, trajectory) ourselves instead of getting it free from physics.

## Alternatives
- **All physics (trajectory = forces)** — rejected: poor feel, hard to author precise motion.
- **All kinematic, no matter** — rejected: lose matter's solid collision/overlap detection.
