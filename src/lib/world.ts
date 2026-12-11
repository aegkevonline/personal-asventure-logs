import type { Trip } from '../types'

export type Continent =
  | 'Africa'
  | 'Antarctica'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'Oceania'
  | 'South America'

/**
 * The 193 UN member states plus the two observer states (Vatican City, Palestine),
 * grouped by continent, with the United Kingdom counted as its four nations (England,
 * Scotland, Wales, Northern Ireland), plus Hong Kong and Taiwan.
 * Transcontinental countries sit where they're most often counted:
 * Russia in Europe; Turkey, Georgia, Armenia, Azerbaijan and Kazakhstan in Asia.
 * Antarctica has no countries, but still counts as a continent: log a trip there with
 * country "Antarctica".
 */
const COUNTRIES_BY_CONTINENT: Record<Continent, string[]> = {
  Africa: [
    'Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cabo Verde',
    'Cameroon', 'Central African Republic', 'Chad', 'Comoros',
    'Democratic Republic of the Congo', 'Republic of the Congo', "Côte d'Ivoire", 'Djibouti',
    'Egypt', 'Equatorial Guinea', 'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia',
    'Ghana', 'Guinea', 'Guinea-Bissau', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Madagascar',
    'Malawi', 'Mali', 'Mauritania', 'Mauritius', 'Morocco', 'Mozambique', 'Namibia', 'Niger',
    'Nigeria', 'Rwanda', 'São Tomé and Príncipe', 'Senegal', 'Seychelles', 'Sierra Leone',
    'Somalia', 'South Africa', 'South Sudan', 'Sudan', 'Tanzania', 'Togo', 'Tunisia',
    'Uganda', 'Zambia', 'Zimbabwe',
  ],
  Antarctica: [],
  Asia: [
    'Afghanistan', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Bhutan', 'Brunei',
    'Cambodia', 'China', 'Georgia', 'Hong Kong', 'India', 'Indonesia', 'Iran', 'Iraq', 'Israel', 'Japan',
    'Jordan', 'Kazakhstan', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Lebanon', 'Malaysia',
    'Maldives', 'Mongolia', 'Myanmar', 'Nepal', 'North Korea', 'Oman', 'Pakistan',
    'Palestine', 'Philippines', 'Qatar', 'Saudi Arabia', 'Singapore', 'South Korea',
    'Sri Lanka', 'Syria', 'Taiwan', 'Tajikistan', 'Thailand', 'Timor-Leste', 'Turkey', 'Turkmenistan',
    'United Arab Emirates', 'Uzbekistan', 'Vietnam', 'Yemen',
  ],
  Europe: [
    'Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina',
    'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France',
    'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland', 'Italy', 'Latvia', 'Liechtenstein',
    'Lithuania', 'Luxembourg', 'Malta', 'Moldova', 'Monaco', 'Montenegro', 'Netherlands',
    'North Macedonia', 'Norway', 'Poland', 'Portugal', 'Romania', 'Russia', 'San Marino',
    'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine',
    'Vatican City',
    // The United Kingdom, as its four nations
    'England', 'Northern Ireland', 'Scotland', 'Wales',
  ],
  'North America': [
    'Antigua and Barbuda', 'Bahamas', 'Barbados', 'Belize', 'Canada', 'Costa Rica', 'Cuba',
    'Dominica', 'Dominican Republic', 'El Salvador', 'Grenada', 'Guatemala', 'Haiti',
    'Honduras', 'Jamaica', 'Mexico', 'Nicaragua', 'Panama', 'Saint Kitts and Nevis',
    'Saint Lucia', 'Saint Vincent and the Grenadines', 'Trinidad and Tobago', 'United States',
  ],
  Oceania: [
    'Australia', 'Fiji', 'Kiribati', 'Marshall Islands', 'Micronesia', 'Nauru',
    'New Zealand', 'Palau', 'Papua New Guinea', 'Samoa', 'Solomon Islands', 'Tonga',
    'Tuvalu', 'Vanuatu',
  ],
  'South America': [
    'Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador', 'Guyana', 'Paraguay',
    'Peru', 'Suriname', 'Uruguay', 'Venezuela',
  ],
}

/** Other spellings people commonly write, mapped to the names above. */
const ALIASES: Record<string, string> = {
  'usa': 'United States',
  'us': 'United States',
  'united states of america': 'United States',
  'america': 'United States',
  'n. ireland': 'Northern Ireland',
  'czech republic': 'Czechia',
  'ivory coast': "Côte d'Ivoire",
  'cape verde': 'Cabo Verde',
  'swaziland': 'Eswatini',
  'burma': 'Myanmar',
  'east timor': 'Timor-Leste',
  'holy see': 'Vatican City',
  'vatican': 'Vatican City',
  'macedonia': 'North Macedonia',
  'turkiye': 'Turkey',
  'drc': 'Democratic Republic of the Congo',
  'dr congo': 'Democratic Republic of the Congo',
  'congo-kinshasa': 'Democratic Republic of the Congo',
  'congo': 'Republic of the Congo',
  'congo-brazzaville': 'Republic of the Congo',
  'korea': 'South Korea',
  'republic of korea': 'South Korea',
  'russian federation': 'Russia',
  'viet nam': 'Vietnam',
  'uae': 'United Arab Emirates',
  'lao pdr': 'Laos',
  'federated states of micronesia': 'Micronesia',
  'brunei darussalam': 'Brunei',
  'holland': 'Netherlands',
  'state of palestine': 'Palestine',
}

/** Lower-case, strip accents and a leading "the", so "The Bahamas" matches "Bahamas". */
function normalize(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/^the\s+/, '')
    .trim()
}

export const CONTINENTS = Object.keys(COUNTRIES_BY_CONTINENT) as Continent[]

export const TOTAL_COUNTRIES = CONTINENTS.reduce(
  (sum, c) => sum + COUNTRIES_BY_CONTINENT[c].length,
  0,
)

const lookup = new Map<string, { country: string; continent: Continent }>()
for (const continent of CONTINENTS) {
  for (const country of COUNTRIES_BY_CONTINENT[continent]) {
    lookup.set(normalize(country), { country, continent })
  }
}
for (const [alias, country] of Object.entries(ALIASES)) {
  lookup.set(normalize(alias), lookup.get(normalize(country))!)
}

/** Every country a trip covered: its `countries` list if it has one, else just `country`. */
export function tripCountries(trip: Trip): string[] {
  return trip.countries?.length ? trip.countries : [trip.country]
}

/** The canonical country and its continent, or null if the name isn't recognised. */
export function resolveCountry(name: string): { country: string; continent: Continent } | null {
  return lookup.get(normalize(name)) ?? null
}

export interface ContinentProgress {
  continent: Continent
  /** Countries on this continent visited on at least one trip, alphabetical */
  visited: string[]
  /** Number of countries on the continent (0 for Antarctica) */
  total: number
  /** At least one trip landed here */
  reached: boolean
}

export interface WorldProgress {
  countriesVisited: number
  countriesTotal: number
  continentsReached: number
  continentsTotal: number
  continents: ContinentProgress[]
  /** Trip country names that couldn't be matched to the list above */
  unknown: string[]
}

export function worldProgress(trips: Trip[]): WorldProgress {
  const visited = new Map<Continent, Set<string>>(CONTINENTS.map((c) => [c, new Set()]))
  const reached = new Set<Continent>()
  const unknown = new Set<string>()

  for (const name of trips.flatMap(tripCountries)) {
    if (normalize(name) === 'antarctica') {
      reached.add('Antarctica')
      continue
    }
    const match = resolveCountry(name)
    if (!match) {
      unknown.add(name)
      continue
    }
    visited.get(match.continent)!.add(match.country)
    reached.add(match.continent)
  }

  const continents = CONTINENTS.map((continent) => ({
    continent,
    visited: [...visited.get(continent)!].sort((a, b) => a.localeCompare(b)),
    total: COUNTRIES_BY_CONTINENT[continent].length,
    reached: reached.has(continent),
  }))

  return {
    countriesVisited: continents.reduce((sum, c) => sum + c.visited.length, 0),
    countriesTotal: TOTAL_COUNTRIES,
    continentsReached: reached.size,
    continentsTotal: CONTINENTS.length,
    continents,
    unknown: [...unknown],
  }
}

/** "3.6%", or "<1%" for small non-zero shares */
export function formatPercent(part: number, whole: number): string {
  if (!whole || !part) return '0%'
  const pct = (part / whole) * 100
  if (pct < 1) return '<1%'
  return `${pct < 10 ? pct.toFixed(1) : Math.round(pct)}%`
}
