import { trips } from '../data/trips'
import type { Trip } from '../types'
import { sortByDateDesc } from './trips'

// Every country has one page, /countries/<slug>. A country visited more than once shows
// its newest trip by default; ?trip=<id> picks another one.

/** "United Kingdom" → "united-kingdom" */
export function countrySlug(trip: Trip): string {
  return trip.country
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const tripsBySlug = new Map<string, Trip[]>()
for (const trip of sortByDateDesc(trips)) {
  const slug = countrySlug(trip)
  tripsBySlug.set(slug, [...(tripsBySlug.get(slug) ?? []), trip])
}

/** Trips to the country with this slug, newest first (empty if there are none). */
export function tripsInCountry(slug: string): Trip[] {
  return tripsBySlug.get(slug) ?? []
}

/** Link to a trip: its country's page, with the trip picked unless it's the newest one. */
export function tripPath(trip: Trip): string {
  const slug = countrySlug(trip)
  const isDefault = tripsInCountry(slug)[0]?.id === trip.id
  return isDefault ? `/countries/${slug}` : `/countries/${slug}?trip=${trip.id}`
}

/** The ?trip= value for the "All trips" view of a country. */
export const ALL_TRIPS = 'all'

export function allTripsPath(trip: Trip): string {
  return `/countries/${countrySlug(trip)}?trip=${ALL_TRIPS}`
}

const combinedBySlug = new Map<string, Trip>()

/**
 * Every place from every trip to the country, as one trip-shaped record for the trip page
 * (newest trip's places first; a place listed on several trips appears once).
 * Undefined if the country has no trips.
 */
export function allTripsInCountry(slug: string): Trip | undefined {
  const countryTrips = tripsInCountry(slug)
  if (!countryTrips.length) return undefined
  let combined = combinedBySlug.get(slug)
  if (!combined) {
    const newest = countryTrips[0]
    const oldest = countryTrips[countryTrips.length - 1]
    const seen = new Set<string>()
    const places = countryTrips
      .flatMap((t) => t.places ?? [])
      .filter((p) => {
        const key = `${p.category ?? 'place'}:${p.name}`
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
    const countries = [...new Set(countryTrips.flatMap((t) => t.countries ?? [t.country]))]
    combined = {
      id: `${slug}-${ALL_TRIPS}`,
      name: `${newest.country}: all trips`,
      country: newest.country,
      countries,
      place: newest.country,
      coordinates: newest.coordinates,
      startDate: oldest.startDate,
      endDate: newest.endDate,
      status: countryTrips.every((t) => t.status === 'completed') ? 'completed' : 'in-progress',
      places,
    }
    combinedBySlug.set(slug, combined)
  }
  return combined
}
