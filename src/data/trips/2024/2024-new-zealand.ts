import type { Trip } from '../../../types'
import drives, { flights } from '../../drives/2024-new-zealand'
import queenstownHillTrack from '../../tracks/queenstown-hill'
import benLomondTrack from '../../tracks/ben-lomond'
import lakeAltaTrack from '../../tracks/lake-alta'
import lakeMarianTrack from '../../tracks/lake-marian'
import lakeGunnTrack from '../../tracks/lake-gunn'
import robRoyTrack from '../../tracks/rob-roy'
import aspiringHutTrack from '../../tracks/aspiring-hut'
import roysPeakTrack from '../../tracks/roys-peak'
import hookerValleyTrack from '../../tracks/hooker-valley'
import tasmanGlacierViewTrack from '../../tracks/tasman-glacier-view'

const trip: Trip = {
  id: '2024-new-zealand',
  name: 'New Zealand 2024',
  country: 'New Zealand',
  coordinates: [168.661, -45.0322],
  startDate: '2024-11-17',
  endDate: '2024-11-29',
  status: 'completed',
  summary:
    'A South Island road trip from Queenstown to Christchurch: Milford Sound, Haast Pass, Roys Peak and the Hooker Valley under Aoraki / Mount Cook.',
  itinerary: [
    {
      date: '2024-11-17',
      drive: drives['2024-11-17'],
      flights: flights['2024-11-17'],
      title: 'Arrival in Queenstown',
      description:
        'Flew in from Bangkok and landed in Queenstown in the afternoon, then down to the bay on Lake Wakatipu.',
      stay: 'LyLo Queenstown',
      places: ['Queenstown Bay Beach', 'Lake Wakatipu'],
    },
    {
      date: '2024-11-18',
      title: 'Queenstown',
      description:
        'Up the Skyline gondola and on to Ben Lomond, then Queenstown Gardens and dinner at Sunfire.',
      stay: 'LyLo Queenstown',
      places: ['Skyline Queenstown', 'Ben Lomond', 'Queenstown Gardens', 'Sunfire Queenstown'],
    },
    {
      date: '2024-11-19',
      drive: drives['2024-11-19'],
      title: 'Arrowtown',
      description:
        'Out to the old gold-mining town of Arrowtown and lunch at The Fork And Tap, then back to Queenstown for Flame Bar & Grill.',
      stay: 'LyLo Queenstown',
      places: ['Arrowtown', 'The Fork And Tap', 'Flame Bar & Grill'],
    },
    {
      date: '2024-11-20',
      drive: drives['2024-11-20'],
      title: 'Queenstown Hill and Moke Lake',
      description: 'Up Queenstown Hill, then out to Moke Lake for the night under canvas.',
      stay: 'Glam Camping Queenstown',
      places: ['Queenstown Hill Summit', 'Moke Lake'],
    },
    {
      date: '2024-11-21',
      drive: drives['2024-11-21'],
      title: 'Lake Alta',
      description: 'Fergburger, then the walk up to Lake Alta below The Remarkables.',
      stay: 'Hampshire Holiday Parks - Queenstown Lakeview',
      places: ['Fergburger', 'Lake Alta'],
    },
    {
      date: '2024-11-22',
      drive: drives['2024-11-22'],
      title: 'Queenstown to the Eglinton Valley',
      description:
        'The Kawarau bungy bridge, then down to Te Anau and up the Milford road: Mirror Lakes, the Eglinton Valley and the walk to Lake Marian.',
      stay: 'Eglinton Valley Camp',
      places: [
        'AJ Hackett Kawarau Bungy Centre',
        'Lake Te Anau',
        'Mirror Lakes',
        'Eglinton Valley',
        'Lake Marian',
      ],
    },
    {
      date: '2024-11-23',
      drive: drives['2024-11-23'],
      title: 'Milford Sound to Wānaka',
      description:
        'Milford Sound in the morning, Lake Gunn and Lake Fergus on the way back out, then the long drive to Wānaka over the Cardrona road.',
      stay: 'Mountain View Backpackers Wānaka',
      places: [
        'Milford Sound / Piopiotahi',
        'Lake Gunn',
        'Lake Gunn Nature Walk',
        'Lake Fergus',
        'Cardrona Bra Fence',
      ],
    },
    {
      date: '2024-11-24',
      drive: drives['2024-11-24'],
      title: 'Haast Pass',
      description:
        'Over Haast Pass to Roaring Billy Falls and back, stopping at the waterfalls and chasms along the road, then Lake Hāwea and the Wānaka Tree at the end of the day.',
      stay: 'Hampshire Holiday Parks - Wanaka',
      places: [
        "Wilson's Creek Chasm",
        'Roaring Billy Falls',
        'Haast River Viewpoint',
        'Thunder Creek Falls',
        'Fantail Falls',
        'Lake Hāwea',
        'Lake Wānaka',
        '#ThatWanakaTree',
      ],
    },
    {
      date: '2024-11-25',
      drive: drives['2024-11-25'],
      title: 'Mt Aspiring National Park',
      description: 'Up the Matukituki Valley to Aspiring Hut, with Wishbone Falls on the road in.',
      stay: 'Mountain View Backpackers Wānaka',
      places: ['Aspiring Hut', 'Wishbone falls'],
    },
    {
      date: '2024-11-26',
      drive: drives['2024-11-26'],
      title: 'Roys Peak',
      description: 'The long climb up Roys Peak above Lake Wānaka.',
      stay: 'The Brownston',
      places: ['Roys Peak'],
    },
    {
      date: '2024-11-27',
      drive: drives['2024-11-27'],
      title: 'Wānaka to Omarama',
      description: 'The Rob Roy Glacier Track in the morning, then over Lindis Pass to the Clay Cliffs.',
      stay: 'Discovery Countrytime Hotel Omarama',
      places: ['Rob Roy Glacier Track', 'Lindis Pass Viewpoint', 'Clay Cliffs'],
    },
    {
      date: '2024-11-28',
      drive: drives['2024-11-28'],
      title: 'Aoraki / Mount Cook to Tekapo',
      description:
        'Along Lake Pukaki to Aoraki / Mount Cook: the Hooker Valley Track past Mueller Lake, then the Tasman Glacier and the Blue Lakes. Salmon on the canal, then the Church of the Good Shepherd at Tekapo.',
      stay: 'Tailor Made Tekapo Accommodation - Guesthouse & Hostel',
      places: [
        'Lake Pukaki',
        'Aoraki / Mount Cook',
        'Mueller Lake',
        'Hooker Lake',
        'Tasman Glacier View',
        'Tasman Glacier View near the lake',
        'Blue Lakes',
        'High Country Salmon',
        'The Church of the Good Shepherd',
      ],
    },
    {
      date: '2024-11-29',
      drive: drives['2024-11-29'],
      flights: flights['2024-11-29'],
      title: 'Tekapo to Christchurch',
      description:
        'Astro Cafe on Mt John, then out across the Mackenzie Basin to Christchurch, and the night at the airport for the early flight home.',
      places: ['Astro Cafe', 'Three Creeks, Vintage Garage Decor', 'Christchurch'],
    },
  ],
  places: [
    {
      name: 'Queenstown',
      category: 'area',
      coordinates: [168.6615, -45.0302],
      mapsUrl:
        'https://www.google.com/maps/place/Queenstown/data=!4m2!3m1!1s0xa9d51df1d7a8de5f:0x500ef868479a600',
    },
    {
      name: 'Arrowtown',
      category: 'area',
      coordinates: [168.8283, -44.9425],
      mapsUrl:
        'https://www.google.com/maps/place/Arrowtown/data=!4m2!3m1!1s0xa9d5187c70c4551b:0x500ef8684795cf0',
    },
    {
      name: 'Te Anau',
      category: 'area',
      coordinates: [167.718, -45.4144],
      mapsUrl:
        'https://www.google.com/maps/place/Te+Anau/data=!4m2!3m1!1s0xa9d46d2095665e6b:0x500ef868479b450',
    },
    {
      name: 'Milford Road',
      category: 'area',
      coordinates: [167.9943, -45.0623],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Milford+Road%2C+Fiordland',
    },
    {
      name: 'Wānaka',
      category: 'area',
      coordinates: [169.1417, -44.6943],
      mapsUrl:
        'https://www.google.com/maps/place/W%C4%81naka/data=!4m2!3m1!1s0xa9d5461db9ec2d6f:0x500ef868479c1e0',
    },
    {
      name: 'Haast Pass',
      category: 'area',
      coordinates: [169.3531, -44.1047],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Haast+Pass+%2F+Tioripatea',
    },
    {
      name: 'Mt Aspiring National Park',
      category: 'area',
      coordinates: [168.7434, -44.5099],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mount+Aspiring+National+Park',
    },
    {
      name: 'Aoraki / Mount Cook',
      category: 'area',
      coordinates: [170.1418, -43.595],
      mapsUrl:
        'https://www.google.com/maps/place/Aoraki+%2F+Mount+Cook/data=!4m2!3m1!1s0x6d2a4b52ee3dcee5:0x6a4e3bb0db9dead4',
    },
    {
      name: 'Tekapo',
      category: 'area',
      coordinates: [170.4762, -44.004],
      mapsUrl:
        'https://www.google.com/maps/place/Tekapo/data=!4m2!3m1!1s0x6d2baa0a7e947bdf:0x500ef868479e5f0',
    },
    {
      name: 'Christchurch',
      category: 'area',
      coordinates: [172.6366, -43.532],
      mapsUrl:
        'https://www.google.com/maps/place/Christchurch/data=!4m2!3m1!1s0x6d322f4863c5ed01:0x500ef8684799945',
    },
    {
      name: 'Tasman Glacier View',
      area: 'Aoraki / Mount Cook',
      coordinates: [170.1684, -43.696],
      mapsUrl:
        'https://www.google.com/maps/place/Tasman+Glacier+View/data=!4m2!3m1!1s0x6d2bb5c12c11ebab:0x640ef9659a94fde7',
    },
    {
      name: 'Mueller Lake',
      area: 'Aoraki / Mount Cook',
      coordinates: [170.0884, -43.7047],
      mapsUrl:
        'https://www.google.com/maps/place/Mueller+Lake/data=!4m2!3m1!1s0x6d2a4b2c4dfc6ba3:0x2a00ef86ab63e6c0',
    },
    {
      name: 'Lake Fergus',
      area: 'Milford Road',
      coordinates: [168.1118, -44.8446],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Fergus/data=!4m2!3m1!1s0xa9d5b7e1aa25bae7:0x2a00ef86ab6449a0',
    },
    {
      name: 'Lake Gunn',
      area: 'Milford Road',
      coordinates: [168.0903, -44.8759],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Gunn/data=!4m2!3m1!1s0xa9d5c9d9bab4169f:0x2a00ef86ab644bd0',
    },
    {
      name: 'Flame Bar & Grill',
      category: 'restaurant',
      area: 'Queenstown',
      coordinates: [168.6578, -45.0331],
      mapsUrl:
        'https://www.google.com/maps/place/Flame+Bar+%26+Grill/data=!4m2!3m1!1s0xa9d51d810c052dd1:0x7d017d1dead3928a',
    },
    {
      name: 'The Fork And Tap',
      category: 'restaurant',
      area: 'Arrowtown',
      coordinates: [168.8339, -44.9387],
      mapsUrl:
        'https://www.google.com/maps/place/The+Fork+And+Tap/data=!4m2!3m1!1s0xa9d5187fb8212069:0xd5753b2ed898605c',
    },
    {
      name: 'Fergburger',
      category: 'restaurant',
      area: 'Queenstown',
      coordinates: [168.6585, -45.0317],
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Fergburger%2C+42+Shotover+Street%2C+Queenstown',
    },
    {
      name: 'Sunfire Queenstown',
      category: 'restaurant',
      area: 'Queenstown',
      coordinates: [168.6579, -45.0332],
      mapsUrl:
        'https://www.google.com/maps/place/Sunfire+Queenstown/data=!4m2!3m1!1s0xa9d51dfc9c753bdb:0xaffc5c5aee23d875',
    },
    {
      name: 'Tailor Made Tekapo Accommodation - Guesthouse & Hostel',
      category: 'accommodation',
      area: 'Tekapo',
      coordinates: [170.4757, -44.0067],
      mapsUrl:
        'https://www.google.com/maps/place/Tailor+Made+Tekapo+Accommodation+-+Guesthouse+%26+Hostel/data=!4m2!3m1!1s0x6d2b755dde40affd:0x422df328b636138b',
    },
    {
      name: 'Astro Cafe',
      category: 'restaurant',
      area: 'Tekapo',
      coordinates: [170.465, -43.9857],
      mapsUrl:
        'https://www.google.com/maps/place/Astro+Cafe/data=!4m2!3m1!1s0x6d2baa0a7e2f503d:0x61e2d1c800d764de',
    },
    {
      name: 'Three Creeks, Vintage Garage Decor',
      area: 'Tekapo',
      coordinates: [170.6531, -44.0895],
      mapsUrl:
        'https://www.google.com/maps/place/Three+Creeks,+Vintage+Garage+Decor/data=!4m2!3m1!1s0x6d2b79f50000ce29:0xadb41743d776f988',
    },
    {
      name: 'High Country Salmon',
      area: 'Tekapo',
      coordinates: [170.0845, -44.2911],
      mapsUrl:
        'https://www.google.com/maps/place/High+Country+Salmon/data=!4m2!3m1!1s0x6d2adf93b2460ddd:0x41e35fecbe705d5f',
    },
    {
      name: 'Lake Pukaki',
      area: 'Tekapo',
      coordinates: [170.1652, -44.0697],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Pukaki/data=!4m2!3m1!1s0x6d2b015eeca77a23:0x2a00ef86ab63f660',
    },
    {
      name: 'The Church of the Good Shepherd',
      area: 'Tekapo',
      coordinates: [170.4825, -44.0034],
      mapsUrl:
        'https://www.google.com/maps/place/The+Church+of+the+Good+Shepherd/data=!4m2!3m1!1s0x6d2b7561f47ae97d:0xf88a32d746ffcc02',
    },
    {
      name: 'Blue Lakes',
      area: 'Aoraki / Mount Cook',
      coordinates: [170.164, -43.6929],
      mapsUrl:
        'https://www.google.com/maps/place/Blue+Lakes/data=!4m2!3m1!1s0x6d2bb5f24bf879f1:0x6db1e0316e41b210',
    },
    {
      name: 'Tasman Glacier View near the lake',
      area: 'Aoraki / Mount Cook',
      coordinates: [170.17, -43.7029],
      mapsUrl:
        'https://www.google.com/maps/place/Tasman+Glacier+View+near+the+lake/data=!4m2!3m1!1s0x6d2bb5ee6adab5bd:0xcdf0fae1d8c68730',
    },
    {
      name: 'Hooker Lake',
      area: 'Aoraki / Mount Cook',
      coordinates: [170.1108, -43.6782],
      mapsUrl:
        'https://www.google.com/maps/place/Hooker+Lake/data=!4m2!3m1!1s0x6d2bb548d6d286bd:0x2a00ef86ab63e4b0',
    },
    {
      name: 'Discovery Countrytime Hotel Omarama',
      category: 'accommodation',
      coordinates: [169.9753, -44.4847],
      mapsUrl:
        'https://www.google.com/maps/place/Discovery+Countrytime+Hotel+Omarama/data=!4m2!3m1!1s0x6d2ad3d800532423:0x4c4444477b83fd04',
    },
    {
      name: 'Clay Cliffs',
      area: 'Tekapo',
      coordinates: [169.867, -44.489],
      mapsUrl:
        'https://www.google.com/maps/place/Clay+Cliffs/data=!4m2!3m1!1s0x6d2ad10f27b7f025:0x90ccb8fb43211c0',
    },
    {
      name: 'Lindis Pass Viewpoint',
      area: 'Wānaka',
      coordinates: [169.6453, -44.588],
      mapsUrl:
        'https://www.google.com/maps/place/Lindis+Pass+Viewpoint/data=!4m2!3m1!1s0xa82aa146df4736a5:0x5c1007f3174e73a',
    },
    {
      name: 'Mountain View Backpackers Wānaka',
      category: 'accommodation',
      area: 'Wānaka',
      coordinates: [169.1396, -44.6955],
      mapsUrl:
        'https://www.google.com/maps/place/Mountain+View+Backpackers+W%C4%81naka/data=!4m2!3m1!1s0xa9d54f46686fe6d5:0xaf62be091ab68b85',
    },
    {
      name: 'Hampshire Holiday Parks - Wanaka',
      category: 'accommodation',
      area: 'Wānaka',
      coordinates: [169.1282, -44.7014],
      mapsUrl:
        'https://www.google.com/maps/place/Hampshire+Holiday+Parks+-+Wanaka/data=!4m2!3m1!1s0xa9d54f5224eb35bf:0x6255c6a5de535c54',
    },
    {
      name: 'The Brownston',
      category: 'accommodation',
      area: 'Wānaka',
      coordinates: [169.1352, -44.6971],
      mapsUrl:
        'https://www.google.com/maps/place/The+Brownston/data=!4m2!3m1!1s0xa9d54f3d9fa0aa89:0x9eeeaf0a66ace76d',
    },
    {
      name: 'Roys Peak',
      area: 'Wānaka',
      coordinates: [169.05, -44.7],
      mapsUrl:
        'https://www.google.com/maps/place/Roys+Peak/data=!4m2!3m1!1s0xa9d5469fa42264b5:0xe6ef50dbcb0458ea',
    },
    {
      name: 'Wishbone falls',
      area: 'Mt Aspiring National Park',
      coordinates: [168.7702, -44.5083],
      mapsUrl:
        'https://www.google.com/maps/place/Wishbone+falls/data=!4m2!3m1!1s0xa9d57c89c3f26983:0x9cca1a1d0d807ad2',
    },
    {
      name: 'Aspiring Hut',
      area: 'Mt Aspiring National Park',
      coordinates: [168.6602, -44.4771],
      mapsUrl:
        'https://www.google.com/maps/place/Aspiring+Hut/data=!4m2!3m1!1s0xa9d57f74791f59d1:0xd3761f1c12a5ecdd',
    },
    {
      name: 'Lake Te Anau',
      area: 'Te Anau',
      coordinates: [167.75, -45.2138],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Te+Anau/data=!4m2!3m1!1s0xa9d43c8fd6a72f73:0x2a00ef86ab64da80',
    },
    {
      name: 'Cardrona Bra Fence',
      area: 'Wānaka',
      coordinates: [169.0188, -44.8636],
      mapsUrl:
        'https://www.google.com/maps/place/Cardrona+Bra+Fence/data=!4m2!3m1!1s0xa9d53a39dc8caa27:0x977fd0dd775b5378',
    },
    {
      name: 'Fantail Falls',
      area: 'Haast Pass',
      coordinates: [169.3867, -44.0772],
      mapsUrl:
        'https://www.google.com/maps/place/Fantail+Falls/data=!4m2!3m1!1s0x6d2a9d66d45f8251:0xe2f833375706428b',
    },
    {
      name: '#ThatWanakaTree',
      area: 'Wānaka',
      coordinates: [169.1176, -44.6983],
      mapsUrl:
        'https://www.google.com/maps/place/%23ThatWanakaTree/data=!4m2!3m1!1s0xa9d545f8be1fcb13:0x394008aedefe80b4',
    },
    {
      name: "Wilson's Creek Chasm",
      area: 'Haast Pass',
      coordinates: [169.37007, -44.08581],
      mapsUrl: 'https://www.google.com/maps/search/-44.08580967357623,169.37006972670827',
    },
    {
      name: 'Lake Hāwea',
      area: 'Wānaka',
      coordinates: [169.3015, -44.4697],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+H%C4%81wea/data=!4m2!3m1!1s0x6cd55435ccddf98f:0x2a00ef86ab651cd0',
    },
    {
      name: 'Lake Wānaka',
      area: 'Wānaka',
      coordinates: [169.1417, -44.6943],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+W%C4%81naka/data=!4m2!3m1!1s0xa9d55f46bc6e2da3:0x2a00ef86ab652110',
    },
    {
      name: 'Thunder Creek Falls',
      area: 'Haast Pass',
      coordinates: [169.3659, -44.0377],
      mapsUrl:
        'https://www.google.com/maps/place/Thunder+Creek+Falls/data=!4m2!3m1!1s0x6cd57d000ab0d6d3:0xb89f10d37050397f',
    },
    {
      name: 'Haast River Viewpoint',
      area: 'Haast Pass',
      coordinates: [169.4213, -43.9727],
      mapsUrl:
        'https://www.google.com/maps/place/Haast+River+Viewpoint/data=!4m2!3m1!1s0x6d2a81bcbf55ba61:0x2c4d5870adcbe87d',
    },
    {
      name: 'Roaring Billy Falls',
      area: 'Haast Pass',
      coordinates: [169.2912, -43.9373],
      mapsUrl:
        'https://www.google.com/maps/place/Roaring+Billy+Falls/data=!4m2!3m1!1s0x6cd57ed4c6d76bd5:0x84b75e33634c7200',
    },
    {
      name: 'Milford Sound / Piopiotahi',
      area: 'Milford Road',
      coordinates: [167.8974, -44.6414],
      mapsUrl:
        'https://www.google.com/maps/place/Milford+Sound+%2F+Piopiotahi/data=!4m2!3m1!1s0xa9d5e04dba4b49e1:0x2a00ef86ab64de00',
    },
    {
      name: 'Mirror Lakes',
      area: 'Milford Road',
      coordinates: [168.011, -45.0286],
      mapsUrl:
        'https://www.google.com/maps/place/Mirror+Lakes/data=!4m2!3m1!1s0xa9d435ec1a9b70ad:0x4dbf1709dc0a4e2b',
    },
    {
      name: 'Eglinton Valley Camp',
      category: 'accommodation',
      coordinates: [168.0184, -44.9775],
      mapsUrl:
        'https://www.google.com/maps/place/Eglinton+Valley+Camp/data=!4m2!3m1!1s0xa9d40e162dbfe4e9:0xd90d86e21ab51ee5',
    },
    {
      name: 'Hampshire Holiday Parks - Queenstown Lakeview',
      category: 'accommodation',
      area: 'Queenstown',
      coordinates: [168.6565, -45.0306],
      mapsUrl:
        'https://www.google.com/maps/place/Hampshire+Holiday+Parks+-+Queenstown+Lakeview/data=!4m2!3m1!1s0xa9d51d8267031565:0x835951c442a18718',
    },
    {
      name: 'Lake Marian',
      area: 'Milford Road',
      coordinates: [168.0754, -44.786],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Marian/data=!4m2!3m1!1s0xa9d5c6f8c71c64ef:0x2a00ef86ab644590',
    },
    {
      name: 'Eglinton Valley',
      area: 'Milford Road',
      coordinates: [167.9943, -45.0623],
      mapsUrl:
        'https://www.google.com/maps/place/Eglinton+Valley/data=!4m2!3m1!1s0xa9d43615daa8abd9:0xa03f4884b1dcb71e',
    },
    {
      name: 'AJ Hackett Kawarau Bungy Centre',
      area: 'Queenstown',
      coordinates: [168.9001, -45.0095],
      mapsUrl:
        'https://www.google.com/maps/place/AJ+Hackett+Kawarau+Bungy+Centre/data=!4m2!3m1!1s0xa9d52652835d1a25:0x9a1d79aba6d0191c',
    },
    {
      name: 'LyLo Queenstown',
      category: 'accommodation',
      area: 'Queenstown',
      coordinates: [168.66, -45.0303],
      mapsUrl:
        'https://www.google.com/maps/place/LyLo+Queenstown/data=!4m2!3m1!1s0xa9d51d83c6b07c69:0xbc954960de105d2',
    },
    {
      name: 'Glam Camping Queenstown',
      category: 'accommodation',
      area: 'Queenstown',
      coordinates: [168.5755, -45.0019],
      mapsUrl:
        'https://www.google.com/maps/place/Glam+Camping+Queenstown/data=!4m2!3m1!1s0xa9d502f7829571bb:0x959de867356bed72',
    },
    {
      name: 'Moke Lake',
      area: 'Queenstown',
      coordinates: [168.5641, -45.0015],
      mapsUrl:
        'https://www.google.com/maps/place/Moke+Lake/data=!4m2!3m1!1s0xa9d50259329d0753:0x2a00ef86ab645490',
    },
    {
      name: 'Lake Alta',
      area: 'Queenstown',
      coordinates: [168.8115, -45.0634],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Alta/data=!4m2!3m1!1s0xa9d4df9336f45f3f:0x2a00ef86ab645950',
    },
    {
      name: 'Queenstown Hill Summit',
      area: 'Queenstown',
      coordinates: [168.6767, -45.0189],
      mapsUrl:
        'https://www.google.com/maps/place/Queenstown+Hill+Summit/data=!4m2!3m1!1s0xa9d51d96240c8c47:0x4b8a480bb5e336db',
    },
    {
      name: 'Queenstown Gardens',
      area: 'Queenstown',
      coordinates: [168.6607, -45.0372],
      mapsUrl:
        'https://www.google.com/maps/place/Queenstown+Gardens/data=!4m2!3m1!1s0xa9d4e3b497bb09af:0xb114ddabc2902b7',
    },
    {
      name: 'Queenstown Bay Beach',
      area: 'Queenstown',
      coordinates: [168.6619, -45.0343],
      mapsUrl:
        'https://www.google.com/maps/place/Queenstown+Bay+Beach/data=!4m2!3m1!1s0xa9d51d87267ea6b3:0x7f3bd80f59165be4',
    },
    {
      name: 'Lake Wakatipu',
      area: 'Queenstown',
      coordinates: [168.5352, -45.0894],
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Wakatipu/data=!4m2!3m1!1s0xa9d4fc96fa534d09:0x2a00ef86ab6520e0',
    },
    {
      name: 'Skyline Queenstown',
      area: 'Queenstown',
      coordinates: [168.6562, -45.0285],
      mapsUrl:
        'https://www.google.com/maps/place/Skyline+Queenstown/data=!4m2!3m1!1s0xa9d51d7886446ebd:0x222cee77c8db5fbf',
    },
    {
      name: 'Ben Lomond',
      area: 'Queenstown',
      coordinates: [168.615, -45.0075],
      mapsUrl:
        'https://www.google.com/maps/place/Ben+Lomond/data=!4m2!3m1!1s0xa9d51d4b9daecc23:0xc15af3e12df2972d',
    },
    {
      name: 'Ben Lomond Track',
      category: 'hike',
      // Pinned at the trailhead
      coordinates: [168.6478, -45.0264],
      description:
        'From the top of the Skyline Gondola up through the forest and the tussock to Ben Lomond Saddle, then the steep ridge to the summit, high above Queenstown and Lake Wakatipu.',
      // Distance, climb and time from Skyline's guide (5.5 km and 958 m one way from Bob's Peak,
      // 2.5–3.5 h each way); summit height from DOC
      hike: {
        distanceKm: 11,
        elevationGainM: 958,
        highestPointM: 1748,
        duration: '6–7 h',
        difficulty: 'hard',
        routeType: 'out-and-back',
        start: 'Skyline Gondola, top station',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/otago/ben-lomond-track-via-skyline-gondola',
        track: benLomondTrack,
      },
    },
    {
      name: 'Queenstown Hill Time Walk',
      category: 'hike',
      // Pinned at the trailhead
      coordinates: [168.6667, -45.0275],
      description:
        'Up through the pine and larch forest above town, past the Basket of Dreams sculpture, to the summit over Lake Wakatipu and The Remarkables.',
      // Distance and time from trail guides (5.6 km return from Belfast Terrace, 2–3 h); climb and
      // summit height from Wikipedia and guides (trailhead about 440 m, summit 907 m)
      hike: {
        distanceKm: 5.6,
        elevationGainM: 470,
        highestPointM: 907,
        duration: '2–3 h',
        difficulty: 'moderate',
        routeType: 'out-and-back',
        start: 'Belfast Terrace',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/otago/queenstown-hill-walkway',
        track: queenstownHillTrack,
      },
    },
    {
      name: 'Lake Alta Track',
      category: 'hike',
      // Pinned at the trailhead
      coordinates: [168.8137, -45.053],
      description:
        'From the Remarkables ski area base up the Shadow Basin to Lake Alta, a glacial tarn in a cirque below Single Cone and Double Cone.',
      // Distance and climb from AllTrails (as reported by trail guides: 3.4 km, 204 m); time from guides
      hike: {
        distanceKm: 3.4,
        elevationGainM: 204,
        duration: '1.5–2 h',
        difficulty: 'moderate',
        routeType: 'out-and-back',
        start: 'Remarkables ski area',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/otago/lake-alta-track',
        track: lakeAltaTrack,
      },
    },
    {
      name: 'Lake Marian Track',
      category: 'hike',
      // Pinned at the trailhead
      coordinates: [168.1025, -44.8083],
      description:
        'Over the swing bridge, past the cascading Marian Falls, then a steep, rooty climb through beech forest to the alpine lake in a hanging valley below the Darran Mountains.',
      // Distance and time from DOC (3.1 km and 1.5 h up, one way); climb from trail guides (about 400 m)
      hike: {
        distanceKm: 6.2,
        elevationGainM: 400,
        duration: '3 h',
        difficulty: 'moderate',
        routeType: 'out-and-back',
        start: 'Hollyford Road car park',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/otago/lake-marian-track',
        track: lakeMarianTrack,
      },
    },
    {
      name: 'Lake Gunn Nature Walk',
      category: 'hike',
      // Pinned at the trailhead: the car park beside the Milford Road
      coordinates: [168.082, -44.8946],
      description:
        'A flat loop through moss-draped red beech forest to little beaches on the shore of Lake Gunn.',
      // Distance, time and grade from DOC (1.4 km loop, 45 min, flat); elevation gain from AllTrails (78 ft)
      hike: {
        distanceKm: 1.4,
        elevationGainM: 24,
        duration: '45 min',
        difficulty: 'easy',
        routeType: 'loop',
        start: 'Lake Gunn car park, Milford Road',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/southland/lake-gunn-nature-walk',
        track: lakeGunnTrack,
      },
      mapsUrl:
        'https://www.google.com/maps/place/Lake+Gunn+Nature+Walk/data=!4m2!3m1!1s0xa9d5c9fdad677663:0xfb102a18508b3792',
    },
    {
      name: 'West Matukituki Track to Aspiring Hut',
      category: 'hike',
      // Pinned at the trailhead
      coordinates: [168.7434, -44.5099],
      description:
        'Up the wide, flat floor of the West Matukituki Valley, past waterfalls on the valley walls, to the stone Aspiring Hut below Mount Aspiring.',
      // Distance and time from DOC (9 km and 2–2.5 h each way); elevation gain from AllTrails (574 ft)
      hike: {
        distanceKm: 18,
        elevationGainM: 175,
        duration: '4–5 h',
        difficulty: 'easy',
        routeType: 'out-and-back',
        start: 'Raspberry Creek car park',
        alltrails:
          'https://www.alltrails.com/trail/new-zealand/otago/raspberry-creek-car-park-to-aspiring-hut',
        track: aspiringHutTrack,
      },
    },
    {
      name: 'Roys Peak Track',
      category: 'hike',
      // Pinned at the trailhead
      coordinates: [169.0717, -44.6734],
      description:
        'A long, steady zigzag up open farmland to the ridge viewpoint over Lake Wānaka and Mount Aspiring, then on to the summit.',
      // Distance and time from DOC (16 km return, 5–6 h); climb from AllTrails (as reported by trail
      // guides: 1,305 m); summit height from Wikipedia
      hike: {
        distanceKm: 16,
        elevationGainM: 1305,
        highestPointM: 1578,
        duration: '5–6 h',
        difficulty: 'hard',
        routeType: 'out-and-back',
        start: 'Roys Peak car park',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/otago/roys-peak-track',
        track: roysPeakTrack,
      },
    },
    {
      name: 'Rob Roy Glacier Track',
      category: 'hike',
      // Pinned at the trailhead: the Raspberry Creek car park
      coordinates: [168.7434, -44.5099],
      description:
        'Along the West Matukituki Valley, over the swing bridge, then up through beech forest in the Rob Roy valley to the upper lookout below the hanging glacier and its waterfalls.',
      // Distance and time from DOC (10 km return, 3–4 h); climb from trail guides (about 400–450 m)
      hike: {
        distanceKm: 10,
        elevationGainM: 430,
        duration: '3–4 h',
        difficulty: 'moderate',
        routeType: 'out-and-back',
        start: 'Raspberry Creek car park',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/otago/rob-roy-glacier-track',
        track: robRoyTrack,
      },
      mapsUrl:
        'https://www.google.com/maps/place/Rob+Roy+Glacier+Track/data=!4m2!3m1!1s0xa9d57fe0519979d1:0x72ca378895d82a75',
    },
    {
      name: 'Hooker Valley Track',
      category: 'hike',
      // Pinned at the trailhead
      coordinates: [170.0936, -43.718],
      description:
        'Past Mueller Lake and over three swing bridges up the Hooker Valley to Hooker Lake, with icebergs floating below Aoraki / Mount Cook.',
      // Distance and time from DOC (10 km return, 3 h); elevation gain from AllTrails (708 ft)
      hike: {
        distanceKm: 10,
        elevationGainM: 216,
        duration: '3 h',
        difficulty: 'easy',
        routeType: 'out-and-back',
        start: 'White Horse Hill car park',
        alltrails:
          'https://www.alltrails.com/trail/new-zealand/canterbury/hooker-lake-via-hooker-valley-track',
        track: hookerValleyTrack,
      },
    },
    {
      name: 'Tasman Glacier View Track',
      category: 'hike',
      // Pinned at the trailhead: the Blue Lakes car park
      coordinates: [170.1631, -43.6983],
      description:
        'A short, steep climb of 300-odd steps up the moraine wall, with a side trip to the Blue Lakes, to a viewpoint over Tasman Lake, its icebergs and the snout of the Tasman Glacier.',
      // Distance from DOC (1.5 km return, 300+ steps); time from trail guides (about 40 min return);
      // elevation gain from AllTrails (278 ft)
      hike: {
        distanceKm: 1.5,
        elevationGainM: 85,
        duration: '40 min',
        difficulty: 'easy',
        routeType: 'out-and-back',
        start: 'Blue Lakes car park',
        alltrails: 'https://www.alltrails.com/trail/new-zealand/canterbury/tasman-glacier-view-track',
        track: tasmanGlacierViewTrack,
      },
    },
  ],
}

export default trip
