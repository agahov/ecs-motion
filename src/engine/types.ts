import type { Container } from 'pixi.js'
import type { Body } from 'matter-js'

/**
 * The Entity shape. Plugins extend this via declaration merging:
 *   declare module '@/engine/types' { interface Entity { velocity?: Velocity } }
 * All components optional — presence defines the archetype.
 */
export interface Entity {
  // --- core engine components ---
  transform?: { x: number; y: number; angle: number }
  steering?: { dx: number; dy: number; dAngle: number }
  // --- external mirrors ---
  body?: Body // matter body (truth for physics-backed entities)
  sprite?: Container // pixi display object
  // --- lifecycle ---
  dead?: true // tagged for cleanup phase

  // --- mover plugin (bootstrap) ---
  moverStep?: { dx: number; dy: number }
}
