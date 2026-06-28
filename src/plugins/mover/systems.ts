import { Graphics } from 'pixi.js'
import type { EngineContext } from '@/engine/engine'
import type { Entity } from '@/engine/types'
import { zeroSteering } from './components'

/**
 * behavior phase: each Mover writes its constant step into the Steering
 * accumulator. Demonstrates behavior -> integrate flow. (Steering-Accumulator)
 */
export function moverBehaviorSystem(ctx: EngineContext): void {
  for (const e of ctx.world.entities as Iterable<Entity>) {
    if (!e.steering || !e.moverStep) continue
    e.steering.dx += e.moverStep.dx
    e.steering.dy += e.moverStep.dy
  }
}

/**
 * integrate phase: apply each entity's Steering accumulator to its Transform,
 * then clear it. This is the ONLY place movement is applied. (Steering-Accumulator)
 */
export function integrateSystem(ctx: EngineContext): void {
  for (const e of ctx.world.entities as Iterable<Entity>) {
    if (!e.transform || !e.steering) continue
    e.transform.x += e.steering.dx
    e.transform.y += e.steering.dy
    e.transform.angle += e.steering.dAngle
    e.steering.dx = 0
    e.steering.dy = 0
    e.steering.dAngle = 0
  }
}

/** render phase: ensure a sprite exists, then mirror Transform onto it. */
export function renderSystem(ctx: EngineContext): void {
  for (const e of ctx.world.entities as Iterable<Entity>) {
    if (!e.transform) continue
    if (!e.sprite) {
      const g = new Graphics().circle(0, 0, 12).fill(0xffd23f)
      ctx.pixi.stage.addChild(g)
      e.sprite = g
    }
    e.sprite.x = e.transform.x
    e.sprite.y = e.transform.y
    e.sprite.rotation = e.transform.angle
  }
}

export { zeroSteering }
