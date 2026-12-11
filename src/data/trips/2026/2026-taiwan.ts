import type { Trip } from '../../../types'
import sunMoonLakeBikeway from '../../tracks/sun-moon-lake-bikeway'

const trip: Trip = {
  id: '2026-taiwan',
  name: 'Taiwan 2026',
  country: 'Taiwan',
  coordinates: [121.5637, 25.0375],
  startDate: '2026-08-12',
  endDate: '2026-08-16',
  status: 'completed',
  summary:
    'Taipei, Jiufen and Sun Moon Lake: Taipei 101, Shifen and Wulai, Jiufen Old Street and the Sun Moon Lake Ropeway.',
  itinerary: [
    {
      date: '2026-08-12',
      title: 'Taipei',
      description:
        'A first day around Taipei: Lungshan Temple, Chiang Kai-shek Memorial Hall and Chun Shui Tang, a walk along Xinzhongshan Linear Park, and the evening at Shilin Night Market.',
      stay: 'Airline Inn',
      places: [
        'Diao Min Asia Sauerkraut Fish Ximen Zhonghua Branch',
        'Lungshan Temple',
        'Chiang Kai-shek Memorial Hall',
        'Chun Shui Tang Zhongzheng Branch',
        'Xinzhongshan Linear Park',
        'Shilin Night Market',
      ],
    },
    {
      date: '2026-08-13',
      title: 'Sun Moon Lake',
      description:
        'Down to Sun Moon Lake and around it: Xiangshan Scenic Outlook, the Circular Walk, the Ropeway and Ita Thao.',
      stay: '日月潭天月水色民宿 Skylight B&B',
      places: [
        'Sun Moon Lake',
        'Xiangshan Scenic Outlook',
        'Sun Moon Lake Circular Walk',
        'Sun Moon Lake Ropeway',
        'Ita Thao Shopping District',
      ],
    },
    {
      date: '2026-08-14',
      title: 'Wenwu Temple to Jiufen',
      description: 'Wenwu Temple above the lake, then north to Jiufen for its old street and teahouses.',
      stay: '神隱國度民宿｜Twilight House',
      places: ['Wenwu Temple', 'Jiufen Old Street', 'A-Mei Teahouse'],
    },
    {
      date: '2026-08-15',
      title: 'Houtong and Shifen',
      description: 'Houtong Cat Village, Shifen Old Street and Shifen Waterfall, then back to Taipei.',
      stay: 'Fun Stay Inn Ximen',
      places: ['Houtong Cat Village', 'Shifen Old Street', 'Shifen Waterfall'],
    },
    {
      date: '2026-08-16',
      title: 'Wulai and Taipei',
      description:
        'Wulai Old Street and Wulai Falls, then Taipei 101 and Sisinan Village, and a last evening in Ximending with hot pot.',
      places: [
        'Wulai Old Street',
        'Wulai Falls',
        'Taipei 101',
        'Sisinan Village Museum',
        'Shi-men Ting',
        'New Mala Hot Pot Plus+ Ermei Branch',
      ],
    },
  ],
  places: [
    {
      name: 'Fun Stay Inn Ximen',
      category: 'accommodation',
      area: 'Taipei',
      coordinates: [121.506, 25.0432],
      mapsUrl:
        'https://www.google.com/maps/place/Fun+Stay+Inn+Ximen/data=!4m2!3m1!1s0x3442a909047e6a51:0x895a64d211df934f',
    },
    {
      name: 'Wulai Old Street',
      area: 'Taipei',
      coordinates: [121.5514, 24.8637],
      mapsUrl:
        'https://www.google.com/maps/place/Wulai+Old+Street/data=!4m2!3m1!1s0x3468066411848c71:0x2aeb12aeb8a7507a',
    },
    {
      name: 'Taipei 101',
      area: 'Taipei',
      coordinates: [121.564, 25.0341],
      mapsUrl:
        'https://www.google.com/maps/place/Taipei+101/data=!4m2!3m1!1s0x3442abe10238cb87:0x8c0ca929f18c0d23',
    },
    {
      name: 'Sisinan Village Museum',
      area: 'Taipei',
      coordinates: [121.562, 25.0316],
      mapsUrl:
        'https://www.google.com/maps/place/Sisinan+Village+Museum/data=!4m2!3m1!1s0x3442abb5d0ddaa87:0xa608e086e9ad5798',
    },
    {
      name: 'Wulai Falls',
      area: 'Taipei',
      coordinates: [121.5519, 24.8474],
      mapsUrl:
        'https://www.google.com/maps/place/Wulai+Falls/data=!4m2!3m1!1s0x3468066fa745fad9:0xef2707fed49edfdc',
    },
    {
      name: 'Shi-men Ting',
      area: 'Taipei',
      coordinates: [121.5063, 25.0447],
      mapsUrl:
        'https://www.google.com/maps/place/Shi-men+Ting/data=!4m2!3m1!1s0x3442a90918a8262b:0xcbf4f13adf52d4f7',
    },
    {
      name: 'New Mala Hot Pot Plus+ Ermei Branch',
      category: 'restaurant',
      area: 'Taipei',
      coordinates: [121.5063, 25.0436],
      mapsUrl:
        'https://www.google.com/maps/place/New+Mala+Hot+Pot+Plus%2B+Ermei+Branch/data=!4m2!3m1!1s0x3442a9ea05106ea5:0xc46b8b7667e3894e',
    },
    {
      name: 'Shifen Old Street',
      area: 'Taipei',
      coordinates: [121.7764, 25.0424],
      mapsUrl:
        'https://www.google.com/maps/place/Shifen+Old+Street/data=!4m2!3m1!1s0x345d512fffffffff:0xf6dec4403a7273be',
    },
    {
      name: 'Shifen Waterfall',
      area: 'Taipei',
      coordinates: [121.7875, 25.049],
      mapsUrl:
        'https://www.google.com/maps/place/Shifen+Waterfall/data=!4m2!3m1!1s0x345d50f2cb669ef1:0xb011f7e3a0982949',
    },
    {
      name: 'Houtong Cat Village',
      area: 'Jiufen',
      coordinates: [121.8275, 25.087],
      mapsUrl:
        'https://www.google.com/maps/place/Houtong+Cat+Village/data=!4m2!3m1!1s0x345d5ab379f5d523:0xde33885081c1e04a',
    },
    {
      name: '神隱國度民宿｜Twilight House',
      category: 'accommodation',
      area: 'Jiufen',
      coordinates: [121.8457, 25.1073],
      mapsUrl:
        'https://www.google.com/maps/place/%E7%A5%9E%E9%9A%B1%E5%9C%8B%E5%BA%A6%E6%B0%91%E5%AE%BF%EF%BD%9CTwilight+House/data=!4m2!3m1!1s0x345d4587f8922311:0xc8ade1fc13f6e8a9',
    },
    {
      name: 'A-Mei Teahouse',
      category: 'restaurant',
      area: 'Jiufen',
      coordinates: [121.8436, 25.1086],
      mapsUrl:
        'https://www.google.com/maps/place/A-Mei+Teahouse/data=!4m2!3m1!1s0x345d4517e02d26b1:0x11ec86c737ace0aa',
    },
    {
      name: 'Jiufen Old Street',
      area: 'Jiufen',
      coordinates: [121.8452, 25.1098],
      mapsUrl:
        'https://www.google.com/maps/place/Jiufen+Old+Street/data=!4m2!3m1!1s0x345d4517fafb9471:0x5f15825aa6a4a7d2',
    },
    {
      name: 'Wenwu Temple',
      area: 'Sun Moon Lake',
      coordinates: [120.9276, 23.87],
      mapsUrl:
        'https://www.google.com/maps/place/Wenwu+Temple/data=!4m2!3m1!1s0x3468d668e2f4582b:0xfd1f9cd4796180f0',
    },
    {
      name: '日月潭天月水色民宿 Skylight B&B',
      category: 'accommodation',
      area: 'Sun Moon Lake',
      coordinates: [120.9308, 23.8484],
      mapsUrl:
        'https://www.google.com/maps/place/%E6%97%A5%E6%9C%88%E6%BD%AD%E5%A4%A9%E6%9C%88%E6%B0%B4%E8%89%B2%E6%B0%91%E5%AE%BF+Skylight+B%26B/data=!4m2!3m1!1s0x3468d5d778db0d03:0x143afa9165bb7e0',
    },
    {
      name: 'Ita Thao Shopping District',
      area: 'Sun Moon Lake',
      coordinates: [120.9311, 23.8479],
      mapsUrl:
        'https://www.google.com/maps/place/Ita+Thao+Shopping+District/data=!4m2!3m1!1s0x3468d5deaaaaaaab:0x883576fbfb5e7f41',
    },
    {
      name: 'Sun Moon Lake Ropeway',
      area: 'Sun Moon Lake',
      coordinates: [120.9347, 23.8521],
      mapsUrl:
        'https://www.google.com/maps/place/Sun+Moon+Lake+Ropeway/data=!4m2!3m1!1s0x3468d68fadfb573f:0x60914b7f2b812dc0',
    },
    {
      name: 'Xiangshan Scenic Outlook',
      area: 'Sun Moon Lake',
      coordinates: [120.9053, 23.8548],
      mapsUrl:
        'https://www.google.com/maps/place/Xiangshan+Scenic+Outlook/data=!4m2!3m1!1s0x3468d5fa68793b77:0x3ceacc8e7a2822e8',
    },
    {
      name: 'Sun Moon Lake Circular Walk',
      area: 'Sun Moon Lake',
      coordinates: [120.906, 23.8664],
      mapsUrl:
        'https://www.google.com/maps/place/Sun+Moon+Lake+Circular+Walk/data=!4m2!3m1!1s0x3468d605af000603:0x60f004b74c1971db',
    },
    {
      name: 'Sun Moon Lake Bikeway',
      category: 'bike',
      coordinates: [120.911, 23.8665],
      description:
        'The west-shore stretch of the lake’s cycle path, from Shuishe along the water and over the lakeside boardwalk to the Xiangshan Scenic Outlook, and back.',
      // Distance measured on the OpenStreetMap track (3.9 km each way). No climb given: the 90 m
      // terrain model is too coarse on the lakeshore.
      hike: {
        distanceKm: 8,
        duration: '1–1.5 h',
        difficulty: 'easy',
        routeType: 'out-and-back',
        start: 'Shuishe Visitor Center',
        track: sunMoonLakeBikeway,
      },
    },
    {
      name: 'Sun Moon Lake',
      area: 'Sun Moon Lake',
      coordinates: [120.9159, 23.8573],
      mapsUrl:
        'https://www.google.com/maps/place/Sun+Moon+Lake/data=!4m2!3m1!1s0x3468d7f93dfdc67f:0xe0f57471120984a7',
    },
    {
      name: 'Airline Inn',
      category: 'accommodation',
      area: 'Taipei',
      coordinates: [121.5086, 25.0413],
      mapsUrl:
        'https://www.google.com/maps/place/Airline+Inn/data=!4m2!3m1!1s0x3442a90963d7decb:0xa38799451d2f7d36',
    },
    {
      name: 'Xinzhongshan Linear Park',
      area: 'Taipei',
      coordinates: [121.5206, 25.0559],
      mapsUrl:
        'https://www.google.com/maps/place/Xinzhongshan+Linear+Park/data=!4m2!3m1!1s0x3442a969977c315b:0xf4977c0269a11d9a',
    },
    {
      name: 'Shilin Night Market',
      area: 'Taipei',
      coordinates: [121.5244, 25.0885],
      mapsUrl:
        'https://www.google.com/maps/place/Shilin+Night+Market/data=!4m2!3m1!1s0x3442aeb1c4fdaf05:0xe7c26dbe86e7f929',
    },
    {
      name: 'Chiang Kai-shek Memorial Hall',
      area: 'Taipei',
      coordinates: [121.5202, 25.0355],
      mapsUrl:
        'https://www.google.com/maps/place/Chiang+Kai-shek+Memorial+Hall/data=!4m2!3m1!1s0x3442a99db9a2a94d:0x43e9034292df69b2',
    },
    {
      name: 'Chun Shui Tang Zhongzheng Branch',
      category: 'restaurant',
      area: 'Taipei',
      coordinates: [121.519, 25.0368],
      mapsUrl:
        'https://www.google.com/maps/place/Chun+Shui+Tang+Zhongzheng+Branch/data=!4m2!3m1!1s0x3442a99e1c9b0373:0xaad6a94b917b8b40',
    },
    {
      name: 'Lungshan Temple',
      area: 'Taipei',
      coordinates: [121.4999, 25.0373],
      mapsUrl:
        'https://www.google.com/maps/place/Lungshan+Temple/data=!4m2!3m1!1s0x3442a9a8d7e7de09:0xf8e8335e58c41c8a',
    },
    {
      name: 'Diao Min Asia Sauerkraut Fish Ximen Zhonghua Branch',
      category: 'restaurant',
      area: 'Taipei',
      coordinates: [121.5085, 25.0451],
      mapsUrl:
        'https://www.google.com/maps/place/Diao+Min+Asia+Sauerkraut+Fish+Ximen+Zhonghua+Branch/data=!4m2!3m1!1s0x3442a98b0a69e8fd:0x9d557ebbfbcf6c64',
    },
  ],
}

export default trip
