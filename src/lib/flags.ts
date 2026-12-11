/** ISO 3166-1 alpha-2 codes for the countries trips go to, keyed by the trip's `country` name. */
const CODES: Record<string, string> = {
  Canada: 'CA',
  China: 'CN',
  'Hong Kong': 'HK',
  Iceland: 'IS',
  Indonesia: 'ID',
  Japan: 'JP',
  Kazakhstan: 'KZ',
  Kyrgyzstan: 'KG',
  Laos: 'LA',
  Nepal: 'NP',
  'New Zealand': 'NZ',
  Norway: 'NO',
  Pakistan: 'PK',
  'South Korea': 'KR',
  Switzerland: 'CH',
  Taiwan: 'TW',
  Thailand: 'TH',
  'United Kingdom': 'GB',
  'United States': 'US',
  Vietnam: 'VN',
}

/** The country's flag emoji (built from its two-letter code), or '' for a country not listed above. */
export function flagOf(country: string): string {
  const code = CODES[country]
  if (!code) return ''
  return String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
}
