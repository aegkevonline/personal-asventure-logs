import { lazy, Suspense, useMemo, useRef, type KeyboardEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { Timeline } from '../components/Timeline'
import { WorldProgress } from '../components/WorldProgress'
import { trips } from '../data/trips'
import { tripDays, tripMatches } from '../lib/trips'
import { worldProgress } from '../lib/world'

// The map library is large, so load it separately from the rest of the page.
const WorldMap = lazy(() => import('../components/WorldMap').then((m) => ({ default: m.WorldMap })))

export type HomeView = 'map' | 'timeline'

const TABS: { id: HomeView; label: string; path: string }[] = [
  { id: 'map', label: 'World map', path: '/' },
  { id: 'timeline', label: 'Timeline', path: '/timeline' },
]

const progress = worldProgress(trips)
const dayCount = trips.reduce((sum, t) => sum + tripDays(t.startDate, t.endDate), 0)

export function HomePage({ view }: { view: HomeView }) {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const tabRefs = useRef<Record<HomeView, HTMLButtonElement | null>>({ map: null, timeline: null })

  // The selected trip (?trip=…) and the search (?q=…) live in the URL, so they survive the
  // back button; the search also carries across the World map / Timeline tabs.
  const selectedId = params.get('trip')
  const query = params.get('q') ?? ''
  const updateParams = (changes: Record<string, string | null>) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value)
          else next.delete(key)
        }
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  const setSelectedId = (id: string | null) => updateParams({ trip: id })

  // Switching views keeps the search but not the selected trip.
  const goToTab = (tab: HomeView) => {
    const path = TABS.find((t) => t.id === tab)!.path
    const next = new URLSearchParams(params)
    next.delete('trip')
    navigate({ pathname: path, search: next.toString() })
  }

  // Trip search: filters the map's trip list (fading the other pins) and the timeline.
  const searching = query.trim() !== ''
  const matches = useMemo(() => trips.filter((t) => tripMatches(t, query)), [query])
  const matchIds = useMemo(() => (searching ? new Set(matches.map((t) => t.id)) : null), [searching, matches])
  // A selected trip hides the map's trip list, so searching drops the selection.
  const search = (value: string) => updateParams({ q: value, trip: null })

  const showOnMap = (id: string) => {
    const next = new URLSearchParams(params)
    next.set('trip', id)
    navigate({ pathname: '/', search: `?${next}` })
  }

  // Left/right arrows move between tabs (WAI-ARIA tabs pattern).
  const onTabKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    const index = TABS.findIndex((t) => t.id === view)
    const step = e.key === 'ArrowRight' ? 1 : -1
    const next = TABS[(index + step + TABS.length) % TABS.length].id
    goToTab(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <>
      <header className="site-header">
        <div>
          <p className="eyebrow">Travel journal</p>
          <h1 className="site-header__title">Adventure Logs</h1>
        </div>
        <dl className="stats">
          <div className="stats__item">
            <dt className="stats__label">Trips</dt>
            <dd className="stats__value">{trips.length}</dd>
          </div>
          <div className="stats__item">
            <dt className="stats__label">Countries</dt>
            <dd className="stats__value">
              {progress.countriesVisited}
              <span className="stats__of"> / {progress.countriesTotal}</span>
            </dd>
          </div>
          <div className="stats__item">
            <dt className="stats__label">Continents</dt>
            <dd className="stats__value">
              {progress.continentsReached}
              <span className="stats__of"> / {progress.continentsTotal}</span>
            </dd>
          </div>
          <div className="stats__item">
            <dt className="stats__label">Days away</dt>
            <dd className="stats__value">{dayCount}</dd>
          </div>
        </dl>
      </header>

      <div className="home-toolbar">
        <div className="tabs" role="tablist" aria-label="View" onKeyDown={onTabKeyDown}>
          {TABS.map((t) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[t.id] = el
              }}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={view === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={view === t.id ? 0 : -1}
              className="tabs__tab"
              onClick={() => goToTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <label className="search-field">
          <svg className="search-field__icon" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            className="search-field__input"
            type="search"
            placeholder="Search trips, countries, places"
            aria-label="Search trips"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>

      <main id={`panel-${view}`} role="tabpanel" aria-labelledby={`tab-${view}`}>
        {view === 'map' ? (
          <Suspense fallback={<div className="map-loading">Loading map…</div>}>
            <WorldMap trips={trips} matchIds={matchIds} selectedId={selectedId} onSelect={setSelectedId} />
          </Suspense>
        ) : matches.length > 0 ? (
          <Timeline trips={matches} selectedId={selectedId} onShowOnMap={showOnMap} />
        ) : (
          <p className="empty-state">No trips match “{query.trim()}”.</p>
        )}
      </main>

      <WorldProgress progress={progress} />
    </>
  )
}
