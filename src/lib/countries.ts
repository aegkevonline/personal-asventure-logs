import { geoContains } from 'd3-geo'
import type { FeatureCollection, MultiPolygon, Polygon } from 'geojson'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
// Served as a separate file and fetched on demand, so it stays out of the JS bundle.
import atlasUrl from 'world-atlas/countries-50m.json?url'
import ukNations from '../data/uk-nations.json'
import type { Trip } from '../types'
import { resolveCountry, tripCountries } from './world'

type Countries = FeatureCollection<Polygon | MultiPolygon, { name: string }>
type Atlas = Topology<{ countries: GeometryCollection<{ name: string }> }>

let countries: Promise<Countries> | null = null

function loadCountries(): Promise<Countries> {
  countries ??= fetch(atlasUrl)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load country outlines (${res.status})`)
      return res.json() as Promise<Atlas>
    })
    .then((atlas) => {
      const all = feature(atlas, atlas.objects.countries) as Countries
      // The UK is counted as its four nations, so swap its outline for theirs.
      all.features = [
        ...all.features.filter((c) => c.properties.name !== 'United Kingdom'),
        ...(ukNations as Countries).features,
      ]
      return all
    })
    .catch((err: unknown) => {
      countries = null // allow a retry next time
      throw err
    })
  return countries
}

/**
 * Outlines of every country visited on at least one trip: the country name matches,
 * or the trip's pin falls inside the outline (covers naming differences).
 */
export async function loadVisitedCountries(trips: Trip[]): Promise<Countries> {
  const all = await loadCountries()
  return {
    type: 'FeatureCollection',
    features: all.features.filter((country) => {
      const name = canonicalName(country.properties.name)
      return trips.some(
        (t) =>
          tripCountries(t).some((c) => canonicalName(c) === name) ||
          geoContains(country, t.coordinates),
      )
    }),
  }
}

/** Resolve aliases so e.g. the atlas's "United States of America" matches "United States". */
function canonicalName(name: string): string {
  return (resolveCountry(name)?.country ?? name).toLowerCase()
}
