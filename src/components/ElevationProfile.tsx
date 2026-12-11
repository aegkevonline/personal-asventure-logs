import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { TrackPoint } from '../types'

// The plot is drawn in a 1000 × 100 box and stretched to fit; lines keep their width
// through vector-effect, and all text sits outside the SVG so it never stretches.
const W = 1000
const H = 100

const metres = (m: number) => `${Math.round(m).toLocaleString('en-US')} m`
const km = (d: number) => `${d.toLocaleString('en-US', { maximumFractionDigits: d < 10 ? 1 : 0 })} km`

/** Distance in km between two [lng, lat] points (haversine). */
function distanceKm([lng1, lat1]: TrackPoint, [lng2, lat2]: TrackPoint) {
  const rad = Math.PI / 180
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(a))
}

interface Sample {
  /** km from the start */
  d: number
  /** metres */
  e: number
}

/** How far either side of a point its elevation is averaged over, in km. */
const SMOOTHING_KM = 0.06

/**
 * The trail's distance and elevation at each point; null when any point lacks an elevation.
 * The terrain model is coarse (90 m cells, whole metres), so neighbouring points often share a
 * height and the raw line climbs in stairs: each point takes the average of those within
 * SMOOTHING_KM of it instead.
 */
function profileOf(track: TrackPoint[]): Sample[] | null {
  if (track.length < 2 || track.some((p) => p[2] === undefined)) return null
  let d = 0
  const raw = track.map((p, i) => {
    if (i) d += distanceKm(track[i - 1], p)
    return { d, e: p[2] as number }
  })
  let from = 0
  let to = 0
  let sum = 0
  return raw.map((s) => {
    while (to < raw.length && raw[to].d <= s.d + SMOOTHING_KM) sum += raw[to++].e
    while (raw[from].d < s.d - SMOOTHING_KM) sum -= raw[from++].e
    return { d: s.d, e: sum / (to - from) }
  })
}

/** Index of the sample nearest to `d` km along the trail. */
function nearest(samples: Sample[], d: number) {
  let lo = 0
  let hi = samples.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (samples[mid].d < d) lo = mid
    else hi = mid
  }
  return d - samples[lo].d < samples[hi].d - d ? lo : hi
}

interface Props {
  track: TrackPoint[]
  /** Called with the trail point under the crosshair as it moves, and null when it goes away */
  onHover?: (point: TrackPoint | null) => void
  /** The track goes round and back to its start, rather than one way out */
  loop?: boolean
  /** Category mix for the colour, e.g. "category category--bike" (defaults to the hike green) */
  className?: string
}

/** A hike's elevation along its trail, with a crosshair readout on hover or arrow keys. */
export function ElevationProfile({ track, onHover, loop = false, className }: Props) {
  const samples = useMemo(() => profileOf(track), [track])
  const [hover, setHover] = useState<number | null>(null)
  const onHoverRef = useRef(onHover)
  const hoveringRef = useRef(false)
  useEffect(() => {
    onHoverRef.current = onHover
  })
  // Folded away or tab switched mid-hover: take the map marker with it.
  useEffect(
    () => () => {
      if (hoveringRef.current) onHoverRef.current?.(null)
    },
    [],
  )
  if (!samples) return null

  /** Move the crosshair (null hides it) and tell the map. */
  const show = (index: number | null) => {
    if (index === hover) return
    setHover(index)
    hoveringRef.current = index !== null
    onHover?.(index === null ? null : track[index])
  }

  const total = samples.at(-1)!.d
  const elevations = samples.map((s) => s.e)
  const low = Math.min(...elevations)
  const high = Math.max(...elevations)
  const peak = samples[elevations.indexOf(high)]
  // Headroom above and below so the line never touches the edges.
  const pad = Math.max((high - low) * 0.12, 10)
  const yMin = low - pad
  const yMax = high + pad
  const x = (d: number) => (d / total) * W
  const y = (e: number) => H - ((e - yMin) / (yMax - yMin)) * H

  const line = samples.map((s, i) => `${i ? 'L' : 'M'}${x(s.d).toFixed(1)},${y(s.e).toFixed(1)}`).join('')
  const area = `${line}L${W},${H}L0,${H}Z`

  const start = samples[0]
  const end = samples.at(-1)!
  const summary =
    `Elevation profile over ${km(total)}, ${loop ? 'full loop' : 'one way'}: starts at ${metres(start.e)}, ` +
    `highest ${metres(high)} at ${km(peak.d)}, ends at ${metres(end.e)}.`

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const frac = Math.min(Math.max((e.clientX - box.left) / box.width, 0), 1)
    show(nearest(samples, frac * total))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = total / 40
    const current = hover === null ? -1 : samples[hover].d
    if (e.key === 'ArrowRight') show(hover === null ? 0 : nearest(samples, Math.min(current + step, total)))
    else if (e.key === 'ArrowLeft') show(hover === null ? 0 : nearest(samples, Math.max(current - step, 0)))
    else if (e.key === 'Home') show(0)
    else if (e.key === 'End') show(samples.length - 1)
    else if (e.key === 'Escape') show(null)
    else return
    e.preventDefault()
  }

  const point = hover === null ? null : samples[hover]
  const left = point ? (point.d / total) * 100 : 0

  return (
    <figure className={className ? `elevation-profile ${className}` : 'elevation-profile'}>
      <figcaption className="elevation-profile__caption">
        <span className="elevation-profile__title">Elevation, {loop ? 'full loop' : 'one way'}</span>
        {/* Start → end, or the reading under the crosshair while there is one */}
        <span className="elevation-profile__readout" aria-live="polite">
          {point ? (
            <>
              <strong>{metres(point.e)}</strong> at {km(point.d)}
            </>
          ) : (
            `${metres(start.e)} → ${metres(end.e)}`
          )}
        </span>
      </figcaption>
      <div className="elevation-profile__chart">
        {/* Max and min, level with their gridlines */}
        <div className="elevation-profile__y-axis" aria-hidden="true">
          <span style={{ top: `${(y(high) / H) * 100}%` }}>{metres(high)}</span>
          <span style={{ top: `${(y(low) / H) * 100}%` }}>{metres(low)}</span>
          {/* Sizes the column to the widest label */}
          <span className="elevation-profile__y-sizer">{metres(Math.max(high, low))}</span>
        </div>
        <div
          className="elevation-profile__plot"
          tabIndex={0}
          role="img"
          aria-label={`${summary} Use the arrow keys to read the elevation along the trail.`}
          onPointerMove={onPointerMove}
          onPointerLeave={() => show(null)}
          onKeyDown={onKeyDown}
          onBlur={() => show(null)}
        >
          <svg className="elevation-profile__svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <line className="elevation-profile__grid" x1="0" x2={W} y1={y(high)} y2={y(high)} />
            <line className="elevation-profile__grid" x1="0" x2={W} y1={y(low)} y2={y(low)} />
            <path className="elevation-profile__area" d={area} />
            <path className="elevation-profile__line" d={line} />
          </svg>
          {point && (
            <>
              <span className="elevation-profile__crosshair" style={{ left: `${left}%` }} />
              <span
                className="elevation-profile__dot"
                style={{ left: `${left}%`, top: `${(y(point.e) / H) * 100}%` }}
              />
            </>
          )}
        </div>
        <div className="elevation-profile__x-axis" aria-hidden="true">
          <span>0 km</span>
          <span>{km(total)}</span>
        </div>
      </div>
      <p className="elevation-profile__source">
        Heights from a 90 m terrain model, so they may differ a little from the stats.
      </p>
    </figure>
  )
}
