import type { TrackPoint } from '../types'

/** A point on a hike's trail that the reader is pointing at in its elevation profile. */
export interface TrailCursor {
  /** The hike's index in the trip's places */
  index: number
  point: TrackPoint
}

type Listener = (cursor: TrailCursor | null) => void

/**
 * Carries the elevation profile's hover position to the map. A plain subscription rather than
 * React state, so a moving pointer redraws one map marker instead of re-rendering the trip page.
 */
export class TrailCursorChannel {
  private listeners = new Set<Listener>()

  set = (cursor: TrailCursor | null) => {
    for (const listener of this.listeners) listener(cursor)
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }
}
