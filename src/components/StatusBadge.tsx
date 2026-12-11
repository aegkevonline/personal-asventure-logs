import type { TripStatus } from '../types'

/** "✓ Completed" pill for a finished trip log; nothing while it's still in progress. */
export function StatusBadge({ status }: { status: TripStatus }) {
  if (status !== 'completed') return null
  return (
    <span className="status-badge status-badge--completed">
      <svg className="status-badge__icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
        <path
          d="M3.5 8.5l3 3 6-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Completed
    </span>
  )
}
