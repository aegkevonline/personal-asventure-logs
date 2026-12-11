import { useEffect, useRef, useState } from 'react'
import { flagOf } from '../lib/flags'
import { Flag } from './Flag'
import { Map as MapLibreMap, Marker, type FitBoundsOptions } from 'maplibre-gl'
import type { FeatureCollection } from 'geojson'
import { Link } from 'react-router'
import { loadVisitedCountries } from '../lib/countries'
import { tripPath } from '../lib/countryPages'
import {
  addCountryLayer,
  boundsOf,
  collapseAttributionOnSmallMaps,
  currentMapStyle,
  followColorScheme,
  setSatellite,
  whenStyleReady,
} from '../lib/map'
import { formatPeriod, sortByDateDesc } from '../lib/trips'
import type { Trip } from '../types'
import { SatelliteToggle } from './SatelliteToggle'
import { TripDetails } from './TripDetails'

const FOCUS_ZOOM = 9
const OVERVIEW: FitBoundsOptions = { padding: 60, maxZoom: 4 }

const tripBounds = (trips: Trip[]) => boundsOf(trips.map((t) => t.coordinates))

const CHECK_SVG =
  '<svg class="pin__check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

function createPin(trip: Trip): HTMLButtonElement {
  const el = document.createElement('button')
  el.type = 'button'
  const completed = trip.status === 'completed'
  el.className = completed ? 'pin pin--completed' : 'pin'
  el.setAttribute('aria-label', `${trip.name}: ${trip.country}${completed ? ', completed' : ''}`)
  el.setAttribute('aria-pressed', 'false')
  const dot = document.createElement('span')
  dot.className = 'pin__dot'
  // A finished trip's dot carries a check mark (same shape as the Completed badge's)
  if (completed) dot.innerHTML = CHECK_SVG
  const label = document.createElement('span')
  label.className = 'pin__label'
  label.textContent = [flagOf(trip.country), trip.name].filter(Boolean).join(' ')
  el.append(dot, label)
  return el
}

interface Props {
  trips: Trip[]
  /** Trips matching the search; the others fade on the map and leave the list. Null: no search. */
  matchIds: ReadonlySet<string> | null
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export function WorldMap({ trips, matchIds, selectedId, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const pinsRef = useRef(new Map<string, HTMLButtonElement>())
  const initialSelectedId = useRef(selectedId)
  const onSelectRef = useRef(onSelect)
  // Satellite imagery in place of the drawn map (off by default: photo tiles are heavy)
  const [satellite, setSatelliteOn] = useState(false)
  const satelliteRef = useRef(satellite)

  useEffect(() => {
    onSelectRef.current = onSelect
  })

  const selected = trips.find((t) => t.id === selectedId) ?? null

  // Create the map, markers and visited-country layer once per trip list.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = new MapLibreMap({
      container,
      style: currentMapStyle(),
      ...(trips.length
        ? { bounds: tripBounds(trips), fitBoundsOptions: OVERVIEW }
        : { center: [0, 20], zoom: 1 }),
      attributionControl: { compact: true },
    })
    mapRef.current = map
    collapseAttributionOnSmallMaps(map)

    // Visited-country shading has to be re-added whenever the style (re)loads.
    let disposed = false
    let visited: FeatureCollection | null = null
    const applyVisited = () => visited && addCountryLayer(map, visited, 'world')
    map.on('style.load', applyVisited)
    map.on('style.load', () => setSatellite(map, satelliteRef.current))
    loadVisitedCountries(trips)
      .then((data) => {
        if (disposed) return
        visited = data
        whenStyleReady(map, applyVisited)
      })
      .catch((err: unknown) => console.warn('Visited-country shading unavailable:', err))

    const stopFollowingScheme = followColorScheme(map)

    const pins = pinsRef.current
    for (const trip of trips) {
      const el = createPin(trip)
      el.addEventListener('click', (e) => {
        e.stopPropagation() // don't let the map's background click clear the selection
        onSelectRef.current(el.classList.contains('pin--active') ? null : trip.id)
      })
      new Marker({ element: el }).setLngLat(trip.coordinates).addTo(map)
      pins.set(trip.id, el)
    }

    map.on('click', () => onSelectRef.current(null))

    // Opened with a trip already selected (e.g. "Show on map" from the timeline): fly to it.
    const initial = trips.find((t) => t.id === initialSelectedId.current)
    if (initial) {
      map.once('load', () => map.flyTo({ center: initial.coordinates, zoom: FOCUS_ZOOM, duration: 2500 }))
    }

    return () => {
      disposed = true
      stopFollowingScheme()
      pins.clear()
      map.remove()
      mapRef.current = null
    }
  }, [trips])

  // Switch satellite imagery on or off.
  useEffect(() => {
    const map = mapRef.current
    if (!map || satelliteRef.current === satellite) return
    satelliteRef.current = satellite
    whenStyleReady(map, () => setSatellite(map, satelliteRef.current))
  }, [satellite])

  // Reflect the selection on the pins.
  useEffect(() => {
    for (const [id, el] of pinsRef.current) {
      const active = id === selectedId
      el.classList.toggle('pin--active', active)
      el.setAttribute('aria-pressed', String(active))
    }
  }, [selectedId, trips])

  // Fade the pins of trips that don't match the search.
  useEffect(() => {
    for (const [id, el] of pinsRef.current)
      el.classList.toggle('pin--faded', matchIds !== null && !matchIds.has(id))
  }, [matchIds, trips])

  const listed = sortByDateDesc(trips).filter((t) => !matchIds || matchIds.has(t.id))

  const flyToTrip = (trip: Trip) =>
    mapRef.current?.flyTo({ center: trip.coordinates, zoom: FOCUS_ZOOM, duration: 2000 })
  const resetView = () => {
    if (trips.length) mapRef.current?.fitBounds(tripBounds(trips), OVERVIEW)
  }

  return (
    <div className="world-map">
      <div className="world-map__frame">
        <div ref={containerRef} className="world-map__canvas" aria-label="Map of trips" />

        <div className="map-controls" aria-label="Map controls">
          <button
            type="button"
            className="map-controls__button"
            onClick={() => mapRef.current?.zoomIn()}
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            className="map-controls__button"
            onClick={() => mapRef.current?.zoomOut()}
            aria-label="Zoom out"
          >
            −
          </button>
          <button
            type="button"
            className="map-controls__button"
            onClick={resetView}
            aria-label="Show all trips"
          >
            ⟲
          </button>
          <SatelliteToggle on={satellite} onToggle={() => setSatelliteOn((on) => !on)} />
        </div>

        <div className="world-map__legend">
          <span className="world-map__swatch world-map__swatch--country" /> Visited country
          <span className="world-map__swatch world-map__swatch--pin" /> Trip
          {trips.some((t) => t.status === 'completed') && (
            <>
              <span className="world-map__swatch world-map__swatch--pin world-map__swatch--completed">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>{' '}
              Completed
            </>
          )}
        </div>
      </div>

      <aside className="world-map__side">
        {selected ? (
          <TripDetails
            trip={selected}
            actions={
              <>
                <Link className="button" to={tripPath(selected)}>
                  View details →
                </Link>
                <button type="button" className="button button--ghost" onClick={() => flyToTrip(selected)}>
                  Zoom to trip
                </button>
                <button type="button" className="button button--ghost" onClick={() => onSelect(null)}>
                  All trips
                </button>
              </>
            }
          />
        ) : (
          <div className="trip-index">
            <h2 className="trip-index__title">All trips</h2>
            <p className="hint" role="status">
              {!matchIds
                ? 'Pick a pin on the map, or a trip below.'
                : listed.length
                  ? `${listed.length} of ${trips.length} trips match.`
                  : 'No trips match the search.'}
            </p>
            <ul className="trip-index__list">
              {listed.map((trip) => (
                <li key={trip.id}>
                  <button type="button" className="trip-index__button" onClick={() => onSelect(trip.id)}>
                    <span className="trip-index__name">
                      <Flag country={trip.country} />
                      {trip.name}
                    </span>
                    <span className="trip-index__meta">
                      {trip.country} · {formatPeriod(trip.startDate, trip.endDate)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  )
}
