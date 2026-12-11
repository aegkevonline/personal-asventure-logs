/** How complete the trip's log is */
export type TripStatus = 'in-progress' | 'completed'

export interface Trip {
  id: string
  /** Trip name, e.g. "Autumn in Kyoto" */
  name: string
  /** Country name. Visited countries are highlighted on the map. */
  country: string
  /**
   * Every country the trip covered, when that's more than `country` alone. The UK counts as
   * its four nations, so a UK trip lists them, e.g. ['England', 'Scotland', 'Wales'].
   */
  countries?: string[]
  /**
   * City, region or landmark (e.g. "Kowloon"). Not shown, since labels give just the country, but
   * found by the trip search. Leave it out for a trip through several places.
   */
  place?: string
  /** [longitude, latitude] of the trip's pin on the world map: its place, or roughly where it went */
  coordinates: [number, number]
  /** First day of the trip, YYYY-MM-DD */
  startDate: string
  /** Last day of the trip, YYYY-MM-DD */
  endDate: string
  /** Whether the trip's log is still being filled in or finished */
  status: TripStatus
  /** Optional short write-up shown in the trip details */
  summary?: string
  /** Day-by-day plan, shown on the trip's detail page. Days don't have to cover every date. */
  itinerary?: ItineraryDay[]
  /** Places visited on the trip, shown on the trip's detail page */
  places?: Place[]
}

export interface ItineraryDay {
  /** YYYY-MM-DD */
  date: string
  /** Headline for the day, e.g. "Passu Glacier and Borith Lake" */
  title: string
  description?: string
  /** Where you stayed that night */
  stay?: string
  /** Places visited that day: names exactly as in the trip's `places` list */
  places?: string[]
  /** On a road trip: the day's drive, drawn on the map when the day is shown */
  drive?: DayDrive
  /** The day's hiking on a road trip (the trail itself is drawn by its hike place), listed beside the drive */
  hike?: DayDrive
  /** The day's flights (to or from home, in the order flown), each drawn as a raspberry arc */
  flights?: DayFlight[]
}

/** A flight: an arc between the airports. */
export interface DayFlight extends DayDrive {
  /** Flight number, e.g. "TG349", if known */
  code?: string
  /** Where it flew from and to: city names */
  from: string
  to: string
}

/** A day's drive along the roads (or hike along the trails), from the night before's stay through the day's stops. */
export interface DayDrive {
  /** Distance driven, in kilometres */
  km: number
  /** Rough driving (or hiking) time, in minutes, without stops */
  minutes: number
  /** The route, as [longitude, latitude] points */
  path: [number, number][]
}

export type PlaceCategory = 'area' | 'place' | 'hike' | 'bike' | 'restaurant' | 'accommodation'

export interface Place {
  name: string
  /** What kind of place it is. Leave out for an ordinary place (sight, nature, town…). */
  category?: PlaceCategory
  /**
   * The area the place is in: a city, town, district or region. Places are listed under their
   * area; when the trip has a place with category 'area' and this exact name, that's the
   * area's heading.
   */
  area?: string
  /** [longitude, latitude]. Places with coordinates are numbered on the map. */
  coordinates?: [number, number]
  /** Short description, e.g. a Wikipedia summary */
  description?: string
  /** Photo URL */
  image?: string
  /** Wikipedia article URL */
  wikipedia?: string
  /** Google Maps URL */
  mapsUrl?: string
  /** Your own notes about the place */
  notes?: string
  /** For a hike or bike ride (category 'hike' or 'bike'): the route's numbers, on the Hiking or Biking tab */
  hike?: HikeDetails
}

/** A hike's route. Every field is optional: give what you know. */
export interface HikeDetails {
  /** Round-trip distance in kilometres */
  distanceKm?: number
  /** Total climb in metres */
  elevationGainM?: number
  /** Highest point reached, in metres above sea level */
  highestPointM?: number
  /** Rough time for the whole hike, e.g. "3–4 h" */
  duration?: string
  difficulty?: 'easy' | 'moderate' | 'hard'
  routeType?: 'out-and-back' | 'loop' | 'point-to-point'
  /** Where the walk starts */
  start?: string
  /** The trail's AllTrails page, linked beside Google Maps */
  alltrails?: string
  /** The trail itself, one way from the start (drawn on the map, and as an elevation profile) */
  track?: TrackPoint[]
}

/** A point on a trail: longitude, latitude and, if known, elevation in metres. */
export type TrackPoint = [longitude: number, latitude: number, elevation?: number]
