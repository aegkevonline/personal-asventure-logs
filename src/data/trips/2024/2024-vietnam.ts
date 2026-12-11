import type { Trip } from '../../../types'

const trip: Trip = {
  id: '2024-vietnam',
  name: 'Northern Vietnam 2024',
  country: 'Vietnam',
  coordinates: [105.854, 21.0283],
  startDate: '2024-02-22',
  endDate: '2024-02-27',
  status: 'completed',
  summary: 'Sa Pa and Hanoi: Cat Cat Village, Fansipan, and the Old Quarter around Hoàn Kiếm Lake.',
  itinerary: [
    {
      date: '2024-02-22',
      title: 'Bangkok to Hanoi, night bus to Sa Pa',
      description: 'Evening flight from Don Mueang to Hanoi, then the overnight sleeping bus up to Sa Pa.',
    },
    {
      date: '2024-02-23',
      title: 'Sa Pa and Cat Cat Village',
      description: 'Checked in for two nights in Sa Pa, then down to Cat Cat Village.',
      stay: "Hotel Cat Cat Galerie d'Art",
      places: ['Cat Cat Village'],
    },
    {
      date: '2024-02-24',
      title: 'Fansipan',
      description: 'The morning up Fansipan, then back in town around Sa Pa Lake.',
      stay: "Hotel Cat Cat Galerie d'Art",
      places: ['Fansipan', 'Sa Pa Lake'],
    },
    {
      date: '2024-02-25',
      title: 'Sa Pa to Hanoi',
      description:
        'The sleeping bus back down to Hanoi, checked in for two nights, and an evening in the Old Quarter.',
      stay: 'Amorita Boutique Hotel',
      places: ['Hanoi Old Quarter'],
    },
    {
      date: '2024-02-26',
      title: 'Hanoi',
      description:
        "A full day in Hanoi: Ho Chi Minh's Mausoleum and the One Pillar Pagoda, Hoàn Kiếm Lake and Ngoc Son Temple, and the water puppets.",
      stay: 'Amorita Boutique Hotel',
      places: [
        "Ho Chi Minh's Mausoleum",
        'One Pillar Pagoda',
        'Hoàn Kiếm Lake',
        'Ngoc Son Temple',
        'Thang Long Water Puppet Theatre',
      ],
    },
    {
      date: '2024-02-27',
      title: 'Flight home',
      description: 'Checked out early for the morning flight from Hanoi back to Don Mueang.',
    },
  ],
  places: [
    {
      name: 'Amorita Boutique Hotel',
      category: 'accommodation',
      area: 'Hanoi',
      coordinates: [105.854, 21.032],
      mapsUrl:
        'https://www.google.com/maps/place/Amorita+Boutique+Hotel/data=!4m2!3m1!1s0x3135abc041e21387:0x830a9c04425c5440',
    },
    {
      name: 'Thang Long Water Puppet Theatre',
      area: 'Hanoi',
      coordinates: [105.8533, 21.0317],
      mapsUrl:
        'https://www.google.com/maps/place/Thang+Long+Water+Puppet+Theatre/data=!4m2!3m1!1s0x3135abc013454289:0x4e5ea7a5d23aad1c',
    },
    {
      name: 'Hanoi Old Quarter',
      area: 'Hanoi',
      coordinates: [105.85, 21.0353],
      mapsUrl:
        'https://www.google.com/maps/place/Hanoi+Old+Quarter/data=!4m2!3m1!1s0x3135abbe12384aa7:0x595317f27fe2548e',
    },
    {
      name: 'One Pillar Pagoda',
      area: 'Hanoi',
      coordinates: [105.8336, 21.0359],
      mapsUrl:
        'https://www.google.com/maps/place/One+Pillar+Pagoda/data=!4m2!3m1!1s0x3135aba1728475ed:0xdbe7366fe9dfc2ae',
    },
    {
      name: "Ho Chi Minh's Mausoleum",
      area: 'Hanoi',
      coordinates: [105.8347, 21.0369],
      mapsUrl:
        "https://www.google.com/maps/place/Ho+Chi+Minh's+Mausoleum/data=!4m2!3m1!1s0x3135aba15ec15d17:0x620e85c2cfe14d4c",
    },
    {
      name: 'Ngoc Son Temple',
      area: 'Hanoi',
      coordinates: [105.8524, 21.0307],
      mapsUrl:
        'https://www.google.com/maps/place/Ngoc+Son+Temple/data=!4m2!3m1!1s0x3135abc000809ea7:0xbb2716ec0282371d',
    },
    {
      name: 'Hoàn Kiếm Lake',
      area: 'Hanoi',
      coordinates: [105.8521, 21.0287],
      mapsUrl:
        'https://www.google.com/maps/place/Ho%C3%A0n+Ki%E1%BA%BFm+Lake/data=!4m2!3m1!1s0x3135ab953357c995:0x1babf6bb4f9a20e',
    },
    {
      name: 'Hanoi',
      category: 'area',
      coordinates: [105.8342, 21.0278],
      mapsUrl:
        'https://www.google.com/maps/place/Hanoi/data=!4m2!3m1!1s0x3135ab9bd9861ca1:0xe7887f7b72ca17a9',
    },
    {
      name: "Hotel Cat Cat Galerie d'Art",
      category: 'accommodation',
      area: 'Sa Pa',
      coordinates: [103.8399, 22.3329],
      mapsUrl:
        "https://www.google.com/maps/place/Hotel+Cat+Cat+Galerie+d'Art/data=!4m2!3m1!1s0x36cd41f42bf8ec73:0x14b0b82b8c4b1d4f",
    },
    {
      name: 'Sa Pa Lake',
      area: 'Sa Pa',
      coordinates: [103.8459, 22.3381],
      mapsUrl:
        'https://www.google.com/maps/place/Sa+Pa+Lake/data=!4m2!3m1!1s0x36cd41131fb96c33:0x2eff26a8a9070e0',
    },
    {
      name: 'Fansipan',
      area: 'Sa Pa',
      coordinates: [103.8355, 22.3323],
      mapsUrl:
        'https://www.google.com/maps/place/Fansipan/data=!4m2!3m1!1s0x36cd448786c84543:0x98e9595d4892bc5a',
    },
    {
      name: 'Moana Sapa - Checkin, Coffe and BBQ',
      category: 'restaurant',
      area: 'Sa Pa',
      coordinates: [103.846, 22.3274],
      mapsUrl:
        'https://www.google.com/maps/place/Moana+Sapa+-+Checkin,+Coffe+and+BBQ/data=!4m2!3m1!1s0x36cd414f8d144b39:0xe883d4d35db228da',
    },
    {
      name: 'Nhà hàng Hải Lâm',
      category: 'restaurant',
      area: 'Sa Pa',
      // 69 Xuân Viên, Sa Pa: pinned on Xuân Viên street (the building itself isn't mapped)
      coordinates: [103.8446, 22.3375],
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+h%C3%A0ng+H%E1%BA%A3i+L%C3%A2m+69+Xu%C3%A2n+Vi%C3%AAn+Sa+Pa',
    },
    {
      name: 'Sa Pa',
      category: 'area',
      coordinates: [103.8564, 22.3405],
      mapsUrl:
        'https://www.google.com/maps/place/Sa+Pa/data=!4m2!3m1!1s0x36cd416833ee9ad5:0xe1f42da2bbc76727',
    },
    {
      name: 'Cat Cat Village',
      area: 'Sa Pa',
      coordinates: [103.8325, 22.3301],
      mapsUrl:
        'https://www.google.com/maps/place/Cat+Cat+Village/data=!4m2!3m1!1s0x36cd4142ca3d7545:0xef763b1d2cb7b28e',
    },
  ],
}

export default trip
