import { AmenityItem, PageRoute, PolicyConfig, RoomOption } from '../types';

export const IMAGES = {
  hero: '/src/assets/images/hero_vimal_bhawan_1798563338823.jpg',
  acRoom: '/src/assets/images/room_ac_deluxe_1798563338370.jpg',
  nonAcRoom: '/src/assets/images/room_non_ac_standard_1798563339060.jpg',
  groupHall: '/src/assets/images/room_group_hall_1798563340577.jpg',
  foothills: '/src/assets/images/parasnath_foothills_1798563339877.jpg',
  courtyard: '/src/assets/images/courtyard_sanctuary_1798563340002.jpg',
} as const;

export const PROPERTY = {
  name: 'Vimal Bhawan',
  tagline: 'Pilgrim Guesthouse & Stay',
  rating: '4.0',
  reviewCount: 108,
  phoneDisplay: '09431477666',
  phoneInternational: '+91 9431477666',
  phoneHref: 'tel:+919431477666',
  whatsappNumber: '919431477666',
  addressLine1: 'Near Samundar & Parasnath (Shri Sammed Shikharji) Foothills',
  addressLine2: 'Madhuban, Giridih, Jharkhand 825329',
  fullAddress:
    'Vimal Bhawan, Near Samundar & Parasnath (Shri Sammed Shikharji) Foothills, Madhuban, Giridih, Jharkhand 825329',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Vimal+Bhawan+Madhuban+Giridih+Jharkhand+825329',
  emailPlaceholder: 'Pending client verification (official email to be added)',
  socialPlaceholders: [
    { platform: 'Instagram', handle: '@placeholder — Pending verification' },
    { platform: 'Facebook', handle: 'Page link pending verification' },
    { platform: 'YouTube', handle: 'Channel link pending verification' },
  ],
  deskHours: 'Daily assistance · Early yatra check-in support on prior call',
} as const;

export const NAV_ITEMS: { route: PageRoute; shortLabel: string; fullLabel: string }[] = [
  { route: 'home', shortLabel: 'Home', fullLabel: 'Home' },
  { route: 'rooms', shortLabel: 'Rooms', fullLabel: 'Rooms & Stays' },
  { route: 'pricing', shortLabel: 'Pricing', fullLabel: 'Pricing' },
  { route: 'amenities', shortLabel: 'Amenities', fullLabel: 'Amenities' },
  { route: 'location', shortLabel: 'Location', fullLabel: 'Location & Nearby' },
  { route: 'policies', shortLabel: 'Policies', fullLabel: 'Policies' },
  { route: 'contact', shortLabel: 'Contact', fullLabel: 'Contact & Inquiry' },
];

export const ROOMS: RoomOption[] = [
  {
    id: 'ac-deluxe-double',
    name: 'AC Deluxe Double / Twin Room',
    category: 'ac',
    summary: 'Calm air-conditioned comfort with crisp cotton linens and quiet lighting.',
    description:
      'Well-suited for couples, senior pilgrims, or small families seeking restful sleep before and after the Parasnath climb. Features split AC, attached bathroom with hot water, and dependable power backup.',
    capacityLabel: '2–3 guests',
    baseGuests: 2,
    maxGuests: 3,
    coolingLabel: 'Air-conditioned',
    bathLabel: 'Attached bathroom',
    floorNote: 'Ground & first floor options',
    image: IMAGES.acRoom,
    imageAlt: 'Sunlit minimalist AC double guest room with teak beds and crisp white linen at Vimal Bhawan',
    indicativeMin: 1800,
    indicativeMax: 2400,
    rateUnit: 'per night',
    depositNote: 'Advance confirmation advised; refundable deposit terms confirmed on call.',
    highlights: [
      'Two single or double bed configuration',
      'Hot water & 24-hour water supply',
      'Inverter / generator power backup',
      'Space for one extra bedding mattress',
    ],
    visualType: 'photo',
  },
  {
    id: 'ac-family-suite',
    name: 'AC Family Room (4-Bed)',
    category: 'ac',
    summary: 'Generous layout keeping parents, elders, and children together comfortably.',
    description:
      'Designed for multi-generational visiting families needing luggage space, easy bathroom access, and climate control after a full day at Shri Sammed Shikharji.',
    capacityLabel: '4–5 guests',
    baseGuests: 4,
    maxGuests: 5,
    coolingLabel: 'Air-conditioned',
    bathLabel: 'Attached bathroom',
    floorNote: 'Family wing · easy access',
    image: IMAGES.courtyard,
    imageAlt: 'Quiet shaded veranda opening onto Vimal Bhawan courtyard',
    indicativeMin: 2600,
    indicativeMax: 3400,
    rateUnit: 'per night',
    depositNote: 'Subject to seasonal yatra demand; refundable deposit or advance may apply.',
    highlights: [
      'Comfortable sleeping for four adults',
      'Optional extra bedding on request',
      'Luggage shelf & seating corner',
      'Priority morning wake-up coordination',
    ],
    visualType: 'photo',
  },
  {
    id: 'non-ac-standard',
    name: 'Non-AC Standard Room',
    category: 'non-ac',
    summary: 'Bright, cross-ventilated rooms with high ceilings and quiet courtyard air.',
    description:
      'A spotless, practical choice for pilgrims traveling during pleasant winter and post-monsoon months in Madhuban. Offers ceiling fan cooling, attached washroom, and calm natural daylight.',
    capacityLabel: '2–3 guests',
    baseGuests: 2,
    maxGuests: 3,
    coolingLabel: 'Non-AC · Ceiling fan',
    bathLabel: 'Attached bathroom',
    floorNote: 'Upper & garden courtyard wings',
    image: IMAGES.nonAcRoom,
    imageAlt: 'Clean bright non-AC guest room with wooden louvered window and ceiling fan',
    indicativeMin: 900,
    indicativeMax: 1300,
    rateUnit: 'per night',
    depositNote: 'Donation or standard tariff basis confirmed at inquiry.',
    highlights: [
      'Natural daylight & ventilation',
      'Fresh white cotton sheets & blankets',
      '24-hour water & hot water access',
      'Budget-friendly yatri tariff',
    ],
    visualType: 'photo',
  },
  {
    id: 'non-ac-elder-ground',
    name: 'Non-AC Ground-Floor Elder Room',
    category: 'non-ac',
    summary: 'Minimal-step entry close to the veranda for senior citizens and families.',
    description:
      'Thoughtfully located near the main stone courtyard for minimal stair climbing, ideal for senior pilgrims returning from darshan or awaiting doli/vehicle pick-up.',
    capacityLabel: '2–4 guests',
    baseGuests: 2,
    maxGuests: 4,
    coolingLabel: 'Non-AC · Ceiling fan',
    bathLabel: 'Attached bathroom',
    floorNote: 'Ground floor · step-reduced access',
    indicativeMin: 1100,
    indicativeMax: 1500,
    rateUnit: 'per night',
    depositNote: 'Advance request recommended; subject to ground-floor availability.',
    highlights: [
      'Located steps from veranda seating',
      'Hot water availability for sore joints',
      'Calm low-noise corridor',
      'Extra bedding available if needed',
    ],
    visualType: 'floorplan',
  },
  {
    id: 'group-sangh-hall',
    name: 'Group & Sangh Dormitory Hall',
    category: 'group',
    summary: 'Orderly, spotless single-bed rows arranged for organized yatri groups and families.',
    description:
      'Spacious high-ceiling hall built for traveling sanghs, extended families, and community yatras. Includes neatly spaced beds, luggage racks, and dedicated washroom access.',
    capacityLabel: '12–30+ beds',
    baseGuests: 12,
    maxGuests: 36,
    coolingLabel: 'Ventilated · Fans',
    bathLabel: 'Dedicated washroom block',
    floorNote: 'Private group wing allocation',
    image: IMAGES.groupHall,
    imageAlt: 'Spacious organized group pilgrim hall with symmetrical wooden single beds and tall sunlit windows',
    indicativeMin: 250,
    indicativeMax: 400,
    rateUnit: 'per bed / night',
    depositNote: 'Full-hall donation or advance booking deposit confirmed directly.',
    highlights: [
      'Clean single beds with crisp sheets',
      'Safe baggage storage within hall',
      'Morning hot water schedule for groups',
      'Parking guidance for tempo travellers',
    ],
    visualType: 'photo',
  },
  {
    id: 'custom-floor-block',
    name: 'Custom Wing / Full-Group Booking',
    category: 'group',
    summary: 'Combine AC rooms, non-AC rooms, and hall space for large family pilgrimages.',
    description:
      'For wedding families, annual sangh yatras, or large regional gatherings, management can coordinate a mixed allocation across adjacent rooms with flexible arrival staging.',
    capacityLabel: '15–60+ guests',
    baseGuests: 15,
    maxGuests: 80,
    coolingLabel: 'Mixed AC & Non-AC',
    bathLabel: 'Attached & shared blocks',
    floorNote: 'Tailored by date & headcount',
    indicativeMin: 0,
    indicativeMax: 0,
    rateUnit: 'on request',
    depositNote: 'Custom tariff or seva-donation terms confirmed after date verification.',
    highlights: [
      'Dedicated contact person for coordination',
      'Consolidated luggage hold before ascent',
      'Vehicle parking assistance near property',
      'Early check-in coordination if rooms free',
    ],
    visualType: 'floorplan',
  },
];

export const EXTRA_BEDDING_INDICATIVE = {
  min: 250,
  max: 400,
};

export const AMENITIES: AmenityItem[] = [
  {
    id: 'water-24h',
    number: '01',
    name: '24-Hour Water Supply',
    group: 'Core Comfort',
    detail:
      'Continuous clean water availability throughout the day and before early-morning yatra departures around 3:00–5:00 AM.',
    availability: 'Available round the clock',
  },
  {
    id: 'hot-water',
    number: '02',
    name: 'Hot Water Availability',
    group: 'Core Comfort',
    detail:
      'Warm bathing water provided via room geysers or scheduled morning hot-water supply, especially welcome after cooler Parasnath mornings.',
    availability: 'Geyser / morning schedule',
  },
  {
    id: 'power-backup',
    number: '03',
    name: 'Power Backup',
    group: 'Core Comfort',
    detail:
      'Inverter and backup generator support keeps room lighting, fans, and phone charging functional during local grid interruptions.',
    availability: 'Essential lighting & fans',
  },
  {
    id: 'ac-non-ac',
    number: '04',
    name: 'AC & Non-AC Room Options',
    group: 'Room & Bath',
    detail:
      'Choose split air-conditioned rooms for summer ease or naturally ventilated high-ceiling non-AC rooms for cool winter pilgrimages.',
    availability: 'Multiple room categories',
  },
  {
    id: 'attached-bath',
    number: '05',
    name: 'Attached Bathrooms',
    group: 'Room & Bath',
    detail:
      'Clean private en-suite bathrooms in standard and deluxe rooms, plus dedicated well-kept washroom blocks serving group dormitory halls.',
    availability: 'Clean & maintained daily',
  },
  {
    id: 'extra-bedding',
    number: '06',
    name: 'Extra Bedding on Request',
    group: 'Room & Bath',
    detail:
      'Additional clean mattresses, pillows, and folded cotton blankets arranged comfortably for extra family members or children.',
    availability: 'Prior request helpful',
  },
  {
    id: 'luggage-storage',
    number: '07',
    name: 'Luggage Storage',
    group: 'Yatra & Arrival',
    detail:
      'Leave heavy suitcases safely at the reception area while you ascend Shri Sammed Shikharji or wait between train arrivals and room turnover.',
    availability: 'Day-hold support',
  },
  {
    id: 'parking-assist',
    number: '08',
    name: 'Parking Assistance',
    group: 'Yatra & Arrival',
    detail:
      'Guidance for on-site or convenient nearby parking for private cars, SUVs, and group tempo travellers arriving into Madhuban.',
    availability: 'Confirm vehicle size on call',
  },
  {
    id: 'yatra-support',
    number: '09',
    name: 'Yatra Support & Local Guidance',
    group: 'Yatra & Arrival',
    detail:
      'Practical local orientation for the foothills approach, early-morning departure planning, local auto/doli contacts, and Parasnath station transfers.',
    availability: 'Front desk guidance',
  },
];

export const DEFAULT_POLICY_CONFIG: PolicyConfig = {
  standardCheckIn: '11:00 AM',
  standardCheckOut: '10:00 AM',
  earlyArrivalNote:
    'Early morning train arrivals are welcome to request baggage storage or early check-in based on previous night room vacancy.',
  lateCheckoutNote:
    'Late departure after the hill descent can be requested at reception; half-day or courtesy extension is confirmed on availability.',
  depositPolicyNote:
    'Indicative room charges and any refundable deposit or dharamshala/seva-donation basis are confirmed directly by management before arrival.',
  rules: [
    {
      id: 'id-proof',
      title: 'Valid Government ID Proof',
      description:
        'All adult guests must present an original government-issued photo ID (Aadhaar Card, Passport, Driving Licence, or Voter ID) during check-in as required by local norms.',
    },
    {
      id: 'advance-confirmation',
      title: 'Advance Confirmation',
      description:
        'Please confirm room availability, occupancy count, and applicable tariff or donation/deposit terms directly via phone (09431477666) or WhatsApp prior to travel, especially on weekends and Jain festival dates.',
    },
    {
      id: 'jain-etiquette',
      title: 'Jain Pilgrim Etiquette & Sattvik Premises',
      description:
        'Vimal Bhawan maintains a pure vegetarian, sattvik atmosphere. Non-vegetarian food, alcohol, tobacco, and smoking are strictly prohibited on the premises. Modest, respectful attire and mindful conduct are requested.',
    },
    {
      id: 'quiet-hours',
      title: 'Quiet Hours for Early Yatra Departures',
      description:
        'Many pilgrims wake between 2:30 AM and 4:30 AM for the Parasnath ascent. Please keep corridors and phone calls quiet between 10:00 PM and 6:00 AM.',
    },
    {
      id: 'group-bedding',
      title: 'Extra Guests & Group Coordination',
      description:
        'Inform reception in advance regarding extra bedding mattresses, children, senior-citizen ground-floor preferences, or group arrival timing.',
    },
    {
      id: 'valuables-luggage',
      title: 'Luggage & Personal Valuables',
      description:
        'While luggage storage assistance is provided during yatra hours, guests are requested to keep bags locked and carry personal cash, documents, and valuables with them.',
    },
  ],
};

export const NEARBY_LANDMARKS = [
  {
    place: 'Samundar Area, Madhuban',
    distanceNote: 'Immediate vicinity (walkable)',
    context: 'Calm pilgrim locality near which Vimal Bhawan is situated.',
  },
  {
    place: 'Parasnath (Shri Sammed Shikharji) Foothills',
    distanceNote: 'Short local approach',
    context: 'Gateway starting area for the sacred 27 km round-trip tonk parikrama.',
  },
  {
    place: 'Madhuban Jain Temples & Bhojanalayas',
    distanceNote: 'Nearby local access',
    context: 'Revered shrines and pure vegetarian dining halls around the town center.',
  },
  {
    place: 'Parasnath Railway Station (Isri)',
    distanceNote: 'Approx. 20–25 km by road',
    context: 'Nearest major railhead on the Howrah–Gaya–New Delhi Grand Chord line.',
  },
  {
    place: 'Giridih Town & Railway Station',
    distanceNote: 'Approx. 28–32 km by road',
    context: 'District headquarters with additional regional road and rail connectivity.',
  },
  {
    place: 'Dhanbad / Ranchi Airports & Hubs',
    distanceNote: 'Road transfer · verify travel time',
    context: 'Dhanbad (~60 km) and Ranchi (~155 km) serve longer-distance pilgrims.',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export function getDefaultStayDates(): { checkIn: string; checkOut: string } {
  const today = new Date();
  const inDate = new Date(today);
  inDate.setDate(today.getDate() + 7);
  const outDate = new Date(today);
  outDate.setDate(today.getDate() + 9);
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return { checkIn: fmt(inDate), checkOut: fmt(outDate) };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${PROPERTY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
