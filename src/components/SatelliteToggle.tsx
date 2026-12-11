interface Props {
  on: boolean
  onToggle: () => void
}

/** Map control that swaps the drawn map for satellite imagery and back. */
export function SatelliteToggle({ on, onToggle }: Props) {
  return (
    <button
      type="button"
      className="map-controls__button"
      aria-label="Satellite"
      aria-pressed={on}
      title={on ? 'Back to the drawn map' : 'Satellite imagery'}
      onClick={onToggle}
    >
      <svg className="map-controls__icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <rect
          x="2.5"
          y="3.5"
          width="15"
          height="13"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M3 14.5l4.5-5 3.5 3.5 2-2 4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="13.5" cy="7.5" r="1.4" fill="currentColor" />
      </svg>
    </button>
  )
}
