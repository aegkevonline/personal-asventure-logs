import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'
import { flushSync } from 'react-dom'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { ElevationProfile } from '../components/ElevationProfile'
import { Flag } from '../components/Flag'
import { FoldToggle } from '../components/FoldToggle'
import { SatelliteToggle } from '../components/SatelliteToggle'
import { StatusBadge } from '../components/StatusBadge'
import LegIcon, { type LegKind } from '../components/LegIcon'
import type { MapFocus } from '../components/TripMap'
import type { DayRoutes } from '../lib/map'
import { trips } from '../data/trips'
import {
  ALL_TRIPS,
  allTripsInCountry,
  allTripsPath,
  countrySlug as countrySlugOf,
  tripPath,
  tripsInCountry,
} from '../lib/countryPages'
import {
  categoryOf,
  areaSections,
  dayNumber,
  formatDayDate,
  formatPeriod,
  mappedPlaces,
  PLACE_CATEGORIES,
  tabOf,
  type AreaSection,
  type PlaceTab,
  tripDays,
} from '../lib/trips'
import { trailTotals } from '../lib/hikes'
import { TrailCursorChannel, type TrailCursor } from '../lib/trail-cursor'
import type { DayDrive, DayFlight, HikeDetails, ItineraryDay, Place, Trip } from '../types'
import { NotFoundPage } from './NotFoundPage'

// The map library is large, so load it separately from the rest of the page.
const TripMap = lazy(() => import('../components/TripMap').then((m) => ({ default: m.TripMap })))

type DetailTab = 'itinerary' | PlaceTab

/** Oldest first, for previous/next navigation. */
const chronological = [...trips].sort((a, b) => a.startDate.localeCompare(b.startDate))

/**
 * A country's page: one of its trips, picked with ?trip=<id> (the newest by default),
 * or ?trip=all for every place from every trip there.
 */
export function CountryPage() {
  const { countrySlug = '' } = useParams()
  const [search] = useSearchParams()
  const countryTrips = tripsInCountry(countrySlug)
  const showAll = search.get('trip') === ALL_TRIPS && countryTrips.length > 1
  const trip = showAll
    ? allTripsInCountry(countrySlug)
    : (countryTrips.find((t) => t.id === search.get('trip')) ?? countryTrips[0])

  if (!trip) return <NotFoundPage message="We couldn't find that country." />
  // Keyed by trip so the selected place and map reset when moving between trips.
  return <TripView key={trip.id} trip={trip} showAll={showAll} />
}

/** Old /trips/<id> links: send them to the trip's country page. */
export function TripRedirect() {
  const { tripId } = useParams()
  const trip = trips.find((t) => t.id === tripId)
  if (!trip) return <NotFoundPage message="We couldn't find that trip." />
  return <Navigate to={tripPath(trip)} replace />
}

function TripView({ trip, showAll }: { trip: Trip; showAll: boolean }) {
  const navigate = useNavigate()
  const countryTrips = tripsInCountry(countrySlugOf(trip))
  const places = useMemo(() => trip.places ?? [], [trip])
  const mapped = useMemo(() => mappedPlaces(places), [places])
  const numberByIndex = useMemo(() => new Map(mapped.map((m) => [m.index, m.number])), [mapped])
  const groups = useMemo(
    () =>
      PLACE_CATEGORIES.map((category) => {
        const sections = areaSections(places, category.id)
        const count = sections.reduce((n, s) => n + s.items.length + (s.area ? 1 : 0), 0)
        return { ...category, sections, count }
      }).filter((group) => group.count > 0),
    [places],
  )

  // Tabs: the itinerary (when there is one), then one per place category that has places.
  const tabs = useMemo(
    () => [
      ...(trip.itinerary?.length
        ? [
            {
              id: 'itinerary' as DetailTab,
              label: 'Itinerary',
              count: trip.itinerary.length,
            },
          ]
        : []),
      ...groups.map((g) => ({
        id: g.id as DetailTab,
        label: g.label,
        count: g.count,
      })),
    ],
    [trip, groups],
  )
  const [tab, setTab] = useState<DetailTab>(() => tabs[0]?.id ?? 'place')
  const tabRefs = useRef<Partial<Record<DetailTab, HTMLButtonElement | null>>>({})

  // Left/right arrows move between tabs (WAI-ARIA tabs pattern).
  const onTabKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    const current = tabs.findIndex((t) => t.id === tab)
    const next = tabs[(current + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length].id
    setTab(next)
    tabRefs.current[next]?.focus()
  }
  const indexByName = useMemo(() => new Map(places.map((p, i) => [p.name, i])), [places])
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [focus, setFocus] = useState<MapFocus | null>(null)
  // 3D terrain view on the map (off by default: extra tiles, heavier on phones)
  const [terrain, setTerrain] = useState(false)
  // Satellite imagery on the map (off by default: photo tiles are heavy)
  const [satellite, setSatellite] = useState(false)
  // The itinerary day shown on the map ("Show day on map"), by date.
  const [dayDate, setDayDate] = useState<string | null>(null)
  // Every drive, or every flight, on the map at once, from the Getting around card.
  const [wholeRoute, setWholeRoute] = useState<RouteKind | null>(null)
  const wholeRoutes = useMemo(() => routesOf(trip.itinerary ?? []), [trip])
  // Elevation profile → map: the marker that follows the profile's crosshair.
  const [trailCursor] = useState(() => new TrailCursorChannel())
  const activeDay = trip.itinerary?.find((d) => d.date === dayDate) ?? null
  // The drives and flights on the map: the shown day's, else all the drives or all the flights.
  const shownRoutes = useMemo(
    () =>
      activeDay
        ? routesOf([activeDay])
        : wholeRoute === 'drive'
          ? { drive: wholeRoutes.drive, flight: [] }
          : wholeRoute === 'flight'
            ? { drive: [], flight: wholeRoutes.flight }
            : null,
    [activeDay, wholeRoute, wholeRoutes],
  )
  const stopsOf = (day: ItineraryDay) => dayStopsOf(day, indexByName, numberByIndex)
  // The day's stops, highlighted on the map while the day is shown.
  const dayStops = useMemo(
    () => (activeDay ? dayStopsOf(activeDay, indexByName, numberByIndex) : null),
    [activeDay, indexByName, numberByIndex],
  )
  // Area sections the reader has folded away, keyed by sectionKey().
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set())
  const toggleSection = (key: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (!next.delete(key)) next.add(key)
      return next
    })
  /** Fold (or unfold) several area sections at once: "Collapse all" / "Expand all". */
  const setSectionsCollapsed = (keys: string[], fold: boolean) =>
    setCollapsed((prev) => {
      const next = new Set(prev)
      for (const key of keys) {
        if (fold) next.add(key)
        else next.delete(key)
      }
      return next
    })

  // Previous/next trip; the "all trips" view isn't one trip, so it has neither.
  const index = chronological.indexOf(trip)
  const previous = index > 0 ? chronological[index - 1] : undefined
  const next = index >= 0 ? chronological[index + 1] : undefined
  const days = tripDays(trip.startDate, trip.endDate)

  useEffect(() => {
    const original = document.title
    document.title = `${trip.name} · Adventure Logs`
    return () => {
      document.title = original
    }
  }, [trip])

  const selectPlace = (index: number) => {
    // Picking a place that isn't one of the shown day's stops leaves the day view.
    if (dayStops && !dayStops.includes(index)) setDayDate(null)
    setActiveIndex(index)
    setFocus({ kind: 'place', index })
  }

  // The open place tab's pins (null on the itinerary tab, which shows every place).
  const tabPlaces = useMemo(
    () =>
      tab === 'itinerary'
        ? null
        : places.flatMap((p, i) => (numberByIndex.has(i) && tabOf(p) === tab ? [i] : [])),
    [tab, places, numberByIndex],
  )

  // The map keeps these pins bright and fades the rest: the day's stops, else the selected
  // place, else the open tab's places.
  const activePlace = activeIndex !== null && numberByIndex.has(activeIndex) ? places[activeIndex] : null
  const highlighted = useMemo(
    () => dayStops ?? (activeIndex !== null && numberByIndex.has(activeIndex) ? [activeIndex] : tabPlaces),
    [dayStops, activeIndex, numberByIndex, tabPlaces],
  )

  const showDay = (day: ItineraryDay) => {
    setActiveIndex(null)
    setWholeRoute(null)
    setDayDate(day.date)
    setFocus({
      kind: 'places',
      indexes: stopsOf(day),
      also: [
        ...(day.drive?.path ?? []),
        ...(day.hike?.path ?? []),
        ...(day.flights ?? []).flatMap((f) => f.path),
      ],
    })
  }

  // The Getting around card's buttons: every drive, or every flight, at once, zoomed to fit; again to hide.
  const toggleWholeRoute = (kind: RouteKind) => {
    if (wholeRoute === kind) return setWholeRoute(null)
    setActiveIndex(null)
    setDayDate(null)
    setWholeRoute(kind)
    setFocus({ kind: 'places', indexes: [], also: wholeRoutes[kind].flat() })
  }

  // The badge's ✕: drop the day or place in focus (un-fade the pins) but leave the map where it is.
  const clearFocus = () => {
    setActiveIndex(null)
    setDayDate(null)
    setWholeRoute(null)
  }

  // ⟲: the same, and zoom back out to every place.
  const resetView = () => {
    clearFocus()
    setFocus({ kind: 'all' })
  }

  // Clicking a numbered pin on the map: highlight it and bring it into view in the list.
  // On the itinerary tab, scroll to the place in the day shown on the map, else its first
  // mention in any day; otherwise switch to the place's own tab.
  const selectPlaceFromMap = (index: number) => {
    const inItinerary =
      tab === 'itinerary'
        ? (document.querySelector(`[data-day="${dayDate}"] [data-place="${index}"]`) ??
          document.querySelector(`[data-place="${index}"]`))
        : null
    flushSync(() => {
      selectPlace(index)
      if (!inItinerary) {
        const place = places[index]
        const placeTab = tabOf(place)
        setTab(placeTab)
        // Unfold the place's area (and the hike itself) so its entry is there to scroll to.
        setSectionsCollapsed([sectionKey(placeTab, place.area ?? null), hikeKey(index)], false)
      }
    })
    const target = inItinerary ?? document.getElementById(`place-${index}`)
    target?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  return (
    <article className="trip-page">
      <nav className="breadcrumb">
        <Link className="breadcrumb__link" to={`/?trip=${trip.id}`}>
          ← All trips
        </Link>
      </nav>

      <header className="trip-hero">
        <div className="status-line status-line--spread">
          <p className="eyebrow">{trip.country}</p>
          <StatusBadge status={trip.status} />
        </div>
        <h1 className="trip-hero__title">
          <Flag country={trip.country} />
          {trip.name}
        </h1>
        {countryTrips.length > 1 && (
          <label className="trip-switcher">
            <span>
              {countryTrips.length} trips to {trip.country}
            </span>
            <select
              className="trip-switcher__select"
              value={showAll ? ALL_TRIPS : trip.id}
              onChange={(e) => {
                if (e.target.value === ALL_TRIPS) return navigate(allTripsPath(trip))
                const picked = countryTrips.find((t) => t.id === e.target.value)
                if (picked) navigate(tripPath(picked))
              }}
            >
              <option value={ALL_TRIPS}>All trips · every place visited</option>
              {countryTrips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} · {formatPeriod(t.startDate, t.endDate)}
                </option>
              ))}
            </select>
          </label>
        )}
        {trip.summary && <p className="trip-hero__summary">{trip.summary}</p>}
        <dl className="stats">
          {showAll ? (
            <div className="stats__item">
              <dt className="stats__label">Trips</dt>
              <dd className="stats__value stats__value--text">
                {countryTrips.length} ({trip.startDate.slice(0, 4)}–{trip.endDate.slice(0, 4)})
              </dd>
            </div>
          ) : (
            <>
              <div className="stats__item">
                <dt className="stats__label">Dates</dt>
                <dd className="stats__value stats__value--text">
                  <time dateTime={trip.startDate}>{formatPeriod(trip.startDate, trip.endDate)}</time>
                </dd>
              </div>
              <div className="stats__item">
                <dt className="stats__label">Length</dt>
                <dd className="stats__value stats__value--text">
                  {days} {days === 1 ? 'day' : 'days'}
                </dd>
              </div>
            </>
          )}
          {places.length > 0 && (
            <div className="stats__item">
              <dt className="stats__label">Places</dt>
              <dd className="stats__value stats__value--text">{places.length}</dd>
            </div>
          )}
        </dl>
      </header>

      <div className="trip-page__body">
        <div className="trip-page__sections">
          {tabs.length === 0 ? (
            <p className="empty-state">No places for this trip yet.</p>
          ) : (
            <>
              <div className="trip-page__toolbar">
                <div
                  // Itinerary gets a line of its own, above the place tabs
                  className={
                    tabs[0]?.id === 'itinerary' && tabs.length > 1
                      ? 'tabs tabs--fill tabs--split'
                      : 'tabs tabs--fill'
                  }
                  style={{ '--tabs-columns-narrow': Math.min(tabs.length, 2) } as CSSProperties}
                  role="tablist"
                  aria-label="Trip details"
                  onKeyDown={onTabKeyDown}
                >
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      ref={(el) => {
                        tabRefs.current[t.id] = el
                      }}
                      id={`tab-${t.id}`}
                      type="button"
                      role="tab"
                      aria-selected={tab === t.id}
                      aria-controls={`panel-${t.id}`}
                      tabIndex={tab === t.id ? 0 : -1}
                      className="tabs__tab"
                      onClick={() => setTab(t.id)}
                    >
                      {t.id !== 'itinerary' && (
                        <span className={`category-dot category category--${t.id}`} aria-hidden="true" />
                      )}
                      {t.label}
                      <span className="tabs__count">{t.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
                {tab === 'itinerary' ? (
                  <>
                    <DriveTotalsCard
                      days={trip.itinerary ?? []}
                      routeShown={wholeRoute}
                      onToggleRoute={toggleWholeRoute}
                    />
                    <ol className="itinerary">
                      {(trip.itinerary ?? []).map((day) => {
                        const dayPlaces = (day.places ?? []).flatMap((name) => {
                          const index = indexByName.get(name)
                          return index === undefined ? [] : [{ index, place: places[index] }]
                        })
                        const onMap = dayPlaces.filter(({ index }) => numberByIndex.has(index))
                        return (
                          <li key={day.date} className="itinerary-day" data-day={day.date}>
                            <header className="itinerary-day__header">
                              <p className="itinerary-day__meta">
                                <span className="itinerary-day__badge">Day {dayNumber(trip, day.date)}</span>
                                <time dateTime={day.date}>{formatDayDate(day.date)}</time>
                              </p>
                              <h3 className="itinerary-day__title">{day.title}</h3>
                              {onMap.length > 0 && (
                                <button
                                  type="button"
                                  className="button button--ghost button--small itinerary-day__action"
                                  onClick={() => showDay(day)}
                                >
                                  Show day on map
                                </button>
                              )}
                            </header>
                            {day.description && (
                              <p className="itinerary-day__description">{day.description}</p>
                            )}
                            {dayPlaces.length > 0 && (
                              <ul className="itinerary-day__places" aria-label="Places this day">
                                {dayPlaces.map(({ index, place }) => {
                                  const number = numberByIndex.get(index)
                                  return (
                                    <li key={index}>
                                      {number ? (
                                        <button
                                          type="button"
                                          data-place={index}
                                          className={
                                            index === activeIndex
                                              ? 'day-place day-place--active'
                                              : 'day-place'
                                          }
                                          onClick={() => selectPlace(index)}
                                        >
                                          <span
                                            className={`number-badge number-badge--small category category--${categoryOf(place)}`}
                                          >
                                            {number}
                                          </span>
                                          {place.name}
                                        </button>
                                      ) : (
                                        <span className="day-place day-place--static">{place.name}</span>
                                      )}
                                    </li>
                                  )
                                })}
                              </ul>
                            )}
                            {day.stay && (
                              <p className="itinerary-day__stay">
                                <span
                                  className="category-dot category category--accommodation"
                                  aria-hidden="true"
                                />
                                Stay: {day.stay}
                              </p>
                            )}
                            {legsOf(day).flatMap((kind) =>
                              (kind === 'flight' ? (day.flights ?? []) : [day[kind]!]).map(
                                (leg: DayDrive & Partial<DayFlight>, i) => (
                                  <p key={`${kind}-${i}`} className="itinerary-day__drive">
                                    <LegIcon
                                      kind={kind}
                                      className={`itinerary-day__drive-icon itinerary-day__drive-icon--${kind}`}
                                    />
                                    {LEG_LABELS[kind]}: {leg.from && `${leg.from} → ${leg.to}, `}
                                    {leg.km.toLocaleString('en-US')} km, about {formatDriveTime(leg.minutes)}
                                  </p>
                                ),
                              ),
                            )}
                          </li>
                        )
                      })}
                    </ol>
                  </>
                ) : (
                  <AreaSections
                    tab={tab}
                    sections={groups.find((g) => g.id === tab)?.sections ?? []}
                    collapsed={collapsed}
                    onToggle={toggleSection}
                    onSetCollapsed={setSectionsCollapsed}
                    numberByIndex={numberByIndex}
                    activeIndex={activeIndex}
                    onSelect={selectPlace}
                    onTrailHover={trailCursor.set}
                  />
                )}
              </div>
            </>
          )}
        </div>

        <div className="trip-page__map">
          <Suspense fallback={<div className="map-loading map-loading--flush trip-map">Loading map…</div>}>
            <TripMap
              trip={trip}
              places={mapped}
              activeIndex={activeIndex}
              focus={focus}
              highlighted={highlighted}
              drive={shownRoutes}
              onSelectPlace={selectPlaceFromMap}
              trailCursor={trailCursor}
              terrain={terrain}
              satellite={satellite}
            />
          </Suspense>
          {(activeDay || activePlace || wholeRoute) && (
            <div className="map-badge" role="status">
              {activeDay ? (
                <>
                  <span className="map-badge__day">Day {dayNumber(trip, activeDay.date)}</span>
                  <span className="map-badge__title">{activeDay.title}</span>
                </>
              ) : (
                activePlace && (
                  <>
                    <span
                      className={`number-badge map-badge__number category category--${categoryOf(activePlace)}`}
                    >
                      {numberByIndex.get(activeIndex!)}
                    </span>
                    <span className="map-badge__title">{activePlace.name}</span>
                  </>
                )
              )}
              {wholeRoute && !activeDay && !activePlace && (
                <>
                  <span className="map-badge__day">{wholeRoute === 'drive' ? 'Driving' : 'Flights'}</span>
                  <span className="map-badge__title">
                    {wholeRoute === 'drive' ? 'Whole route' : 'All flights'}
                  </span>
                </>
              )}
              <button
                type="button"
                className="map-badge__close"
                aria-label="Clear selection"
                title="Clear selection"
                onClick={clearFocus}
              >
                ✕
              </button>
            </div>
          )}
          {mapped.length > 0 && (
            <div className="map-controls" aria-label="Map controls">
              {mapped.length > 1 && (
                <button
                  type="button"
                  className="map-controls__button"
                  aria-label="Reset view"
                  title="Reset view"
                  onClick={resetView}
                >
                  ⟲
                </button>
              )}
              <button
                type="button"
                className="map-controls__button map-controls__button--text"
                aria-pressed={terrain}
                title={
                  terrain ? 'Back to flat map' : '3D terrain (right-drag or two fingers to tilt and turn)'
                }
                onClick={() => setTerrain((on) => !on)}
              >
                3D
              </button>
              <SatelliteToggle on={satellite} onToggle={() => setSatellite((on) => !on)} />
            </div>
          )}
        </div>
      </div>

      <nav className="trip-pager" aria-label="More trips">
        {previous ? (
          <Link to={tripPath(previous)} className="trip-pager__link">
            <span className="trip-pager__direction">← Previous trip</span>
            <span className="trip-pager__name">
              <Flag country={previous.country} />
              {previous.name}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={tripPath(next)} className="trip-pager__link trip-pager__link--next">
            <span className="trip-pager__direction">Next trip →</span>
            <span className="trip-pager__name">
              <Flag country={next.country} />
              {next.name}
            </span>
          </Link>
        )}
      </nav>
    </article>
  )
}

/** A day's places that are on the map (indexes into the trip's places), in visit order, each once. */
function dayStopsOf(day: ItineraryDay, indexByName: Map<string, number>, numberByIndex: Map<number, number>) {
  return [
    ...new Set(
      (day.places ?? []).flatMap((name) => {
        const index = indexByName.get(name)
        return index !== undefined && numberByIndex.has(index) ? [index] : []
      }),
    ),
  ]
}

/** Identifies an area section within a tab, for remembering which ones are collapsed. */
function sectionKey(tab: PlaceTab, area: string | null) {
  return `${tab}:${area ?? ''}`
}

/** Identifies a hike (by its index in the trip's places), for remembering which ones are collapsed. */
const hikeKey = (index: number) => `hike:${index}`

/** Hikes fold away their details (description, stats, links) under the name. */
const hasHikeDetails = (place: Place) => place.hike !== undefined

interface AreaSectionsProps {
  tab: PlaceTab
  sections: AreaSection[]
  collapsed: ReadonlySet<string>
  onToggle: (key: string) => void
  onSetCollapsed: (keys: string[], fold: boolean) => void
  numberByIndex: Map<number, number>
  activeIndex: number | null
  onSelect: (index: number) => void
  onTrailHover: (cursor: TrailCursor | null) => void
}

/** A tab's places listed under their areas (no headings when nothing has an area). */
function AreaSections({
  tab,
  sections,
  collapsed,
  onToggle,
  onSetCollapsed,
  numberByIndex,
  activeIndex,
  onSelect,
  onTrailHover,
}: AreaSectionsProps) {
  const headed = sections.some((s) => s.name !== null)
  // What can fold: sections with something under the heading, and hikes with details.
  const foldable = [
    ...(headed
      ? sections
          .filter((s) => Boolean(s.area?.place.description) || s.items.length > 0)
          .map((s) => sectionKey(tab, s.name))
      : []),
    ...sections.flatMap((s) =>
      s.items.filter(({ place }) => hasHikeDetails(place)).map(({ index }) => hikeKey(index)),
    ),
  ]
  const allCollapsed = foldable.every((key) => collapsed.has(key))
  const allExpanded = foldable.every((key) => !collapsed.has(key))
  const trails = sections.flatMap((s) => s.items.flatMap(({ place }) => (place.hike ? [place.hike] : [])))
  return (
    <div className="area-list">
      {(tab === 'hike' || tab === 'bike') && trails.length > 1 && (
        <TrailTotalsCard trails={trails} noun={tab === 'hike' ? 'hikes' : 'rides'} />
      )}
      {foldable.length > 1 && (
        <div className="area-list__actions">
          <button
            type="button"
            className="button button--ghost button--small"
            disabled={allExpanded}
            onClick={() => onSetCollapsed(foldable, false)}
          >
            Expand all
          </button>
          <button
            type="button"
            className="button button--ghost button--small"
            disabled={allCollapsed}
            onClick={() => onSetCollapsed(foldable, true)}
          >
            Collapse all
          </button>
        </div>
      )}
      {sections.map((section) => {
        const area = section.area
        const key = sectionKey(tab, section.name)
        const bodyId = `area-body-${key}`
        const isCollapsed = headed && collapsed.has(key)
        const hasBody = Boolean(area?.place.description) || section.items.length > 0
        return (
          <section
            key={key}
            className={isCollapsed ? 'area-section area-section--collapsed' : 'area-section'}
          >
            {headed && (
              <h3 className="area-section__heading">
                <span className="area-section__name">{section.name ?? 'Other places'}</span>
                {area?.place.mapsUrl && (
                  <a
                    className="area-section__link"
                    href={area.place.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Google Maps
                  </a>
                )}
                {isCollapsed && section.items.length > 0 && (
                  <span className="area-section__count">
                    {section.items.length} {section.items.length === 1 ? 'place' : 'places'}
                  </span>
                )}
                {hasBody && (
                  <FoldToggle
                    className="area-section__toggle"
                    folded={isCollapsed}
                    controls={bodyId}
                    label={section.name ?? 'other places'}
                    onToggle={() => onToggle(key)}
                  />
                )}
              </h3>
            )}
            {/* An area with nothing under it (no description, no places) is just its heading */}
            {hasBody && (
              <div id={bodyId} className="area-section__body" hidden={isCollapsed}>
                {area?.place.description && (
                  <p className="area-section__description">{area.place.description}</p>
                )}
                {section.items.length > 0 && (
                  <ol className="area-section__places">
                    {section.items.map(({ place, index }) => (
                      <PlaceItem
                        key={index}
                        place={place}
                        index={index}
                        number={numberByIndex.get(index)}
                        active={index === activeIndex}
                        onSelect={onSelect}
                        folded={collapsed.has(hikeKey(index))}
                        onToggleFold={hasHikeDetails(place) ? () => onToggle(hikeKey(index)) : undefined}
                        onTrailHover={onTrailHover}
                      />
                    ))}
                  </ol>
                )}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

interface PlaceItemProps {
  place: Place
  index: number
  /** Map number; missing when the place has no coordinates */
  number: number | undefined
  active: boolean
  onSelect: (index: number) => void
  /** Hikes only: whether the details are folded away */
  folded?: boolean
  /** Hikes only: shows the fold toggle */
  onToggleFold?: () => void
  /** Hikes only: the elevation profile's crosshair, for the map marker */
  onTrailHover?: (cursor: TrailCursor | null) => void
}

function PlaceItem({
  place,
  index,
  number,
  active,
  onSelect,
  folded = false,
  onToggleFold,
  onTrailHover,
}: PlaceItemProps) {
  const isFolded = Boolean(onToggleFold) && folded
  const detailsId = `place-details-${index}`
  // The whole card shows the place on the map, not just its name. Links and buttons inside keep
  // their own job, and a drag to select text isn't a click. Keyboard users have the name button.
  const onCardClick = (e: MouseEvent<HTMLLIElement>) => {
    if ((e.target as Element).closest('a, button')) return
    if (window.getSelection()?.toString()) return
    onSelect(index)
  }
  const className = ['place', number && 'place--clickable', active && 'place--active']
    .filter(Boolean)
    .join(' ')
  return (
    <li id={`place-${index}`} className={className} onClick={number ? onCardClick : undefined}>
      <span
        className={
          number
            ? `place__number number-badge category category--${categoryOf(place)}`
            : 'place__number number-badge number-badge--empty'
        }
      >
        {number}
      </span>
      <div className="place__body">
        <div className="place__head">
          {number ? (
            <button
              type="button"
              className="place__name"
              aria-pressed={active}
              onClick={() => onSelect(index)}
            >
              {place.name}
            </button>
          ) : (
            <span className="place__name place__name--static">{place.name}</span>
          )}
          {isFolded && place.hike && <span className="place__summary">{hikeSummary(place.hike)}</span>}
          {onToggleFold && (
            <FoldToggle folded={isFolded} controls={detailsId} label={place.name} onToggle={onToggleFold} />
          )}
        </div>
        <div
          id={detailsId}
          className={place.hike ? 'place__details place__details--sections' : 'place__details'}
          hidden={isFolded}
        >
          {place.description && <p className="place__description">{place.description}</p>}
          {place.hike && <HikeStats hike={place.hike} />}
          {place.hike?.track && (
            <ElevationProfile
              track={place.hike.track}
              loop={place.hike.routeType === 'loop'}
              className={`category category--${categoryOf(place)}`}
              onHover={(point) => onTrailHover?.(point ? { index, point } : null)}
            />
          )}
          {place.notes && <p className="place__notes">{place.notes}</p>}
          {(place.wikipedia || place.mapsUrl || place.hike?.alltrails) && (
            <p className="place__links">
              {place.wikipedia && (
                <a className="place__link" href={place.wikipedia} target="_blank" rel="noreferrer">
                  Wikipedia
                </a>
              )}
              {place.mapsUrl && (
                <a className="place__link" href={place.mapsUrl} target="_blank" rel="noreferrer">
                  Google Maps
                </a>
              )}
              {place.hike?.alltrails && (
                <a className="place__link" href={place.hike.alltrails} target="_blank" rel="noreferrer">
                  AllTrails
                </a>
              )}
            </p>
          )}
        </div>
      </div>
      {place.image && (
        <img
          hidden={isFolded}
          className="place__image"
          src={place.image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
    </li>
  )
}

type RouteKind = 'drive' | 'flight'

/** The drives and flights of some itinerary days, as map lines. */
function routesOf(days: ItineraryDay[]): DayRoutes {
  return {
    drive: days.flatMap((d) => (d.drive ? [d.drive.path] : [])),
    flight: days.flatMap((d) => (d.flights ?? []).map((f) => f.path)),
  }
}

const LEG_KINDS: LegKind[] = ['flight', 'drive', 'hike']
const LEG_LABELS: Record<LegKind, string> = { flight: 'Flight', drive: 'Drive', hike: 'Hike' }

/** Where a day's leg starts and ends; its flights count as one leg, first take-off to last landing. */
function endsOf(day: ItineraryDay, kind: LegKind): [[number, number], [number, number]] | undefined {
  const paths = kind === 'flight' ? (day.flights ?? []).map((f) => f.path) : day[kind] ? [day[kind].path] : []
  const start = paths[0]?.[0]
  const end = paths.at(-1)?.at(-1)
  return start && end ? [start, end] : undefined
}

/**
 * A day's flights, drive and hike in the order they happened: each leg starts where the one before
 * it ended (within about 2 km). Legs that don't join keep the order flights, drive, hike.
 */
function legsOf(day: ItineraryDay): LegKind[] {
  const kinds = LEG_KINDS.filter((k) => endsOf(day, k))
  const near = (a?: [number, number], b?: [number, number]) =>
    Boolean(a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.02)
  const joins = (order: LegKind[]) =>
    order.slice(1).filter((k, i) => near(endsOf(day, order[i])?.[1], endsOf(day, k)?.[0])).length
  const orders = (ks: LegKind[]): LegKind[][] =>
    ks.length <= 1 ? [ks] : ks.flatMap((k) => orders(ks.filter((x) => x !== k)).map((rest) => [k, ...rest]))
  // The first order with the most joins; the default order comes first, so it wins ties
  return orders(kinds).reduce((best, o) => (joins(o) > joins(best) ? o : best), kinds)
}

/** A drive's time: "25 min", "3 h", "5.5 h" (to the half hour from an hour up). */
function formatDriveTime(minutes: number) {
  if (minutes < 60) return `${minutes} min`
  return `${(Math.round((minutes / 60) * 2) / 2).toLocaleString('en-US')} h`
}

/** One line for a folded hike: "5.5 km · Moderate". */
function hikeSummary(hike: HikeDetails) {
  return [
    hike.distanceKm !== undefined && `${hike.distanceKm.toLocaleString('en-US')} km`,
    hike.difficulty && hike.difficulty[0].toUpperCase() + hike.difficulty.slice(1),
  ]
    .filter(Boolean)
    .join(' · ')
}

const ROUTE_TYPES: Record<NonNullable<HikeDetails['routeType']>, string> = {
  'out-and-back': 'Out & back',
  loop: 'Loop',
  'point-to-point': 'Point to point',
}

/** Getting around: a road trip's driving added up (over the days with a drive), and its flights, each with a button to show them all on the map. */
function DriveTotalsCard({
  days,
  routeShown,
  onToggleRoute,
}: {
  days: ItineraryDay[]
  /** Which of the card's routes is on the map, if either */
  routeShown: RouteKind | null
  onToggleRoute: (kind: RouteKind) => void
}) {
  const drives = days.flatMap((d) => (d.drive ? [d.drive] : []))
  if (!drives.length) return null
  const flights = days.flatMap((d) => d.flights ?? [])
  const sum = (legs: { km: number; minutes: number }[]) => ({
    km: legs.reduce((total, l) => total + l.km, 0),
    minutes: legs.reduce((total, l) => total + l.minutes, 0),
  })
  const driving = sum(drives)
  const flying = sum(flights)
  const groups: { kind: RouteKind; title: string; stats: [string, string][] }[] = [
    {
      kind: 'drive',
      title: 'Driving',
      stats: [
        ['Total distance', `${driving.km.toLocaleString('en-US')} km`],
        ['Total time', `about ${formatDriveTime(driving.minutes)}`],
        ['Driving days', `${drives.length} of ${days.length}`],
      ],
    },
    ...(flights.length
      ? [
          {
            kind: 'flight' as const,
            title: 'Flights',
            stats: [
              ['Total distance', `${flying.km.toLocaleString('en-US')} km`],
              ['Total time', `about ${formatDriveTime(flying.minutes)}`],
              ['Flights', `${flights.length}`],
            ] as [string, string][],
          },
        ]
      : []),
  ]
  return (
    <section className="trail-totals trail-totals--above" aria-label="Getting around">
      <h3 className="trail-totals__title">Getting around</h3>
      {groups.map((g) => (
        <div key={g.kind} className="trail-totals__group">
          <header className="trail-totals__header">
            <h4 className="trail-totals__subtitle">
              <LegIcon
                kind={g.kind}
                className={`itinerary-day__drive-icon itinerary-day__drive-icon--${g.kind}`}
              />
              {g.title}
            </h4>
            <button
              type="button"
              className="button button--ghost button--small"
              aria-pressed={routeShown === g.kind}
              onClick={() => onToggleRoute(g.kind)}
            >
              {routeShown === g.kind ? 'Hide' : 'Show on map'}
            </button>
          </header>
          <dl className="hike-stats">
            {g.stats.map(([label, value]) => (
              <div key={label} className="hike-stats__item">
                <dt className="hike-stats__label">{label}</dt>
                <dd className="hike-stats__value">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <p className="trail-totals__note">
        {flights.length
          ? 'Driving time without stops; flight times as scheduled.'
          : 'Driving time without stops.'}
      </p>
    </section>
  )
}

/** The tab's trails added up: distance, elevation gain and time, noting any left out. */
function TrailTotalsCard({ trails, noun }: { trails: HikeDetails[]; noun: string }) {
  const t = trailTotals(trails)
  const num = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 })
  const stats = [
    t.withDistance > 0 && ['Total distance', `${num(t.distanceKm)} km`, t.withDistance, 'distance'],
    t.withGain > 0 && ['Total elevation gain', `+${num(t.elevationGainM)} m`, t.withGain, 'elevation gain'],
    t.time && ['Total time', t.time, t.withTime, 'time'],
  ].filter((s): s is [string, string, number, string] => Boolean(s))
  const partial = stats.filter(([, , n]) => n < t.count)
  return (
    <section className="trail-totals" aria-label={`All ${noun}`}>
      <h3 className="trail-totals__title">
        All {t.count} {noun}
      </h3>
      <dl className="hike-stats">
        {stats.map(([label, value]) => (
          <div key={label} className="hike-stats__item">
            <dt className="hike-stats__label">{label}</dt>
            <dd className="hike-stats__value">{value}</dd>
          </div>
        ))}
      </dl>
      {partial.length > 0 && (
        <p className="trail-totals__note">
          {partial
            .map(
              ([, , n, what]) => `${what[0].toUpperCase()}${what.slice(1)} from ${n} of ${t.count} ${noun}`,
            )
            .join('; ')}
          .
        </p>
      )}
    </section>
  )
}

/** A hike's numbers as a row of small stats: distance, climb, high point, time, difficulty, start. */
function HikeStats({ hike }: { hike: HikeDetails }) {
  const num = (n: number) => n.toLocaleString('en-US')
  const stats = [
    hike.distanceKm !== undefined && ['Distance', `${num(hike.distanceKm)} km`],
    hike.elevationGainM !== undefined && ['Elevation gain', `+${num(hike.elevationGainM)} m`],
    hike.highestPointM !== undefined && ['Highest', `${num(hike.highestPointM)} m`],
    hike.duration && ['Time', hike.duration],
    hike.difficulty && ['Difficulty', hike.difficulty[0].toUpperCase() + hike.difficulty.slice(1)],
    hike.routeType && ['Route', ROUTE_TYPES[hike.routeType]],
    hike.start && ['Start', hike.start],
  ].filter((s): s is [string, string] => Boolean(s))
  if (!stats.length) return null
  return (
    <dl className="hike-stats">
      {stats.map(([label, value]) => (
        <div key={label} className="hike-stats__item">
          <dt className="hike-stats__label">{label}</dt>
          <dd className="hike-stats__value">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
