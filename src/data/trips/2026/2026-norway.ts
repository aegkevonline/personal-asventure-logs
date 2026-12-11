import type { Trip } from '../../../types'

// TODO: placeholder dates (only the year 2026 is known); set the real start and end dates.
const trip: Trip = {
  id: '2026-norway',
  name: 'Norway 2026',
  country: 'Norway',
  place: 'Oslo',
  coordinates: [10.739, 59.9133],
  startDate: '2026-01-01',
  endDate: '2026-01-01',
  status: 'in-progress',
  places: [
    {
      name: 'Hotel Verdandi Oslo',
      category: 'accommodation',
      area: 'Oslo',
      coordinates: [10.7361, 59.9125],
      mapsUrl: 'https://www.google.com/maps/place/Hotel+Verdandi+Oslo/data=!4m2!3m1!1s0x46416e877a0fffff:0xcdd1bcd99f015ee5',
    },
    {
      name: 'Oslo Opera House',
      area: 'Oslo',
      coordinates: [10.7531, 59.9075],
      mapsUrl: 'https://www.google.com/maps/place/Oslo+Opera+House/data=!4m2!3m1!1s0x46416e8ba321f715:0x1cb6a7c6a2a2d611',
    },
    {
      name: 'Munch',
      area: 'Oslo',
      coordinates: [10.7553, 59.9059],
      mapsUrl: 'https://www.google.com/maps/place/Munch/data=!4m2!3m1!1s0x46416e5bed844b27:0x653ef5922c5d121b',
    },
    {
      name: 'Hovedøya',
      area: 'Oslo',
      coordinates: [10.729, 59.8948],
      mapsUrl: 'https://www.google.com/maps/place/Hoved%C3%B8ya/data=!4m2!3m1!1s0x46416e99f181936b:0x6b797ba0c6e1e796',
    },
    {
      name: 'The Vigeland Park',
      area: 'Oslo',
      coordinates: [10.7009, 59.927],
      mapsUrl: 'https://www.google.com/maps/place/The+Vigeland+Park/data=!4m2!3m1!1s0x46416dcebaff5fb1:0x863f8a43655c796',
    },
  ],
}

export default trip
