import { createEngine } from '@/engine/engine'
import { moverPlugin } from '@/plugins/mover/plugin'
import { spawnMover } from '@/plugins/mover/init'
import type { Application } from 'pixi.js'

/** Boot the engine, register plugins, seed init entities, start the loop. */
export async function boot(): Promise<Application> {
  const engine = await createEngine()

  engine.use(moverPlugin)

  // init data: one Mover at center
  spawnMover(engine.ctx, { dx: 1, dy: 0.5 })

  engine.start()
  return engine.ctx.pixi
}
