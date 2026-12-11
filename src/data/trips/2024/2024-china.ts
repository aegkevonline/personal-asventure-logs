import type { Trip } from '../../../types'

// TODO: placeholder dates (only the year 2024 is known); set the real start and end dates.
const trip: Trip = {
  id: '2024-china',
  name: 'China 2024',
  country: 'China',
  place: 'Lijiang',
  coordinates: [100.225, 26.8596],
  startDate: '2024-01-01',
  endDate: '2024-01-01',
  status: 'in-progress',
  places: [
    {
      name: 'Chengdu Research Base of Giant Panda Breeding',
      area: 'Chengdu',
      coordinates: [104.1458, 30.733],
      mapsUrl: 'https://www.google.com/maps/place/Chengdu+Research+Base+of+Giant+Panda+Breeding/data=!4m2!3m1!1s0x36efd0e00f9a5bf1:0xd3cd637087189177',
    },
    {
      name: 'Kuan Alley and Zhai Alley',
      area: 'Chengdu',
      coordinates: [104.0525, 30.6636],
      mapsUrl: 'https://www.google.com/maps/place/Kuan+Alley+and+Zhai+Alley/data=!4m2!3m1!1s0x36efc4d813561247:0x834b32cab17f5265',
    },
    {
      name: 'Anshun Bridge',
      area: 'Chengdu',
      coordinates: [104.0861, 30.6421],
      mapsUrl: 'https://www.google.com/maps/place/Anshun+Bridge/data=!4m2!3m1!1s0x36efc56f04ee905b:0xe2e6aef87c86b696',
    },
    {
      name: 'Tianfu Square',
      area: 'Chengdu',
      coordinates: [104.0658, 30.6574],
      mapsUrl: 'https://www.google.com/maps/place/Tianfu+Square/data=!4m2!3m1!1s0x36efc53b579d57cb:0xa26f263919a2ea68',
    },
    {
      name: 'Siguniangshan Town',
      category: 'area',
      coordinates: [102.8302, 30.9939],
      mapsUrl: 'https://www.google.com/maps/place/Siguniangshan+Town/data=!4m2!3m1!1s0x36fad537b25156b5:0xf446ddc959791279',
    },
    {
      name: 'Yading National Nature Reserve Management Bureau',
      coordinates: [100.3274, 28.548],
      mapsUrl: 'https://www.google.com/maps/place/Yading+National+Nature+Reserve+Management+Bureau/data=!4m2!3m1!1s0x371fec72b5740495:0x237dcb45c7df6cd1',
    },
    {
      name: 'Zhuoma Lacuo',
      coordinates: [100.3531, 28.4218],
      mapsUrl: 'https://www.google.com/maps/place/Zhuoma+Lacuo/data=!4m2!3m1!1s0x371ff18118e1314f:0xd5fc1e0130975bd2',
    },
    {
      name: '大佛寺',
      area: 'Shangri-La City',
      coordinates: [99.7066, 27.8113],
      mapsUrl: 'https://www.google.com/maps/place/%E5%A4%A7%E4%BD%9B%E5%AF%BA/data=!4m2!3m1!1s0x3721ba8c098420bf:0x209601fa3a615ec4',
    },
    {
      name: 'Meili Snow Mountain Lookout',
      coordinates: [98.9114, 28.4463],
      mapsUrl: 'https://www.google.com/maps/place/Meili+Snow+Mountain+Lookout/data=!4m2!3m1!1s0x3718a139981180d3:0x5ab424c493326dc5',
    },
    {
      name: 'Impression Lijiang Theatre',
      coordinates: [100.2584, 27.0974],
      mapsUrl: 'https://www.google.com/maps/place/Impression+Lijiang+Theatre/data=!4m2!3m1!1s0x3720c0a0ca32d1d9:0xe24f7b8344bbb29f',
    },
    {
      name: 'Shangri-La City',
      category: 'area',
      coordinates: [99.7432, 27.8425],
      mapsUrl: 'https://www.google.com/maps/place/Shangri-La+City/data=!4m2!3m1!1s0x3721b477dcd8a971:0xd60b8c732cc4bf6',
    },
    {
      name: '噶丹松赞林',
      area: 'Shangri-La City',
      coordinates: [99.7054, 27.8169],
      mapsUrl: 'https://www.google.com/maps/place/%E5%99%B6%E4%B8%B9%E6%9D%BE%E8%B5%9E%E6%9E%97/data=!4m2!3m1!1s0x3721ba61e1ea6799:0x496043453ca25487',
    },
    {
      name: 'Tiger Leaping Gorge',
      coordinates: [100.1139, 27.1894],
      mapsUrl: 'https://www.google.com/maps/place/Tiger+Leaping+Gorge/data=!4m2!3m1!1s0x3720e825fc6ccfa9:0xb8609916f2ea8cca',
    },
    {
      name: 'Yulong Snow Mountain',
      coordinates: [100.175, 27.0983],
      mapsUrl: 'https://www.google.com/maps/place/Yulong+Snow+Mountain/data=!4m2!3m1!1s0x3720c3d93cf9e171:0xc41d19ba93078956',
    },
    {
      name: 'Lijiang',
      category: 'area',
      coordinates: [100.2271, 26.8565],
      mapsUrl: 'https://www.google.com/maps/place/Lijiang/data=!4m2!3m1!1s0x3720afe6400bd3e9:0xb8d458833d475da8',
    },
    {
      name: 'Blue Moon Valley',
      coordinates: [100.2447, 27.1258],
      mapsUrl: 'https://www.google.com/maps/place/Blue+Moon+Valley/data=!4m2!3m1!1s0x3720c089c0403b13:0x84bf7d7910d0c702',
    },
    {
      name: 'Lijiang Old Town',
      area: 'Lijiang',
      coordinates: [100.2359, 26.8718],
      mapsUrl: 'https://www.google.com/maps/place/Lijiang+Old+Town/data=!4m2!3m1!1s0x3720ca4152c9b79d:0xf4795f2d261f1138',
    },
    {
      name: 'Qingxi Reservoir',
      area: 'Lijiang',
      coordinates: [100.2298, 26.9006],
      mapsUrl: 'https://www.google.com/maps/place/Qingxi+Reservoir/data=!4m2!3m1!1s0x3720c98948efc4cb:0x4de0808310f57e18',
    },
    {
      name: '丽江黑龙潭',
      area: 'Lijiang',
      coordinates: [100.2334, 26.8834],
      mapsUrl: 'https://www.google.com/maps/place/%E4%B8%BD%E6%B1%9F%E9%BB%91%E9%BE%99%E6%BD%AD/data=!4m2!3m1!1s0x3720ca3cec93d463:0x85456ec3fe749495',
    },
    {
      name: 'Kunming',
      category: 'area',
      coordinates: [102.8332, 24.8797],
      mapsUrl: 'https://www.google.com/maps/place/Kunming/data=!4m2!3m1!1s0x36d083c31227d3cb:0xccb1f3a4984f0a36',
    },
  ],
}

export default trip
