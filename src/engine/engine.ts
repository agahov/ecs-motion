import { Application } from 'pixi.js'
import { Engine as MatterEngine } from 'matter-js'
import { PHASES, type Phase } from './phases'
import { world } from './world'
import { gameConfig } from './config'
import { CommandQueue } from './command-queue'
import { snapshot } from './snapshot'
import type { Entity } from './types'

/** A system runs once per frame within its phase. */
export type System = (ctx: EngineContext, dt: number) => void

/** Shared context handed to every system + plugin register(). */
export interface EngineContext {
  world: typeof world
  pixi: Application
  matter: MatterEngine
  commands: CommandQueue
  config: typeof gameConfig
}

export interface Plugin {
  name: string
  register(ctx: EngineContext): Array<{ phase: Phase; system: System }>
}

export class Engine {
  readonly ctx: EngineContext
  private systems: Map<Phase, System[]> = new Map(PHASES.map((p) => [p, []]))
  private running = false
  private lastTime = 0

  constructor(ctx: EngineContext) {
    this.ctx = ctx
  }

  use(plugin: Plugin): void {
    for (const { phase, system } of plugin.register(this.ctx)) {
      this.systems.get(phase)!.push(system)
    }
  }

  start(): void {
    if (this.running) return
    this.running = true
    this.lastTime = performance.now()
    requestAnimationFrame(this.frame)
  }

  stop(): void {
    this.running = false
  }

  /** Run a single frame deterministically (used by headless-sim tests). */
  tick(dt: number): void {
    for (const phase of PHASES) {
      for (const system of this.systems.get(phase)!) system(this.ctx, dt)
    }
    this.publishSnapshot(dt)
  }

  private frame = (now: number): void => {
    if (!this.running) return
    const dt = (now - this.lastTime) / 1000
    this.lastTime = now
    this.tick(dt)
    requestAnimationFrame(this.frame)
  }

  private publishSnapshot(dt: number): void {
    let count = 0
    for (const _ of this.ctx.world.entities as Iterable<Entity>) count++
    snapshot.entityCount = count
    snapshot.fps = dt > 0 ? Math.round(1 / dt) : 0
  }
}

/** Build the engine + its runtime context (pixi app + matter engine). */
export async function createEngine(): Promise<Engine> {
  const pixi = new Application()
  await pixi.init({
    width: gameConfig.size.width,
    height: gameConfig.size.height,
    background: gameConfig.background,
    antialias: true,
  })

  const matter = MatterEngine.create()
  matter.gravity.x = gameConfig.physics.gravity.x
  matter.gravity.y = gameConfig.physics.gravity.y

  return new Engine({
    world,
    pixi,
    matter,
    commands: new CommandQueue(),
    config: gameConfig,
  })
}
