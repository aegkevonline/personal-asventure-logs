import { formatPercent, type WorldProgress as Progress } from '../lib/world'

function Bar({ part, whole, label }: { part: number; whole: number; label: string }) {
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={whole}
      aria-valuenow={part}
      aria-valuetext={`${part} of ${whole}`}
    >
      <span className="progress-bar__fill" style={{ width: `${whole ? (part / whole) * 100 : 0}%` }} />
    </div>
  )
}

/** How much of the world has been visited: overall, then continent by continent. */
export function WorldProgress({ progress }: { progress: Progress }) {
  const { countriesVisited, countriesTotal, continentsReached, continentsTotal } = progress

  return (
    <section className="world-progress" aria-labelledby="world-progress-title">
      <div className="world-progress__head">
        <h2 id="world-progress-title" className="world-progress__title">
          World progress
        </h2>
        <div className="world-progress__totals">
          <div className="world-progress__total">
            <p className="world-progress__total-text">
              <strong className="world-progress__total-value">{countriesVisited}</strong> of {countriesTotal}{' '}
              countries · {formatPercent(countriesVisited, countriesTotal)}
            </p>
            <Bar part={countriesVisited} whole={countriesTotal} label="Countries visited" />
          </div>
          <div className="world-progress__total">
            <p className="world-progress__total-text">
              <strong className="world-progress__total-value">{continentsReached}</strong> of{' '}
              {continentsTotal} continents · {formatPercent(continentsReached, continentsTotal)}
            </p>
            <Bar part={continentsReached} whole={continentsTotal} label="Continents reached" />
          </div>
        </div>
      </div>

      <ul className="world-progress__continents">
        {progress.continents.map((c) => (
          <li key={c.continent} className={c.reached ? 'continent continent--reached' : 'continent'}>
            <div className="continent__head">
              <h3 className="continent__name">{c.continent}</h3>
              <span className="continent__count">
                {c.total ? (
                  <>
                    {c.visited.length} / {c.total}
                  </>
                ) : c.reached ? (
                  'Reached'
                ) : (
                  '—'
                )}
              </span>
            </div>
            {c.total > 0 && (
              <Bar part={c.visited.length} whole={c.total} label={`Countries visited in ${c.continent}`} />
            )}
            <p className="continent__countries">
              {c.visited.length ? c.visited.join(', ') : c.reached ? 'Landed' : 'Not yet'}
            </p>
          </li>
        ))}
      </ul>

      {progress.unknown.length > 0 && (
        <p className="hint">Not counted (unrecognised country name): {progress.unknown.join(', ')}</p>
      )}
    </section>
  )
}
