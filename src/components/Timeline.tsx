import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { tripPath } from '../lib/countryPages'
import { formatPeriod, sortByDateDesc, startYear, tripDays } from '../lib/trips'
import type { Trip } from '../types'
import { FoldToggle } from './FoldToggle'
import { Flag } from './Flag'
import { TripFeatures } from './TripFeatures'
import { StatusBadge } from './StatusBadge'

interface Props {
  trips: Trip[]
  selectedId: string | null
  onShowOnMap: (id: string) => void
}

export function Timeline({ trips, selectedId, onShowOnMap }: Props) {
  const selectedRef = useRef<HTMLLIElement>(null)

  const byYear = useMemo(() => {
    const groups = new Map<number, Trip[]>()
    for (const trip of sortByDateDesc(trips)) {
      const year = startYear(trip)
      groups.set(year, [...(groups.get(year) ?? []), trip])
    }
    return [...groups]
  }, [trips])

  // Years the reader has folded away (all open to start with)
  const [collapsed, setCollapsed] = useState<ReadonlySet<number>>(() => new Set())
  const isFolded = (year: number) => collapsed.has(year)
  const toggleYear = (year: number) =>
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (!next.delete(year)) next.add(year)
      return next
    })
  const years = byYear.map(([year]) => year)
  const allFolded = years.every(isFolded)
  const allOpen = years.every((year) => !isFolded(year))

  // Coming from the map with a trip selected: bring it into view.
  useEffect(() => {
    selectedRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [])

  return (
    <div className="timeline">
      {years.length > 1 && (
        <div className="timeline__fold-actions">
          <button
            type="button"
            className="button button--ghost button--small"
            disabled={allOpen}
            onClick={() => setCollapsed(new Set())}
          >
            Expand all
          </button>
          <button
            type="button"
            className="button button--ghost button--small"
            disabled={allFolded}
            onClick={() => setCollapsed(new Set(years))}
          >
            Collapse all
          </button>
        </div>
      )}
      {byYear.map(([year, yearTrips]) => {
        const folded = isFolded(year)
        const listId = `year-${year}-trips`
        return (
          <section
            key={year}
            className={folded ? 'timeline__year timeline__year--folded' : 'timeline__year'}
            aria-labelledby={`year-${year}`}
          >
            {/* The whole heading toggles on click; the chevron is the keyboard and screen-reader control */}
            <h2
              id={`year-${year}`}
              className="timeline__year-label"
              onClick={(e) => {
                if (!(e.target as Element).closest('button')) toggleYear(year)
              }}
            >
              {year}
              <span className="timeline__year-count">
                {yearTrips.length} {yearTrips.length === 1 ? 'trip' : 'trips'}
              </span>
              <FoldToggle
                className="timeline__year-toggle"
                folded={folded}
                controls={listId}
                label={String(year)}
                onToggle={() => toggleYear(year)}
              />
            </h2>
            <ol id={listId} className="timeline__list" hidden={folded}>
              {yearTrips.map((trip) => {
                const active = trip.id === selectedId
                const days = tripDays(trip.startDate, trip.endDate)
                return (
                  <li
                    key={trip.id}
                    ref={active ? selectedRef : undefined}
                    className={active ? 'timeline__item timeline__item--active' : 'timeline__item'}
                  >
                    <span className="timeline__dot" aria-hidden="true" />
                    <article className="timeline__card">
                      <div className="status-line status-line--spread">
                        <time dateTime={trip.startDate} className="timeline__period">
                          {formatPeriod(trip.startDate, trip.endDate)}
                        </time>
                        <StatusBadge status={trip.status} />
                      </div>
                      <h3 className="timeline__title">
                        <Link className="timeline__title-link" to={tripPath(trip)}>
                          <Flag country={trip.country} />
                          {trip.name}
                        </Link>
                      </h3>
                      <p className="timeline__place">{trip.country}</p>
                      {trip.summary && <p className="timeline__summary">{trip.summary}</p>}
                      <TripFeatures trip={trip} />
                      <footer className="timeline__footer">
                        <span className="timeline__days">
                          {days} {days === 1 ? 'day' : 'days'}
                        </span>
                        <span className="timeline__actions">
                          <button
                            type="button"
                            className="button button--ghost"
                            onClick={() => onShowOnMap(trip.id)}
                          >
                            Show on map
                          </button>
                          <Link className="button" to={tripPath(trip)}>
                            Details →
                          </Link>
                        </span>
                      </footer>
                    </article>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
