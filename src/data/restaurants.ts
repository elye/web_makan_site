export type PriceRange = '$' | '$$' | '$$$'
export type Suburb = 'cbd' | 'richmond' | 'fitzroy' | 'footscray' | 'box-hill' | 'glen-waverley' | 'springvale' | 'clayton' | 'flemington' | 'carlton' | 'north-melbourne' | 'south-melbourne' | 'hawthorn' | 'brunswick' | 'mitcham' | 'ferntree-gully' | 'nunawading' | 'mount-waverley' | 'dingley-village' | 'balwyn' | 'chadstone' | 'dandenong' | 'wheelers-hill' | 'forest-hill'

export interface OpeningHours {
  days: string
  hours: string
}

export interface LatLng {
  lat: number
  lng: number
}

export interface Restaurant {
  id: string
  name: string
  suburb: Suburb
  address: string
  coords: LatLng
  priceRange: PriceRange
  isHalal: boolean
  hasVegetarianOptions: boolean
  phone?: string
  website?: string
  heroImage: string
  galleryImages: string[]
  description: string
  mustTry: string[]
  dishIds: string[]
  openingHours: OpeningHours[]
  tags: string[]
  atmosphere: string
  parkingInfo: string
  featured: boolean
  established?: number
}

export const restaurants: Restaurant[] = [
  {
    id: 'mamak-melbourne',
    name: 'Mamak',
    suburb: 'cbd',
    address: '366 Lonsdale St, Melbourne VIC 3000',
    coords: { lat: -37.8120, lng: 144.9630 },
    priceRange: '$$',
    isHalal: true,
    hasVegetarianOptions: true,
    phone: '(03) 9670 3137',
    website: 'https://www.mamak.com.au',
    heroImage: '/restaurants/mamak.jpg',
    galleryImages: [
      '/restaurants/mamak-roti.jpg',
    ],
    description: `Mamak is an award-winning Malaysian restaurant on Lonsdale Street, bringing the energy of Kuala Lumpur's roadside mamak stalls to Melbourne CBD. Named after the Indian-Muslim traders who set up these iconic street food stalls across Malaysia, Mamak has become one of Melbourne's most loved Malaysian institutions.

The roti canai is stretched and flipped fresh to order right in front of you — the technique is mesmerising and the result is layers of buttery, flaky flatbread. The satay is flame-grilled, the teh tarik is properly pulled, and the nasi lemak comes with all the right accompaniments. Expect queues on weekends — they are absolutely worth it.`,
    mustTry: ['Roti Canai', 'Satay', 'Nasi Lemak', 'Teh Tarik', 'Cendol'],
    dishIds: ['roti-canai', 'satay', 'nasi-lemak', 'teh-tarik', 'cendol', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Wed', hours: '11:30am – 2:00pm, 5:30pm – 9:00pm' },
      { days: 'Thu', hours: '11:30am – 2:30pm, 5:30pm – 9:00pm' },
      { days: 'Fri–Sat', hours: '11:30am – 2:30pm, 5:30pm – 10:00pm' },
      { days: 'Sunday', hours: '11:30am – 2:30pm, 5:30pm – 9:00pm' },
    ],
    tags: ['mamak', 'halal', 'roti', 'satay', 'cbd', 'award-winning'],
    atmosphere: 'Buzzy and energetic — open kitchen, communal tables, perpetually busy. The roti-flipping station is front and centre.',
    parkingInfo: 'Street parking on Lonsdale St (metered). Melbourne Central and QV car parks within 5 minutes walk.',
    featured: true,
    established: 2007,
  },
  {
    id: 'laksa-king-flemington',
    name: 'Laksa King',
    suburb: 'flemington',
    address: '6-12 Pin Oak Crescent, Flemington VIC 3031',
    coords: { lat: -37.7889, lng: 144.9268 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9372 6383',
    website: 'https://www.laksaking.com.au',
    heroImage: '/restaurants/laksa-king-flemington.webp',
    galleryImages: [
      '/restaurants/laksa-king-flemington-2.webp',
    ],
    description: `Laksa King is a Melbourne institution. Founded in 1998 by Esmond Wong, this Flemington stalwart has been serving what many consider the best laksa in Melbourne for over 25 years. The cult following is real — peak times see queues out the door, and regulars plan their weeks around it.

The signature curry laksa has a rich, aromatic coconut broth built on a housemade spice paste that has barely changed since day one. Available with chicken, beef, fish fillet, or vegetarian, each bowl arrives steaming and deeply satisfying. The mee goreng and satay are equally reliable. With nearly 6,600 Google reviews at 4.4 stars, the numbers back up what locals have known for decades.`,
    mustTry: ['Curry Laksa', 'Mee Goreng', 'Satay', 'Chendol'],
    dishIds: ['laksa', 'mee-goreng-mamak', 'satay', 'cendol'],
    openingHours: [
      { days: 'Monday', hours: 'Closed' },
      { days: 'Tue–Thu', hours: '11:30am – 2:45pm, 5:00pm – 9:30pm' },
      { days: 'Fri–Sat', hours: '11:30am – 2:45pm, 5:00pm – 10:00pm' },
      { days: 'Sunday', hours: '11:30am – 2:45pm, 5:00pm – 9:00pm' },
    ],
    tags: ['laksa', 'institution', 'flemington', 'family-dining', 'chinese-malaysian'],
    atmosphere: 'No-frills but always full — plastic tablecloths, quick service, QR code ordering, serious food. Groups and families welcome.',
    parkingInfo: 'Free street parking on Pin Oak Crescent. Easy access from the Flemington Racecourse area.',
    featured: true,
    established: 1998,
  },
  {
    id: 'roti-bar',
    name: 'Roti Bar',
    suburb: 'cbd',
    address: '416-418 Little Collins St, Melbourne VIC 3000',
    coords: { lat: -37.8163, lng: 144.9607 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    website: 'https://www.rotibar.com.au',
    heroImage: '/restaurants/roti-bar.jpg',
    galleryImages: [
      '/restaurants/roti-bar-2.jpg',
    ],
    description: `Roti Bar on Little Collins Street brings genuine Malaysian hawker cooking to the Melbourne CBD. Head chef Ray trained in Malaysia and brings that authenticity to every dish — the roti canai is hand-stretched fresh daily, the char kuey teow comes with that essential wok hei, and the curry laksa is built from a housemade paste.

Rated 4.5 stars from over 2,600 Google reviews, Roti Bar has quietly become one of the CBD's most dependable Malaysian spots. The menu covers all the classics — banana leaf rice, nasi ayam, murtabak, coconut shake — without any shortcuts. At around $19.50 a main it is excellent value for the city.`,
    mustTry: ['Roti Canai', 'Char Kuey Teow', 'Chicken Curry Laksa', 'Banana Leaf Rice', 'Coconut Shake'],
    dishIds: ['roti-canai', 'char-kway-teow', 'laksa', 'hainanese-chicken-rice'],
    openingHours: [
      { days: 'Mon–Fri', hours: '11:00am – 3:00pm, 5:30pm – 9:30pm' },
      { days: 'Sat', hours: '11:00am – 9:30pm' },
      { days: 'Sunday', hours: 'Closed' },
    ],
    tags: ['roti', 'cbd', 'char-kway-teow', 'laksa', 'hawker-style'],
    atmosphere: 'Casual CBD lunch spot — open kitchen, quick service, good for solo or small groups.',
    parkingInfo: 'Wilson parking on Little Collins St. Flinders Lane car parks nearby. Closest tram stop on Collins St.',
    featured: true,
  },
  {
    id: 'kantan-fitzroy',
    name: 'Kantan',
    suburb: 'fitzroy',
    address: '152 Kerr St, Fitzroy VIC 3065',
    coords: { lat: -37.7975, lng: 144.9797 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    website: 'https://www.kantan.com.au',
    heroImage: '/restaurants/kantan.jpg',
    galleryImages: [
      '/restaurants/kantan.jpg',
    ],
    description: `Kantan (meaning "easy" or "simple" in Malay) is a thoughtful Malaysian restaurant tucked into a quiet Fitzroy street, run by Hisham who focuses on regional Malaysian cuisine with an emphasis on the east coast flavours that rarely make it into Australian restaurants.

The menu goes beyond the standard favourites — Nasi Kerabu (blue rice salad), Roti Jala (net bread), Assam Laksa, and Mee Siam sit alongside the classics. The space is intimate and warm with private event hire for 35–40 guests. Dinner only, Tuesday to Saturday — worth booking ahead.`,
    mustTry: ['Nasi Lemak', 'Assam Laksa', 'Nasi Kerabu', 'Roti Jala', 'Curry Puff'],
    dishIds: ['nasi-lemak', 'laksa', 'roti-canai', 'curry-puff'],
    openingHours: [
      { days: 'Mon', hours: 'Closed' },
      { days: 'Tue–Sat', hours: '5:30pm – 9:30pm' },
      { days: 'Sun', hours: 'Closed' },
    ],
    tags: ['fitzroy', 'dinner-only', 'regional-malaysian', 'intimate', 'east-coast'],
    atmosphere: 'Warm and intimate neighbourhood restaurant — quiet street, personal service, regional Malaysian focus.',
    parkingInfo: 'Free street parking on Kerr St and surrounding streets evenings. Tram on Smith St a short walk.',
    featured: true,
  },
  {
    id: 'kl-bunga-raya',
    name: 'KL Bunga Raya',
    suburb: 'north-melbourne',
    address: '34 Errol St, North Melbourne VIC 3051',
    coords: { lat: -37.7988, lng: 144.9538 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9329 1762',
    website: 'https://www.klbungaraya.com.au',
    heroImage: '/restaurants/kl-bunga-raya.jpg',
    galleryImages: [
      '/restaurants/kl-bunga-raya-2.jpg',
    ],
    description: `KL Bunga Raya (Kuala Lumpur Hibiscus) brings Malaysian hawker-style and home-kitchen cooking to North Melbourne's vibrant Errol Street dining strip. The name pays homage to Malaysia's national flower, and the food honours the full breadth of Malaysian cuisine — from Chinese Malaysian dishes to Malay classics.

The menu spans Nasi Lemak with Beef Rendang, Roast Duck Laksa, Salted Egg Yolk Chicken Ribs, and Indian Mee Goreng. BYO wine welcome, outdoor dining available, and the kitchen handles banquet bookings. A solid neighbourhood Malaysian that punches well above its weight.`,
    mustTry: ['Nasi Lemak with Beef Rendang', 'Roast Duck Laksa', 'Salted Egg Yolk Chicken Ribs', 'Indian Mee Goreng'],
    dishIds: ['nasi-lemak', 'laksa', 'rendang', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Monday', hours: 'Closed' },
      { days: 'Tue–Sun', hours: '11:30am – 3:00pm, 5:00pm – 9:30pm' },
    ],
    tags: ['north-melbourne', 'byo', 'outdoor-dining', 'hawker-style', 'banquet'],
    atmosphere: 'Casual neighbourhood dining on Errol St — outdoor tables, dog friendly, BYO wine, wheelchair accessible.',
    parkingInfo: 'Street parking on Errol St. North Melbourne train station 10 minutes walk.',
    featured: false,
    established: 2015,
  },
  {
    id: 'nasi-lemak-house-carlton',
    name: 'Nasi Lemak House',
    suburb: 'carlton',
    address: '115 Grattan St, Carlton VIC 3053',
    coords: { lat: -37.7985, lng: 144.9674 },
    priceRange: '$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9348 4900',
    website: 'https://nasilemakhouse.com.au',
    heroImage: '/restaurants/nasi-lemak-house.jpg',
    galleryImages: [
      '/restaurants/lemak-boy.jpg',
    ],
    description: `Carlton's original Malaysian canteen, Nasi Lemak House has been feeding students, locals, and homesick Malaysians since 2008. Right near Melbourne University, it has become the kind of place where Malaysian students make a beeline on their first week in Melbourne.

Unpretentious, affordable, and consistent — the nasi lemak comes with a proper sambal, the combo meals are great value at under $20, and the late-night availability makes it perfect for a supper run. Outdoor seating available, delivery through major platforms, and catering for events.`,
    mustTry: ['Nasi Lemak', 'Combo Meal', 'Sambal'],
    dishIds: ['nasi-lemak', 'rendang'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 10:00pm' },
    ],
    tags: ['carlton', 'student-friendly', 'nasi-lemak', 'late-night', 'since-2008'],
    atmosphere: 'Casual canteen vibes — counter service, plastic chairs, university crowd, affordable and no-frills.',
    parkingInfo: 'Street parking on Grattan St. Melbourne University tram stop nearby (Routes 1, 3, 3a, 5, 6, 16, 64, 67, 72).',
    featured: false,
    established: 2008,
  },
  {
    id: 'laksa-house-118-carlton',
    name: 'Laksa House 118',
    suburb: 'carlton',
    address: '118 Lygon St, Carlton VIC 3053',
    coords: { lat: -37.7991, lng: 144.9666 },
    priceRange: '$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '0414 524 981',
    heroImage: '/restaurants/laksa-house-118.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80',
    ],
    description: `Laksa House 118 is a compact Malaysian restaurant on Lygon Street in Carlton, known for its rich, comforting laksa and quick turnaround. Sitting right on Melbourne's famous restaurant strip, it carves its own niche as the Malaysian option among the Italian heavyweights.

Delivery and takeaway available. Good for a solo lunch or quick dinner before a show at the nearby cinemas or theatres.`,
    mustTry: ['Curry Laksa', 'Mee Goreng'],
    dishIds: ['laksa', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '1:30pm – 9:30pm' },
    ],
    tags: ['carlton', 'lygon-street', 'laksa', 'takeaway'],
    atmosphere: 'Small and simple — Lygon Street location, quick service, good for solo or couples.',
    parkingInfo: 'Paid parking on Lygon St. Tram stop directly outside (Routes 1, 8).',
    featured: false,
  },
  {
    id: 'penang-road-south-melbourne',
    name: 'Penang Road',
    suburb: 'south-melbourne',
    address: '177 Clarendon St, South Melbourne VIC 3205',
    coords: { lat: -37.8321, lng: 144.9578 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9690 0536',
    website: 'https://www.penangroad.com.au',
    heroImage: '/restaurants/penang-road.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80',
    ],
    description: `Penang Road celebrates the food of George Town, Penang — Malaysia's undisputed hawker food capital. The restaurant on Clarendon Street in South Melbourne focuses on the distinctive Penang style: char koay teow with more emphasis on cockles, assam laksa with its pungent fish broth, and the full spectrum of Penang street food classics.

Small plates and sharing dishes alongside mains make it great for groups. Delivery available through major platforms.`,
    mustTry: ['Char Kway Teow', 'Assam Laksa', 'Penang-style dishes'],
    dishIds: ['char-kway-teow', 'laksa', 'nasi-lemak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:30am – 3:00pm, 5:30pm – 9:30pm' },
    ],
    tags: ['penang', 'south-melbourne', 'char-kway-teow', 'assam-laksa', 'sharing'],
    atmosphere: 'Modern casual dining with Penang street food heritage — relaxed, good for groups.',
    parkingInfo: 'Street parking on Clarendon St. South Melbourne Market tram stop nearby.',
    featured: false,
  },
  {
    id: 'laksa-garden-hawthorn',
    name: 'Laksa Garden',
    suburb: 'hawthorn',
    address: '724 Glenferrie Rd, Hawthorn VIC 3122',
    coords: { lat: -37.8217, lng: 145.0310 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9819 2888',
    website: 'https://www.laksagarden.com.au',
    heroImage: '/restaurants/laksa-house-118.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80',
    ],
    description: `Laksa Garden on Glenferrie Road has been a Hawthorn favourite for years, serving a broad menu of Malaysian dishes in a comfortable neighbourhood setting. The laksa is the headline act — rich, properly spiced, and consistently good — but the menu extends to noodle dishes, rice plates, and Malaysian staples.

Vegetarian options available. Delivery through major platforms. A reliable local for the inner-east suburbs.`,
    mustTry: ['Curry Laksa', 'Nasi Lemak', 'Mee Goreng'],
    dishIds: ['laksa', 'nasi-lemak', 'mee-goreng-mamak', 'hainanese-chicken-rice'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 2:30pm, 5:30pm – 9:30pm' },
    ],
    tags: ['hawthorn', 'laksa', 'neighbourhood', 'family-dining', 'vegetarian-friendly'],
    atmosphere: 'Relaxed neighbourhood restaurant — Glenferrie Rd shopping strip, comfortable for families.',
    parkingInfo: 'Street parking on Glenferrie Rd. Glenferrie train station (Lilydale/Belgrave lines) 2 minutes walk.',
    featured: false,
  },
  {
    id: 'nasi-kandar-penang-brunswick',
    name: 'Nasi Kandar Penang',
    suburb: 'brunswick',
    address: '625 Sydney Rd, Brunswick VIC 3056',
    coords: { lat: -37.7656, lng: 144.9612 },
    priceRange: '$',
    isHalal: true,
    hasVegetarianOptions: true,
    phone: '(03) 9372 0387',
    website: 'https://nasikandarpenangbrunswick.lifeintouch.net',
    heroImage: '/restaurants/nasi-kandar-brunswick.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1787561582373-db063805fd11?w=400&q=80',
    ],
    description: `Nasi Kandar Penang on Sydney Road brings the beloved Penang nasi kandar tradition to Brunswick. Nasi kandar is the original Penang street food — white rice piled high and then sauced with a mix of different curries poured over the top (called "banjir" or flooded), creating a glorious, intermingling pool of flavour.

Halal certified, counter service, and open from breakfast through to dinner. A proper, unpretentious Malaysian canteen that Melbourne's north needed.`,
    mustTry: ['Nasi Kandar', 'Nasi Lemak', 'Curry Chicken'],
    dishIds: ['nasi-lemak', 'rendang'],
    openingHours: [
      { days: 'Mon–Sun', hours: '7:30am – 9:00pm' },
    ],
    tags: ['brunswick', 'halal', 'nasi-kandar', 'counter-service', 'penang'],
    atmosphere: 'No-frills counter service — Sydney Road location, quick and casual.',
    parkingInfo: 'Street parking on Sydney Rd. Tram stop directly outside (Route 19).',
    featured: false,
  },
  {
    id: 'laksa-king-glen-waverley',
    name: 'Laksa King Glen Waverley',
    suburb: 'glen-waverley',
    address: 'Shop 3/39-51 Kingsway, Glen Waverley VIC 3150',
    coords: { lat: -37.8779, lng: 145.1626 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 8555 0755',
    website: 'https://www.laksaking.com.au',
    heroImage: '/restaurants/laksa-king-glen-waverley.webp',
    galleryImages: [
      '/restaurants/laksa-king-glen-waverley-2.webp',
    ],
    description: `The Glen Waverley branch of Melbourne's iconic Laksa King, bringing the same award-winning curry laksa to Melbourne's south-east. Same Esmond Wong recipes that made the Flemington original a 25-year institution, now serving the large Malaysian community in the Glen Waverley and Box Hill areas.

Monday closed. QR code table ordering. Dinner bookings for 7 or more only.`,
    mustTry: ['Curry Laksa', 'Mee Goreng', 'Satay', 'Chendol'],
    dishIds: ['laksa', 'mee-goreng-mamak', 'satay', 'cendol'],
    openingHours: [
      { days: 'Monday', hours: 'Closed' },
      { days: 'Tue–Thu', hours: '11:00am – 2:30pm, 5:00pm – 9:30pm' },
      { days: 'Friday', hours: '11:00am – 2:30pm, 5:00pm – 10:00pm' },
      { days: 'Sat', hours: '11:00am – 10:00pm' },
      { days: 'Sunday', hours: '11:00am – 9:00pm' },
    ],
    tags: ['glen-waverley', 'laksa', 'institution', 'family-dining', 'chinese-malaysian'],
    atmosphere: 'Busy suburban dining room — QR code ordering, fast service, great for families and groups.',
    parkingInfo: 'Large free parking available at The Glen shopping complex nearby. Glen Waverley train station 10 minutes walk.',
    featured: true,
    established: 2010,
  },
  {
    id: 'jalan-alor-mitcham',
    name: 'Jalan Alor Mitcham',
    suburb: 'mitcham',
    address: '26 Britannia Mall, Mitcham VIC 3132',
    coords: { lat: -37.8140, lng: 145.1878 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 8821 6161',
    website: 'https://jalanalor-mitcham.tuckerfox.com.au',
    heroImage: '/restaurants/jalan-alor-mitcham.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1747493397738-56bfe5aa1d7b?w=400&q=80',
    ],
    description: `Jalan Alor is named after the iconic hawker food street in Kuala Lumpur — Jalan Alor in Bukit Bintang — where rows of open-air food stalls serve everything from char kway teow to satay until the early hours. This Mitcham branch brings that same casual, communal street food energy to Melbourne's east.

Dine-in, takeaway, delivery, and outdoor seating available. A popular local for the Malaysian community in Melbourne's eastern suburbs.`,
    mustTry: ['Char Kway Teow', 'Nasi Lemak', 'Laksa', 'Mee Goreng'],
    dishIds: ['char-kway-teow', 'nasi-lemak', 'laksa', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:30pm' },
    ],
    tags: ['mitcham', 'east-melbourne', 'hawker-style', 'casual', 'street-food', 'budget'],
    atmosphere: 'Casual Malaysian hawker-style — relaxed, outdoor seating available, quick service.',
    parkingInfo: 'Free parking at Britannia Mall car park. Mitcham train station (Belgrave/Lilydale lines) a short walk.',
    featured: false,
  },
  {
    id: 'jalan-alor-ferntree-gully',
    name: 'Jalan Alor Ferntree Gully',
    suburb: 'ferntree-gully',
    address: 'Shop 19, 1880 Ferntree Gully Rd, Ferntree Gully VIC 3156',
    coords: { lat: -37.8893, lng: 145.2946 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9758 6535',
    website: 'https://jalan-alor-ferntree-gully.tuckerfox.com.au',
    heroImage: '/restaurants/jalan-alor-ferntree-gully.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1773023037647-fdbf575eef8d?w=400&q=80',
    ],
    description: `The Ferntree Gully branch of Jalan Alor sits inside Mountain Gate Shopping Centre, bringing authentic Malaysian flavours to Melbourne's outer east. Convenient location for families shopping at Mountain Gate, with delivery, takeaway, and dine-in all available.

Vegetarian options alongside the classic Malaysian hawker favourites. A reliable Malaysian option for the Ferntree Gully, Knoxfield, and Knox area.`,
    mustTry: ['Char Kway Teow', 'Laksa', 'Nasi Lemak', 'Mee Goreng'],
    dishIds: ['char-kway-teow', 'laksa', 'nasi-lemak', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:30pm' },
    ],
    tags: ['ferntree-gully', 'outer-east', 'shopping-centre', 'hawker-style', 'family', 'budget'],
    atmosphere: 'Shopping centre Malaysian restaurant — casual, family-friendly, convenient location.',
    parkingInfo: 'Free parking at Mountain Gate Shopping Centre. Easy freeway access via Burwood Highway.',
    featured: false,
  },
  {
    id: 'nasi-kandar-penang-springvale',
    name: 'Nasi Kandar Penang Springvale',
    suburb: 'springvale',
    address: '353 Springvale Rd, Springvale VIC 3171',
    coords: { lat: -37.9496, lng: 145.1516 },
    priceRange: '$',
    isHalal: true,
    hasVegetarianOptions: true,
    phone: '(03) 9558 0560',
    website: 'https://nasikandarpenangspringvale.lifeintouch.net',
    heroImage: '/restaurants/penang-road.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80',
    ],
    description: `The Springvale branch of Nasi Kandar Penang, right in the heart of one of Melbourne's most multicultural and food-rich suburbs. Nasi kandar is Penang's iconic counter service rice dish — you pick your rice, then point at the curries and sides you want piled on top, with the gravy "banjir" (flooded) over everything.

Open from early morning through to late evening. Counter service, table seating, takeaway, and delivery. Consistent and convenient — the perfect Malaysian feed in Melbourne's south-east.`,
    mustTry: ['Nasi Kandar', 'Nasi Lemak', 'Curry Chicken', 'Teh Tarik'],
    dishIds: ['nasi-lemak', 'rendang', 'teh-tarik'],
    openingHours: [
      { days: 'Mon–Sun', hours: '7:00am – 10:30pm' },
    ],
    tags: ['springvale', 'nasi-kandar', 'counter-service', 'early-opening', 'south-east', 'halal'],
    atmosphere: 'Casual counter service — busy, multicultural neighbourhood.',
    parkingInfo: 'Street parking on Springvale Rd. Springvale train station (Cranbourne/Pakenham lines) nearby.',
    featured: false,
  },
  {
    id: 'chan-kee-bak-kut-teh-nunawading',
    name: 'Chan Kee Bak Kut Teh',
    suburb: 'nunawading',
    address: '156 Springvale Rd, Nunawading VIC 3131',
    coords: { lat: -37.8176, lng: 145.1748 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: false,
    phone: '0493 420 520',
    website: 'https://jbklangbakkutteh.wixsite.com/my-site-2',
    heroImage: '/restaurants/chan-kee-bkt.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1771573754093-376c871475a6?w=400&q=80',
    ],
    description: `Chan Kee Bak Kut Teh is exactly what it says on the tin — a Nunawading specialist dedicated to Malaysia's beloved pork rib herbal soup. The broth is slow-cooked with Chinese medicinal herbs, garlic, and pepper until the pork ribs are fall-off-the-bone tender and the soup is deeply aromatic.

For Malaysians in Melbourne's eastern suburbs missing a proper BKT fix, Chan Kee is the answer. Dine-in, takeaway, and delivery available. Bring an appetite and ask for the soup refill.`,
    mustTry: ['Bak Kut Teh', 'Braised Tofu', 'You Tiao'],
    dishIds: ['bak-kut-teh'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:00pm' },
    ],
    tags: ['bak-kut-teh', 'nunawading', 'pork', 'specialist', 'chinese-malaysian', 'east-melbourne'],
    atmosphere: 'No-frills specialist — all about the BKT, clay pots, herbal aromas, quick turnaround.',
    parkingInfo: 'Street parking on Springvale Rd. Nunawading train station (Belgrave/Lilydale lines) nearby.',
    featured: true,
  },
  {
    id: 'lemak-boy-mount-waverley',
    name: 'Lemak Boy',
    suburb: 'mount-waverley',
    address: '51 Centreway, Mount Waverley VIC 3149',
    coords: { lat: -37.8773, lng: 145.1288 },
    priceRange: '$',
    isHalal: false,
    hasVegetarianOptions: true,
    heroImage: '/restaurants/lemak-boy.jpg',
    galleryImages: [
      '/restaurants/lemak-boy.jpg',
    ],
    description: `Lemak Boy in Mount Waverley is a Malaysian restaurant specialising in nasi lemak and local favourites, serving traditional dishes alongside some modern interpretations. Open daily, dine-in and takeaway, with kerbside pickup available.

A good neighbourhood Malaysian option for Mount Waverley, Glen Waverley, and Syndal residents who want authentic Malaysian food without the drive into the city.`,
    mustTry: ['Nasi Lemak', 'Laksa', 'Mee Goreng'],
    dishIds: ['nasi-lemak', 'laksa', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:00pm' },
    ],
    tags: ['mount-waverley', 'nasi-lemak', 'neighbourhood', 'casual', 'daily'],
    atmosphere: 'Casual suburban Malaysian — relaxed, good for locals, dine-in and takeaway.',
    parkingInfo: 'Street parking available on Centreway. Mount Waverley train station (Glen Waverley line) nearby.',
    featured: false,
  },
  {
    id: 'matt-malaysian-cafe-dingley',
    name: 'Matt Malaysian Cafe',
    suburb: 'dingley-village',
    address: '2 Garden Blvd, Dingley Village VIC 3172',
    coords: { lat: -37.9808, lng: 145.1256 },
    priceRange: '$',
    isHalal: true,
    hasVegetarianOptions: true,
    heroImage: '/restaurants/matt-malaysian.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1759892984793-072f8ecac014?w=400&q=80',
    ],
    description: `A relaxed, inviting Malaysian cafe in Dingley Village serving comfort food from breakfast through to dinner. Matt Malaysian Cafe covers all the bases — nasi lemak, laksa, mee goreng, and Malaysian small plates — in a welcoming neighbourhood setting.

Dine-in, takeaway, and delivery available. Vegetarian options on the menu. One of the few Malaysian options in Melbourne's south-east Dingley corridor.`,
    mustTry: ['Nasi Lemak', 'Laksa', 'Malaysian Small Plates'],
    dishIds: ['nasi-lemak', 'laksa', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '10:00am – 9:00pm' },
    ],
    tags: ['dingley-village', 'south-east', 'casual', 'cafe', 'neighbourhood', 'halal'],
    atmosphere: 'Relaxed cafe atmosphere — comfortable, welcoming, good for families and casual meals.',
    parkingInfo: 'Free parking at Garden Blvd. Dingley Village is best accessed by car.',
    featured: false,
  },
  {
    id: 'hainan-chicken-glen-waverley',
    name: 'Hainan Chicken Glen Waverley',
    suburb: 'glen-waverley',
    address: '285-287 Springvale Rd, Glen Waverley VIC 3150',
    coords: { lat: -37.8762, lng: 145.1631 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: false,
    heroImage: '/restaurants/hainan-chicken.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1787329682500-04fa551dde92?w=400&q=80',
    ],
    description: `A Glen Waverley specialist dedicated to Hainanese Chicken Rice — that deceptively simple dish of silky poached free-range chicken over fragrant, lightly-oiled rice, with the trio of chilli sauce, ginger-scallion sauce, and dark soy. Operating since December 2015 with a focus on free-range chicken and authentic ingredients.

Also serves Malaysian Bak Kut Teh alongside the chicken rice. Located on Springvale Road close to The Glen shopping village. Late-night food available.`,
    mustTry: ['Hainanese Chicken Rice', 'Bak Kut Teh'],
    dishIds: ['hainanese-chicken-rice', 'bak-kut-teh'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:30pm' },
    ],
    tags: ['glen-waverley', 'chicken-rice', 'hainanese', 'specialist', 'bak-kut-teh', 'the-glen'],
    atmosphere: 'Clean, simple specialist restaurant — focused menu, no-frills, quick and reliable.',
    parkingInfo: 'Street parking on Springvale Rd. The Glen shopping centre parking nearby.',
    featured: false,
    established: 2015,
  },
  {
    id: 'nan-yang-kopitiam-glen-waverley',
    name: 'Nan Yang Kopitiam',
    suburb: 'glen-waverley',
    address: '19 Railway Parade N, Glen Waverley VIC 3150',
    coords: { lat: -37.8793, lng: 145.1627 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    website: 'https://www.facebook.com/nanyangglen',
    heroImage: '/restaurants/nan-yang-kopitiam.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1785310106550-70bdefc15917?w=400&q=80',
    ],
    description: `Nan Yang Kopitiam (Nanyang means "South Seas" — the historical Chinese name for Southeast Asia) brings the classic Malaysian kopitiam experience to Glen Waverley. Steps from Glen Waverley station, it serves authentic Malaysian flavours across breakfast, brunch, lunch, and dinner with the warm, coffee-shop atmosphere of a traditional kopitiam.

Delivery, dine-in, and takeaway all available. Vegetarian options on the menu. A solid all-day Malaysian option right in the heart of Glen Waverley.`,
    mustTry: ['Nasi Lemak', 'Char Kway Teow', 'Teh Tarik', 'Kaya Toast'],
    dishIds: ['nasi-lemak', 'char-kway-teow', 'teh-tarik', 'laksa'],
    openingHours: [
      { days: 'Mon–Sun', hours: '10:00am – 9:30pm' },
    ],
    tags: ['glen-waverley', 'kopitiam', 'all-day', 'train-station', 'casual', 'nanyang', 'budget'],
    atmosphere: 'Traditional kopitiam feel — all-day cafe atmosphere, steps from Glen Waverley station.',
    parkingInfo: 'Glen Waverley train station directly adjacent. The Glen shopping centre parking 5 minutes walk.',
    featured: false,
  },
  {
    id: 'lulus-hawker-cbd',
    name: "Lulu's Malaysian Hawker",
    suburb: 'cbd',
    address: '27-31 Hardware Lane, Melbourne VIC 3000',
    coords: { lat: -37.8143, lng: 144.9607 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '0401 263 939',
    heroImage: '/restaurants/lulus-cbd.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1787561561485-e4bcc59aa60e?w=400&q=80',
    ],
    description: `Lulu's Malaysian Hawker is on Hardware Lane — Melbourne's famous laneway of outdoor restaurants — bringing authentic Malaysian street food to one of the city's most lively dining strips. The focus is char kway teow and hawker-style Malaysian dishes, served in an outdoor laneway setting that actually captures the open-air feel of a real hawker centre.

Vegetarian and vegan options available alongside the meat dishes. Outdoor seating on the lane, dine-in, takeaway, and delivery. Wheelchair accessible.`,
    mustTry: ['Char Kway Teow', 'Nasi Lemak', 'Laksa', 'Malaysian Small Plates'],
    dishIds: ['char-kway-teow', 'nasi-lemak', 'laksa', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:30pm' },
    ],
    tags: ['cbd', 'hardware-lane', 'char-kway-teow', 'outdoor-dining', 'hawker-style', 'laneway'],
    atmosphere: 'Outdoor laneway dining on Hardware Lane — al fresco, lively CBD atmosphere, hawker centre feel.',
    parkingInfo: 'Closest car parks on Bourke St and Melbourne Central. City trams on Bourke St and Collins St.',
    featured: true,
  },
  {
    id: 'lulus-hawker-chadstone',
    name: "Lulu's Malaysian Hawker Chadstone",
    suburb: 'chadstone',
    address: 'Chadstone Shopping Centre, 1341 Dandenong Rd, Chadstone VIC 3148',
    coords: { lat: -37.8882, lng: 145.0810 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    heroImage: '/restaurants/lulus-chadstone.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1786099526800-0b44e28d2baf?w=400&q=80',
    ],
    description: `The Chadstone branch of Lulu's Malaysian Hawker, inside Australia's largest shopping centre. Same char kway teow and Malaysian hawker favourites as the Hardware Lane original, now accessible to Melbourne's south-east.

Note: This location is newly opened and details including exact unit number and confirmed hours should be verified directly with the restaurant or Chadstone Shopping Centre.`,
    mustTry: ['Char Kway Teow', 'Nasi Lemak', 'Laksa'],
    dishIds: ['char-kway-teow', 'nasi-lemak', 'laksa'],
    openingHours: [
      { days: 'Mon–Wed, Fri', hours: '10:00am – 9:00pm' },
      { days: 'Thu', hours: '10:00am – 10:00pm' },
      { days: 'Sat', hours: '9:00am – 9:00pm' },
      { days: 'Sun', hours: '10:00am – 7:00pm' },
    ],
    tags: ['chadstone', 'shopping-centre', 'char-kway-teow', 'hawker-style', 'south-east'],
    atmosphere: 'Shopping centre food court — Chadstone\'s Malaysia-style hawker dining.',
    parkingInfo: 'Large free parking at Chadstone Shopping Centre. 605/606 bus from Oakleigh station.',
    featured: false,
  },
  {
    id: 'kakilang-cbd',
    name: 'Kakilang CBD',
    suburb: 'cbd',
    address: '190 Bourke St, Melbourne VIC 3000',
    coords: { lat: -37.8130, lng: 144.9681 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '0421 906 988',
    website: 'https://kakilangckt.com/index.php/about-us/',
    heroImage: '/restaurants/kakilang-cbd.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1747493397717-f731d28655e0?w=400&q=80',
    ],
    description: `Kakilang (meaning "fellow countryman" in Malay — the warm greeting Malaysians give each other abroad) is a CBD specialist dedicated to Char Koay Teow, the iconic Penang flat rice noodle dish that is arguably Malaysia's greatest street food export.

The menu centres on CKT done properly — wok hei, prawns, cockles, lap cheong, bean sprouts, egg — with the full range of Penang hawker accompaniments. Private dining room available for groups. Delivery, dine-in, and takeaway, plus catering. Follow them on Instagram: @kakilangckt`,
    mustTry: ['Char Koay Teow', 'Nasi Lemak', 'Malaysian Hawker Dishes'],
    dishIds: ['char-kway-teow', 'nasi-lemak', 'laksa', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:00pm' },
    ],
    tags: ['cbd', 'char-kway-teow', 'specialist', 'penang', 'private-dining', 'kakilang'],
    atmosphere: 'Modern CBD Malaysian — private dining available, full service, Bourke St location.',
    parkingInfo: 'Wilson parking on Bourke St. Melbourne Central and QV car parks nearby. Trams on Bourke St.',
    featured: true,
  },
  {
    id: 'kakilang-balwyn',
    name: 'Kakilang Balwyn',
    suburb: 'balwyn',
    address: '6/190 Belmore Rd, Balwyn VIC 3103',
    coords: { lat: -37.8109, lng: 145.0864 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '0434 688 221',
    website: 'https://kakilangckt.com/index.php/about-us/',
    heroImage: '/restaurants/kakilang-balwyn.jpg',
    galleryImages: [
      'https://images.unsplash.com/photo-1757469878125-81a39eeab561?w=400&q=80',
    ],
    description: `The Balwyn branch of Kakilang, bringing proper Penang-style Char Koay Teow to Melbourne's inner east. Same dedication to the classic CKT — the wok is screaming hot, the cockles are fresh, and the lap cheong adds that essential sweet-savoury depth.

Dine-in, takeaway, and delivery. Vegetarian options available. A welcome Malaysian option for Balwyn, Kew, and Surrey Hills residents.`,
    mustTry: ['Char Koay Teow', 'Nasi Lemak', 'Malaysian Hawker Dishes'],
    dishIds: ['char-kway-teow', 'nasi-lemak', 'laksa'],
    openingHours: [
      { days: 'Mon–Sun', hours: '11:00am – 9:00pm' },
    ],
    tags: ['balwyn', 'inner-east', 'char-kway-teow', 'specialist', 'penang', 'kakilang'],
    atmosphere: 'Casual suburban Malaysian — relaxed, good for locals, dine-in and takeaway.',
    parkingInfo: 'Street parking on Belmore Rd. Tram on Whitehorse Rd nearby (Route 109).',
    featured: false,
  },
  {
    id: 'bliss-corner-dandenong',
    name: 'Bliss Corner',
    suburb: 'dandenong',
    address: '2A Princes Hwy, Dandenong VIC 3175',
    coords: { lat: -37.9830, lng: 145.2121 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: false,
    heroImage: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80',
    ],
    description: `Bliss Corner is a Malaysian restaurant on Princes Highway in Dandenong, offering a casual place to enjoy Malaysian comfort food.

The menu includes char siu dry noodles, chilli pan mee, and roasted chicken rice. It's a budget food option for those looking for noodle or rice dishes in Melbourne's south-east.`,
    mustTry: ['Char Siu Dry Noodles', 'Chilli Pan Mee', 'Roasted Chicken Rice'],
    dishIds: [],
    openingHours: [],
    tags: ['dandenong', 'malaysian', 'budget', 'noodles', 'rice'],
    atmosphere: 'Casual Malaysian dining.',
    parkingInfo: 'Check local parking near Princes Highway.',
    featured: false,
  },
  {
    id: 'bliss-kitchen-wheelers-hill',
    name: 'Bliss Kitchen',
    suburb: 'wheelers-hill',
    address: 'Shop T42, HomeCo. Brandon Park, 580 Ferntree Gully Rd, Wheelers Hill VIC 3150',
    coords: { lat: -37.9054, lng: 145.1624 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: false,
    phone: '0423 187 888',
    website: 'https://www.facebook.com/blisskitchenmelbourne/',
    heroImage: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80',
    ],
    description: `Bliss Kitchen is a Malaysian restaurant at HomeCo. Brandon Park in Wheelers Hill, offering casual dining at the shopping centre.

The menu includes familiar Malaysian favourites such as nasi lemak, char kway teow, and curry laksa. It's a convenient place to stop for a meal while visiting Brandon Park.`,
    mustTry: ['Nasi Lemak', 'Char Kway Teow', 'Curry Laksa'],
    dishIds: ['nasi-lemak', 'char-kway-teow', 'laksa'],
    openingHours: [],
    tags: ['wheelers-hill', 'malaysian', 'homeco-brandon-park', 'nasi-lemak', 'char-kway-teow', 'laksa'],
    atmosphere: 'Casual Malaysian dining in a shopping centre.',
    parkingInfo: 'Parking at HomeCo. Brandon Park.',
    featured: false,
  },
  {
    id: 'kl-malaysian-hawker-forest-hill',
    name: 'KL Malaysian Hawker',
    suburb: 'forest-hill',
    address: 'Shop 127, Forest Hill Chase, 270 Canterbury Rd, Forest Hill VIC 3131',
    coords: { lat: -37.8355, lng: 145.1645 },
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: false,
    heroImage: 'https://images.unsplash.com/photo-1747493397738-56bfe5aa1d7b?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1747493397738-56bfe5aa1d7b?w=800&q=80',
    ],
    description: `KL Malaysian Hawker brings Malaysian hawker-style food to Forest Hill Chase. Find it at Shop 127 in the shopping centre on Canterbury Road.

The menu includes wok-fried noodles, rich curries, nasi lemak, and traditional rice dishes. Its casual setting makes it an option for a Malaysian meal while visiting the centre.`,
    mustTry: ['Wok-fried Noodles', 'Nasi Lemak', 'Traditional Rice Dishes'],
    dishIds: ['nasi-lemak'],
    openingHours: [],
    tags: ['forest-hill', 'malaysian', 'forest-hill-chase', 'hawker-style', 'nasi-lemak', 'noodles'],
    atmosphere: 'Casual Malaysian hawker dining in a shopping centre.',
    parkingInfo: 'Parking at Forest Hill Chase.',
    featured: false,
  },
]

export const suburbLabels: Record<Suburb, string> = {
  'cbd': 'Melbourne CBD',
  'richmond': 'Richmond',
  'fitzroy': 'Fitzroy',
  'footscray': 'Footscray',
  'box-hill': 'Box Hill',
  'glen-waverley': 'Glen Waverley',
  'springvale': 'Springvale',
  'clayton': 'Clayton',
  'flemington': 'Flemington',
  'carlton': 'Carlton',
  'north-melbourne': 'North Melbourne',
  'south-melbourne': 'South Melbourne',
  'hawthorn': 'Hawthorn',
  'brunswick': 'Brunswick',
  'mitcham': 'Mitcham',
  'ferntree-gully': 'Ferntree Gully',
  'nunawading': 'Nunawading',
  'mount-waverley': 'Mount Waverley',
  'dingley-village': 'Dingley Village',
  'balwyn': 'Balwyn',
  'chadstone': 'Chadstone',
  'dandenong': 'Dandenong',
  'wheelers-hill': 'Wheelers Hill',
  'forest-hill': 'Forest Hill',
}

export const priceRangeLabel: Record<PriceRange, string> = {
  '$': 'Budget (under $15)',
  '$$': 'Mid-range ($15–$35)',
  '$$$': 'Fine dining ($35+)',
}
