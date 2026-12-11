import type { Trip } from '../../../types'

// TODO: placeholder dates (only the year 2026 is known); set the real start and end dates.
const trip: Trip = {
  id: '2026-canada',
  name: 'Canada 2026',
  country: 'Canada',
  place: 'Banff',
  coordinates: [-115.5721, 51.1751],
  startDate: '2026-01-01',
  endDate: '2026-01-01',
  status: 'in-progress',
  places: [
    {
      name: 'St. Jacobs Farmers\' Market',
      area: 'Waterloo',
      coordinates: [-80.5549, 43.5107],
      mapsUrl: 'https://www.google.com/maps/place/St.+Jacobs+Farmers\'+Market/data=!4m2!3m1!1s0x882bf179e806d471:0x8591dde29c821a93',
    },
    {
      name: 'Huron Natural Area',
      area: 'Waterloo',
      coordinates: [-80.4824, 43.3981],
      mapsUrl: 'https://www.google.com/maps/place/Huron+Natural+Area/data=!4m2!3m1!1s0x882bf5615c496093:0xdb391bf9029b6a6f',
    },
    {
      name: 'Toronto',
      category: 'area',
      coordinates: [-79.3884, 43.6548],
      mapsUrl: 'https://www.google.com/maps/place/Toronto/data=!4m2!3m1!1s0x89d4cb90d7c63ba5:0x323555502ab4c477',
    },
    {
      name: 'Bingemans Screampark',
      area: 'Waterloo',
      coordinates: [-80.4507, 43.474],
      mapsUrl: 'https://www.google.com/maps/place/Bingemans+Screampark/data=!4m2!3m1!1s0x882b8d848849fb65:0x18b294ae0e1cb072',
    },
    {
      name: 'Elora',
      category: 'area',
      coordinates: [-80.4307, 43.6836],
      mapsUrl: 'https://www.google.com/maps/place/Elora/data=!4m2!3m1!1s0x882b95680b5de4e3:0xca7090c4f856ac1a',
    },
    {
      name: 'Sauble Falls Provincial Park',
      coordinates: [-81.2568, 44.6741],
      mapsUrl: 'https://www.google.com/maps/place/Sauble+Falls+Provincial+Park/data=!4m2!3m1!1s0x8829d8a170ec644f:0x13fdb2ccd1633674',
    },
    {
      name: 'HI Calgary City Centre',
      category: 'accommodation',
      area: 'Calgary',
      coordinates: [-114.052, 51.0464],
      mapsUrl: 'https://www.google.com/maps/place/HI+Calgary+City+Centre/data=!4m2!3m1!1s0x53717aaab2354609:0x43bedc87d63bf251',
    },
    {
      name: 'Prince\'s Island Park',
      area: 'Calgary',
      coordinates: [-114.0703, 51.0556],
      mapsUrl: 'https://www.google.com/maps/place/Prince\'s+Island+Park/data=!4m2!3m1!1s0x53716ff0c9692da5:0x462bb4f2830cf847',
    },
    {
      name: 'HI Banff Alpine Centre',
      category: 'accommodation',
      area: 'Banff',
      coordinates: [-115.5482, 51.1852],
      mapsUrl: 'https://www.google.com/maps/place/HI+Banff+Alpine+Centre/data=!4m2!3m1!1s0x5370cbb19af89d61:0x54b36f2c773c780',
    },
    {
      name: 'South Lawson Peak',
      coordinates: [-115.1504, 50.726],
      mapsUrl: 'https://www.google.com/maps/place/South+Lawson+Peak/data=!4m2!3m1!1s0x5370f30f1c6e3b5b:0x918050201a593b76',
    },
    {
      name: 'Helen Lake Trail',
      coordinates: [-116.411, 51.6765],
      mapsUrl: 'https://www.google.com/maps/place/Helen+Lake+Trail/data=!4m2!3m1!1s0x537779f5d8b667f7:0xe15566af8bdb5bd',
    },
    {
      name: 'Cirque Peak',
      coordinates: [-116.4178, 51.6997],
      mapsUrl: 'https://www.google.com/maps/place/Cirque+Peak/data=!4m2!3m1!1s0x5377776dde8a56fb:0xf9188c23df956ecc',
    },
    {
      name: 'Lake Agnes',
      coordinates: [-116.247, 51.4151],
      mapsUrl: 'https://www.google.com/maps/place/Lake+Agnes/data=!4m2!3m1!1s0x53775d9877ae0965:0x6e28f13e42b4214',
    },
    {
      name: 'The little beehive',
      coordinates: [-116.2369, 51.4212],
      mapsUrl: 'https://www.google.com/maps/place/The+little+beehive/data=!4m2!3m1!1s0x53775d00798b1903:0x9a25467c6e9d1eff',
    },
    {
      name: 'Lake Louise',
      coordinates: [-116.1773, 51.4254],
      mapsUrl: 'https://www.google.com/maps/place/Lake+Louise/data=!4m2!3m1!1s0x53775d09d0b608b1:0x1d677badba49b72e',
    },
    {
      name: 'Mount St. Piran',
      coordinates: [-116.25, 51.42],
      mapsUrl: 'https://www.google.com/maps/place/Mount+St.+Piran/data=!4m2!3m1!1s0x53775d9bd9859c57:0x326e0eb51ec35676',
    },
    {
      name: 'Melissa\'s MisSteak',
      category: 'restaurant',
      area: 'Banff',
      coordinates: [-115.5711, 51.1769],
      mapsUrl: 'https://www.google.com/maps/place/Melissa\'s+MisSteak/data=!4m2!3m1!1s0x5370ca45ceae9b19:0xda0d218666188abb',
    },
    {
      name: 'The Grizzly House',
      category: 'restaurant',
      area: 'Banff',
      coordinates: [-115.5711, 51.1771],
      mapsUrl: 'https://www.google.com/maps/place/The+Grizzly+House/data=!4m2!3m1!1s0x5370ca45e5f3e127:0xfa4788470ae7857d',
    },
    {
      name: 'Simpson Pass',
      area: 'Banff',
      coordinates: [-115.8295, 51.0808],
      mapsUrl: 'https://www.google.com/maps/place/Simpson+Pass/data=!4m2!3m1!1s0x5370ae03c85d3e9f:0x61dd6c181fa249fa',
    },
    {
      name: 'Healy Pass Trail',
      area: 'Banff',
      coordinates: [-115.8746, 51.0995],
      mapsUrl: 'https://www.google.com/maps/place/Healy+Pass+Trail/data=!4m2!3m1!1s0x5370adeb1fd487cb:0x315d6c402ae5e13f',
    },
    {
      name: 'Johnston Canyon',
      area: 'Banff',
      coordinates: [-115.8399, 51.2455],
      mapsUrl: 'https://www.google.com/maps/place/Johnston+Canyon/data=!4m2!3m1!1s0x53774c0a78b99e5f:0xcdf7b71e1c62a13',
    },
    {
      name: 'Ink Pots',
      area: 'Banff',
      coordinates: [-115.8237, 51.2786],
      mapsUrl: 'https://www.google.com/maps/place/Ink+Pots/data=!4m2!3m1!1s0x53774bd64c89f157:0xc10ec5d0be929101',
    },
    {
      name: 'Tunnel Mountain',
      area: 'Banff',
      coordinates: [-115.5542, 51.1767],
      mapsUrl: 'https://www.google.com/maps/place/Tunnel+Mountain/data=!4m2!3m1!1s0x5370ca4b11bdbe4d:0x180856a1f1d32d02',
    },
    {
      name: 'Minnestimma Lake',
      coordinates: [-116.2213, 51.3344],
      mapsUrl: 'https://www.google.com/maps/place/Minnestimma+Lake/data=!4m2!3m1!1s0x53775be1a63c95e5:0x4cc33f83ae18005a',
    },
    {
      name: 'Moraine Lake',
      coordinates: [-116.186, 51.3217],
      mapsUrl: 'https://www.google.com/maps/place/Moraine+Lake/data=!4m2!3m1!1s0x53775bcbf58ee517:0x42c8a7a2c3c05c95',
    },
    {
      name: 'Vermilion Lakes',
      area: 'Banff',
      coordinates: [-115.5941, 51.1817],
      mapsUrl: 'https://www.google.com/maps/place/Vermilion+Lakes/data=!4m2!3m1!1s0x5370ca67158c025d:0x882e16a2c75c9857',
    },
    {
      name: 'Lake Minnewanka',
      area: 'Banff',
      coordinates: [-115.4609, 51.2562],
      mapsUrl: 'https://www.google.com/maps/place/Lake+Minnewanka/data=!4m2!3m1!1s0x5370d2948efafecd:0x648548874b447ec6',
    },
    {
      name: 'Two Jack Lake',
      area: 'Banff',
      coordinates: [-115.4966, 51.228],
      mapsUrl: 'https://www.google.com/maps/place/Two+Jack+Lake/data=!4m2!3m1!1s0x5370cc8e12b62883:0x1ee520f24743acb7',
    },
    {
      name: 'Surprise Corner Viewpoint',
      area: 'Banff',
      coordinates: [-115.5598, 51.1677],
      mapsUrl: 'https://www.google.com/maps/place/Surprise+Corner+Viewpoint/data=!4m2!3m1!1s0x5370ca30a59e2fcb:0xf383e3e221c19308',
    },
    {
      name: 'Bow Falls Viewpoint',
      area: 'Banff',
      coordinates: [-115.5601, 51.1657],
      mapsUrl: 'https://www.google.com/maps/place/Bow+Falls+Viewpoint/data=!4m2!3m1!1s0x5370ca3a5d181705:0xe99aab8726de268c',
    },
    {
      name: 'Laurel Creek Reservoir',
      area: 'Waterloo',
      coordinates: [-80.5765, 43.4803],
      mapsUrl: 'https://www.google.com/maps/place/Laurel+Creek+Reservoir/data=!4m2!3m1!1s0x882bf1001458669b:0x6443e255f76631ca',
    },
    {
      name: 'The Waterloo GeoTime Trail',
      area: 'Waterloo',
      coordinates: [-80.5969, 43.4596],
      mapsUrl: 'https://www.google.com/maps/place/The+Waterloo+GeoTime+Trail/data=!4m2!3m1!1s0x882bf718594beb79:0xd95c6d6fb5c22324',
    },
  ],
}

export default trip
