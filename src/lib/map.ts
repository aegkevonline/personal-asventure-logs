import type { FeatureCollection } from 'geojson'
import {
  LngLatBounds,
  setWorkerUrl,
  type DataDrivenPropertyValueSpecification,
  type GeoJSONSource,
  type RasterDEMSourceSpecification,
  type RasterSourceSpecification,
  type Map as MapLibreMap,
} from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import mapWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

// MapLibre locates its worker relative to its own module, which breaks once Vite bundles it.
// Importing the worker with ?url makes Vite ship the file and tells MapLibre where it is.
setWorkerUrl(mapWorkerUrl)

// Free vector map styles from OpenFreeMap (no API key needed).
const STYLE_LIGHT = 'https://tiles.openfreemap.org/styles/liberty'
const STYLE_DARK = 'https://tiles.openfreemap.org/styles/dark'

const darkScheme = window.matchMedia('(prefers-color-scheme: dark)')

export const currentMapStyle = () => (darkScheme.matches ? STYLE_DARK : STYLE_LIGHT)

const cssColor = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback

export const accentColor = () => cssColor('--accent', '#0e7c7b')

/** Switch the map style with the system light/dark setting. Returns an unsubscribe function. */
export function followColorScheme(map: MapLibreMap): () => void {
  // diff: false forces a full reload so 'style.load' fires and custom layers get re-added.
  const onChange = () => map.setStyle(currentMapStyle(), { diff: false })
  darkScheme.addEventListener('change', onChange)
  return () => darkScheme.removeEventListener('change', onChange)
}

export function boundsOf(points: [number, number][]): LngLatBounds {
  const bounds = new LngLatBounds()
  for (const p of points) bounds.extend(p)
  return bounds
}

/** Id of the first label layer, so our layers can be drawn underneath the map's text. */
export function firstLabelLayer(map: MapLibreMap): string | undefined {
  return map.getStyle().layers.find((l) => l.type === 'symbol')?.id
}

/**
 * The layer to insert a backdrop (hill shading, satellite imagery) before, so it sits under
 * everything this app draws (country shading, trails, day drive) and the map's labels. Those were
 * added at different times, so the lowest one in the style is found by position, not by name.
 */
function belowOwnLayers(map: MapLibreMap): string | undefined {
  const own = new Set(['visited-fill', 'visited-outline', 'trails-casing', 'trails'])
  const label = firstLabelLayer(map)
  for (const layer of map.getStyle().layers) {
    if (own.has(layer.id) || layer.id === label) return layer.id
  }
  return undefined
}

/** Run `apply` now if the style is ready, otherwise as soon as the map settles. */
export function whenStyleReady(map: MapLibreMap, apply: () => void) {
  if (map.isStyleLoaded()) apply()
  else map.once('idle', apply)
}

/**
 * On small maps the expanded attribution covers too much of the map: start it collapsed
 * (still one tap away behind the ⓘ button).
 */
export function collapseAttributionOnSmallMaps(map: MapLibreMap) {
  map.once('load', () => {
    if (map.getContainer().clientWidth < 640) {
      map.getContainer().querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show')
    }
  })
}

// Opacity by zoom level. The country outlines are coarse, so they fade out when zoomed in close:
// the world map fades them early; a trip map keeps them until about city level.
const COUNTRY_FADE = {
  world: { fill: [1, 0.35, 5, 0.12, 7, 0], line: [1, 0.5, 5, 0.25, 7, 0], width: 1 },
  trip: { fill: [3, 0.2, 9, 0.1, 12, 0], line: [3, 0.8, 9, 0.5, 12, 0], width: 2 },
}

/** Shade and outline countries. Safe to call again after a style reload. */
export function addCountryLayer(map: MapLibreMap, data: FeatureCollection, fade: keyof typeof COUNTRY_FADE) {
  if (map.getSource('visited')) return
  const { fill, line, width } = COUNTRY_FADE[fade]
  const beforeId = firstLabelLayer(map)
  const color = accentColor()
  map.addSource('visited', { type: 'geojson', data })
  map.addLayer(
    {
      id: 'visited-fill',
      type: 'fill',
      source: 'visited',
      paint: { 'fill-color': color, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], ...fill] },
    },
    beforeId,
  )
  map.addLayer(
    {
      id: 'visited-outline',
      type: 'line',
      source: 'visited',
      paint: {
        'line-color': color,
        'line-width': width,
        'line-opacity': ['interpolate', ['linear'], ['zoom'], ...line],
      },
    },
    beforeId,
  )
}

const TRAILS = 'trails'
const DRIVE = 'day-drive'
const FLIGHT = 'day-flight'
const FLIGHT_PLANE = 'day-flight-plane'
const FLIGHT_AIRPORTS = 'day-flight-airports'
const PLANE_ICON = 'plane'

/**
 * The plane for the middle of a flight's line: a raspberry plane, nose up (turned by planeOf() to
 * face the destination), on a disc in the map's surface colour with a raspberry ring, like the place
 * pins, so it stands off its own line. Redrawn with the colours of the light, dark or satellite map.
 * Shape: Material Icons' "flight" (Apache 2.0).
 */
function setPlaneIcon(map: MapLibreMap, color: string, disc: string) {
  const ratio = Math.max(2, Math.ceil(window.devicePixelRatio))
  const size = 26 * ratio
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(ratio, ratio)
  ctx.beginPath()
  ctx.arc(13, 13, 11.5, 0, Math.PI * 2)
  ctx.fillStyle = disc
  ctx.fill()
  ctx.lineWidth = 1.5
  ctx.strokeStyle = color
  ctx.stroke()
  // The 24-unit icon shrunk to 16 and centred on the disc
  ctx.translate(5, 5)
  ctx.scale(16 / 24, 16 / 24)
  ctx.fillStyle = color
  ctx.fill(
    new Path2D(
      'M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z',
    ),
  )
  const image = ctx.getImageData(0, 0, size, size)
  if (map.hasImage(PLANE_ICON)) map.updateImage(PLANE_ICON, image)
  else map.addImage(PLANE_ICON, image, { pixelRatio: ratio })
}

const SATELLITE = 'satellite'

/**
 * Line colours for what's under them. Trails take their pin's colour: hike green (--cat-hike) or
 * bike teal (--cat-bike), with a light edge on the drawn map, and brighter shades with a dark edge
 * on satellite imagery, so they stand off forest and rock. The day's drive: charcoal (--drive,
 * light grey in dark mode) on the drawn map, light grey on imagery. Flights: raspberry (--flight).
 */
function paintLines(map: MapLibreMap) {
  const onPhoto = Boolean(map.getLayer(SATELLITE))
  if (map.getLayer(TRAILS)) {
    const hike = onPhoto ? '#8ce99a' : cssColor('--cat-hike', '#2f7d32')
    const bike = onPhoto ? '#66d9e8' : cssColor('--cat-bike', '#0c8599')
    map.setPaintProperty(TRAILS, 'line-color', ['case', ['get', 'bike'], bike, hike])
    map.setPaintProperty(
      `${TRAILS}-casing`,
      'line-color',
      onPhoto ? '#0b1f0e' : cssColor('--surface', '#ffffff'),
    )
  }
  // The drive: charcoal on the light map, light grey on the dark map and on photos (dark outline)
  if (map.getLayer(DRIVE)) {
    map.setPaintProperty(DRIVE, 'line-color', onPhoto ? '#f1f3f5' : cssColor('--drive', '#343a40'))
    map.setPaintProperty(
      `${DRIVE}-casing`,
      'line-color',
      onPhoto ? '#212529' : cssColor('--surface', '#ffffff'),
    )
  }
  // Flights: raspberry (--flight), lighter on photos; the planes and airport dots take the same colour
  if (map.getLayer(FLIGHT)) {
    const flight = onPhoto ? '#faa2c1' : cssColor('--flight', '#c2255c')
    const ring = onPhoto ? '#212529' : cssColor('--surface', '#ffffff')
    map.setPaintProperty(FLIGHT, 'line-color', flight)
    map.setPaintProperty(FLIGHT_AIRPORTS, 'circle-color', flight)
    map.setPaintProperty(FLIGHT_AIRPORTS, 'circle-stroke-color', ring)
    setPlaneIcon(map, flight, ring)
  }
}

/** A trail to draw; `index` ties it to its place so it can fade along with the pin. */
export interface Trail {
  index: number
  track: [number, number][]
  /** A bike ride (teal) rather than a hike (green) */
  bike: boolean
}

/**
 * Draw trails as dashed lines in their pin's colour, under the pins and labels. Trails whose place isn't in
 * `highlighted` fade, like their pins (null: none fade). Safe to call again after a style reload.
 */
export function setTrailLines(map: MapLibreMap, trails: Trail[], highlighted: number[] | null) {
  const data: FeatureCollection = {
    type: 'FeatureCollection',
    features: trails.map((t) => ({
      type: 'Feature',
      properties: { index: t.index, bike: t.bike },
      geometry: { type: 'LineString', coordinates: t.track },
    })),
  }
  const opacity = (full: number): DataDrivenPropertyValueSpecification<number> =>
    highlighted ? ['case', ['in', ['get', 'index'], ['literal', highlighted]], full, full * 0.3] : full
  const source = map.getSource<GeoJSONSource>(TRAILS)
  if (source) source.setData(data)
  else if (trails.length) {
    map.addSource(TRAILS, { type: 'geojson', data })
    const layout = { 'line-join': 'round', 'line-cap': 'round' } as const
    // Under the map's labels.
    const beforeId = firstLabelLayer(map)
    map.addLayer(
      {
        id: `${TRAILS}-casing`,
        type: 'line',
        source: TRAILS,
        layout,
        paint: { 'line-color': cssColor('--surface', '#ffffff'), 'line-width': 6 },
      },
      beforeId,
    )
    map.addLayer(
      {
        id: TRAILS,
        type: 'line',
        source: TRAILS,
        layout,
        // Colour set by paintLines() below
        paint: { 'line-width': 3, 'line-dasharray': [2, 1] },
      },
      beforeId,
    )
  } else return
  map.setPaintProperty(`${TRAILS}-casing`, 'line-opacity', opacity(0.75))
  map.setPaintProperty(TRAILS, 'line-opacity', opacity(1))
  paintLines(map)
}

/** Web Mercator y for a latitude, so headings match the flat map. */
const mercatorY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))

/**
 * The plane for a flight: a point halfway along it, turned to face where it's going. (A symbol placed
 * along the line itself repeats wherever the line crosses a tile edge.)
 */
function planeOf(path: [number, number][]) {
  const mid = Math.floor((path.length - 1) / 2)
  const [a, b] = [path[mid], path[mid + 1]]
  const heading =
    (Math.atan2((b[0] - a[0]) * (Math.PI / 180), mercatorY(b[1]) - mercatorY(a[1])) * 180) / Math.PI
  return {
    type: 'Feature' as const,
    // The icon faces up (north), so it turns by the heading
    properties: { flight: true, plane: true, rotate: heading },
    geometry: { type: 'Point' as const, coordinates: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] },
  }
}

/** A small dot for each airport the flights take off from or land at (a stopover once, not twice). */
function airportsOf(paths: [number, number][][]) {
  const seen = new Map<string, [number, number]>()
  for (const path of paths) {
    for (const point of [path[0], path.at(-1)]) if (point) seen.set(point.join(), point)
  }
  return [...seen.values()].map((point) => ({
    type: 'Feature' as const,
    properties: { flight: true, airport: true },
    geometry: { type: 'Point' as const, coordinates: point },
  }))
}

/** Itinerary lines to draw: drives along the roads (charcoal) and flights (raspberry arcs). */
export interface DayRoutes {
  drive: [number, number][][]
  flight: [number, number][][]
}

/**
 * Draw itinerary drives and flights: one day's, or every day's for the whole route (a solid charcoal
 * line, and a thinner raspberry one for flights, under the dashed hiking trails); empty lists clear them.
 * Safe to call again after the style reloads: the layers are re-added then.
 */
export function setDriveLine(map: MapLibreMap, routes: DayRoutes) {
  const line = (path: [number, number][], flight: boolean) => ({
    type: 'Feature' as const,
    properties: { flight },
    geometry: { type: 'LineString' as const, coordinates: path },
  })
  const data: FeatureCollection = {
    type: 'FeatureCollection',
    features: [
      ...routes.drive.filter((p) => p.length > 1).map((p) => line(p, false)),
      ...routes.flight.filter((p) => p.length > 1).map((p) => line(p, true)),
      ...routes.flight.filter((p) => p.length > 1).map(planeOf),
      ...airportsOf(routes.flight),
    ],
  }
  const source = map.getSource<GeoJSONSource>(DRIVE)
  if (source) {
    source.setData(data)
    return
  }
  if (!data.features.length) return
  map.addSource(DRIVE, { type: 'geojson', data })
  const layout = { 'line-join': 'round', 'line-cap': 'round' } as const
  // Under the trails if there are any, else under the labels
  const beforeId = map.getLayer(`${TRAILS}-casing`) ? `${TRAILS}-casing` : firstLabelLayer(map)
  // A casing in the page's surface colour under the line keeps it visible over roads and water.
  map.addLayer(
    {
      id: `${DRIVE}-casing`,
      type: 'line',
      source: DRIVE,
      layout,
      paint: {
        'line-color': cssColor('--surface', '#ffffff'),
        'line-width': ['case', ['get', 'flight'], 5, 7],
        'line-opacity': 0.75,
      },
    },
    beforeId,
  )
  map.addLayer(
    {
      id: DRIVE,
      type: 'line',
      source: DRIVE,
      layout,
      filter: ['!', ['get', 'flight']],
      paint: { 'line-color': cssColor('--drive', '#343a40'), 'line-width': 3.5 },
    },
    beforeId,
  )
  // Flights in their own layer, thinner and in their own colour
  map.addLayer(
    {
      id: FLIGHT,
      type: 'line',
      source: DRIVE,
      layout: { 'line-join': 'round', 'line-cap': 'butt' },
      filter: ['get', 'flight'],
      paint: { 'line-width': 2.5 },
    },
    beforeId,
  )
  // A small raspberry dot, ringed in the surface colour, at each airport
  map.addLayer({
    id: FLIGHT_AIRPORTS,
    type: 'circle',
    source: DRIVE,
    filter: ['==', ['get', 'airport'], true],
    paint: { 'circle-radius': 4, 'circle-stroke-width': 2 },
  })
  // A plane halfway along each flight, turned to face where it's going (on top of everything)
  setPlaneIcon(map, cssColor('--flight', '#c2255c'), cssColor('--surface', '#ffffff'))
  map.addLayer(
    {
      id: FLIGHT_PLANE,
      type: 'symbol',
      source: DRIVE,
      filter: ['==', ['get', 'plane'], true],
      layout: {
        'icon-image': PLANE_ICON,
        'icon-rotate': ['get', 'rotate'],
        'icon-rotation-alignment': 'map',
        'icon-allow-overlap': true,
        'icon-ignore-placement': true,
      },
    },
    // Above the map's labels, so a town name can't hide it
  )
  paintLines(map)
}

// Elevation tiles for 3D terrain and hill shading: AWS Open Data's terrain tiles (Terrarium
// encoding, about 30 m detail), free and keyless.
const DEM_TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
const DEM_ATTRIBUTION =
  '<a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer">Terrain: Mapzen &amp; sources</a>'
const TERRAIN = 'terrain-dem'
const HILLSHADE = 'terrain-hillshade'

/** Camera tilt in 3D view, in degrees. */
export const TERRAIN_PITCH = 60

/**
 * Raise the map into 3D terrain with hill shading, or flatten it again. Safe to call again after
 * a style reload: the sources and layers are re-added then.
 */
export function setTerrain(map: MapLibreMap, on: boolean) {
  if (!on) {
    if (map.getTerrain()) map.setTerrain(null)
    if (map.getLayer(HILLSHADE)) map.removeLayer(HILLSHADE)
    return
  }
  const dem: RasterDEMSourceSpecification = {
    type: 'raster-dem',
    tiles: [DEM_TILES],
    tileSize: 256,
    maxzoom: 15,
    encoding: 'terrarium',
    attribution: DEM_ATTRIBUTION,
  }
  if (!map.getSource(TERRAIN)) map.addSource(TERRAIN, dem)
  // Hill shading gets its own source: sharing the terrain's makes MapLibre warn and render worse.
  if (!map.getSource(HILLSHADE)) map.addSource(HILLSHADE, dem)
  if (!map.getLayer(HILLSHADE)) {
    // Under everything this app draws (country shading, trails) and the labels.
    const beforeId = belowOwnLayers(map)
    map.addLayer(
      {
        id: HILLSHADE,
        type: 'hillshade',
        source: HILLSHADE,
        // Softer highlights on the dark style, where white catches the eye too much
        paint: darkScheme.matches
          ? {
              'hillshade-exaggeration': 0.3,
              'hillshade-shadow-color': '#000000',
              'hillshade-highlight-color': '#4a4f57',
            }
          : { 'hillshade-exaggeration': 0.35, 'hillshade-shadow-color': '#3d3a33' },
      },
      beforeId,
    )
  }
  map.setTerrain({ source: TERRAIN, exaggeration: 1.2 })
}

// Satellite imagery. With a MapTiler key in VITE_MAPTILER_KEY (free at maptiler.com; restrict it
// to the site's address, since it ships in the page) it's MapTiler's sharp imagery. Without one,
// EOX's keyless Sentinel-2 cloudless mosaic: 10 m detail, so soft when zoomed in close, and free
// for non-commercial use only (CC BY-NC-SA 4.0).
const MAPTILER_KEY: string | undefined = import.meta.env.VITE_MAPTILER_KEY
const SATELLITE_SOURCE: RasterSourceSpecification = MAPTILER_KEY
  ? {
      type: 'raster',
      url: `https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=${MAPTILER_KEY}`,
      tileSize: 512,
    }
  : {
      type: 'raster',
      tiles: ['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2023_3857/default/g/{z}/{y}/{x}.jpg'],
      tileSize: 256,
      maxzoom: 14,
      attribution:
        '<a href="https://s2maps.eu" target="_blank" rel="noreferrer">Sentinel-2 cloudless 2023 by EOX IT Services GmbH</a> (contains modified Copernicus Sentinel data 2023)',
    }

/**
 * Show satellite imagery in place of the drawn map, or take it away. The map's labels stay on top,
 * and so does everything this app draws. Safe to call again after a style reload.
 */
export function setSatellite(map: MapLibreMap, on: boolean) {
  if (!on) {
    if (map.getLayer(SATELLITE)) map.removeLayer(SATELLITE)
    paintLines(map)
    return
  }
  if (!map.getSource(SATELLITE)) map.addSource(SATELLITE, SATELLITE_SOURCE)
  if (map.getLayer(SATELLITE)) return
  // Over the map's own fills, roads and hill shading; under the country shading, trails
  // and labels.
  const beforeId = belowOwnLayers(map)
  map.addLayer(
    { id: SATELLITE, type: 'raster', source: SATELLITE, paint: { 'raster-fade-duration': 200 } },
    beforeId,
  )
  paintLines(map)
}
