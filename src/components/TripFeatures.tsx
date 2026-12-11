import { tripFeatures } from '../lib/hikes'
import type { Trip } from '../types'

/** Small badges on a trip card for what its page has: an itinerary, road trip drives, hikes, rides. */
export function TripFeatures({ trip }: { trip: Trip }) {
  const { itineraryDays, roadTrip, hikes, bikes } = tripFeatures(trip)
  const badges = [
    itineraryDays > 0 && { id: 'itinerary', label: 'Itinerary' },
    roadTrip && { id: 'road-trip', label: 'Road trip' },
    hikes > 0 && { id: 'hike', label: hikes === 1 ? '1 hike' : `${hikes} hikes` },
    bikes > 0 && { id: 'bike', label: bikes === 1 ? '1 ride' : `${bikes} rides` },
  ].filter((b): b is { id: string; label: string } => Boolean(b))
  if (!badges.length) return null
  return (
    <ul className="trip-features" aria-label="On this trip's page">
      {badges.map((b) => (
        <li key={b.id} className="trip-features__badge">
          {b.id === 'road-trip' && <span className="trip-features__drive" aria-hidden="true" />}
          {(b.id === 'hike' || b.id === 'bike') && (
            <span className={`category-dot category category--${b.id}`} aria-hidden="true" />
          )}
          {b.label}
        </li>
      ))}
    </ul>
  )
}
