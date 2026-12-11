import type { HikeDetails, Trip } from '../types'

/** A hike's time as minutes, low and high: "2–3 h" → [120, 180], "45 min" → [45, 45]. */
export function durationMinutes(duration: string): [number, number] | null {
  const m = duration.trim().match(/^([\d.]+)(?:\s*[–-]\s*([\d.]+))?\s*(h|min)$/)
  if (!m) return null
  const unit = m[3] === 'h' ? 60 : 1
  const low = Number(m[1]) * unit
  const high = Number(m[2] ?? m[1]) * unit
  return [low, high]
}

/** Minutes as a time: "45 min", "3 h", "4.5 h" (to the half hour). */
function formatMinutes(min: number): string {
  if (min < 60) return `${Math.round(min)} min`
  const h = Math.round((min / 60) * 2) / 2
  return `${h.toLocaleString('en-US')} h`
}

export interface TrailTotals {
  count: number
  distanceKm: number
  /** How many of the trails have a distance; likewise for gain and time */
  withDistance: number
  elevationGainM: number
  withGain: number
  /** Total time as a range, e.g. "27–33 h" */
  time: string | null
  withTime: number
}

/** Adds up a tab's trails: distance, elevation gain and time, from those that give them. */
export function trailTotals(trails: HikeDetails[]): TrailTotals {
  const times = trails
    .flatMap((t) => (t.duration ? [durationMinutes(t.duration)] : []))
    .filter((t) => t !== null)
  const low = times.reduce((sum, [l]) => sum + l, 0)
  const high = times.reduce((sum, [, h]) => sum + h, 0)
  const lowText = formatMinutes(low)
  const highText = formatMinutes(high)
  return {
    count: trails.length,
    distanceKm: trails.reduce((sum, t) => sum + (t.distanceKm ?? 0), 0),
    withDistance: trails.filter((t) => t.distanceKm !== undefined).length,
    elevationGainM: trails.reduce((sum, t) => sum + (t.elevationGainM ?? 0), 0),
    withGain: trails.filter((t) => t.elevationGainM !== undefined).length,
    time: times.length
      ? lowText === highText
        ? lowText
        : `${lowText.replace(/ h$/, '')}–${highText}`
      : null,
    withTime: times.length,
  }
}

/** What a trip's page has beyond its places: an itinerary, hikes, bike rides, a road trip's drives. */
export function tripFeatures(trip: Trip) {
  return {
    itineraryDays: trip.itinerary?.length ?? 0,
    roadTrip: (trip.itinerary ?? []).some((d) => d.drive),
    hikes: (trip.places ?? []).filter((p) => p.category === 'hike').length,
    bikes: (trip.places ?? []).filter((p) => p.category === 'bike').length,
  }
}
