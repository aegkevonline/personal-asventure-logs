import { flagOf } from '../lib/flags'

/** The country's flag, in front of a trip name. Decorative: the country is named nearby. */
export function Flag({ country }: { country: string }) {
  const flag = flagOf(country)
  if (!flag) return null
  return (
    <span className="flag" aria-hidden="true">
      {flag}
    </span>
  )
}
