import type { Trip } from '../../../types'

// TODO: the CSV has no year; set the real start and end dates.
const trip: Trip = {
  id: '2026-thailand',
  name: 'Thailand',
  country: 'Thailand',
  place: 'Phayao',
  coordinates: [100.1855, 19.3417],
  startDate: '2026-01-01',
  endDate: '2026-01-01',
  status: 'in-progress',
  places: [
    {
      name: 'Doi Thu Le',
      coordinates: [97.9971, 17.5992],
      mapsUrl: 'https://www.google.com/maps/place/Doi+Thu+Le/data=!4m2!3m1!1s0x30dcb9872c29f043:0xd00edd58ff1ad31b',
    },
    {
      name: 'ดอยจอวาเล',
      coordinates: [98.0139, 17.592],
      mapsUrl: 'https://www.google.com/maps/place/%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%88%E0%B8%AD%E0%B8%A7%E0%B8%B2%E0%B9%80%E0%B8%A5/data=!4m2!3m1!1s0x30dcb946623a569b:0x37b144f4aa5ede39',
    },
    {
      name: 'ลานกางเต็นท์&ล่องแก่งชุมชนแม่น้ำน้อย',
      category: 'accommodation',
      coordinates: [98.8009, 14.4486],
      mapsUrl: 'https://www.google.com/maps/place/%E0%B8%A5%E0%B8%B2%E0%B8%99%E0%B8%81%E0%B8%B2%E0%B8%87%E0%B9%80%E0%B8%95%E0%B9%87%E0%B8%99%E0%B8%97%E0%B9%8C%26%E0%B8%A5%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%81%E0%B8%81%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B8%E0%B8%A1%E0%B8%8A%E0%B8%99%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%99%E0%B9%89%E0%B8%AD%E0%B8%A2/data=!4m2!3m1!1s0x30e441cb9f83e35d:0xec9168af602a20f4',
    },
    {
      name: 'Phu Soi Dao',
      coordinates: [100.9463, 17.6985],
      mapsUrl: 'https://www.google.com/maps/place/Phu+Soi+Dao/data=!4m2!3m1!1s0x3120ca8d40b6e9ff:0x1f68ee68fcdcfbd3',
    },
    {
      name: 'ผานารายณ์ เขาหลวงสุโขทัย อช.รามคำแหง',
      coordinates: [99.6769, 16.8661],
      mapsUrl: 'https://www.google.com/maps/place/%E0%B8%9C%E0%B8%B2%E0%B8%99%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A2%E0%B8%93%E0%B9%8C+%E0%B9%80%E0%B8%82%E0%B8%B2%E0%B8%AB%E0%B8%A5%E0%B8%A7%E0%B8%87%E0%B8%AA%E0%B8%B8%E0%B9%82%E0%B8%82%E0%B8%97%E0%B8%B1%E0%B8%A2+%E0%B8%AD%E0%B8%8A.%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%84%E0%B8%B3%E0%B9%81%E0%B8%AB%E0%B8%87/data=!4m2!3m1!1s0x30de4548ab699e97:0x346457462170dd90',
    },
    {
      name: 'Phayao Lake',
      coordinates: [99.8667, 19.1667],
      mapsUrl: 'https://www.google.com/maps/place/Phayao+Lake/data=!4m2!3m1!1s0x30d9d30494212187:0xacf1cf3fb5963fbc',
    },
    {
      name: 'Lomsak Cliff',
      coordinates: [101.7267, 16.8597],
      mapsUrl: 'https://www.google.com/maps/place/Lomsak+Cliff/data=!4m2!3m1!1s0x31219f4b0260f3df:0x2d0cc21201e044d6',
    },
    {
      name: 'Doi Luang',
      coordinates: [99.7591, 19.1333],
      mapsUrl: 'https://www.google.com/maps/place/Doi+Luang/data=!4m2!3m1!1s0x30d9d030574812b7:0x83d88a70c7ae7797',
    },
    {
      name: 'ดอยหนอก',
      coordinates: [99.7581, 19.1564],
      mapsUrl: 'https://www.google.com/maps/place/%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AB%E0%B8%99%E0%B8%AD%E0%B8%81/data=!4m2!3m1!1s0x30d9d05060bda78b:0xee62b68d6d1703a3',
    },
    {
      name: 'Ramkhamhaeng National Park',
      coordinates: [99.6931, 16.8774],
      mapsUrl: 'https://www.google.com/maps/place/Ramkhamhaeng+National+Park/data=!4m2!3m1!1s0x30de5f300ef8ab41:0xe128ea3f27a278eb',
    },
    {
      name: 'Monsailom',
      coordinates: [98.8123, 18.9316],
      mapsUrl: 'https://www.google.com/maps/place/Monsailom/data=!4m2!3m1!1s0x30da4110f7628c1b:0xa54e1676f0c571c1',
    },
    {
      name: 'KHAOYAI11 ORGANIC FARMSTAY',
      category: 'accommodation',
      coordinates: [101.3996, 14.5778],
      mapsUrl: 'https://www.google.com/maps/place/KHAOYAI11+ORGANIC+FARMSTAY/data=!4m2!3m1!1s0x311c2df05ae4de8d:0x2ddcbe1132097884',
    },
    {
      name: 'สวนดอกไม้ป้างฮวา',
      coordinates: [98.8026, 18.9521],
      mapsUrl: 'https://www.google.com/maps/place/%E0%B8%AA%E0%B8%A7%E0%B8%99%E0%B8%94%E0%B8%AD%E0%B8%81%E0%B9%84%E0%B8%A1%E0%B9%89%E0%B8%9B%E0%B9%89%E0%B8%B2%E0%B8%87%E0%B8%AE%E0%B8%A7%E0%B8%B2/data=!4m2!3m1!1s0x30da41e4ce449aff:0x951a1ef89bfeadf7',
    },
    {
      name: 'Udon Thani Yellow Duck',
      coordinates: [102.7804, 17.4192],
      mapsUrl: 'https://www.google.com/maps/place/Udon+Thani+Yellow+Duck/data=!4m2!3m1!1s0x31239d6b63df3399:0x9957552019d52c3b',
    },
    {
      name: 'Chokchai Farm',
      coordinates: [101.3485, 14.6548],
      mapsUrl: 'https://www.google.com/maps/place/Chokchai+Farm/data=!4m2!3m1!1s0x311c2cabaeff166b:0x771570c48dbbb402',
    },
    {
      name: 'น้ำตกช่องลม',
      coordinates: [101.3386, 14.32],
      mapsUrl: 'https://www.google.com/maps/place/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%8A%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%A5%E0%B8%A1/data=!4m2!3m1!1s0x311db52edaadd90f:0xf55d6b1f43e86df2',
    },
    {
      name: 'Khun Dan Prakarn Chon Dam',
      coordinates: [101.3213, 14.3141],
      mapsUrl: 'https://www.google.com/maps/place/Khun+Dan+Prakarn+Chon+Dam/data=!4m2!3m1!1s0x311db4bfbc7adfc7:0xc586dcf6cf6c2947',
    },
    {
      name: 'Mon Jam',
      coordinates: [98.8224, 18.9358],
      mapsUrl: 'https://www.google.com/maps/place/Mon+Jam/data=!4m2!3m1!1s0x30da406380ac6161:0xabb0ec025d7e8299',
    },
  ],
}

export default trip
