import type { ReactNode } from 'react'
import { formatPeriod, tripDays } from '../lib/trips'
import type { Trip } from '../types'
import { Flag } from './Flag'
import { StatusBadge } from './StatusBadge'
import { TripFeatures } from './TripFeatures'

interface Props {
  trip: Trip
  actions?: ReactNode
}

export function TripDetails({ trip, actions }: Props) {
  const days = tripDays(trip.startDate, trip.endDate)
  return (
    <article className="trip-details">
      <div className="status-line status-line--spread">
        <p className="eyebrow">{trip.country}</p>
        <StatusBadge status={trip.status} />
      </div>
      <h2 className="trip-details__title">
        <Flag country={trip.country} />
        {trip.name}
      </h2>
      <dl className="trip-details__facts">
        <div>
          <dt className="trip-details__fact-label">Period</dt>
          <dd className="trip-details__fact-value">
            <time dateTime={trip.startDate}>{formatPeriod(trip.startDate, trip.endDate)}</time>
          </dd>
        </div>
        <div>
          <dt className="trip-details__fact-label">Length</dt>
          <dd className="trip-details__fact-value">
            {days} {days === 1 ? 'day' : 'days'}
          </dd>
        </div>
      </dl>
      {trip.summary && <p className="trip-details__summary">{trip.summary}</p>}
      <TripFeatures trip={trip} />
      {actions && <div className="trip-details__actions">{actions}</div>}
    </article>
  )
}
