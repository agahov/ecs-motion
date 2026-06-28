/**
 * One-way Vue -> ECS channel. Vue enqueues commands; the engine drains them
 * in the `input` phase. Keeps UI writes ordered + testable. See DESIGN.md.
 */
export interface Command {
  type: string
  payload?: unknown
}

export class CommandQueue {
  private queue: Command[] = []

  enqueue(cmd: Command): void {
    this.queue.push(cmd)
  }

  /** Drain all pending commands (called once per tick in the input phase). */
  drain(): Command[] {
    const out = this.queue
    this.queue = []
    return out
  }
}
