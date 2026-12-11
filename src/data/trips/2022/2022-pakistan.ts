import type { Trip } from '../../../types'
import fairyMeadowsTrek from '../../tracks/fairy-meadows-trek'
import nangaParbatBaseCamp from '../../tracks/nanga-parbat-base-camp'
import passuGlacierViewpoint from '../../tracks/passu-glacier-viewpoint'
import { drives, flights, hikes } from '../../drives/2022-pakistan'

const trip: Trip = {
  id: '2022-pakistan',
  name: 'Pakistan 2022',
  country: 'Pakistan',
  place: 'Hunza Valley',
  coordinates: [74.7681, 36.7867],
  startDate: '2022-07-22',
  endDate: '2022-07-29',
  status: 'completed',
  summary:
    'Eight days up the Karakoram Highway through Gilgit-Baltistan: Hunza, Passu and Fairy Meadows below Nanga Parbat.',
  itinerary: [
    {
      date: '2022-07-22',
      drive: drives['2022-07-22'],
      flights: [flights['2022-07-22']],
      title: 'Arrival in Islamabad',
      description:
        'Landed at Islamabad International Airport (flight TG349), met by the guide for a welcome briefing on the Gilgit-Baltistan tour.',
      stay: 'Grace Crown Hotel',
      places: ['Islamabad', 'Grace Crown Hotel'],
    },
    {
      date: '2022-07-23',
      drive: drives['2022-07-23'],
      title: 'Over Babusar Pass to Gilgit',
      description:
        'A 493 km drive through the Kaghan and Naran valleys, past Lulusar Lake and over Babusar Top (about 4,170 m), then down to Chilas and on to Gilgit.',
      stay: 'Grand Continental Hotel, Gilgit',
      places: [
        'Kaghan',
        'Malkandi Trout Fish Restaurant',
        'Naran',
        'Lulusar Lake',
        'Babusar Top',
        'Chilās',
        'Gilgit',
        'Grand Continental Hotel',
      ],
    },
    {
      date: '2022-07-24',
      drive: drives['2022-07-24'],
      title: 'Rakaposhi, Karimabad and Attabad Lake',
      description:
        'Along the Karakoram Highway and the old Silk Road to the Rakaposhi viewpoint, then Hunza: Baltit and Altit forts and the bazaar in Karimabad, the Attabad Lake viewpoint, and on to Passu.',
      stay: 'Hunza Marcopolo Inn, Gulmit',
      places: [
        'Rakaposhi View Point Nagar',
        'Hunza Valley',
        'Karimabad',
        'Baltit Fort',
        'Attabad Lake',
        'Welcome to Passu',
        'Hunza Marcopolo Inn Gulmit',
      ],
    },
    {
      date: '2022-07-25',
      drive: drives['2022-07-25'],
      hike: hikes['2022-07-25'],
      title: 'Passu Glacier, Borith Lake and Hussaini Bridge',
      description:
        'Passu Glacier, Borith Lake and the Hussaini Suspension Bridge, then back to Karimabad and up to Duiker.',
      stay: 'Fairy Land Hotel',
      places: [
        'Passu Cones Viewpoint',
        'Passu Glacier Viewpoint',
        'Pasu Glacier',
        'Borit Lake',
        'Hussaini Suspension Bridge',
        'Karimabad',
        'Duiker Hill',
        'Lady Finger',
        'Fairy Land Hotel',
      ],
    },
    {
      date: '2022-07-26',
      drive: drives['2022-07-26'],
      hike: hikes['2022-07-26'],
      title: 'Jeep and trek to Fairy Meadows',
      description:
        'Past the junction of three mountain ranges to Raikot Bridge, a bumpy hour by 4x4 jeep to Tato village for lunch, then a 2.5-hour trek (or horse) up to Fairy Meadows. Sunset over Nanga Parbat and the reflection lake.',
      stay: 'Raikot Sarai',
      places: ['Fairy Meadows Jeep Stop', 'Fairy Meadows Trek', 'Fairy Meadows', 'Raikot Sarai'],
    },
    {
      date: '2022-07-27',
      hike: hikes['2022-07-27'],
      title: 'Beyal Camp and Nanga Parbat viewpoint',
      description:
        'Hike from Fairy Meadows to Beyal Camp and on up to the viewpoint near Nanga Parbat base camp, over 4,000 m, then back down.',
      stay: 'Raikot Sarai',
      places: ['Nanga Parbat Base Camp Trek', 'Beyal Camp', 'Rakhiot Glacier', 'Fairy Meadows'],
    },
    {
      date: '2022-07-28',
      drive: drives['2022-07-28'],
      hike: hikes['2022-07-28'],
      title: 'Back over Babusar to Mansehra',
      description: 'From Fairy Meadows via Chilas and Babusar Top, through Naran and Kaghan to Mansehra.',
      stay: 'Karakuram Hotel & Restaurant, Mansehra',
      places: [
        'Fairy Meadows Trek',
        'Chilās',
        'Babusar Top',
        'Naran',
        'Kaghan',
        'Mansehra',
        'Karakuram Hotel & Restaurant',
      ],
    },
    {
      date: '2022-07-29',
      drive: drives['2022-07-29'],
      flights: [flights['2022-07-29']],
      title: 'Taxila, Faisal Mosque and home',
      description:
        'The Taxila museum and the ruins of the ancient Gandhara city, the Faisal Mosque and a city tour of Islamabad, then the airport for flight TG350.',
      places: ['Taxila', 'Shah Faisal Masjid', 'Islamabad'],
    },
  ],
  places: [
    {
      name: 'Fairy Meadows Trek',
      category: 'hike',
      area: 'Fairy Meadows',
      // Pinned at the trailhead: the jeep stop at the end of the track from Raikot Bridge
      coordinates: [74.589, 35.4115],
      description:
        'From the end of the jeep track above Tato up through the pine forest to Fairy Meadows, with Nanga Parbat filling the end of the valley. Up on day 5, back down on day 7.',
      // Not on AllTrails. Distance from the OpenStreetMap path (5.1 km each way; guides say about
      // 5 km); elevation gain from Tripbase (about 700 m from the jeep road head); Fairy Meadows at
      // about 3,300 m; times as walked (2.5 h up, 1.5 h down)
      hike: {
        distanceKm: 10.3,
        elevationGainM: 700,
        highestPointM: 3300,
        duration: '4 h',
        difficulty: 'moderate',
        routeType: 'out-and-back',
        start: 'Fairy Meadows Jeep Stop, above Tato',
        track: fairyMeadowsTrek,
      },
    },
    {
      name: 'Nanga Parbat Base Camp Trek',
      category: 'hike',
      area: 'Fairy Meadows',
      // Pinned at the trailhead: Raikot Sarai, Fairy Meadows
      coordinates: [74.5807, 35.3858],
      description:
        'From Fairy Meadows through the forest to Beyal Camp, along the moraine of the Raikot Glacier to Nanga Parbat base camp, and up to the Koroy Tatam viewpoint at 4,205 m below the north face. Then all the way back down.',
      // Not on AllTrails. Distance from the OpenStreetMap paths (9.2 km each way; Wikiloc's trek
      // gives about 20 km return); elevation gain from Wikiloc (about 1,000 m); highest point the
      // Koroy Tatam viewpoint (4,205 m, OpenStreetMap); difficulty from Bucketlistly (hard past
      // Beyal); time as walked
      hike: {
        distanceKm: 18.5,
        elevationGainM: 1000,
        highestPointM: 4205,
        duration: '8 h',
        difficulty: 'hard',
        routeType: 'out-and-back',
        start: 'Raikot Sarai, Fairy Meadows',
        track: nangaParbatBaseCamp,
      },
    },
    {
      name: 'Passu Glacier Viewpoint',
      category: 'hike',
      area: 'Karimabad',
      // Pinned at the trailhead: the parking area off the Borit Lake road
      coordinates: [74.87, 36.4509],
      description:
        'A short climb from the parking area between Passu and Borit Lake up onto the moraine, to the first viewpoint over the white ice of the Passu Glacier.',
      // Not on AllTrails. Distance from the OpenStreetMap path (0.8 km each way); time as walked;
      // elevation gain a rough estimate (the 90 m terrain model gives about +35 m start to viewpoint,
      // with small rises and dips along the moraine)
      hike: {
        distanceKm: 1.6,
        elevationGainM: 50,
        duration: '1 h',
        routeType: 'out-and-back',
        start: 'Parking area off the Borit Lake road',
        track: passuGlacierViewpoint,
      },
    },
    {
      name: 'Grand Continental Hotel',
      category: 'accommodation',
      area: 'Gilgit',
      coordinates: [74.326, 35.9231],
      mapsUrl:
        'https://www.google.com/maps/place/Grand+Continental+Hotel/data=!4m2!3m1!1s0x38e6361b71a87e75:0x1134cf530e75def',
    },
    {
      name: 'Fairy Land Hotel',
      category: 'accommodation',
      area: 'Karimabad',
      coordinates: [74.7697, 36.365],
      mapsUrl:
        'https://www.google.com/maps/place/Fairy+Land+Hotel/data=!4m2!3m1!1s0x38e8a08dbc634a75:0xa68534a38bc04417',
    },
    {
      name: 'Hunza Marcopolo Inn Gulmit',
      category: 'accommodation',
      area: 'Karimabad',
      coordinates: [74.8652, 36.3895],
      mapsUrl:
        'https://www.google.com/maps/place/Hunza+Marcopolo+Inn+Gulmit/data=!4m2!3m1!1s0x38e8a967706ea0bf:0xde0d2150e04826a',
    },
    {
      name: 'Karakuram Hotel & Restaurant',
      category: 'accommodation',
      area: 'Mansehra',
      coordinates: [73.2109, 34.315],
      mapsUrl:
        'https://www.google.com/maps/place/Karakuram+Hotel+%26+Restaurant/data=!4m2!3m1!1s0x38de3c73ced7e8d1:0x9b82cd61e0ad0cf',
    },
    {
      name: 'Grace Crown Hotel',
      category: 'accommodation',
      area: 'Islamabad',
      coordinates: [73.0655, 33.614],
      mapsUrl:
        'https://www.google.com/maps/place/Grace+Crown+Hotel/data=!4m2!3m1!1s0x38df94bfc15ecbad:0x301a07ab3a3e9552',
    },
    {
      name: 'Raikot Sarai',
      category: 'accommodation',
      coordinates: [74.5807, 35.3858],
      mapsUrl:
        'https://www.google.com/maps/place/Raikot+Sarai/data=!4m2!3m1!1s0x38e6ecdabbab9ea5:0x37c342a111febbf4',
    },
    {
      name: 'Babusar Top',
      coordinates: [74.0482, 35.1462],
      mapsUrl:
        'https://www.google.com/maps/place/Babusar+Top/data=!4m2!3m1!1s0x38e70581d63fdc4d:0x10113cb0dd793919',
    },
    {
      name: 'Shah Faisal Masjid',
      area: 'Islamabad',
      coordinates: [73.037, 33.7303],
      mapsUrl:
        'https://www.google.com/maps/place/Shah+Faisal+Masjid/data=!4m2!3m1!1s0x38dfbefce01e6917:0x3e66e0de3e2598c0',
    },
    {
      name: 'Taxila',
      category: 'area',
      coordinates: [72.8397, 33.7463],
      mapsUrl:
        'https://www.google.com/maps/place/Taxila/data=!4m2!3m1!1s0x38dfa4180e193fcd:0x825749538d73641e',
    },
    {
      name: 'Islamabad',
      category: 'area',
      coordinates: [73.0362, 33.6996],
      mapsUrl:
        'https://www.google.com/maps/place/Islamabad/data=!4m2!3m1!1s0x38dfbfd07891722f:0x6059515c3bdb02b6',
    },
    {
      name: 'Mansehra',
      category: 'area',
      coordinates: [73.198, 34.3313],
      mapsUrl:
        'https://www.google.com/maps/place/Mansehra/data=!4m2!3m1!1s0x38de3c2e4b6d7a09:0x455450d6b009250a',
    },
    {
      name: 'Kaghan',
      category: 'area',
      coordinates: [73.527, 34.7794],
      mapsUrl:
        'https://www.google.com/maps/place/Kaghan/data=!4m2!3m1!1s0x38e0ab31f39070ed:0x22fc7a065925dd6c',
    },
    {
      name: 'Naran',
      category: 'area',
      coordinates: [73.6527, 34.9088],
      mapsUrl:
        'https://www.google.com/maps/place/Naran/data=!4m2!3m1!1s0x38e751e0bc7c4883:0x75317955703e1213',
    },
    {
      name: 'Lulusar Lake',
      coordinates: [73.9264, 35.0817],
      mapsUrl:
        'https://www.google.com/maps/place/Lulusar+Lake/data=!4m2!3m1!1s0x38e7395a1882267d:0x921eea0a60a7f53d',
    },
    {
      name: 'Chilās',
      category: 'area',
      coordinates: [74.0946, 35.4222],
      mapsUrl:
        'https://www.google.com/maps/place/Chil%C4%81s/data=!4m2!3m1!1s0x38e7045baeb6cff1:0xafc908ab6f63eca5',
    },
    {
      name: 'Rakhiot Glacier',
      coordinates: [74.5859, 35.3655],
      mapsUrl:
        'https://www.google.com/maps/place/Rakhiot+Glacier/data=!4m2!3m1!1s0x38e6eb57aff6a755:0xd4df2726fa10c6f5',
    },
    {
      name: 'Beyal Camp',
      coordinates: [74.5775, 35.3501],
      mapsUrl:
        'https://www.google.com/maps/place/Beyal+Camp/data=!4m2!3m1!1s0x38e6eb58e41a93c7:0xfe76ef18d46198ee',
    },
    {
      name: 'Fairy Meadows Jeep Stop',
      coordinates: [74.589, 35.4115],
      mapsUrl:
        'https://www.google.com/maps/place/Fairy+Meadows+Jeep+Stop/data=!4m2!3m1!1s0x38e6ed33959e6925:0xdb857f019a6a2ce5',
    },
    {
      name: 'Fairy Meadows',
      coordinates: [74.5785, 35.3873],
      mapsUrl:
        'https://www.google.com/maps/place/Fairy+Meadows/data=!4m2!3m1!1s0x38e6ecc4acc8c687:0x6e151bcebb07d81d',
    },
    {
      name: 'Passu Cones Viewpoint',
      coordinates: [74.8806, 36.4928],
      mapsUrl:
        'https://www.google.com/maps/place/Passu+Cones+Viewpoint/data=!4m2!3m1!1s0x38e8ad574981be7f:0xb0b2ae2871e52ae',
    },
    {
      name: 'Welcome to Passu',
      coordinates: [74.9016, 36.4554],
      mapsUrl:
        'https://www.google.com/maps/place/Welcome+to+Passu/data=!4m2!3m1!1s0x38e8ad71109389ed:0x6a048aa2dd485161',
    },
    {
      name: 'Pasu Glacier',
      area: 'Karimabad',
      coordinates: [74.7732, 36.4698],
      mapsUrl:
        'https://www.google.com/maps/place/Pasu+Glacier/data=!4m2!3m1!1s0x38e8a55bd832f205:0x44b2081e17f913a4',
    },
    {
      name: 'Attabad Lake',
      area: 'Karimabad',
      coordinates: [74.8653, 36.319],
      mapsUrl:
        'https://www.google.com/maps/place/Attabad+Lake/data=!4m2!3m1!1s0x38e8a9dd2c71141f:0xa2be2ddae7aadd31',
    },
    {
      name: 'Borit Lake',
      area: 'Karimabad',
      coordinates: [74.8628, 36.4308],
      mapsUrl:
        'https://www.google.com/maps/place/Borit+Lake/data=!4m2!3m1!1s0x38e8aea2cbaf6ab7:0x39ee4dc1c4ed904',
    },
    {
      name: 'Hussaini Suspension Bridge',
      area: 'Karimabad',
      coordinates: [74.8816, 36.4234],
      mapsUrl:
        'https://www.google.com/maps/place/Hussaini+Suspension+Bridge/data=!4m2!3m1!1s0x38e8ad4bb2ddc1c9:0xc84443857eb49c18',
    },
    {
      name: 'Gilgit',
      category: 'area',
      coordinates: [74.308, 35.9202],
      mapsUrl:
        'https://www.google.com/maps/place/Gilgit/data=!4m2!3m1!1s0x38e649e3642543b1:0x40fd0ca3ca17282b',
    },
    {
      name: 'Duiker Hill',
      area: 'Karimabad',
      coordinates: [74.6907, 36.3244],
      mapsUrl:
        'https://www.google.com/maps/place/Duiker+Hill/data=!4m2!3m1!1s0x38e8a703f31082d3:0x7555619f5b67654',
    },
    {
      name: 'Lady Finger',
      area: 'Karimabad',
      coordinates: [74.6684, 36.3137],
      mapsUrl:
        'https://www.google.com/maps/place/Lady+Finger/data=!4m2!3m1!1s0x38e8a1703a2cb4a3:0x38b37b75a993d830',
    },
    {
      name: 'Hunza Valley',
      area: 'Karimabad',
      coordinates: [74.65, 36.3167],
      mapsUrl:
        'https://www.google.com/maps/place/Hunza+Valley/data=!4m2!3m1!1s0x38e8a0927450692b:0x866b1b1181ca7cea',
    },
    {
      name: 'Karimabad',
      category: 'area',
      coordinates: [74.6643, 36.3264],
      mapsUrl:
        'https://www.google.com/maps/place/Karimabad/data=!4m2!3m1!1s0x38e8a094d3798105:0xb348958e006ea817',
    },
    {
      name: 'Baltit Fort',
      area: 'Karimabad',
      coordinates: [74.6698, 36.3256],
      mapsUrl:
        'https://www.google.com/maps/place/Baltit+Fort/data=!4m2!3m1!1s0x38e8a0c6d7ddc82d:0xff74f4d9088da390',
    },
    {
      name: 'Rakaposhi View Point Nagar',
      area: 'Karimabad',
      coordinates: [74.4827, 36.2399],
      mapsUrl:
        'https://www.google.com/maps/place/Rakaposhi+View+Point+Nagar/data=!4m2!3m1!1s0x38e627261d5e3adb:0x154d22ed4b9880df',
    },
    {
      name: 'Malkandi Trout Fish Restaurant',
      category: 'restaurant',
      area: 'Kaghan',
      coordinates: [73.4989, 34.6606],
      mapsUrl:
        'https://www.google.com/maps/place/Malkandi+Trout+Fish+Restaurant/data=!4m2!3m1!1s0x38e0a9ba9055d417:0xf4ca971c39ee90bc',
    },
  ],
}

export default trip
