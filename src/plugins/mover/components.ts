import { z } from 'zod'

/** Data: world position + facing. */
export const TransformSchema = z.object({
  x: z.number(),
  y: z.number(),
  angle: z.number(),
})
export type Transform = z.infer<typeof TransformSchema>

/** Data: Steering accumulator. Behaviors write deltas; integrate applies + clears. */
export const SteeringSchema = z.object({
  dx: z.number(),
  dy: z.number(),
  dAngle: z.number(),
})
export type Steering = z.infer<typeof SteeringSchema>

export const zeroSteering = (): Steering => ({ dx: 0, dy: 0, dAngle: 0 })
