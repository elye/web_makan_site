export type PriceRange = '$' | '$$' | '$$$'
export type Suburb = 'cbd' | 'richmond' | 'fitzroy' | 'footscray' | 'box-hill' | 'glen-waverley' | 'springvale' | 'clayton'

export interface OpeningHours {
  days: string
  hours: string
}

export interface Restaurant {
  id: string
  name: string
  suburb: Suburb
  address: string
  priceRange: PriceRange
  isHalal: boolean
  hasVegetarianOptions: boolean
  phone?: string
  website?: string
  instagram?: string
  rating: number
  reviewCount: number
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
    id: 'mamak-on-swanston',
    name: 'Mamak on Swanston',
    suburb: 'cbd',
    address: '366 Swanston St, Melbourne CBD VIC 3000',
    priceRange: '$',
    isHalal: true,
    hasVegetarianOptions: true,
    phone: '(03) 9000 1234',
    rating: 4.6,
    reviewCount: 1842,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
    ],
    description: `The closest thing to a real mamak experience in Melbourne. The roti canai is stretched to order right in front of you, the teh tarik uncle has proper technique, and the place is loud, cheerful, and smells exactly right. Open late — because that is what mamaks do.

This place has become a sort of community centre for Malaysians in Melbourne. You will overhear conversations in Bahasa, Cantonese, and Tamil, and the food is priced like a mamak should be: cheap and shiok. Bring cash, queue patiently, do not expect fast service — just like home.`,
    mustTry: ['Roti Canai', 'Mee Goreng Mamak', 'Teh Tarik', 'Nasi Lemak'],
    dishIds: ['roti-canai', 'mee-goreng-mamak', 'teh-tarik', 'nasi-lemak', 'satay', 'laksa', 'rendang'],
    openingHours: [
      { days: 'Mon–Thu', hours: '10:00am – 12:00am' },
      { days: 'Fri–Sat', hours: '10:00am – 2:00am' },
      { days: 'Sunday', hours: '11:00am – 11:00pm' },
    ],
    tags: ['mamak', 'halal', 'late-night', 'budget', 'roti', 'teh-tarik'],
    atmosphere: 'Casual, loud, communal — fluorescent lights, plastic chairs, the whole mamak vibe.',
    parkingInfo: 'Street parking on Swanston St (metered). Nearby car parks at QV and Melbourne Central.',
    featured: true,
    established: 2015,
  },
  {
    id: 'nyonya-kitchen',
    name: 'Nyonya Kitchen',
    suburb: 'richmond',
    address: '248 Bridge Rd, Richmond VIC 3121',
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9000 5678',
    rating: 4.7,
    reviewCount: 1123,
    heroImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
    ],
    description: `A warm, lovingly decorated restaurant specialising in Peranakan (Nyonya) cuisine — the unique blend of Chinese and Malay cooking that developed in the Straits Settlements. The owners are from Penang and the recipes are generational: grandmother's laksa paste made from scratch, acar that has been fermenting for a week, and kueh that takes two days to prepare.

The interior has that rattan furniture, batik tablecloth energy that makes you feel like you are dining in a Peranakan shophouse. Service is warm and they are genuinely happy to explain the dishes. This is proper sit-down Malaysian dining done with love.`,
    mustTry: ['Curry Laksa', 'Nasi Lemak', 'Ayam Pongteh', 'Cendol', 'Curry Puff'],
    dishIds: ['laksa', 'nasi-lemak', 'cendol', 'curry-puff'],
    openingHours: [
      { days: 'Tue–Thu', hours: '12:00pm – 3:00pm, 6:00pm – 10:00pm' },
      { days: 'Fri–Sat', hours: '12:00pm – 3:00pm, 6:00pm – 10:30pm' },
      { days: 'Sunday', hours: '12:00pm – 9:00pm' },
      { days: 'Monday', hours: 'Closed' },
    ],
    tags: ['peranakan', 'nyonya', 'family-dining', 'traditional', 'laksa', 'cendol'],
    atmosphere: 'Intimate, traditional Peranakan decor — batik fabrics, rattan, old Straits Settlements photographs.',
    parkingInfo: 'Street parking available on Bridge Rd. Richmond train station is a 10-minute walk.',
    featured: true,
    established: 2010,
  },
  {
    id: 'rempah-melbourne',
    name: 'Rempah Melbourne',
    suburb: 'fitzroy',
    address: '192 Smith St, Fitzroy VIC 3065',
    priceRange: '$$',
    isHalal: true,
    hasVegetarianOptions: true,
    phone: '(03) 9000 9999',
    rating: 4.5,
    reviewCount: 892,
    heroImage: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&q=80',
    ],
    description: `Rempah means "spice paste" and that is exactly the soul of this modern Malaysian restaurant in Fitzroy. The chef is a Malaysian-trained cook who worked in KL before bringing proper rempah technique to Melbourne. The spice pastes are blended fresh daily and you can taste the difference immediately.

Modern presentation but zero compromise on authenticity — the nasi lemak comes with housemade sambal that takes three hours to cook. The satay is charcoal-grilled to order and served with peanut sauce made from raw peanuts ground in-house. This is Malaysian food for people who know the real thing.`,
    mustTry: ['Nasi Lemak', 'Satay', 'Rendang Beef', 'Laksa', 'Teh Tarik'],
    dishIds: ['nasi-lemak', 'satay', 'rendang', 'laksa', 'roti-canai', 'teh-tarik', 'mee-goreng-mamak'],
    openingHours: [
      { days: 'Tue–Sun', hours: '12:00pm – 3:00pm, 5:30pm – 10:00pm' },
      { days: 'Monday', hours: 'Closed' },
    ],
    tags: ['halal', 'modern-malaysian', 'fresh-spices', 'satay', 'fitzroy'],
    atmosphere: 'Warm and contemporary — exposed brick, timber tables, Malaysian art on the walls.',
    parkingInfo: 'Street parking on Smith St. Tram stop directly outside (Route 86).',
    featured: true,
    established: 2018,
  },
  {
    id: 'kopitiam-cbd',
    name: 'Kopitiam by the Yarra',
    suburb: 'cbd',
    address: '12 Flinders Lane, Melbourne CBD VIC 3000',
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9000 3344',
    rating: 4.4,
    reviewCount: 1456,
    heroImage: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=400&q=80',
    ],
    description: `A kopitiam is the original Malaysian coffee shop — marble-top tables, wooden chairs, kopi brewed with a cloth filter, and food that is simple but executed to perfection. This Melbourne version on Flinders Lane captures that old school kopitiam atmosphere and brings in serious Malaysian-Chinese cooking.

The Hainanese Chicken Rice here is probably the best in Melbourne — the chicken is properly silky, the rice is fragrant and lightly oily, and the three-sauce setup is correct. The kaya toast with half-boiled eggs is a legit breakfast experience. The char kway teow needs ordering in advance for peak hours.`,
    mustTry: ['Hainanese Chicken Rice', 'Char Kway Teow', 'Bak Kut Teh', 'Kaya Toast', 'Cendol'],
    dishIds: ['hainanese-chicken-rice', 'char-kway-teow', 'bak-kut-teh', 'nasi-lemak', 'cendol', 'curry-puff', 'roti-canai', 'teh-tarik'],
    openingHours: [
      { days: 'Mon–Fri', hours: '7:30am – 9:00pm' },
      { days: 'Saturday', hours: '8:00am – 9:30pm' },
      { days: 'Sunday', hours: '9:00am – 8:00pm' },
    ],
    tags: ['kopitiam', 'chinese-malaysian', 'breakfast', 'chicken-rice', 'kaya-toast'],
    atmosphere: 'Nostalgic kopitiam styling — marble tops, Milo tin signs, ceiling fans, and 1950s Malaysia photographs.',
    parkingInfo: 'Wilson parking on Flinders Lane. Flinders Street station is 5-minute walk.',
    featured: true,
    established: 2016,
  },
  {
    id: 'aunty-mays',
    name: "Aunty May's Malaysian Kitchen",
    suburb: 'footscray',
    address: '73 Hopkins St, Footscray VIC 3011',
    priceRange: '$',
    isHalal: true,
    hasVegetarianOptions: true,
    phone: '(03) 9000 7788',
    rating: 4.8,
    reviewCount: 2341,
    heroImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
    ],
    description: `This is THE Malaysian restaurant in Melbourne that everyone talks about. Aunty May came to Melbourne in 1998 and has been cooking the same way ever since — her mother's recipes, her grandmother's sambal, and her own stubborn insistence on doing everything from scratch. The wait can be 45 minutes at peak times and nobody complains.

The nasi lemak here has been featured in multiple food publications and the queue at lunch on weekends tells you everything you need to know. The sambal is made fresh each morning and runs out when it runs out. The rendang on Fridays is a weekly event. If you are Malaysian and you have not been here, something is wrong.`,
    mustTry: ['Nasi Lemak', 'Rendang', 'Char Kway Teow', 'Satay', 'Cendol', 'Curry Puff'],
    dishIds: ['nasi-lemak', 'rendang', 'char-kway-teow', 'satay', 'cendol', 'curry-puff'],
    openingHours: [
      { days: 'Tue–Sun', hours: '11:00am – 8:30pm' },
      { days: 'Monday', hours: 'Closed' },
    ],
    tags: ['home-cooking', 'halal', 'budget', 'nasi-lemak', 'footscray', 'best-in-melbourne'],
    atmosphere: 'Homey, no-frills, Malaysian household vibes — plastic chairs, printed tablecloths, and photos of Malaysia on the wall.',
    parkingInfo: 'Free street parking on Hopkins St and surrounding streets. Footscray train station 5 minutes walk.',
    featured: true,
    established: 1998,
  },
  {
    id: 'penang-corner',
    name: 'Penang Corner',
    suburb: 'box-hill',
    address: '14 Main St, Box Hill VIC 3128',
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: true,
    phone: '(03) 9000 4455',
    rating: 4.5,
    reviewCount: 967,
    heroImage: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80',
    ],
    description: `Penang Corner is dedicated to the food of Penang — Malaysia's hawker food capital and the place with arguably the most distinct and celebrated regional cuisine in the country. The owners are from Penang and the food here makes Penangites genuinely emotional.

The char kway teow comes close to Penang's best — the wok is screaming hot, the cockles are fresh, and the lap cheong adds that sweet-savory depth. The assam laksa is a rarity in Melbourne and they do it properly with the pungent prawn paste and thick rice noodles. If you want Penang food, this is your destination.`,
    mustTry: ['Char Kway Teow', 'Assam Laksa', 'Hainanese Chicken Rice', 'Prawn Mee', 'Chendol'],
    dishIds: ['char-kway-teow', 'laksa', 'hainanese-chicken-rice'],
    openingHours: [
      { days: 'Mon, Wed–Sun', hours: '11:30am – 2:30pm, 5:30pm – 9:30pm' },
      { days: 'Tuesday', hours: 'Closed' },
    ],
    tags: ['penang', 'char-kway-teow', 'assam-laksa', 'hawker-style', 'box-hill'],
    atmosphere: 'Casual dining, hawker-style layout — communal tables, open kitchen, street food energy.',
    parkingInfo: 'Box Hill Central shopping complex has multi-level parking. Train station directly adjacent.',
    featured: false,
    established: 2012,
  },
  {
    id: 'klang-bkt-house',
    name: 'Klang BKT House',
    suburb: 'glen-waverley',
    address: '25 Kingsway, Glen Waverley VIC 3150',
    priceRange: '$$',
    isHalal: false,
    hasVegetarianOptions: false,
    phone: '(03) 9000 6677',
    rating: 4.6,
    reviewCount: 743,
    heroImage: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80',
    ],
    description: `Melbourne's most dedicated Bak Kut Teh restaurant, run by a family from Klang — the city in Selangor that is considered the original home of dark, herbal-style BKT. They imported the clay pots from Malaysia, source their Chinese medicinal herbs specially, and the soup takes 6 hours to prepare each day.

The pork ribs are fall-off-the-bone tender, the broth is dark and deeply herbal with unmistakable pepper warmth, and the you tiao (fried dough sticks) are made fresh each morning. Order the braised intestines and tofu if you are feeling adventurous. The soup is free-flow — please do ask for refills.`,
    mustTry: ['Klang Style Bak Kut Teh', 'Hainanese Chicken Rice', 'Braised Tofu', 'You Tiao', 'Pork Liver BKT'],
    dishIds: ['bak-kut-teh', 'hainanese-chicken-rice'],
    openingHours: [
      { days: 'Mon–Sun', hours: '7:00am – 3:00pm' },
    ],
    tags: ['bak-kut-teh', 'pork', 'breakfast-lunch', 'klang-style', 'glen-waverley', 'chinese-malaysian'],
    atmosphere: 'No-frills, functional — clay pots everywhere, steam rising, comforting herbal aromas.',
    parkingInfo: 'Large free parking lot behind the restaurant. Glen Waverley station is 10-minute walk.',
    featured: false,
    established: 2007,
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
}

export const priceRangeLabel: Record<PriceRange, string> = {
  '$': 'Budget (under $15)',
  '$$': 'Mid-range ($15–$35)',
  '$$$': 'Fine dining ($35+)',
}
