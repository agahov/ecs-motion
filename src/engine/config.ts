import { z } from 'zod'
import raw from '../../game-config.json'

export const GameConfigSchema = z.object({
  size: z.object({ width: z.number().positive(), height: z.number().positive() }),
  background: z.string(),
  physics: z.object({ gravity: z.object({ x: z.number(), y: z.number() }) }),
  grid: z.object({ cell: z.number().positive() }),
  debug: z.object({ showColliders: z.boolean(), showStats: z.boolean() }),
})

export type GameConfig = z.infer<typeof GameConfigSchema>

export const gameConfig: GameConfig = GameConfigSchema.parse(raw)
