# Tech Stack

2D web game. ECS-based. See [DESIGN.md](DESIGN.md) for how the pieces fit.

## Runtime

| Tool | Role | Why |
|------|------|-----|
| **TypeScript** | language | Type safety across components/systems; archetype shapes. |
| **[miniplex](https://github.com/hmans/miniplex)** | ECS | Lightweight entity-component world + queries. Owns the game loop. |
| **pixi.js** | render | Fast 2D WebGL canvas. ECS render-phase writes the stage directly. |
| **matter-js** | physics | Collision + sensor detection only (not integration — movement is kinematic). |
| **zod** | schemas | Validate component data + game-config.json. Single source of typed shapes. |
| **Vue** | UI | HUD / menu DOM overlay on top of canvas. Not in the ECS hot path. |
| **Tailwind CSS** | styling | Utility styling for the Vue overlay. |

## Build / test

| Tool | Role | Why |
|------|------|-----|
| **Vite** | build/dev | Standard Vue+TS dev server + bundler. |
| **Vitest** | unit + headless-sim | Fast. Unit tests for engine plugins; headless-sim (init world → tick N → assert ECS state) for mechanics. |
| **Playwright** | e2e | Real browser + pixi for UI and render verification. See `playwright-cli` skill. |

## Test routing (by feature tag)

- `engine` → **unit** (Vitest): pure logic — rotation clamp, timer tick.
- `mechanic` → **headless-sim** (Vitest): emergent behavior — init data, tick N frames, assert components.
- `ui` → **Playwright**.
- `fx` → **visual / snapshot**.
- `undefined` → optional.

## Conventions

- All component data + config validated with zod.
- Physics gravity defaults to 0 (top-down, kinematic movement).
- Pin versions in `package.json`; record notable upgrades in `doc/RETRO.md`.
