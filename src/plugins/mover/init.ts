import type { EngineContext } from '@/engine/engine'
import type { Entity } from '@/engine/types'
import { zeroSteering } from './components'

/** Spawn one Mover at center with a small constant per-frame steering. */
export function spawnMover(ctx: EngineContext, step = { dx: 1, dy: 0.5 }): Entity {
  const { width, height } = ctx.config.size
  return ctx.world.add({
    transform: { x: width / 2, y: height / 2, angle: 0 },
    steering: zeroSteering(),
    moverStep: step,
  })
}
