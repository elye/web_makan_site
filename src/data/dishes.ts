export type SpiceLevel = 1 | 2 | 3 | 4 | 5
export type Category = 'rice' | 'noodles' | 'bread' | 'bbq-grill' | 'soup' | 'dessert' | 'drinks' | 'snacks'
export type Dietary = 'halal' | 'vegetarian' | 'vegan' | 'contains-pork' | 'contains-seafood'

export interface Dish {
  id: string
  name: string
  malayName?: string
  alternateNames?: string[]
  category: Category
  spiceLevel: SpiceLevel
  dietary: Dietary[]
  tagline: string
  description: string
  funFact: string
  heroImage: string
  galleryImages: string[]
  restaurantIds: string[]
  tags: string[]
  origin: string
  featured: boolean
}

export const dishes: Dish[] = [
  {
    id: 'nasi-lemak',
    name: 'Nasi Lemak',
    malayName: 'Nasi Lemak',
    alternateNames: ['nasi lemak', 'coconut rice', 'nasi lemak bungkus'],
    category: 'rice',
    spiceLevel: 3,
    dietary: ['halal', 'contains-seafood'],
    tagline: 'The undisputed king of Malaysian breakfast lah!',
    description: `Wah, where to start? Nasi Lemak is basically Malaysia\'s national dish and honestly, every Malaysian got strong feelings about whose version is the best one. The rice is cooked in coconut milk until so fragrant you can smell it from the next table — creamy, slightly rich, with pandan leaf giving it that beautiful aroma.

Then comes the sambal. This is where the magic happens, can? The dried chilli sambal is sweet, spicy, and so shiok you will want to tapau extra. Traditionally served with crispy anchovies (ikan bilis), peanuts, half a boiled egg, and cucumber slices.

In Melbourne, the best ones come with optional add-ons like rendang, ayam goreng, or even sotong. Eat it wrapped in banana leaf and you will feel like you are back in KL mamak for real one.`,
    funFact: 'In Malaysia, Nasi Lemak is eaten for breakfast, lunch, dinner, and also supper. No wrong time to eat one, bro.',
    heroImage: 'https://images.unsplash.com/photo-1770966485209-e20d97337f1a?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1770966485209-e20d97337f1a?w=400&q=80',
    ],
    restaurantIds: ['aunty-mays', 'nyonya-kitchen', 'rempah-melbourne', 'mamak-on-swanston', 'kopitiam-cbd'],
    tags: ['breakfast', 'coconut-rice', 'sambal', 'national-dish', 'comfort-food'],
    origin: 'Malay',
    featured: true,
  },
  {
    id: 'char-kway-teow',
    name: 'Char Kway Teow',
    malayName: 'Char Koay Teow',
    alternateNames: ['char koay teow', 'char kuey teow', 'char kway teo', 'ckт', 'ckt', 'fried flat noodles', 'char kwey teow', 'char kwai teow'],
    category: 'noodles',
    spiceLevel: 2,
    dietary: ['contains-seafood', 'contains-pork'],
    tagline: 'Wok hei magic that makes you close your eyes when you eat',
    description: `This is the kind of food that if you eat once, cannot forget one. Char Kway Teow is flat rice noodles stir-fried in a screaming hot wok with dark soy sauce, prawns, cockles (see hum!), Chinese sausage (lap cheong), bean sprouts, and eggs.

The secret? Wok hei — that smoky, charred breath of a super-hot wok that you simply cannot replicate at home with normal stove. The noodles must be slightly charred at the edges, the prawns must be juicy, and the whole thing must arrive at your table still sizzling.

Penang style is different from KL style — Penang one is lighter, with more emphasis on the cockles and prawn. Some places in Melbourne even do a vegetarian version (minus the cockles la), but purists will tell you the pork lard is what makes it sing. You decide lah!`,
    funFact: 'The best Char Kway Teow in Penang is usually sold by old uncle or aunty at hawker stall, and the queue can be 45 minutes. Worth it or not? Ask any Penangite — confirm worth it.',
    heroImage: 'https://images.unsplash.com/photo-1791408842505-0e14eb77f5d8?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1791408842505-0e14eb77f5d8?w=400&q=80',
    ],
    restaurantIds: ['aunty-mays', 'kopitiam-cbd', 'penang-corner'],
    tags: ['noodles', 'wok-hei', 'penang', 'street-food', 'seafood'],
    origin: 'Penang / Chinese Malaysian',
    featured: true,
  },
  {
    id: 'roti-canai',
    name: 'Roti Canai',
    malayName: 'Roti Canai',
    alternateNames: ['roti chenai', 'roti chanai', 'roti cane', 'paratha', 'mamak roti', 'roti kosong', 'roti telur'],
    category: 'bread',
    spiceLevel: 1,
    dietary: ['halal', 'vegetarian'],
    tagline: 'Flaky, crispy, fluffy all at once — how is this even possible?',
    description: `Roti Canai is basically a miracle. The dough is stretched, folded, stretched again — the mamak uncle's hands are flying, spinning the dough in the air before slapping it onto the hot tawa. The result is layers and layers of buttery, slightly crispy, slightly chewy flatbread that you tear and dip into dhal curry.

The standard order at any mamak: roti kosong (plain), roti telur (with egg), or roti pisang (with banana). But the real flex is knowing to order roti canai garing (extra crispy) or roti bawang (with onion).

In Melbourne the mamak-style roti is spot on at several places. Eat with dhal, chicken curry, or fish curry. Some people even eat it with sugar or condensed milk — sounds weird but actually quite nice leh. Don't judge until you try.`,
    funFact: 'Roti Canai actually came from the Indian subcontinent ("Canai" may come from Chennai), but Malaysians have made it so entirely their own that it feels 100% Malaysian.',
    heroImage: 'https://images.unsplash.com/photo-1768967032487-b6ef958a017e?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1768967032487-b6ef958a017e?w=400&q=80',
    ],
    restaurantIds: ['mamak-on-swanston', 'rempah-melbourne', 'kopitiam-cbd'],
    tags: ['breakfast', 'mamak', 'flatbread', 'vegetarian-friendly', 'indian-malay'],
    origin: 'Indian-Malaysian',
    featured: true,
  },
  {
    id: 'laksa',
    name: 'Laksa',
    alternateNames: ['curry laksa', 'asam laksa', 'assam laksa', 'nyonya laksa', 'lemak laksa', 'laksa lemak'],
    category: 'noodles',
    spiceLevel: 4,
    dietary: ['contains-seafood', 'halal'],
    tagline: 'One sip of the gravy and you will understand everything',
    description: `Laksa is what happens when you combine the best of Malay spice pastes with Chinese noodle culture and coconut milk — the result is an intensely flavoured, deeply satisfying bowl of noodle soup that will make you sweat in the best possible way.

Curry Laksa (what most Melbourne restaurants serve) has thick rice noodles swimming in a rich coconut-curry broth loaded with prawns, tofu puffs, cockles, chicken, and bean sprouts. The sambal on the side is not optional — squeeze it in and mix properly, can?

Penang Asam Laksa is a completely different beast — no coconut milk, instead a sour, spicy fish-based broth made from mackerel with tamarind. It is an acquired taste but once you fall in love with it, nothing else comes close. The hae ko (prawn paste) on top is the final boss.`,
    funFact: 'Laksa was voted one of the World\'s 50 Most Delicious Foods by CNN Travel. All Malaysians agreed this was the most obvious news of the year.',
    heroImage: 'https://images.unsplash.com/photo-1768703321790-e09a80a46f2c?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1768703321790-e09a80a46f2c?w=400&q=80',
    ],
    restaurantIds: ['nyonya-kitchen', 'penang-corner', 'mamak-on-swanston', 'rempah-melbourne'],
    tags: ['noodles', 'coconut-curry', 'spicy', 'seafood', 'peranakan'],
    origin: 'Peranakan / Nonya',
    featured: true,
  },
  {
    id: 'bak-kut-teh',
    name: 'Bak Kut Teh',
    malayName: 'Bak Kut Teh',
    alternateNames: ['bkt', 'bak kut the', 'pork ribs soup', 'bah kut teh', 'bak ku teh'],
    category: 'soup',
    spiceLevel: 1,
    dietary: ['contains-pork'],
    tagline: 'Pork ribs in herbal broth — the soup that cures everything',
    description: `Bak Kut Teh literally means "meat bone tea" and it is exactly that — pork ribs slow-cooked for hours in a broth of garlic, pepper, and Chinese medicinal herbs until the meat is falling off the bone. The smell when you lift the lid of the clay pot? Shiok beyond words.

There are two main styles: Klang style (from Selangor) which is dark, herbal, and intensely porky; and Teochew style (more common in Singapore) which is clearer, peppery, and lighter. Melbourne's BKT spots tend to serve the herbal Klang version that really warms you from inside.

Eat it with white rice and you tiao (fried dough sticks) for dunking. Order the braised tofu and pig intestines on the side if you are adventurous. The soup is usually free-flow — please refill, do not be shy!`,
    funFact: 'Bak Kut Teh is traditionally eaten for breakfast in Malaysia. Eat pork ribs and herbal soup for breakfast? In Malaysia, absolutely normal one.',
    heroImage: 'https://images.unsplash.com/photo-1771573754093-376c871475a6?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1771573754093-376c871475a6?w=400&q=80',
    ],
    restaurantIds: ['klang-bkt-house', 'kopitiam-cbd'],
    tags: ['soup', 'pork', 'herbal', 'comfort-food', 'chinese-malaysian'],
    origin: 'Chinese Malaysian (Hokkien/Teochew)',
    featured: true,
  },
  {
    id: 'satay',
    name: 'Satay',
    category: 'bbq-grill',
    spiceLevel: 2,
    dietary: ['halal'],
    tagline: 'Skewered, grilled over charcoal, dipped in peanut sauce — cannot go wrong',
    description: `Satay is the great Malaysian crowd-pleaser. Marinated meat — chicken, beef, or mutton — skewered on bamboo sticks and grilled over charcoal until the edges are slightly charred and caramelised. The smell of satay grilling in the night market will drag you over from 50 metres away, guarantee.

The peanut sauce (kuah kacang) is the star. It is thick, slightly sweet, with a good hit of spice from dried chillies and an aroma from lemongrass and galangal. Serve with compressed rice (nasi impit), sliced raw onions, and cucumbers. Very important: do not be kiamsiap with the peanut sauce — dip generously.

Kajang in Selangor is famous as the satay capital of Malaysia, and the satay there is genuinely on another level. The ones in Melbourne are more than decent — when you are craving that charcoal smoky flavour, these spots deliver.`,
    funFact: 'Kajang city in Selangor is so famous for satay that people drive from KL just to eat it. There are satay restaurants there with hundreds of seats.',
    heroImage: 'https://images.unsplash.com/photo-1744175331258-f4758acce6ca?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1744175331258-f4758acce6ca?w=400&q=80',
    ],
    restaurantIds: ['rempah-melbourne', 'mamak-on-swanston', 'aunty-mays'],
    tags: ['bbq', 'skewers', 'peanut-sauce', 'street-food', 'halal'],
    origin: 'Malay',
    featured: true,
  },
  {
    id: 'mee-goreng-mamak',
    name: 'Mee Goreng Mamak',
    alternateNames: ['mi goreng', 'mie goreng', 'fried noodles', 'mamak mee goreng', 'mee goreng'],
    category: 'noodles',
    spiceLevel: 3,
    dietary: ['halal'],
    tagline: 'The 3am mamak staple that hits different after a long night',
    description: `Mee Goreng Mamak is the hallmark of the Malaysian mamak stall and it is proper street food royalty. Yellow wheat noodles fried with a unique combination of tomato-based sauce, sambal, egg, potato, tofu, and sometimes prawn or squid. The colour is vivid orange-red and the flavour is bold, tangy, slightly sweet, and spicy.

The key ingredient that sets mamak Mee Goreng apart from other versions is the use of a special chilli sauce combined with tomato puree and a liberal hand with the sambal. Some uncles add cuttlefish (sotong), making it extra shiok.

Served with half a lime to squeeze over and sometimes with a side of crispy fried shallots. This is the food you eat at 2am when you are with friends after a movie — it always tastes better at that hour for some reason.`,
    funFact: 'Malaysian mamak stalls are open 24 hours and are essentially the social institution of the country — where everyone from all races comes together over food and teh tarik.',
    heroImage: 'https://images.unsplash.com/photo-1767324672643-c4979362f922?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1767324672643-c4979362f922?w=400&q=80',
    ],
    restaurantIds: ['mamak-on-swanston', 'rempah-melbourne'],
    tags: ['noodles', 'mamak', 'spicy', 'fried', 'supper'],
    origin: 'Indian-Malaysian (Mamak)',
    featured: false,
  },
  {
    id: 'hainanese-chicken-rice',
    name: 'Hainanese Chicken Rice',
    alternateNames: ['chicken rice', 'nasi ayam', 'hainese chicken rice', 'hainanse chicken rice'],
    category: 'rice',
    spiceLevel: 1,
    dietary: ['halal', 'contains-seafood'],
    tagline: 'Simple looking but actually requires tremendous skill to do properly',
    description: `Do not let the simplicity fool you. Hainanese Chicken Rice is one of those dishes where the best version will silence the whole table. Poached whole chicken, served sliced over fragrant rice cooked in chicken broth and ginger — it is clean, delicate, and deeply comforting.

The chicken must be silky — still slightly gelatinous under the skin, with that "white cut" technique that keeps the flesh incredibly moist. The rice must be separate grains, each coated in chicken fat and flavour, not sticky or clumped. Then comes the trio of condiments: ginger-scallion sauce, dark soy sauce, and chilli sauce. Use all three.

The chilli sauce for chicken rice is its own thing — not regular sambal, but a bright, garlicky, slightly tangy sauce made from blended fresh chillies, ginger, garlic, and lime juice. Melbourne has a few spots that do this properly and you will be very happy.`,
    funFact: 'While often called "Hainanese," the dish as we know it today was developed by immigrants from Hainan, China, but evolved into something uniquely Singaporean-Malaysian.',
    heroImage: 'https://images.unsplash.com/photo-1787329682500-04fa551dde92?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1787329682500-04fa551dde92?w=400&q=80',
    ],
    restaurantIds: ['kopitiam-cbd', 'klang-bkt-house', 'penang-corner'],
    tags: ['rice', 'chicken', 'comfort-food', 'chinese-malaysian', 'classic'],
    origin: 'Chinese Malaysian (Hainanese)',
    featured: false,
  },
  {
    id: 'cendol',
    name: 'Cendol',
    alternateNames: ['chendol', 'chendul', 'iced dessert', 'pandan jelly'],
    category: 'dessert',
    spiceLevel: 1,
    dietary: ['vegetarian', 'vegan'],
    tagline: 'The dessert that makes 35°C Malaysian heat suddenly bearable',
    description: `Cendol is the classic Malaysian iced dessert and when it is done right, it is pure magic. The base is thick, slightly sweet, slightly salty coconut milk poured over crushed ice. Then comes the gula Melaka — dark, smoky palm sugar syrup that dissolves into the coconut milk in dark ribbons. And finally, the green pandan jelly noodles (the cendol themselves) made from rice flour, pandan juice, and lye water.

The combination of textures — icy, creamy, wobbly jelly, and the chewy optional red beans — alongside the interplay of sweet palm sugar, fragrant coconut, and pandan is something you cannot quite describe to someone who has not had it. Just try lah.

Some versions add durian pulp on top (Penang style), which elevates it to legendary status for durian lovers. For the uninitiated, start without the durian first.`,
    funFact: 'Cendol is believed to be one of the oldest desserts in Southeast Asia, with references dating back to the 12th century. So you are eating history every bowl.',
    heroImage: 'https://images.unsplash.com/photo-1565167278026-448b8511cdfb?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1565167278026-448b8511cdfb?w=400&q=80',
    ],
    restaurantIds: ['nyonya-kitchen', 'kopitiam-cbd', 'aunty-mays'],
    tags: ['dessert', 'iced', 'coconut', 'pandan', 'vegan'],
    origin: 'Pan-Malaysian / Peranakan',
    featured: false,
  },
  {
    id: 'teh-tarik',
    name: 'Teh Tarik',
    category: 'drinks',
    spiceLevel: 1,
    dietary: ['vegetarian', 'halal'],
    tagline: 'Pulled tea that is basically Malaysia in a glass',
    description: `Teh Tarik — literally "pulled tea" — is the national drink of Malaysia, and no visit to a mamak stall is complete without one. Strong black tea brewed with milk and sugar, then poured back and forth between two containers from a height to create a thick, frothy top. The stretching aerates the tea and cools it to the perfect drinking temperature.

The skill is in the pull — a good teh tarik uncle will pour from shoulder height with one continuous stream, creating that signature foam without spilling a drop. This is not just making tea; this is performance.

Order it tarik (pulled, with froth), panas (hot), or ais (iced). "Kurang manis" means less sweet — say this if you are watching your sugar. "Pekat" means thick and strong — say this if you need maximum caffeine effect. In Melbourne, a proper teh tarik will immediately make you feel like you are at a mamak in Petaling Jaya.`,
    funFact: 'Skilled teh tarik pullers have been known to participate in competitions where they pull the tea in increasingly dramatic and extreme ways. It is an art form.',
    heroImage: 'https://images.unsplash.com/photo-1793490325386-39a4d28add10?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1793490325386-39a4d28add10?w=400&q=80',
    ],
    restaurantIds: ['mamak-on-swanston', 'kopitiam-cbd', 'rempah-melbourne'],
    tags: ['drinks', 'tea', 'mamak', 'classic', 'hot-drinks'],
    origin: 'Indian-Malaysian (Mamak)',
    featured: true,
  },
  {
    id: 'rendang',
    name: 'Rendang',
    category: 'rice',
    spiceLevel: 4,
    dietary: ['halal'],
    tagline: 'The dry curry that is worth every hour of slow cooking',
    description: `Rendang is not a gravy curry — do not make that mistake. Rendang is a dry, intensely concentrated beef (or chicken) dish where the meat is slow-cooked for hours in coconut milk and a rich paste of lemongrass, galangal, turmeric, chilli, kaffir lime leaves, and toasted kerisik (grated coconut). As it cooks, the liquid evaporates and the spices coat every piece of meat until it is dark, deeply caramelised, and impossibly aromatic.

A proper rendang takes 3-4 hours minimum. The result is meat so tender it barely needs chewing, coated in a dry, almost crunchy spice crust that is simultaneously savoury, slightly sweet, and intensely fragrant. This is Raya food — the food cooked for Eid celebrations across Malaysia — and eating it brings back memories for every Malaysian.

Best eaten with Nasi Lemak, ketupat (compressed rice), or just plain white rice. Do not forget the extra sambal on the side.`,
    funFact: 'Rendang briefly became internationally famous (or infamous) when a MasterChef judge said the chicken rendang skin was "not crispy enough" — which caused an uproar across Malaysia and Singapore. Rendang is NOT supposed to have crispy skin!',
    heroImage: 'https://images.unsplash.com/photo-1612870422157-7dac0887af89?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1612870422157-7dac0887af89?w=400&q=80',
    ],
    restaurantIds: ['aunty-mays', 'rempah-melbourne', 'mamak-on-swanston'],
    tags: ['beef', 'dry-curry', 'raya', 'spicy', 'slow-cooked'],
    origin: 'Malay (Minangkabau)',
    featured: false,
  },
  {
    id: 'curry-puff',
    name: 'Curry Puff',
    malayName: 'Karipap',
    category: 'snacks',
    spiceLevel: 2,
    dietary: ['halal', 'vegetarian'],
    tagline: 'Crispy pastry, spiced potato filling — the perfect Malaysian snack',
    description: `Karipap (Curry Puff) is the quintessential Malaysian afternoon snack. A buttery, flaky pastry shell encasing a filling of spiced potatoes, curry leaves, and optionally egg or sardines. The spiral pastry pattern is a signature of the classic version — each layer separates beautifully when you bite in.

The filling must be properly seasoned: the potato soft, the curry powder fragrant, the whole thing slightly dry so it does not make the pastry soggy. Good karipap should stay crispy even after cooling down — a sign that the pastry was made right.

There are many variations: sardine, chicken, sweet potato, and even Yam. The classic Old Chang Kee style (from Singapore-Malaysia) with the giant golf-ball sized puffs is what people are nostalgic about. Melbourne bakeries and kopitiams have their own versions that bring back all the childhood memories.`,
    funFact: 'Karipap is so beloved in Malaysia that there are dedicated curry puff chains with hundreds of outlets. The humble pastry has become a full-blown business empire.',
    heroImage: 'https://images.unsplash.com/photo-1756137948749-84e73141137b?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1756137948749-84e73141137b?w=400&q=80',
    ],
    restaurantIds: ['aunty-mays', 'nyonya-kitchen', 'kopitiam-cbd'],
    tags: ['snacks', 'pastry', 'potato', 'baked', 'street-food'],
    origin: 'Pan-Malaysian',
    featured: false,
  },
]

export const categoryLabels: Record<Category, string> = {
  'rice': 'Rice Dishes',
  'noodles': 'Noodle Dishes',
  'bread': 'Bread & Dough',
  'bbq-grill': 'BBQ & Grill',
  'soup': 'Soups',
  'dessert': 'Desserts',
  'drinks': 'Drinks',
  'snacks': 'Snacks & Sides',
}

export const categoryEmoji: Record<Category, string> = {
  'rice': '🍚',
  'noodles': '🍜',
  'bread': '🫓',
  'bbq-grill': '🔥',
  'soup': '🍲',
  'dessert': '🍧',
  'drinks': '🧋',
  'snacks': '🥐',
}
