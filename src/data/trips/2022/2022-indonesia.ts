import type { Trip } from '../../../types'
import bromoTrack from '../../tracks/mt-bromo'
import ijenTrack from '../../tracks/kawah-ijen'

const trip: Trip = {
  id: '2022-indonesia',
  name: 'Java Island 2022',
  country: 'Indonesia',
  coordinates: [112.953, -7.9421],
  startDate: '2022-10-13',
  endDate: '2022-10-16',
  status: 'completed',
  summary: 'Mount Bromo, Madakaripura Waterfall and Kawah Ijen, from Surabaya.',
  itinerary: [
    {
      date: '2022-10-13',
      title: 'Surabaya to Bromo',
      description:
        'Landed at Surabaya airport and drove about three hours up to Cemoro Lawang on the rim of the Tengger caldera.',
      stay: 'Hotel Bromo Permai 1 Cemorolawang',
    },
    {
      date: '2022-10-14',
      title: 'Bromo sunrise and Madakaripura',
      description:
        'By jeep at 3 am to a viewpoint for the Milky Way and sunrise over Bromo, then the crater, the savanna and the sea of sand. Back for breakfast, then Madakaripura Waterfall on the way to the Ijen area, about four hours away.',
      stay: 'Ijen View Hotel Resort & Restaurant',
      places: ['King Kong Hill', 'Mount Bromo', 'Mt Bromo', 'Madakaripura Waterfall'],
    },
    {
      date: '2022-10-15',
      title: 'Kawah Ijen',
      description:
        'A midnight start for the crater: the blue fire, the turquoise acid lake and sunrise. Back at the hotel by 8 am, then about five hours to Surabaya.',
      stay: 'Sunshine Family Homestay',
      places: ['Ijen Volcano Crater', 'Kawah Ijen'],
    },
    {
      date: '2022-10-16',
      title: 'Flight home from Surabaya',
      description: 'Checked out and went to Surabaya airport.',
    },
  ],
  places: [
    {
      name: 'Ijen View Hotel Resort & Restaurant',
      category: 'accommodation',
      coordinates: [113.8241, -7.9289],
      mapsUrl:
        'https://www.google.com/maps/place/Ijen+View+Hotel+Resort+%26+Restaurant/data=!4m2!3m1!1s0x2dd6dce7f6e9e7d5:0x11adc39e7e6188f5',
    },
    {
      name: 'Hotel Bromo Permai 1 Cemorolawang',
      category: 'accommodation',
      coordinates: [112.9648, -7.9235],
      mapsUrl:
        'https://www.google.com/maps/place/Hotel+Bromo+Permai+1+Cemorolawang/data=!4m2!3m1!1s0x2dd7ad9ff8fd78ff:0x6fdeba35284385f9',
    },
    {
      name: 'Sunshine Family Homestay',
      category: 'accommodation',
      coordinates: [112.7691, -7.352],
      mapsUrl:
        'https://www.google.com/maps/place/Sunshine+Family+Homestay/data=!4m2!3m1!1s0x2dd7e52eb38a84cf:0x1d86487b7d2e5534',
    },
    {
      name: 'King Kong Hill',
      coordinates: [112.9491, -7.9075],
      mapsUrl:
        'https://www.google.com/maps/place/King+Kong+Hill/data=!4m2!3m1!1s0x2dd63686a3af0229:0x4721d46b5aeaf34',
    },
    {
      name: 'Mt Bromo',
      coordinates: [112.953, -7.9425],
      mapsUrl:
        'https://www.google.com/maps/place/Mt+Bromo/data=!4m2!3m1!1s0x2dd637aaab794a41:0xada40d36ecd2a5dd',
    },
    {
      name: 'Mount Bromo',
      category: 'hike',
      // Pinned at the trailhead: the edge of Cemoro Lawang, where the track starts
      coordinates: [112.9638, -7.9217],
      description:
        'Down from Cemoro Lawang into the caldera, across the Sea of Sand past the Pura Luhur Poten temple to the foot of the volcano, then about 250 steps up to the rim of the smoking crater.',
      // Distance, elevation gain, difficulty and route type from AllTrails (3.4 mi, 708 ft); time
      // from trail guides (45 min to 1 h each way from Cemoro Lawang)
      hike: {
        distanceKm: 5.5,
        elevationGainM: 216,
        highestPointM: 2329,
        duration: '1.5–2 h',
        difficulty: 'moderate',
        routeType: 'out-and-back',
        start: 'Cemoro Lawang',
        alltrails: 'https://www.alltrails.com/trail/indonesia/east-java/mount-bromo-loop',
        track: bromoTrack,
      },
    },
    {
      name: 'Madakaripura Waterfall',
      coordinates: [113.0161, -7.8479],
      mapsUrl:
        'https://www.google.com/maps/place/Madakaripura+Waterfall/data=!4m2!3m1!1s0x2dd64a8134d45011:0x8d14c8dbff7a3823',
    },
    {
      name: 'Kawah Ijen',
      coordinates: [114.2433, -8.0584],
      mapsUrl:
        'https://www.google.com/maps/place/Kawah+Ijen/data=!4m2!3m1!1s0x2dd1360879927549:0xa9c052cab461fff1',
    },
    {
      name: 'Ijen Volcano Crater',
      category: 'hike',
      // Pinned at the trailhead: Paltuding, where the track starts
      coordinates: [114.2243, -8.0731],
      description:
        'A steady climb in the dark from the Paltuding trailhead to the crater rim, down to the blue fire beside the turquoise acid lake, and back up to the rim for sunrise.',
      // Distance, climb, time, difficulty and route type from AllTrails (6.2 mi, 1,791 ft)
      hike: {
        distanceKm: 10,
        elevationGainM: 546,
        highestPointM: 2380,
        duration: '4–4.5 h',
        difficulty: 'hard',
        routeType: 'out-and-back',
        start: 'Paltuding',
        alltrails: 'https://www.alltrails.com/trail/indonesia/jawa-timur/kawah-ijen-volcano',
        track: ijenTrack,
      },
    },
  ],
}

export default trip
