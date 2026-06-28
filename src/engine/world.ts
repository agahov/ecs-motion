import { World } from 'miniplex'
import type { Entity } from './types'

/** The miniplex ECS world. Single source of entities. */
export const world = new World<Entity>()
