import type { Trip } from '../../../types'
import namXayTrack from '../../tracks/nam-xay'

const trip: Trip = {
  id: '2022-laos',
  name: 'Northern Laos 2022',
  country: 'Laos',
  coordinates: [102.1359, 19.8887],
  startDate: '2022-07-12',
  endDate: '2022-07-17',
  status: 'completed',
  summary:
    'Luang Prabang, Vang Vieng and Vientiane: Kuang Si Waterfall, Nam Xay Viewpoint, the Blue Lagoon and Pha That Luang.',
  places: [
    {
      name: 'Y Not Laos Hostel',
      category: 'accommodation',
      area: 'Luang Prabang',
      coordinates: [102.1385, 19.8894],
      mapsUrl:
        'https://www.google.com/maps/place/Y+Not+Laos+Hostel/data=!4m2!3m1!1s0x312f2a6a82676883:0x182827ab22cc792a',
    },
    {
      name: 'Vangvieng Rock Backpacker Hostel',
      category: 'accommodation',
      area: 'Vang Vieng',
      coordinates: [102.4496, 18.9285],
      mapsUrl:
        'https://www.google.com/maps/place/Vangvieng+Rock+Backpacker+Hostel/data=!4m2!3m1!1s0x312592c882e991bf:0xc731b3413d9db061',
    },
    {
      name: 'Barn Laos Hostel',
      category: 'accommodation',
      area: 'Vientiane',
      coordinates: [102.6031, 17.9702],
      mapsUrl:
        'https://www.google.com/maps/place/Barn+Laos+Hostel/data=!4m2!3m1!1s0x3124699e5f29eb75:0x9eb444a0f5104a36',
    },
    {
      name: 'Nam Xay Viewpoint',
      area: 'Vang Vieng',
      coordinates: [102.387, 18.9236],
      mapsUrl:
        'https://www.google.com/maps/place/Nam+Xay+Viewpoint/data=!4m2!3m1!1s0x3125eda2df94820b:0xe64ae2d4c26c371c',
    },
    {
      name: 'Nam Xay Viewpoint Trail',
      category: 'hike',
      // Pinned at the trailhead, where the track starts
      coordinates: [102.3881, 18.922],
      description:
        'A short, steep scramble up a karst peak, with fixed ropes and bamboo ladders on the near-vertical parts, to a lookout over the whole Vang Vieng valley: karst peaks, rice paddies and the Nam Song River.',
      // Distance, difficulty and route type from AllTrails (0.5 mi); climb from Backpack Moments,
      // highest point from Komoot, time from travel guides (round trip with a stop at the top)
      hike: {
        distanceKm: 0.8,
        elevationGainM: 130,
        highestPointM: 380,
        duration: '1–1.5 h',
        difficulty: 'moderate',
        routeType: 'out-and-back',
        start: 'Trailhead, 8 km west of Vang Vieng',
        alltrails: 'https://www.alltrails.com/trail/laos/vientiane/nam-xay-viewpoint',
        track: namXayTrack,
      },
    },
    {
      name: 'Blue Lagoon 2',
      area: 'Vang Vieng',
      coordinates: [102.3776, 18.8902],
      mapsUrl:
        'https://www.google.com/maps/place/Blue+Lagoon+2/data=!4m2!3m1!1s0x3125ec69d5c75b6f:0xd8e5b9643078439e',
    },
    {
      name: 'Vangvieng Inter Park',
      area: 'Vang Vieng',
      coordinates: [102.3534, 18.8998],
      mapsUrl:
        'https://www.google.com/maps/place/Vangvieng+Inter+Park/data=!4m2!3m1!1s0x3125ed078a21ae27:0x4b095617ffeafc2c',
    },
    {
      name: 'Luang Prabang morning market',
      area: 'Luang Prabang',
      coordinates: [102.1336, 19.8907],
      mapsUrl:
        'https://www.google.com/maps/place/Luang+Prabang+morning+market/data=!4m2!3m1!1s0x312f2a69f59caddb:0xda33a54a76694f08',
    },
    {
      name: 'Royal Palace',
      area: 'Luang Prabang',
      coordinates: [102.1356, 19.8922],
      mapsUrl:
        'https://www.google.com/maps/place/Royal+Palace/data=!4m2!3m1!1s0x312f2a6a328c6c99:0x336269f4807f9366',
    },
    {
      name: 'Phousi Hill',
      area: 'Luang Prabang',
      coordinates: [102.137, 19.8903],
      mapsUrl:
        'https://www.google.com/maps/place/Phousi+Hill/data=!4m2!3m1!1s0x312f2a6a667fef0b:0xfd9af2125d7a76fc',
    },
    {
      name: 'Vientiane',
      category: 'area',
      coordinates: [102.6331, 17.9757],
      mapsUrl:
        'https://www.google.com/maps/place/Vientiane/data=!4m2!3m1!1s0x3124688606ed7b21:0x1f93b18618c1eedf',
    },
    {
      name: 'Luang Prabang',
      category: 'area',
      coordinates: [102.1387, 19.8833],
      mapsUrl:
        'https://www.google.com/maps/place/Luang+Prabang/data=!4m2!3m1!1s0x312f2a3f413d1ba3:0xac9749a9608e6a56',
    },
    {
      name: 'Kuang Si Waterfall',
      area: 'Luang Prabang',
      coordinates: [101.9932, 19.7496],
      mapsUrl:
        'https://www.google.com/maps/place/Kuang+Si+Waterfall/data=!4m2!3m1!1s0x3128d216c82caa13:0xe1f331979b7f211f',
    },
    {
      name: 'Nakharath City - Vientiane',
      area: 'Vientiane',
      coordinates: [102.6095, 17.962],
      mapsUrl:
        'https://www.google.com/maps/place/Nakharath+City+-+Vientiane/data=!4m2!3m1!1s0x3124690849f9ad3b:0x607c0e467073ec1c',
    },
    {
      name: 'Pha That Luang Vientiane',
      area: 'Vientiane',
      coordinates: [102.6365, 17.9766],
      mapsUrl:
        'https://www.google.com/maps/place/Pha+That+Luang+Vientiane/data=!4m2!3m1!1s0x312467c5990ad2d1:0x47442b3d67b20290',
    },
    {
      name: 'Patuxay Monument',
      area: 'Vientiane',
      coordinates: [102.6187, 17.9705],
      mapsUrl:
        'https://www.google.com/maps/place/Patuxay+Monument/data=!4m2!3m1!1s0x3124687ed455e1df:0x24af4d39ae4445b0',
    },
    {
      name: 'Wat Sisaket',
      area: 'Vientiane',
      coordinates: [102.6114, 17.9631],
      mapsUrl:
        'https://www.google.com/maps/place/Wat+Sisaket/data=!4m2!3m1!1s0x31246887c8f655a7:0x90ebc63e63ee911d',
    },
    {
      name: 'Thai–Lao Friendship Bridge No.1',
      area: 'Vientiane',
      coordinates: [102.7151, 17.88],
      mapsUrl:
        'https://www.google.com/maps/place/Thai%E2%80%93Lao+Friendship+Bridge+No.1/data=!4m2!3m1!1s0x312463884a4e7d39:0x8a5b818b7e46eb75',
    },
  ],
}

export default trip
