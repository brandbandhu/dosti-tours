/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TourPackage, Destination, BlogPost, GalleryItem, Booking, Inquiry } from './types';

export const INITIAL_DESTINATIONS: Destination[] = [
  {
    id: 'dest_kashmir',
    name: 'Kashmir',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '16°C',
    price: 24999,
    duration: '6 Nights / 7 Days',
    description: 'The Paradise on Earth. Experience Srinagar, Gulmarg, and Pahalgam in premium luxury.',
    category: 'Domestic',
    lat: 34.0837,
    lng: 74.7973
  },
  {
    id: 'dest_ladakh',
    name: 'Ladakh',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '12°C',
    price: 34999,
    duration: '7 Nights / 8 Days',
    description: 'The Land of High Passes. Discover Leh, Pangong Lake, and Nubra Valley.',
    category: 'Domestic',
    lat: 34.1526,
    lng: 77.5771
  },
  {
    id: 'dest_kerala',
    name: 'Kerala',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '28°C',
    price: 18999,
    duration: '5 Nights / 6 Days',
    description: 'God’s Own Country. Drift along tranquil backwaters and tour lush tea gardens.',
    category: 'Domestic',
    lat: 10.8505,
    lng: 76.2711
  },
  {
    id: 'dest_goa',
    name: 'Goa',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '30°C',
    price: 14999,
    duration: '3 Nights / 4 Days',
    description: 'Pristine beaches, luxury cruises, and rich Portuguese heritage.',
    category: 'Domestic',
    lat: 15.2993,
    lng: 74.1240
  },
  {
    id: 'dest_rajasthan',
    name: 'Rajasthan',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '24°C',
    price: 21999,
    duration: '5 Nights / 6 Days',
    description: 'The Land of Kings. Walk through royal palaces and golden desert dunes.',
    category: 'Domestic',
    lat: 27.0238,
    lng: 74.2179
  },
  {
    id: 'dest_dubai',
    name: 'Dubai',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '34°C',
    price: 49999,
    duration: '4 Nights / 5 Days',
    description: 'A dazzling oasis of luxury. Ascend Burj Khalifa and explore vast desert safaris.',
    category: 'International',
    lat: 25.2048,
    lng: 55.2708
  },
  {
    id: 'dest_bali',
    name: 'Bali',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '27°C',
    price: 44999,
    duration: '5 Nights / 6 Days',
    description: 'Tropical paradise of temples, waterfalls, and cliffside infinity pools.',
    category: 'International',
    lat: -8.4095,
    lng: 115.1889
  },
  {
    id: 'dest_thailand',
    name: 'Thailand',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '29°C',
    price: 29999,
    duration: '4 Nights / 5 Days',
    description: 'Golden temples and energetic markets in Bangkok paired with Phi Phi beaches.',
    category: 'International',
    lat: 15.8700,
    lng: 100.9925
  },
  {
    id: 'dest_singapore',
    name: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '27°C',
    price: 52999,
    duration: '4 Nights / 5 Days',
    description: 'Futuristic Gardens by the Bay, Marina Bay Sands, and Sentosa Island.',
    category: 'International',
    lat: 1.3521,
    lng: 103.8198
  },
  {
    id: 'dest_europe',
    name: 'Europe (Switzerland)',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '14°C',
    price: 139999,
    duration: '7 Nights / 8 Days',
    description: 'Stunning alpine heights, scenic train routes, and luxury chocolate tastings.',
    category: 'International',
    lat: 46.8182,
    lng: 8.2275
  },
  {
    id: 'dest_narmada',
    name: 'Narmada Parikrama',
    image: 'https://images.unsplash.com/photo-1602643163983-ed0baba39f61?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '22°C',
    price: 31999,
    duration: '14 Nights / 15 Days',
    description: 'The ultimate sacred pilgrimage along the holy Narmada River. Complete spiritual journey.',
    category: 'Pilgrimage',
    lat: 22.1794,
    lng: 78.4349
  },
  {
    id: 'dest_chardham',
    name: 'Char Dham Yatra',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '10°C',
    price: 28999,
    duration: '11 Nights / 12 Days',
    description: 'Divine spiritual odyssey to Yamunotri, Gangotri, Kedarnath, and Badrinath.',
    category: 'Pilgrimage',
    lat: 30.7346,
    lng: 79.0669
  },
  {
    id: 'dest_lakshadweep',
    name: 'Lakshadweep',
    image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '29°C',
    price: 65000,
    duration: '7 Nights / 8 Days',
    description: 'Pristine untouched islands, crystal clear turquoise lagoons, and beautiful coral reefs.',
    category: 'Domestic',
    lat: 10.5667,
    lng: 72.6417
  },
  {
    id: 'dest_panchamahabhut',
    name: 'Panchamahabhut Shiva Yatra',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=100',
    weatherTemp: '24°C',
    price: 40000,
    duration: '8 Nights / 9 Days',
    description: 'Sacred journey through the five elements of Shiva: Earth, Wind, Fire, Akash, and Water.',
    category: 'Pilgrimage',
    lat: 12.9716,
    lng: 79.1582
  }
];

export const INITIAL_PACKAGES: TourPackage[] = [
  {
    id: 'pkg_pattaya_bangkok_7d',
    title: 'Pattaya & Bangkok Luxury Escape (7 Days)',
    duration: '6 Nights / 7 Days',
    startingPrice: 68000,
    rating: 4.92,
    reviewsCount: 116,
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1920&q=100',
    category: 'International',
    inclusions: ['Daily Meals (Indian/Am)', 'English Speaking Guide', 'A/C Private Deluxe Coach', 'All Entry Tickets', '2x 500ml Water Daily', 'Premium 3* Hotels'],
    description: 'An incredible 7-day curated journey through Bangkok & Pattaya. Experience speedboats to Coral Island, private guides, the Sanctuary of Truth, and a magnificent dinner cruise on the Chao Phraya Princess.',
    popular: true,
    featured: true,
    itinerary: [
      'Day 1: Arrival at Bangkok Airport & Proceed to Pattaya. Check-in to 3-Star Hotel. Enjoy Alcazar Cabaret Show & dinner at an Indian restaurant.',
      'Day 2: Breakfast at hotel. Take Speedboat to Coral Island for water activities (by own). Lunch at Indian restaurant. Visit the magnificent Sanctuary of Truth. Dinner at Indian restaurant.',
      'Day 3: Breakfast at hotel. Visit Gems Gallery Pattaya & Nong Nooch Village Garden with Thai Cultural and Elephant Show. Enjoy tropical gardens with tram ride and evening relax with scientific Thai massage.',
      'Day 4: Breakfast at hotel. Check-out and proceed to Bangkok. Enroute Bangkok City Orientation Tour including Golden Buddha + Marble Buddha. Check-in to hotel. Evening free for shopping at Indra Square Mall.',
      'Day 5: Breakfast at hotel. Visit Safari World (Open Zoo) & Marine Park to enjoy Orang Utan Boxing, Sea Lion, and Dolphin Shows. Lunch at Safari World. Evening Chao Phraya Princess Dinner Cruise.',
      'Day 6: Breakfast at hotel. Visit Space and Time Cube (Main Hall + Rail Cinema) and Sea Life Aquarium Bangkok. Evening free for shopping at MBK Mall. Dinner at Indian restaurant.',
      'Day 7: Breakfast at hotel. Check-out from Bangkok hotel and proceed to airport for departure.'
    ],
    bestTime: 'November to April'
  },
  {
    id: 'pkg_pattaya_bangkok_5d',
    title: 'Pattaya & Bangkok Highlight Getaway (5 Days)',
    duration: '4 Nights / 5 Days',
    startingPrice: 57500,
    rating: 4.89,
    reviewsCount: 84,
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1920&q=100',
    category: 'International',
    inclusions: ['Daily Meals (Indian/Am)', 'English Speaking Guide', 'A/C Private Coach', 'All Entry Tickets', '2x 500ml Water Daily', '3* Hotel Stays'],
    description: 'A compact 5-day orientation of Pattaya & Bangkok highlights. Enjoy speedboats to Coral Island, Safari World, Elephant Shows, and the legendary Chao Phraya dinner cruise.',
    popular: false,
    featured: false,
    itinerary: [
      'Day 1: Arrival at Bangkok Airport, proceed to Pattaya hotel. Check-in and relax. Enjoy Alcazar Cabaret Show and dinner at Indian restaurant.',
      'Day 2: Breakfast at hotel. Speedboat Coral Island tour. Visit Nong Nooch Village Garden with Thai Cultural & Elephant show. Tropical garden tram ride, evening relax with scientific Thai massage, dinner at Indian restaurant.',
      'Day 3: Breakfast at hotel. Check-out and proceed to Bangkok. Visit Gems Gallery, enjoy enroute Bangkok City Orientation Tour (Golden Buddha & Marble Buddha). Evening shopping at Indra Square Mall.',
      'Day 4: Breakfast at hotel. Visit Safari World & Marine Park (Orang Utan Boxing, Sea Lion, and Dolphin Shows). Lunch at Safari World. Evening Chao Phraya Princess Dinner Cruise.',
      'Day 5: Breakfast at hotel. Check-out and proceed to Bangkok Airport for departure.'
    ],
    bestTime: 'November to April'
  },
  {
    id: 'pkg_lakshadweep_goa_8d',
    title: 'Lakshadweep & Goa Sun-Kissed Islands (8 Days)',
    duration: '7 Nights / 8 Days',
    startingPrice: 65000,
    rating: 4.96,
    reviewsCount: 147,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=100',
    category: 'Domestic',
    inclusions: ['Mumbai-Goa 3AC Train', 'Goa-Agatti Return Flight', 'All Meals (BF, LN, DN)', 'Entry Permits & Fees', 'Island Excursions', 'Snorkeling, Kayaking, Glass-bottom Boat'],
    description: 'An ultimate tropical island hop combining the rich culture of Goa with the untouched crystal-clear lagoons of Agatti and Thinnakara Islands in Lakshadweep. Package is 100% all-inclusive.',
    popular: true,
    featured: true,
    itinerary: [
      'Day 1: Travel from Mumbai to Madgaon, Goa by 3AC Train. Overnight journey.',
      'Day 2: Arrival at Madgaon. Private transfer to North Goa hotel. Check-in and enjoy full-day North Goa sightseeing. Evening free for leisure.',
      'Day 3: Breakfast at hotel. Transfer to Goa Airport for non-stop flight to Agatti Island. Arrival at Agatti, transfer to luxury resort, check-in, post-lunch half-day Agatti local sightseeing.',
      'Day 4: Breakfast at resort. Excursion to Thinnakara Island by boat. Spot dolphins and turtles, visit Sandbank and Shipwreck Point. Beach lunch and photography session. Return to Agatti by evening.',
      'Day 5: Breakfast at resort. Enjoy included water activities: Kayaking, Snorkeling, and Glass-bottom Boat Ride. After lunch, take a boat excursion to Kalpitti Island. Watch sunset over Arabian Sea. Return to Agatti.',
      'Day 6: Breakfast at resort. Transfer to Agatti Airport. Board flight to Goa. Arrival in Goa, check-in to resort, and relax. Evening free for beach walk.',
      'Day 7: Breakfast at hotel. Full-day South Goa sightseeing. Evening transfer to Madgaon Railway Station for overnight return journey to Mumbai.',
      'Day 8: Arrival in Mumbai with unforgettable memories of Goa and Lakshadweep.'
    ],
    bestTime: 'October to May'
  },
  {
    id: 'pkg_panchamahabhut_9d',
    title: 'Sacred Panchamahabhut Darshan Yatra (9 Days)',
    duration: '8 Nights / 9 Days',
    startingPrice: 40000,
    rating: 4.98,
    reviewsCount: 215,
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=100',
    category: 'Pilgrimage',
    inclusions: ['3 Tier AC Train Tickets', 'GST Included', 'Pure Veg Daily Meals', 'AC Hotel Stays', 'Private Group Vehicle', 'Spiritual Tour Guide'],
    description: 'A divine pilgrimage to the five sacred temples representing the primordial elements (Panchamahabhuta) of Lord Shiva: Earth, Wind, Fire, Ether, and Water, located across Tamil Nadu and Andhra Pradesh.',
    popular: true,
    featured: true,
    itinerary: [
      'Day 1: Board train from Mumbai or Pune. Overnight journey towards Chennai.',
      'Day 2: Arrival in Chennai. Transfer to hotel, freshen up. Evening visit to Marina Beach and Kapaleeshwarar Temple. Dinner and stay in Chennai.',
      'Day 3: Travel to Kanchipuram (75 km). Sacred Earth Element Darshan at Ekambareswarar Temple (3500-year-old holy mango tree), visit Kamakshi Amman and Varadharaja Perumal Temples. Stay in Kanchipuram.',
      'Day 4: Travel to Srikalahasti (120 km). Wind Element Darshan at Srikalahasteeswara Temple, a famous center for Rahu-Ketu Pujas. Dinner and stay in Srikalahasti.',
      'Day 5: Travel to Tiruvannamalai (190 km). Fire Element Darshan at the magnificent Arunachaleswarar Temple. Evening walks along the holy Girivalam path. Stay in Tiruvannamalai.',
      'Day 6: Travel to Chidambaram (150 km). Ether (Akash) Element Darshan at Chidambaram Natarajar Temple, the sacred cosmic dance spot of Shiva. Stay in Chidambaram.',
      'Day 7: Travel to Trichy (170 km). Water Element Darshan at Jambukeswarar Temple where water naturally seeps inside the Garbhagriha. Visit Sri Ranganathaswamy Temple. Stay in Trichy.',
      'Day 8: Breakfast at hotel. Proceed back to Chennai, board train for return journey to Pune/Mumbai.',
      'Day 9: Arrival at Pune / Mumbai with divine Shiva energy and blessings.'
    ],
    bestTime: 'October to March'
  },
  {
    id: 'pkg_narmada_full',
    title: 'Divine Sacred Narmada Parikrama',
    duration: '14 Nights / 15 Days',
    startingPrice: 32000,
    rating: 4.95,
    reviewsCount: 348,
    image: 'https://images.unsplash.com/photo-1602643163983-ed0baba39f61?auto=format&fit=crop&w=1920&q=100',
    category: 'Pilgrimage',
    inclusions: ['Luxury Ac Coach', 'VIP Darshans', 'Satvik Meals', 'Experienced Guide', 'Spiritual Kits', 'AC Hotels'],
    description: 'Embark on the ultimate life-transforming pilgrimage along the Narmada River. Our packages are designed for total comfort, satvik hygiene, expert guidance, and hassle-free VIP temple visits.',
    popular: true,
    featured: true,
    itinerary: [
      'Day 1: Arrival in Jabalpur, evening Narmada Maha Aarti at Gwarighat.',
      'Day 2: Travel to Amarkantak (Source of Narmada), check-in & evening temple darshan.',
      'Day 3: Sightseeing in Amarkantak (Kapil Dhara, Mai ki Bagiya).',
      'Day 4: Amarkantak to Mandla - holy bath and local ashram guidance.',
      'Day 5: Mandla to Hoshangabad (Sethani Ghat) - evening prayers.',
      'Day 6: Hoshangabad to Nemawar - beautiful sunset prayer.',
      'Day 7: Nemawar to Omkareshwar (one of the 12 Jyotirlingas) - VIP Darshan.',
      'Day 8: Full day Omkareshwar parikrama and holy river bath.',
      'Day 9: Omkareshwar to Maheshwar (Fort and Ahilya Ghat).',
      'Day 10: Maheshwar to Barwani - beautiful riverside sunset.',
      'Day 11: Barwani to Shahada (holy confluence visits).',
      'Day 12: Shahada to Vimleshwar (where Narmada meets the Arabian Sea).',
      'Day 13: Vimleshwar boat crossing, journey towards Garudeshwar.',
      'Day 14: Garudeshwar to Jabalpur via Bhedaghat (Marble Rocks).',
      'Day 15: Farewell and Jabalpur departure with holy prasad.'
    ],
    bestTime: 'October to March'
  },
  {
    id: 'pkg_kashmir_lux',
    title: 'Scenic Kashmir Paradise & Houseboat Luxury',
    duration: '6 Nights / 7 Days',
    startingPrice: 24999,
    rating: 4.9,
    reviewsCount: 182,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1920&q=100',
    category: 'Luxury',
    inclusions: ['Luxury Houseboat Stay', 'Private Premium Sedan', 'Deluxe Hotels', 'Buffet Breakfast & Dinner', 'Shikara Ride', 'Srinagar Local Tour'],
    description: 'Treat your family to the true heaven on earth. Sleep on an elegant wooden luxury houseboat in Dal Lake, ride a Gondola in Gulmarg, and walk through the sprawling meadows of Pahalgam.',
    popular: true,
    featured: true,
    itinerary: [
      'Day 1: Arrival in Srinagar, check-in to Luxury Houseboat, evening Shikara ride.',
      'Day 2: Srinagar local sightseeing (Mughal Gardens, Shalimar, Nishat Bagh).',
      'Day 3: Srinagar to Gulmarg - Gondola cable car ride to Kungdoor.',
      'Day 4: Gulmarg to Pahalgam - visit Apple orchards and Saffron fields.',
      'Day 5: Pahalgam sightseeing (Aru Valley, Betaab Valley by local union cabs).',
      'Day 6: Return to Srinagar, shopping at local Kashmiri bazaars.',
      'Day 7: Departure transfer with lifelong sweet memories.'
    ],
    bestTime: 'April to October & Dec to Feb (for snow)'
  },
  {
    id: 'pkg_ladakh_adv',
    title: 'Himalayan Adventure: Leh & Pangong Lake Expedition',
    duration: '7 Nights / 8 Days',
    startingPrice: 34999,
    rating: 4.88,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=1920&q=100',
    category: 'Adventure',
    inclusions: ['4x4 SUV Travel', 'Inner Line Permits', 'Oxygen Backup', 'Lake Camp Stay', 'Double-Hump Camel Ride', 'All Meals'],
    description: 'Feed your adventurous spirit in the dry high-altitude desert of Ladakh. Drive through Khardung La (one of the world\'s highest motorable roads), and sleep right next to the turquoise Pangong Lake.',
    popular: false,
    featured: true,
    itinerary: [
      'Day 1: Arrival in Leh Airport, complete rest for high-altitude acclimatization.',
      'Day 2: Leh local exploration (Shanti Stupa, Leh Palace, Hall of Fame).',
      'Day 3: Leh to Nubra Valley via Khardung La Pass (17,582 ft).',
      'Day 4: Nubra to Turtuk (last village of India) and back to Nubra.',
      'Day 5: Nubra Valley to Pangong Lake via Shyok river route.',
      'Day 6: Spectacular Pangong sunrise, drive back to Leh via Chang La.',
      'Day 7: Leisure day in Leh for local cafes and souvenir shopping.',
      'Day 8: Check-out and departure back home.'
    ],
    bestTime: 'May to September'
  },
  {
    id: 'pkg_bali_honeymoon',
    title: 'Tropical Bali Romantic Escape & Cliffside Villas',
    duration: '5 Nights / 6 Days',
    startingPrice: 45999,
    rating: 4.94,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=100',
    category: 'Honeymoon',
    inclusions: ['Private Pool Villa', 'Flower Baths', 'Floating Breakfast', 'English-speaking Guide', 'Airport Transfers', 'Balinese Massage'],
    description: 'An idyllic romantic sanctuary. Features luxury private pool villas, floating breakfasts, gorgeous swings in Ubud rice terraces, and mesmerizing sunsets at Tanah Lot Temple.',
    popular: true,
    featured: false,
    itinerary: [
      'Day 1: Arrive in Bali, private transfer to Seminyak luxury pool villa.',
      'Day 2: Seminyak beach club day and romantic beachside dinner.',
      'Day 3: Move to Ubud - visit Sacred Monkey Forest and Tegallalang rice terraces.',
      'Day 4: Ubud swing experience, Kanto Lampo waterfall trek, and couples massage.',
      'Day 5: Uluwatu temple sunset tour and traditional Kecak Fire Dance.',
      'Day 6: Souvenir shopping, transfer to Denpasar airport for departure.'
    ],
    bestTime: 'April to October'
  },
  {
    id: 'pkg_kerala_family',
    title: 'Charming Kerala Hills, Houseboats & Wildlife',
    duration: '5 Nights / 6 Days',
    startingPrice: 19500,
    rating: 4.85,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=100',
    category: 'Family',
    inclusions: ['Munnar Tea Villa', 'Alleppey Kettuvallam', 'Spice Plantation Tour', 'Private AC Car', 'Sightseeing Entries', 'Daily Breakfast'],
    description: 'The perfect retreat for your loved ones. Walk along misty Munnar tea plantations, watch elephants in Thekkady, and navigate emerald backwaters inside an authentic wooden houseboat.',
    popular: false,
    featured: true,
    itinerary: [
      'Day 1: Kochi arrival, scenic drive to Munnar, waterfall view stops.',
      'Day 2: Munnar tour - Mattupetty Dam, Eravikulam National Park (Nilgiri Tahr).',
      'Day 3: Munnar to Thekkady - spice farm walks and lake boating.',
      'Day 4: Thekkady to Alleppey backwaters - luxury private houseboat boarding.',
      'Day 5: Houseboat check-out, travel to Kovalam Beach - evening sunset stroll.',
      'Day 6: Transfer to Trivandrum / Kochi airport for departure.'
    ],
    bestTime: 'September to March'
  },
  {
    id: 'pkg_europe_grand',
    title: 'Grand Alpine Wonders: Switzerland & Paris',
    duration: '7 Nights / 8 Days',
    startingPrice: 139999,
    rating: 4.92,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=100',
    category: 'International',
    inclusions: ['Schengen Visa Guidance', 'Eiffel Tower Access', 'Swiss Travel Pass', 'Mt. Titlis Cable Car', 'Scenic Lake Cruises', 'Luxury 4* Hotels'],
    description: 'Live your Bollywood dream! Stand on the peak of Mt. Titlis in Switzerland, cruise on the Seine river in Paris, and explore the charming lakeside towns of Interlaken and Lucerne.',
    popular: true,
    featured: true,
    itinerary: [
      'Day 1: Arrive in Paris, France. Evening Seine River cruise and illuminated Eiffel Tower tour.',
      'Day 2: Paris city sightseeing - Louvre Museum, Arc de Triomphe, and Champs-Élysées.',
      'Day 3: High-speed TGV train to Zurich, Switzerland. Check-in to scenic Lucerne hotel.',
      'Day 4: Excursion to Mt. Titlis with Ice Flyer and glacier cave exploration.',
      'Day 5: Travel to Interlaken - explore surrounding lakes Brienz and Thun.',
      'Day 6: Optional excursion to Jungfraujoch (Top of Europe) - highest train station.',
      'Day 7: Scenic train to Zurich - local Old Town tour and chocolate shopping.',
      'Day 8: Departure flight from Zurich airport.'
    ],
    bestTime: 'May to October & Dec to Feb (for ski)'
  },
  {
    id: 'pkg_dubai_sparkle',
    title: 'Futuristic Dubai Luxury: Burj Khalifa & Desert Safaris',
    duration: '4 Nights / 5 Days',
    startingPrice: 49999,
    rating: 4.87,
    reviewsCount: 110,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=100',
    category: 'Luxury',
    inclusions: ['5* Hotel Stay', 'Burj Khalifa 124th Floor Tickets', 'Desert Safari with BBQ', 'Yacht Marina Cruise', 'Gold Souk Tour', 'Daily Buffet'],
    description: 'Explore the playground of billionaires. Ascend the world\'s tallest skyscraper, navigate the dunes in a 4x4 land cruiser, and cruise along the Dubai Marina on a private luxury yacht.',
    popular: false,
    featured: false,
    itinerary: [
      'Day 1: Arrive in Dubai, private luxury transfer to 5-star hotel. Evening Marina cruise.',
      'Day 2: Dubai City Tour - Jumeirah Mosque, Burj Al Arab view, and gold souk shopping.',
      'Day 3: Visit Dubai Mall and climb to Burj Khalifa 124th floor. Evening fountain show.',
      'Day 4: Thrilling Desert Safari with dune bashing, camel rides, belly dance, and luxury BBQ.',
      'Day 5: Leisure morning at hotel, airport transfer for flight.'
    ],
    bestTime: 'November to April'
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: 't1',
    name: 'Rajesh Sharma',
    location: 'Mumbai, India',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1920&q=100',
    rating: 5,
    text: 'Our Narmada Parikrama tour with Dosti Tour And Travels was absolutely life-changing. Being senior citizens, we were worried about hygiene and comfort, but they arranged premium AC buses, hygienic pure-veg satvik food, and hassle-free VIP temple entries. Highly recommended!',
    package: 'Narmada Parikrama Pilgrimage'
  },
  {
    id: 't2',
    name: 'Ananya Deshmukh',
    location: 'Pune, India',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1920&q=100',
    rating: 5,
    text: 'Kashmir truly is heaven, and Dosti Travels made it even more magical. The wooden houseboat stay in Dal Lake was highly luxurious with perfect heaters, electric blankets, and premium hospitality. The driver was extremely polite and guided us like family.',
    package: 'Kashmir Luxury Tour'
  },
  {
    id: 't3',
    name: 'Vikram & Sneha Mehta',
    location: 'Ahmedabad, India',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1920&q=100',
    rating: 5,
    text: 'We booked our Bali Honeymoon Package through Dosti Travels. The private pool villa in Ubud they booked was gorgeous. The floating breakfast, flower bath arrangements, and private driver made our first trip together incredibly special and seamless.',
    package: 'Bali Honeymoon Getaway'
  },
  {
    id: 't4',
    name: 'Col. Sandeep Nair',
    location: 'Delhi, India',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=1920&q=100',
    rating: 5,
    text: 'Ladakh requires top-notch planning due to high-altitude factors. Dosti Tour and Travels provided oxygen cylinders in the SUVs, extremely professional tour leaders, and wonderful camps at Pangong Lake. Complete peace of mind!',
    package: 'Ladakh Adventure Expedition'
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog1',
    title: 'Narmada Parikrama: A Complete Spiritual & Travel Guide',
    excerpt: 'The ultimate guide for pilgrims planning the holy Narmada Parikrama. Learn about best routes, dietary guidelines, and sacred milestones.',
    content: 'The holy Narmada Parikrama is an ancient pilgrimage that covers over 3,000 kilometers along both banks of the sacred Narmada River. Regarded as one of the most spiritually cleansing journeys in India, the parikrama is traditionally performed on foot, but modern pilgrims prefer the premium, fully-managed motor tours. \n\n### Why Narmada Parikrama is Sacred\nUnlike other rivers, the entire length of the Narmada is considered highly sacred. Every pebble in the river bed is said to be a Shivalinga. The journey offers immense inner peace, teaching detachment, humility, and deep spirituality. \n\n### Best Time to Travel\nThe ideal months are from **October to March** when the weather in Madhya Pradesh and Gujarat is cool and pleasant. Traveling during peak summers is highly demanding and not recommended.\n\n### Preparing for the Journey\n1. **Health Fitness**: Make sure to have a medical health check-up before departure.\n2. **Satvik Diet**: Keep to pure-vegetarian food to honor the sacred space.\n3. **Luggage**: Pack lightweight warm clothing for chilly mornings at river basins.',
    category: 'Pilgrimage',
    author: 'Pandit S. Dwivedi',
    date: 'June 18, 2026',
    readTime: '6 mins read',
    image: 'https://images.unsplash.com/photo-1602643163983-ed0baba39f61?auto=format&fit=crop&w=1920&q=100'
  },
  {
    id: 'blog2',
    title: 'Top 7 Luxury Houseboat Stays in Srinagar for 2026',
    excerpt: 'Discover the absolute finest wooden houseboats in Dal Lake and Nigeen Lake offering five-star hospitality and breathtaking mountain views.',
    content: 'Sleeping on a beautifully hand-carved cedarwood houseboat in Srinagar is a quintessential Kashmiri experience. Surrounded by the majestic Pir Panjal mountains and floating lily fields, these floating luxury palaces boast colonial-era wooden artwork, Kashmiri carpets, and private butler services.\n\n### 1. The Royal Group of Houseboats\nOffering high-class colonial designs with absolute privacy. Perfect for families looking for gourmet multi-cuisine dining options right on the lake.\n\n### 2. Wangnoo Sheraton\nKnown for its tranquil setting on Nigeen Lake, away from the bustling tourist shikaras of Dal Lake. Ideal for travelers searching for pure peace and isolation.\n\n### 3. Sukoon Houseboat\nA sustainable modern-luxury hybrid. It offers a solar heating grid, premium bedding, and a rooftop lounge deck where you can enjoy traditional Kahwa tea under the stars.',
    category: 'Travel Tips',
    author: 'Karan Malhotra',
    date: 'May 12, 2026',
    readTime: '4 mins read',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1920&q=100'
  },
  {
    id: 'blog3',
    title: 'How to Prepare for High Altitudes in Ladakh',
    excerpt: 'Essential health tips and checklist to prevent acute mountain sickness (AMS) during your Leh, Nubra, and Pangong expedition.',
    content: 'Ladakh lies at a staggering average altitude of over 11,000 feet. At this height, the air pressure is low and oxygen levels are significantly reduced. To ensure your Leh adventure is safe and enjoyable, proper preparation is non-negotiable.\n\n### The Golden Rule: Acclimatization\nSpend your first **36 to 48 hours** in Leh doing absolutely nothing. Sleep, read a book, and let your body adapt to the altitude naturally. Avoid heavy walking, climbing stairs, or running.\n\n### Hydration is Key\nDrink 4 to 5 liters of water daily. The high-altitude winds dry you out quickly without you realizing. Electrolytes and hot herbal tea are excellent options.\n\n### Essential Medicines\nCarry medicines like Acetazolamide (Diamox) after consulting your doctor. Keep close check of any symptoms like persistent headache, nausea, or dizziness.',
    category: 'Guides',
    author: 'Dr. Amit Verma',
    date: 'April 25, 2026',
    readTime: '5 mins read',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=1920&q=100'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  { id: 'g1', title: 'Misty Mountains of Gulmarg', image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1920&q=100', type: 'image', category: 'Mountains' },
  { id: 'g2', title: 'Pangong Tso Blue Waters', image: 'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=1920&q=100', type: 'image', category: 'Nature' },
  { id: 'g3', title: 'Tranquil Kerala Houseboat Cruise', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=100', type: 'image', category: 'Nature' },
  { id: 'g4', title: 'Sunset over Goa Beaches', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=100', type: 'image', category: 'Beaches' },
  { id: 'g5', title: 'Divine Aarti at Omkareshwar Temple', image: 'https://images.unsplash.com/photo-1602643163983-ed0baba39f61?auto=format&fit=crop&w=1920&q=100', type: 'image', category: 'Pilgrimage' },
  { id: 'g6', title: 'Scenic Switzerland Ski Resort', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=100', type: 'image', category: 'Hotels' }
];

export const SEED_BOOKINGS: Booking[] = [
  {
    id: 'B001',
    travelerName: 'Vijay Deshpande',
    email: 'vijay.d@gmail.com',
    phone: '+91 98765 43210',
    packageId: 'pkg_narmada_full',
    packageName: 'Divine Sacred Narmada Parikrama',
    travelDate: '2026-10-15',
    travelersCount: 2,
    status: 'Confirmed',
    totalPrice: 64000,
    bookingDate: '2026-07-01',
    paymentStatus: 'Paid',
    specialRequests: 'Require double bed AC room close to lower level.'
  },
  {
    id: 'B002',
    travelerName: 'Meera Johar',
    email: 'meera.j@yahoo.com',
    phone: '+91 91234 56789',
    packageId: 'pkg_kashmir_lux',
    packageName: 'Scenic Kashmir Paradise & Houseboat Luxury',
    travelDate: '2026-08-20',
    travelersCount: 4,
    status: 'Pending',
    totalPrice: 99996,
    bookingDate: '2026-07-02',
    paymentStatus: 'Unpaid',
    specialRequests: 'Need wheelchair assistance for elderly mother in Gulmarg.'
  },
  {
    id: 'B003',
    travelerName: 'Siddharth Roy',
    email: 'siddharth@gmail.com',
    phone: '+91 88776 55443',
    packageId: 'pkg_ladakh_adv',
    packageName: 'Himalayan Adventure: Leh & Pangong Lake Expedition',
    travelDate: '2026-09-05',
    travelersCount: 3,
    status: 'Confirmed',
    totalPrice: 104997,
    bookingDate: '2026-06-28',
    paymentStatus: 'Paid',
    specialRequests: 'Vegetarian meals only.'
  }
];

export const SEED_INQUIRIES: Inquiry[] = [
  {
    id: 'INQ001',
    name: 'Suresh Patil',
    email: 'suresh.patil@outlook.com',
    phone: '+91 98901 23456',
    destination: 'Narmada Parikrama',
    message: 'I want to book the 15 days Narmada Parikrama for myself and my wife. We are in our late 60s, is the luxury AC bus comfortable for long rides?',
    status: 'New',
    date: '2026-07-02'
  },
  {
    id: 'INQ002',
    name: 'Priyanka Sen',
    email: 'priyanka.sen@gmail.com',
    phone: '+91 94432 11223',
    destination: 'Europe (Switzerland)',
    message: 'Looking for a customized Europe package for our 10th wedding anniversary in September. We prefer luxury 5-star hotels.',
    status: 'Contacted',
    date: '2026-07-01'
  }
];
