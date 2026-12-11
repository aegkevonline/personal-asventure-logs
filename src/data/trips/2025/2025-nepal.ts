import type { Trip } from '../../../types'

// TODO: placeholder dates (only the year 2025 is known); set the real start and end dates.
const trip: Trip = {
  id: '2025-nepal',
  name: 'Nepal 2025',
  country: 'Nepal',
  place: 'Kathmandu',
  coordinates: [85.3206, 27.7083],
  startDate: '2025-01-01',
  endDate: '2025-01-01',
  status: 'in-progress',
  summary: 'Saved places from all visits (2023, 2025).',
  places: [
    {
      name: 'Kathmandu',
      category: 'area',
      coordinates: [85.3222, 27.7103],
      mapsUrl: 'https://www.google.com/maps/place/Kathmandu/data=!4m2!3m1!1s0x39eb198a307baabf:0xb5137c1bf18db1ea',
    },
    {
      name: 'Namche Bazar',
      category: 'area',
      coordinates: [86.714, 27.8069],
      mapsUrl: 'https://www.google.com/maps/place/Namche+Bazar/data=!4m2!3m1!1s0x39e908ea1c516e9b:0x7cadd8eabc521090',
    },
    {
      name: 'Milinggo',
      area: 'Dingboche',
      coordinates: [86.7782, 27.8452],
      mapsUrl: 'https://www.google.com/maps/place/Milinggo/data=!4m2!3m1!1s0x39e907abc13254a9:0x2febc6857d4d75de',
    },
    {
      name: 'Everest Base Camp',
      area: 'Gorakshep',
      coordinates: [86.8297, 27.9812],
      mapsUrl: 'https://www.google.com/maps/place/Everest+Base+Camp/data=!4m2!3m1!1s0x39e9a9327a984be7:0x1f5047197a212375',
    },
    {
      name: 'Gorakshep',
      category: 'area',
      coordinates: [86.8286, 27.9811],
      mapsUrl: 'https://www.google.com/maps/place/Gorakshep/data=!4m2!3m1!1s0x39e9abf894f36ec3:0xdd678a8165d80d8f',
    },
    {
      name: 'Lobuche',
      category: 'area',
      coordinates: [86.8104, 27.9485],
      mapsUrl: 'https://www.google.com/maps/place/Lobuche/data=!4m2!3m1!1s0x39e9a922f2931e87:0x62a425d376f6179',
    },
    {
      name: 'Dingboche',
      category: 'area',
      coordinates: [86.8314, 27.8923],
      mapsUrl: 'https://www.google.com/maps/place/Dingboche/data=!4m2!3m1!1s0x39e9aa0632019e39:0x4bccd2bced85fd98',
    },
    {
      name: 'Phakding',
      category: 'area',
      coordinates: [86.7126, 27.74],
      mapsUrl: 'https://www.google.com/maps/place/Phakding/data=!4m2!3m1!1s0x39e90fa609fe4225:0x139179ed79787338',
    },
    {
      name: 'Lukla',
      category: 'area',
      coordinates: [86.7278, 27.6857],
      mapsUrl: 'https://www.google.com/maps/place/Lukla/data=!4m2!3m1!1s0x39e90fdf4a7b4ca5:0x9abdbcfe5ca0c215',
    },
    {
      name: 'Ramechhap',
      category: 'area',
      coordinates: [86.1039, 27.3193],
      mapsUrl: 'https://www.google.com/maps/place/Ramechhap/data=!4m2!3m1!1s0x39ebefc89fa6bb31:0xa5c0d047f0aab6d1',
    },
    {
      name: 'Kathmandu Garden Home - Your home in Nepal is KG Home',
      category: 'accommodation',
      area: 'Kathmandu',
      coordinates: [85.3096, 27.7173],
      mapsUrl: 'https://www.google.com/maps/place/Kathmandu+Garden+Home+-+Your+home+in+Nepal+is+KG+Home/data=!4m2!3m1!1s0x39eb18e348e43877:0x7d5341b49ab4aa96',
    },
    {
      name: 'Hotel Crystal Palace',
      category: 'accommodation',
      area: 'Pokhara',
      coordinates: [83.9586, 28.2147],
      mapsUrl: 'https://www.google.com/maps/place/Hotel+Crystal+Palace/data=!4m2!3m1!1s0x3995951e7e9b7605:0xaee8aa23863082cc',
    },
    {
      name: 'Thamel',
      area: 'Kathmandu',
      coordinates: [85.3123, 27.7154],
      mapsUrl: 'https://www.google.com/maps/place/Thamel/data=!4m2!3m1!1s0x39eb18fcb77fd4bd:0x58099b1deffed8d4',
    },
    {
      name: 'Kathmandu Durbar Square',
      area: 'Kathmandu',
      coordinates: [85.3075, 27.7043],
      mapsUrl: 'https://www.google.com/maps/place/Kathmandu+Durbar+Square/data=!4m2!3m1!1s0x39eb1857d1f77871:0xc5b0391005a641fd',
    },
    {
      name: 'Mardi Himal View Point',
      coordinates: [83.8785, 28.4496],
      mapsUrl: 'https://www.google.com/maps/place/Mardi+Himal+View+Point/data=!4m2!3m1!1s0x3995f5fa71cc3113:0x25d5b5c4b576d8bd',
    },
    {
      name: 'Mardi Himal High Camp',
      coordinates: [83.8691, 28.4342],
      mapsUrl: 'https://www.google.com/maps/place/Mardi+Himal+High+Camp/data=!4m2!3m1!1s0x3995f34f752c750f:0x7ed400e79846046b',
    },
    {
      name: 'Sidhing',
      area: 'Pokhara',
      coordinates: [83.8743, 28.3861],
      mapsUrl: 'https://www.google.com/maps/place/Sidhing/data=!4m2!3m1!1s0x3995f38e1e195387:0x32db38e425f3200f',
    },
    {
      name: 'Mardi Himal Low Camp',
      area: 'Pokhara',
      coordinates: [83.8568, 28.4032],
      mapsUrl: 'https://www.google.com/maps/place/Mardi+Himal+Low+Camp/data=!4m2!3m1!1s0x3995f3429ac63fa3:0x42d020f2b2ed486',
    },
    {
      name: 'Forest Camp',
      area: 'Pokhara',
      coordinates: [83.8434, 28.3831],
      mapsUrl: 'https://www.google.com/maps/place/Forest+Camp/data=!4m2!3m1!1s0x3995f188fb624055:0x130b204285acc37b',
    },
    {
      name: 'Pitam Deurali View Point',
      area: 'Pokhara',
      coordinates: [83.8279, 28.328],
      mapsUrl: 'https://www.google.com/maps/place/Pitam+Deurali+View+Point/data=!4m2!3m1!1s0x3995ef51b63ebad9:0xb7ade1def3d88962',
    },
    {
      name: 'Pothana',
      area: 'Pokhara',
      coordinates: [83.8303, 28.3132],
      mapsUrl: 'https://www.google.com/maps/place/Pothana/data=!4m2!3m1!1s0x3995ee68bcea5e7b:0xce8a3d10f838b9f3',
    },
    {
      name: 'Phewa Lake',
      area: 'Pokhara',
      coordinates: [83.9453, 28.2154],
      mapsUrl: 'https://www.google.com/maps/place/Phewa+Lake/data=!4m2!3m1!1s0x39959520918498bb:0xfca6adfa336fd6c7',
    },
    {
      name: 'Pokhara',
      category: 'area',
      coordinates: [83.9856, 28.2096],
      mapsUrl: 'https://www.google.com/maps/place/Pokhara/data=!4m2!3m1!1s0x3995937bbf0376ff:0xf6cf823b25802164',
    },
  ],
}

export default trip
