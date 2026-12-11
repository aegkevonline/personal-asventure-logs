import type { Trip } from '../../types'

// One trip per file, grouped by year: add `<year>/<year>-<name>.ts` that
// default-exports a Trip and it is picked up automatically.
// Tip: get [longitude, latitude] by right-clicking a spot in Google Maps
// (it shows "latitude, longitude", so swap the order).
const modules = import.meta.glob<Trip>('./*/*.ts', {
  eager: true,
  import: 'default',
})

export const trips: Trip[] = Object.values(modules)
