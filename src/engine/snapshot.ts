import { reactive } from 'vue'

/**
 * One-way ECS -> Vue channel. The engine publishes a small reactive snapshot
 * each tick; Vue reads it for HUD/menu. No Vue reactivity in the ECS hot path
 * touches entities — only this small object. See DESIGN.md.
 */
export interface Snapshot {
  entityCount: number
  fps: number
}

export const snapshot = reactive<Snapshot>({
  entityCount: 0,
  fps: 0,
})
