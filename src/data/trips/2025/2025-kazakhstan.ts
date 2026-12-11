import type { Trip } from '../../../types'

// TODO: placeholder dates (only the year 2025 is known); set the real start and end dates.
const trip: Trip = {
  id: '2025-kazakhstan',
  name: 'Kazakhstan 2025',
  country: 'Kazakhstan',
  place: 'Almaty',
  coordinates: [76.9457, 43.2364],
  startDate: '2025-01-01',
  endDate: '2025-01-01',
  status: 'in-progress',
  places: [
    {
      name: 'Charyn Canyon National Park',
      coordinates: [79.0791, 43.3513],
      mapsUrl: 'https://www.google.com/maps/place/Charyn+Canyon+National+Park/data=!4m2!3m1!1s0x3880b686240d87b5:0x85b1a465e609efa0',
    },
    {
      name: 'Black Canyon',
      coordinates: [79.0791, 43.3513],
      mapsUrl: 'https://www.google.com/maps/place/Black+Canyon/data=!4m2!3m1!1s0x3880cd0672a58051:0xae6211fb05cd36c1',
    },
    {
      name: 'Lower Kolsai Lake',
      area: 'Saty',
      coordinates: [78.3238, 42.9838],
      mapsUrl: 'https://www.google.com/maps/place/Lower+Kolsai+Lake/data=!4m2!3m1!1s0x3886c70014a369b7:0xa4d3846e821fcb22',
    },
    {
      name: 'Saty',
      category: 'area',
      coordinates: [78.4098, 43.0699],
      mapsUrl: 'https://www.google.com/maps/place/Saty/data=!4m2!3m1!1s0x3886cf14c37d1107:0xac4359b3cdcb88b4',
    },
    {
      name: 'Kaindy Lake',
      area: 'Saty',
      coordinates: [78.4674, 42.9841],
      mapsUrl: 'https://www.google.com/maps/place/Kaindy+Lake/data=!4m2!3m1!1s0x3886c4af0834886f:0x37afa3ed0c2d2bbe',
    },
    {
      name: '28 Panfilov Guardsmen Park',
      area: 'Almaty',
      coordinates: [76.9541, 43.2588],
      mapsUrl: 'https://www.google.com/maps/place/28+Panfilov+Guardsmen+Park/data=!4m2!3m1!1s0x38836ef96c5aaaaf:0xa133af7055d7dcd1',
    },
    {
      name: 'Ascension Cathedral',
      area: 'Almaty',
      coordinates: [76.9529, 43.2587],
      mapsUrl: 'https://www.google.com/maps/place/Ascension+Cathedral/data=!4m2!3m1!1s0x38836e8e26a52079:0x8f2f4d08abca583a',
    },
    {
      name: 'Green Bazaar',
      area: 'Almaty',
      coordinates: [76.9548, 43.2642],
      mapsUrl: 'https://www.google.com/maps/place/Green+Bazaar/data=!4m2!3m1!1s0x38836e85167f3405:0x5e34b76efaa5bb8c',
    },
    {
      name: 'Kok Tobe',
      area: 'Almaty',
      coordinates: [76.9051, 43.1298],
      mapsUrl: 'https://www.google.com/maps/place/Kok+Tobe/data=!4m2!3m1!1s0x38836ef98cc00353:0x25860e16ad693c2f',
    },
    {
      name: 'Almaty',
      category: 'area',
      coordinates: [76.8829, 43.238],
      mapsUrl: 'https://www.google.com/maps/place/Almaty/data=!4m2!3m1!1s0x38836e7d16c5cbab:0x3d44668fad986d76',
    },
    {
      name: 'Central State Museum of the Republic of Kazakhstan',
      area: 'Almaty',
      coordinates: [76.9507, 43.2359],
      mapsUrl: 'https://www.google.com/maps/place/Central+State+Museum+of+the+Republic+of+Kazakhstan/data=!4m2!3m1!1s0x38836ee31c97e51f:0xfecb868752f516a9',
    },
  ],
}

export default trip
