import { describe, it, expect } from 'vitest'
import { World } from 'miniplex'
import type { Entity } from '@/engine/types'
import type { EngineContext } from '@/engine/engine'
import { moverBehaviorSystem, integrateSystem } from './systems'
import { zeroSteering } from './components'

/** Minimal ctx for logic systems (no pixi/matter needed). */
function makeCtx(world: World<Entity>): EngineContext {
  return { world } as unknown as EngineContext
}

describe('Mover integrate (Steering-Accumulator)', () => {
  it('advances Transform by Steering then clears it', () => {
    const world = new World<Entity>()
    const e = world.add({
      transform: { x: 0, y: 0, angle: 0 },
      steering: { dx: 3, dy: -2, dAngle: 0.5 },
    })
    integrateSystem(makeCtx(world))

    expect(e.transform).toEqual({ x: 3, y: -2, angle: 0.5 })
    expect(e.steering).toEqual(zeroSteering())
  })

  it('behavior -> integrate moves by the constant step each frame', () => {
    const world = new World<Entity>()
    const e = world.add({
      transform: { x: 10, y: 10, angle: 0 },
      steering: zeroSteering(),
      moverStep: { dx: 1, dy: 0.5 },
    })
    const ctx = makeCtx(world)

    for (let i = 0; i < 4; i++) {
      moverBehaviorSystem(ctx)
      integrateSystem(ctx)
    }

    expect(e.transform!.x).toBe(14)
    expect(e.transform!.y).toBe(12)
    expect(e.steering).toEqual(zeroSteering())
  })
})
