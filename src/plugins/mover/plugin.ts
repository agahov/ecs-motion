import type { Plugin } from '@/engine/engine'
import { moverBehaviorSystem, integrateSystem, renderSystem } from './systems'

/** Mover plugin (Steering-Accumulator). Validates behavior -> integrate -> render. */
export const moverPlugin: Plugin = {
  name: 'mover',
  register() {
    return [
      { phase: 'behavior', system: moverBehaviorSystem },
      { phase: 'integrate', system: integrateSystem },
      { phase: 'render', system: renderSystem },
    ]
  },
}
