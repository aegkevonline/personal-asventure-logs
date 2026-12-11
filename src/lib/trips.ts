import type { Place, PlaceCategory, Trip } from '../types'

/** Parse YYYY-MM-DD as a local date (avoids UTC off-by-one-day shifts). */
function parseDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const dayMonthYear = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

/** "12–20 Mar 2024", "28 Mar – 4 Apr 2024" or "30 Dec 2023 – 2 Jan 2024" */
export function formatPeriod(startDate: string, endDate: string): string {
  const start = parseDate(startDate)
  const end = parseDate(endDate)
  if (startDate === endDate) return dayMonthYear.format(start)
  if (start.getFullYear() !== end.getFullYear()) {
    return `${dayMonthYear.format(start)} – ${dayMonthYear.format(end)}`
  }
  if (start.getMonth() === end.getMonth()) {
    return `${start.getDate()}–${dayMonthYear.format(end)}`
  }
  return `${dayMonth.format(start)} – ${dayMonthYear.format(end)}`
}

/** Number of days, counting both the first and last day. */
export function tripDays(startDate: string, endDate: string): number {
  const ms = parseDate(endDate).getTime() - parseDate(startDate).getTime()
  return Math.round(ms / 86_400_000) + 1
}

export function startYear(trip: Trip): number {
  return Number(trip.startDate.slice(0, 4))
}

/** Newest trip first. */
export function sortByDateDesc(trips: Trip[]): Trip[] {
  return [...trips].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

const weekdayDayMonth = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

/** "Fri 22 Jul" */
export function formatDayDate(iso: string): string {
  return weekdayDayMonth.format(parseDate(iso))
}

/** 1 for the trip's first day, 2 for the next, and so on. */
export function dayNumber(trip: Trip, iso: string): number {
  return tripDays(trip.startDate, iso)
}

/** A tab of places on the trip page. Areas aren't a tab: they head sections of the Places tab. */
export type PlaceTab = Exclude<PlaceCategory, 'area'>

export const PLACE_CATEGORIES: { id: PlaceTab; label: string }[] = [
  { id: 'place', label: 'Places' },
  { id: 'restaurant', label: 'Eats' },
  { id: 'accommodation', label: 'Stays' },
  { id: 'hike', label: 'Hiking' },
  { id: 'bike', label: 'Biking' },
]

export const categoryOf = (place: Place): PlaceCategory => place.category ?? 'place'

/** The tab a place is listed on: an area heads its section of the Places tab. */
export const tabOf = (place: Place): PlaceTab => {
  const category = categoryOf(place)
  return category === 'area' ? 'place' : category
}

export interface PlaceItem {
  place: Place
  /** Index of the place in the trip's places list */
  index: number
}

export interface AreaSection {
  /** Area name, or null for places that aren't in an area */
  name: string | null
  /** The area's own entry (category 'area'), shown as the heading on the Places tab */
  area?: PlaceItem
  items: PlaceItem[]
}

/**
 * One tab's places, grouped by area: areas in list order (those with their own entry
 * first), then places without an area. On the Places tab every area entry gets a section,
 * even with nothing under it.
 */
export function areaSections(places: Place[], tab: PlaceTab): AreaSection[] {
  const areaEntries = new Map<string, PlaceItem>()
  const byArea = new Map<string | null, PlaceItem[]>()
  places.forEach((place, index) => {
    if (categoryOf(place) === 'area') {
      if (!areaEntries.has(place.name)) areaEntries.set(place.name, { place, index })
    } else if (tabOf(place) === tab) {
      const key = place.area ?? null
      byArea.set(key, [...(byArea.get(key) ?? []), { place, index }])
    }
  })

  const names = [...new Set([...areaEntries.keys(), ...places.flatMap((p) => (p.area ? [p.area] : []))])]
  const sections: AreaSection[] = names.flatMap((name) => {
    const area = tab === 'place' ? areaEntries.get(name) : undefined
    const items = byArea.get(name) ?? []
    return area || items.length ? [{ name, area, items }] : []
  })
  const loose = byArea.get(null)
  if (loose?.length) sections.push({ name: null, items: loose })
  return sections
}

/** Places in display order: tab by tab, area by area (each area's own entry first). */
export function groupedPlaces(places: Place[] = []): PlaceItem[] {
  return PLACE_CATEGORIES.flatMap(({ id }) =>
    areaSections(places, id).flatMap((s) => [...(s.area ? [s.area] : []), ...s.items]),
  )
}

export interface MappedPlace {
  /** Index of the place in the trip's places list */
  index: number
  /** Number of the place on the map, counted separately on each tab (Places, Eats, Stays) */
  number: number
  place: Place & { coordinates: [number, number] }
}

/**
 * Places that go on the map, in display order (see groupedPlaces): those with coordinates,
 * except areas, which only head their section of the list. Each tab numbers its own places
 * from 1; the pin colour tells the tabs apart.
 */
export function mappedPlaces(places: Place[] = []): MappedPlace[] {
  const result: MappedPlace[] = []
  const countByTab = new Map<PlaceTab, number>()
  for (const { place, index } of groupedPlaces(places)) {
    if (place.coordinates && categoryOf(place) !== 'area') {
      const tab = tabOf(place)
      const number = (countByTab.get(tab) ?? 0) + 1
      countByTab.set(tab, number)
      result.push({ index, number, place: { ...place, coordinates: place.coordinates } })
    }
  }
  return result
}

/** The name of the tab a place is listed on, e.g. "Eats". */
export const tabLabelOf = (place: Place): string =>
  PLACE_CATEGORIES.find((c) => c.id === tabOf(place))?.label ?? 'Places'

/** Lower case without accents, so "zurich" finds "Zürich". */
const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/**
 * Whether a trip matches a search: every word of the query has to appear somewhere in the
 * trip's name, country, place, summary, year, or the names and areas of its places.
 * An empty query matches every trip.
 */
export function tripMatches(trip: Trip, query: string): boolean {
  const words = fold(query).split(/\s+/).filter(Boolean)
  if (!words.length) return true
  const text = fold(
    [
      trip.name,
      trip.country,
      ...(trip.countries ?? []),
      trip.place ?? '',
      trip.summary ?? '',
      trip.startDate.slice(0, 4),
      ...(trip.itinerary ?? []).map((day) => day.title),
      ...(trip.places ?? []).flatMap((place) => [place.name, place.area ?? '']),
    ].join(' '),
  )
  return words.every((word) => text.includes(word))
}
