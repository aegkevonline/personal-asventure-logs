import { useEffect, useRef } from 'react'
import type { FeatureCollection } from 'geojson'
import { Map as MapLibreMap, Marker, type FitBoundsOptions } from 'maplibre-gl'
import { loadVisitedCountries } from '../lib/countries'
import {
  addCountryLayer,
  boundsOf,
  collapseAttributionOnSmallMaps,
  currentMapStyle,
  followColorScheme,
  setSatellite,
  setTerrain,
  setDriveLine,
  setTrailLines,
  TERRAIN_PITCH,
  whenStyleReady,
  type DayRoutes,
  type Trail,
} from '../lib/map'
import type { TrailCursorChannel } from '../lib/trail-cursor'
import { categoryOf, tabLabelOf, type MappedPlace } from '../lib/trips'
import type { Trip } from '../types'

const FIT: FitBoundsOptions = { padding: 60, maxZoom: 14 }
const PLACE_ZOOM = 15
const NO_ROUTES: DayRoutes = { drive: [], flight: [] }
/** Framing a selected hike: closer than FIT allows, so a short trail isn't hidden under its pin. */
const TRAIL_FIT: FitBoundsOptions = { padding: 60, maxZoom: 17 }

/** What the map should move to. A new object each time, so repeated clicks re-trigger. */
export type MapFocus =
  | { kind: 'all' }
  | { kind: 'place'; index: number }
  /** Several places, e.g. one itinerary day (indexes into the trip's places) */
  | { kind: 'places'; indexes: number[]; also?: [number, number][] }

/** Points the map should keep in view for a place: the pin, plus its trail if it's a hike. */
const extentOf = (item: MappedPlace) => [item.place.coordinates, ...trailOf(item)]

/** A place's trail as map coordinates (elevation dropped); empty if it has none. */
const trailOf = (item: MappedPlace): [number, number][] =>
  (item.place.hike?.track ?? []).map(([lng, lat]) => [lng, lat])

const trailsOf = (places: MappedPlace[]): Trail[] =>
  places.flatMap((p) =>
    p.place.hike?.track ? [{ index: p.index, track: trailOf(p), bike: categoryOf(p.place) === 'bike' }] : [],
  )

function createPlaceMarker(item: MappedPlace): HTMLButtonElement {
  const el = document.createElement('button')
  el.type = 'button'
  el.className = `stop-pin category category--${categoryOf(item.place)}`
  el.setAttribute('aria-label', `${tabLabelOf(item.place)} ${item.number}: ${item.place.name}`)
  el.setAttribute('aria-pressed', 'false')
  const num = document.createElement('span')
  num.className = 'stop-pin__number'
  num.textContent = String(item.number)
  const label = document.createElement('span')
  label.className = 'stop-pin__label'
  label.textContent = item.place.name
  el.append(num, label)
  return el
}

function createTripMarker(trip: Trip): HTMLElement {
  const el = document.createElement('div')
  el.className = 'pin pin--active'
  el.setAttribute('aria-label', trip.country)
  const dot = document.createElement('span')
  dot.className = 'pin__dot'
  el.append(dot)
  return el
}

interface Props {
  trip: Trip
  places: MappedPlace[]
  activeIndex: number | null
  focus: MapFocus | null
  /** Pins to keep bright (indexes into the trip's places); every other pin fades. Null: none fade. */
  highlighted: number[] | null
  onSelectPlace: (index: number) => void
  /** Drives and flights to draw: the shown day's, or every day's for the whole route; null for none */
  drive: DayRoutes | null
  /** Where the reader is pointing on a hike's elevation profile, shown as a marker on its trail */
  trailCursor?: TrailCursorChannel
  /** 3D view: terrain raised, hills shaded, camera tilted */
  terrain?: boolean
  /** Satellite imagery in place of the drawn map */
  satellite?: boolean
}

export function TripMap({
  trip,
  places,
  activeIndex,
  focus,
  highlighted,
  onSelectPlace,
  drive,
  trailCursor,
  terrain = false,
  satellite = false,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const markersRef = useRef(new Map<number, HTMLButtonElement>())
  const onSelectRef = useRef(onSelectPlace)
  /** Same for the pins in focus, which the trails fade along with */
  const highlightedRef = useRef(highlighted)
  /** And whether 3D is on */
  const terrainRef = useRef(terrain)
  /** And whether satellite imagery is on */
  const satelliteRef = useRef(satellite)
  /** The drives shown, kept so they can be redrawn when the style reloads (light/dark switch) */
  const driveRef = useRef<DayRoutes>(NO_ROUTES)
  /** The selected place, read by the trail marker, which only follows the selected hike */
  const activeIndexRef = useRef(activeIndex)
  /** The marker following the elevation profile's crosshair, and whose trail it's on */
  const cursorMarkerRef = useRef<Marker | null>(null)
  const cursorTrailRef = useRef<number | null>(null)

  useEffect(() => {
    onSelectRef.current = onSelectPlace
  })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = new MapLibreMap({
      container,
      style: currentMapStyle(),
      ...(places.length
        ? { bounds: boundsOf(places.flatMap(extentOf)), fitBoundsOptions: FIT }
        : { center: trip.coordinates, zoom: 10 }),
      attributionControl: { compact: true },
      // Room to look across the terrain in 3D (the default stops at 60°)
      maxPitch: 75,
    })
    mapRef.current = map
    collapseAttributionOnSmallMaps(map)

    // Highlight the trip's country; re-added whenever the style (re)loads.
    let disposed = false
    let country: FeatureCollection | null = null
    const applyCountry = () => country && addCountryLayer(map, country, 'trip')
    map.on('style.load', applyCountry)
    loadVisitedCountries([trip])
      .then((data) => {
        if (disposed) return
        country = data
        whenStyleReady(map, applyCountry)
      })
      .catch((err: unknown) => console.warn('Country highlight unavailable:', err))

    map.on('style.load', () => {
      setTerrain(map, terrainRef.current)
      setSatellite(map, satelliteRef.current)
      setTrailLines(map, trailsOf(places), highlightedRef.current)
      setDriveLine(map, driveRef.current)
    })

    const stopFollowingScheme = followColorScheme(map)

    const markers = markersRef.current
    if (places.length) {
      for (const item of places) {
        const el = createPlaceMarker(item)
        el.addEventListener('click', (e) => {
          e.stopPropagation()
          onSelectRef.current(item.index)
        })
        new Marker({ element: el }).setLngLat(item.place.coordinates).addTo(map)
        markers.set(item.index, el)
      }
    } else {
      new Marker({ element: createTripMarker(trip) }).setLngLat(trip.coordinates).addTo(map)
    }

    return () => {
      disposed = true
      stopFollowingScheme()
      markers.clear()
      map.remove()
      mapRef.current = null
      cursorMarkerRef.current = null
    }
  }, [trip, places])

  // Highlight the active place.
  useEffect(() => {
    for (const [index, el] of markersRef.current) {
      const active = index === activeIndex
      el.classList.toggle('stop-pin--active', active)
      el.setAttribute('aria-pressed', String(active))
    }
    // The trail marker belongs to the selected hike: another selection (or none) takes it away.
    activeIndexRef.current = activeIndex
    if (cursorMarkerRef.current && cursorTrailRef.current !== activeIndex) {
      cursorMarkerRef.current.remove()
      cursorMarkerRef.current = null
    }
  }, [activeIndex, places])

  // Fade every pin that isn't highlighted.
  useEffect(() => {
    for (const [index, el] of markersRef.current) {
      const bright = highlighted?.includes(index) ?? false
      el.classList.toggle('stop-pin--highlighted', bright)
      el.classList.toggle('stop-pin--faded', highlighted !== null && !bright)
    }
    highlightedRef.current = highlighted
    const map = mapRef.current
    if (map) whenStyleReady(map, () => setTrailLines(map, trailsOf(places), highlightedRef.current))
  }, [highlighted, places])

  // Follow the elevation profile's crosshair along the trail, but only for the selected hike:
  // hovering another hike's profile leaves the map alone until that hike is clicked. The camera
  // never moves here; the map zooms to a hike when it's clicked.
  useEffect(() => {
    if (!trailCursor) return
    const hide = () => {
      cursorMarkerRef.current?.remove()
      cursorMarkerRef.current = null
    }
    const unsubscribe = trailCursor.subscribe((cursor) => {
      const map = mapRef.current
      if (!map || !cursor || cursor.index !== activeIndexRef.current) return hide()
      const lngLat: [number, number] = [cursor.point[0], cursor.point[1]]
      cursorTrailRef.current = cursor.index
      if (cursorMarkerRef.current) cursorMarkerRef.current.setLngLat(lngLat)
      else {
        const el = document.createElement('div')
        // Same colour as the trail's pin: hike green, bike teal.
        const pin = markersRef.current.get(cursor.index)
        const category =
          [...(pin?.classList ?? [])].find((c) => c.startsWith('category--')) ?? 'category--hike'
        el.className = `trail-cursor category ${category}`
        cursorMarkerRef.current = new Marker({ element: el }).setLngLat(lngLat).addTo(map)
      }
    })
    return () => {
      unsubscribe()
      hide()
    }
  }, [trailCursor])

  // Switch 3D on or off, tilting the camera to match (back to flat and north-up when off).
  useEffect(() => {
    const map = mapRef.current
    if (!map || terrainRef.current === terrain) return
    terrainRef.current = terrain
    whenStyleReady(map, () => setTerrain(map, terrainRef.current))
    map.easeTo({ pitch: terrain ? TERRAIN_PITCH : 0, ...(terrain ? {} : { bearing: 0 }), duration: 1000 })
  }, [terrain])

  // Switch satellite imagery on or off.
  useEffect(() => {
    const map = mapRef.current
    if (!map || satelliteRef.current === satellite) return
    satelliteRef.current = satellite
    whenStyleReady(map, () => setSatellite(map, satelliteRef.current))
  }, [satellite])

  // Draw the shown drives (road trips), or clear them.
  useEffect(() => {
    driveRef.current = drive ?? NO_ROUTES
    const map = mapRef.current
    if (map) whenStyleReady(map, () => setDriveLine(map, driveRef.current))
  }, [drive])

  // Move the camera when asked to.
  useEffect(() => {
    const map = mapRef.current
    if (!map || !focus || !places.length) return
    if (focus.kind === 'place') {
      const item = places.find((p) => p.index === focus.index)
      if (item?.place.hike?.track) map.fitBounds(boundsOf(extentOf(item)), TRAIL_FIT)
      else if (item) map.flyTo({ center: item.place.coordinates, zoom: Math.max(map.getZoom(), PLACE_ZOOM) })
      return
    }
    const points = places
      .filter((p) => focus.kind === 'all' || focus.indexes.includes(p.index))
      .flatMap(extentOf)
    // The drives shown stay in view too: they can reach well past the pins.
    if (focus.kind === 'places' && focus.also) points.push(...focus.also)
    if (points.length === 1) map.flyTo({ center: points[0], zoom: PLACE_ZOOM })
    else if (points.length) map.fitBounds(boundsOf(points), FIT)
  }, [focus, places])

  return <div ref={containerRef} className="trip-map" aria-label={`Map of ${trip.name}`} />
}
