/** Fixed system pipeline. Plugins slot systems into a named phase. See DESIGN.md. */
export const PHASES = [
  'input', // drain command queue
  'spawn', // create entities
  'behavior', // write Steering / state transitions
  'integrate', // apply Steering -> position/angle
  'physics', // matter step (collision/sensor)
  'sync', // matter body -> ECS Transform mirror
  'collision-react', // react to overlaps from matter
  'lifetime', // tick timers, expire entities
  'render', // ECS -> pixi stage
  'cleanup', // remove dead entities, reset frame state
] as const

export type Phase = (typeof PHASES)[number]
