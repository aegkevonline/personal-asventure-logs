interface FoldToggleProps {
  folded: boolean
  /** Id of the element it shows and hides */
  controls: string
  /** What it folds, for screen readers: "Collapse <label>" */
  label: string
  onToggle: () => void
  className?: string
}

/** The chevron button that folds a section away: an area card, a hike, a timeline year. */
export function FoldToggle({ folded, controls, label, onToggle, className }: FoldToggleProps) {
  return (
    <button
      type="button"
      className={className ? `fold-toggle ${className}` : 'fold-toggle'}
      aria-expanded={!folded}
      aria-controls={controls}
      aria-label={`${folded ? 'Expand' : 'Collapse'} ${label}`}
      onClick={onToggle}
    >
      <svg className="fold-toggle__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path
          d="M4 6l4 4 4-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
