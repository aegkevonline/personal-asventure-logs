import type { Trip } from '../../../types'

// TODO: placeholder dates (only the year 2025 is known); set the real start and end dates.
const trip: Trip = {
  id: '2025-kyrgyzstan',
  name: 'Kyrgyzstan 2025',
  country: 'Kyrgyzstan',
  place: 'Karakol',
  coordinates: [78.3969, 42.4917],
  startDate: '2025-01-01',
  endDate: '2025-01-01',
  status: 'in-progress',
  places: [
    {
      name: 'Karakol',
      category: 'area',
      coordinates: [78.3956, 42.4782],
      mapsUrl: 'https://www.google.com/maps/place/Karakol/data=!4m2!3m1!1s0x38865b91e1f04c0b:0xeb5bfe3900e7ecfa',
    },
    {
      name: 'Altyn-Arashan',
      area: 'Karakol',
      coordinates: [78.6067, 42.3816],
      mapsUrl: 'https://www.google.com/maps/place/Altyn-Arashan/data=!4m2!3m1!1s0x38864b7ff6492d79:0x173f0efe7295042',
    },
    {
      name: 'Holy Trinity Cathedral',
      area: 'Karakol',
      coordinates: [78.3947, 42.4891],
      mapsUrl: 'https://www.google.com/maps/place/Holy+Trinity+Cathedral/data=!4m2!3m1!1s0x38865bf29707593b:0x5a2556dd34559c7b',
    },
    {
      name: 'Dungan Mosque',
      area: 'Karakol',
      coordinates: [78.3907, 42.4974],
      mapsUrl: 'https://www.google.com/maps/place/Dungan+Mosque/data=!4m2!3m1!1s0x38865bfa05f792b3:0x222bd10727b17cc0',
    },
    {
      name: 'Karakol Big Bazaar',
      area: 'Karakol',
      coordinates: [78.3844, 42.4924],
      mapsUrl: 'https://www.google.com/maps/place/Karakol+Big+Bazaar/data=!4m2!3m1!1s0x38865b04630756d7:0x7524b45a793c5522',
    },
    {
      name: 'Seven Bulls Rock',
      area: 'Karakol',
      coordinates: [78.2315, 42.3378],
      mapsUrl: 'https://www.google.com/maps/place/Seven+Bulls+Rock/data=!4m2!3m1!1s0x3886697d82554ef9:0xfbdaf76107d1a610',
    },
    {
      name: 'Fairytale canyon',
      coordinates: [77.3519, 42.1547],
      mapsUrl: 'https://www.google.com/maps/place/Fairytale+canyon/data=!4m2!3m1!1s0x3885980c503f6a29:0xf269c7291e5d8f4a',
    },
    {
      name: 'Barskoon Waterfall',
      coordinates: [77.6076, 42.01],
      mapsUrl: 'https://www.google.com/maps/place/Barskoon+Waterfall/data=!4m2!3m1!1s0x3885f2f61d1c94cf:0x6cc7d76857687b74',
    },
    {
      name: 'Issyk Kul',
      coordinates: [77.2865, 42.3883],
      mapsUrl: 'https://www.google.com/maps/place/Issyk+Kul/data=!4m2!3m1!1s0x3885ab108e4effa9:0x7621f668ba6d1c83',
    },
    {
      name: 'Song-Kul',
      coordinates: [75.1312, 41.8339],
      mapsUrl: 'https://www.google.com/maps/place/Song-Kul/data=!4m2!3m1!1s0x389a176a9911ddb3:0x317f9b05fc2574a1',
    },
    {
      name: 'Bishkek',
      category: 'area',
      coordinates: [74.5698, 42.8746],
      mapsUrl: 'https://www.google.com/maps/place/Bishkek/data=!4m2!3m1!1s0x389eb7dc91b3c881:0x492ebaf57cdee27d',
    },
    {
      name: 'Burana Tower',
      coordinates: [75.2502, 42.7463],
      mapsUrl: 'https://www.google.com/maps/place/Burana+Tower/data=!4m2!3m1!1s0x389bf3fd4de734ad:0x3fd30e77c732683e',
    },
  ],
}

export default trip
