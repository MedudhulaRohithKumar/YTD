export interface RitualTiming {
  id: string;
  period: 'morning' | 'afternoon' | 'evening';
  timeRange: string;
  startMinutes: number; // IST minutes since midnight
  endMinutes: number;
  title: string;
  subtitle: string;
  description: string;
  tag: 'Ritual' | 'Darshan' | 'Break' | 'VIP';
  icon: string;
}

export interface DarshanType {
  id: string;
  name: string;
  teluguName: string;
  price: number;
  badge: string;
  waitEstimate: string;
  prasadam: string;
  slots: string[];
  description: string;
  highlights: string[];
  reportingPoint: string;
}

export interface SevaItem {
  id: string;
  name: string;
  category: 'Daily' | 'Weekly' | 'Homam & Special' | 'Festival & Vratam' | 'Grand';
  price: number;
  timing: string;
  persons: number;
  dayRule: string;
  prasadam: string;
  description: string;
  featured?: boolean;
}

export interface AccommodationBlock {
  id: string;
  name: string;
  location: 'Uphill' | 'Downhill';
  acType: 'AC' | 'Non-AC' | 'Mixed' | 'Hall';
  totalUnits: number;
  nonAcCount: number;
  acCount: number;
  priceMin: number;
  priceMax: number;
  capacity: number;
  distance: string;
  amenities: string[];
  image: string;
  description: string;
}

export interface FestivalItem {
  id: string;
  name: string;
  month: string;
  duration: string;
  category: 'Major' | 'Monthly' | 'Seasonal';
  description: string;
  highlight: string;
  image: string;
}

export interface TenderNotice {
  id: string;
  refNo: string;
  date: string;
  closingDate: string;
  category: 'Tender' | 'Auction' | 'Notification' | 'Festival Advisory';
  title: string;
  summary: string;
  details: string[];
  status: 'Active' | 'Upcoming' | 'Archived';
}

export interface SacredForm {
  id: string;
  name: string;
  sanskrit: string;
  epithet: string;
  aspect: string;
  description: string;
  blessings: string;
  accent: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'Architecture' | 'Sanctum' | 'Heritage' | 'Pilgrimage';
}

export const TEMPLE_IMAGES = {
  narasimhaIdol: './images/narasimha-idol.jpg',
  sanctumGopuramDusk: './images/sanctum-gopuram-dusk.jpg',
  sanctumDhwajaDusk: './images/sanctum-dhwaja-dusk.jpg',
  heroDusk: './images/temple-hilltop.jpg',
  maharajaGopuram: './images/hero-temple.jpg',
  colonnade: './images/temple-colonnade.jpg',
  vimanaElevation: './images/temple-vimana-07.jpg',
  gopuramGateway: './images/temple-gopuram-01.jpg',
  goldenPortal: './images/temple-courtyard-02.jpg',
  prakaramLamps: './images/temple-prakaram-08.jpg',
  dhwajaStambham: './images/temple-dhwaja.jpg',
  heritageGopuram: './images/temple-wide.jpg',
  welcomeArch: './images/temple-night-alt.jpg',
};

export const DAILY_TIMINGS: RitualTiming[] = [
  {
    id: 'suprabhatam',
    period: 'morning',
    timeRange: '04:00 AM – 04:30 AM',
    startMinutes: 240,
    endMinutes: 270,
    title: 'Suprabhatam',
    subtitle: 'Sacred Dawn Awakening',
    description: 'Vedic hymns and melodic chanting awaken Sri Lakshmi Narasimha Swamy inside the Krishna Sila sanctum.',
    tag: 'Ritual',
    icon: 'wb_twilight',
  },
  {
    id: 'binde',
    period: 'morning',
    timeRange: '04:30 AM – 05:00 AM',
    startMinutes: 270,
    endMinutes: 300,
    title: 'Binde Teertam',
    subtitle: 'Sacred Water Procession',
    description: 'Holy water drawn in brass vessels is ceremonially brought for the morning abhishekam rituals.',
    tag: 'Ritual',
    icon: 'water_drop',
  },
  {
    id: 'balabhogam',
    period: 'morning',
    timeRange: '05:00 AM – 05:30 AM',
    startMinutes: 300,
    endMinutes: 330,
    title: 'Bala Bhogam',
    subtitle: 'First Morning Offering',
    description: 'First sanctified naivedyam offered to the presiding deities before the grand abhishekam.',
    tag: 'Ritual',
    icon: 'local_fire_department',
  },
  {
    id: 'nijabhishekam',
    period: 'morning',
    timeRange: '05:30 AM – 06:30 AM',
    startMinutes: 330,
    endMinutes: 390,
    title: 'Nijabhishekam',
    subtitle: 'Sacred Abhishekam Darshan',
    description: 'Deeply revered ablution of the Swayambhu deity with milk, curd, honey, sandalwood, and panchamritam.',
    tag: 'VIP',
    icon: 'spa',
  },
  {
    id: 'morning-archana',
    period: 'morning',
    timeRange: '06:30 AM – 07:15 AM',
    startMinutes: 390,
    endMinutes: 435,
    title: 'Sahasra Namarchana',
    subtitle: 'Thousand Sacred Names',
    description: 'Priests recite the 1,008 auspicious names of Lord Narasimha accompanied by tulasi and lotus offerings.',
    tag: 'Ritual',
    icon: 'menu_book',
  },
  {
    id: 'morning-darshan',
    period: 'morning',
    timeRange: '07:15 AM – 11:30 AM',
    startMinutes: 435,
    endMinutes: 690,
    title: 'Darshanams (All Queues)',
    subtitle: 'Sarva, Seeghra & VIP Break',
    description: 'General free Sarva Darshan, ₹150 Seeghra Darshan, and scheduled morning VIP Break Darshan (09:00–10:00 AM).',
    tag: 'Darshan',
    icon: 'temple_hindu',
  },
  {
    id: 'maharaja-bhogam',
    period: 'afternoon',
    timeRange: '11:30 AM – 12:30 PM',
    startMinutes: 690,
    endMinutes: 750,
    title: 'Maharaja Bhogam',
    subtitle: 'Midday Royal Naivedyam',
    description: 'Grand midday feast offering prepared in the temple Madapalli kitchen following Pancharatra Agama traditions.',
    tag: 'Ritual',
    icon: 'restaurant',
  },
  {
    id: 'afternoon-darshan',
    period: 'afternoon',
    timeRange: '12:30 PM – 03:00 PM',
    startMinutes: 750,
    endMinutes: 900,
    title: 'Midday Darshanams',
    subtitle: 'Continuous Queue Access',
    description: 'Afternoon darshan session open to Sarva Darshan, Seeghra, and Athi Seeghra pilgrims.',
    tag: 'Darshan',
    icon: 'groups',
  },
  {
    id: 'dwarabandhanam',
    period: 'afternoon',
    timeRange: '03:00 PM – 04:00 PM',
    startMinutes: 900,
    endMinutes: 960,
    title: 'Dwarabandhanam',
    subtitle: 'Midday Sanctum Closure',
    description: 'Sanctum doors remain respectfully closed for one hour during midday rest and inner sanctum maintenance.',
    tag: 'Break',
    icon: 'lock_clock',
  },
  {
    id: 'special-darshan',
    period: 'evening',
    timeRange: '04:00 PM – 05:00 PM',
    startMinutes: 960,
    endMinutes: 1020,
    title: 'Special & VIP Break Darshan',
    subtitle: 'Afternoon Priority Slot',
    description: 'Pre-booked priority Break Darshan batch immediately after Dwarabandhanam reopens.',
    tag: 'VIP',
    icon: 'verified',
  },
  {
    id: 'evening-darshan',
    period: 'evening',
    timeRange: '05:00 PM – 07:00 PM',
    startMinutes: 1020,
    endMinutes: 1140,
    title: 'Evening Darshanams',
    subtitle: 'All Pilgrims & Jodu Seva',
    description: 'Golden twilight darshan alongside evening Jodu Seva and oil-lamp illumination across the prakaram.',
    tag: 'Darshan',
    icon: 'light_mode',
  },
  {
    id: 'aaradhana',
    period: 'evening',
    timeRange: '07:00 PM – 07:30 PM',
    startMinutes: 1140,
    endMinutes: 1170,
    title: 'Aaradhana',
    subtitle: 'Evening Deeparadhana',
    description: 'Ceremonial lamp waving accompanied by nadaswaram, drum beats, and evening Vedic hymns.',
    tag: 'Ritual',
    icon: 'flare',
  },
  {
    id: 'evening-archana',
    period: 'evening',
    timeRange: '07:30 PM – 08:15 PM',
    startMinutes: 1170,
    endMinutes: 1215,
    title: 'Archana',
    subtitle: 'Night Sacred Chanting',
    description: 'Devotional evening archana performed before the final public darshan window.',
    tag: 'Ritual',
    icon: 'auto_awesome',
  },
  {
    id: 'night-darshan',
    period: 'evening',
    timeRange: '08:15 PM – 09:00 PM',
    startMinutes: 1215,
    endMinutes: 1260,
    title: 'Final Darshanams',
    subtitle: 'All Devotees',
    description: 'Last general public darshan of the day under the illuminated Krishna Sila gopurams.',
    tag: 'Darshan',
    icon: 'nights_stay',
  },
  {
    id: 'maha-nivedhana',
    period: 'evening',
    timeRange: '09:00 PM – 09:30 PM',
    startMinutes: 1260,
    endMinutes: 1290,
    title: 'Maha Nivedhana',
    subtitle: 'Night Sacred Offering',
    description: 'Concluding daily food offering and Pavalimpu preparations inside the main sanctum.',
    tag: 'Ritual',
    icon: 'dinner_dining',
  },
  {
    id: 'shayanotsavam',
    period: 'evening',
    timeRange: '09:30 PM – 09:45 PM',
    startMinutes: 1290,
    endMinutes: 1305,
    title: 'Shayanotsavam & Close',
    subtitle: 'Ceremonial Rest Ritual',
    description: 'Gentle lullaby service marking the close of the temple day promptly at 09:45 PM.',
    tag: 'Ritual',
    icon: 'bedtime',
  },
];

export const DARSHAN_TYPES: DarshanType[] = [
  {
    id: 'sarva',
    name: 'Sarva Darshan',
    teluguName: 'సర్వ దర్శనం',
    price: 0,
    badge: 'Free Entry',
    waitEstimate: '45–90 mins (weekday)',
    prasadam: 'Theertham & Shatari',
    slots: ['07:15 AM', '09:30 AM', '12:30 PM', '05:00 PM', '08:15 PM'],
    description: 'Open general queue for every devotee seeking the blessings of Pancha Narasimha Swamy.',
    highlights: ['No ticket fee required', 'Accessible queue ramps for seniors', 'Online slot advisory helps avoid rush'],
    reportingPoint: 'East Rajagopuram Queue Complex',
  },
  {
    id: 'athi-seeghra',
    name: 'Athi Seeghra Darshan',
    teluguName: 'అతి శీఘ్ర దర్శనం',
    price: 100,
    badge: 'Classic + Laddu',
    waitEstimate: '25–45 mins',
    prasadam: '1 Laddu (100g) included',
    slots: ['07:30 AM', '10:30 AM', '01:00 PM', '05:30 PM', '08:15 PM'],
    description: 'Official swift-queue pass including a sanctified 100g Yadadri Laddu prasadam per devotee.',
    highlights: ['100g Temple Laddu included', 'Dedicated fast-moving corridor', 'Valid photo ID required at gate'],
    reportingPoint: 'Maharaja Gopuram Counter B',
  },
  {
    id: 'seeghra',
    name: 'Seeghra Darshan',
    teluguName: 'శీఘ్ర దర్శనం',
    price: 150,
    badge: 'Most Popular',
    waitEstimate: '15–30 mins',
    prasadam: 'Laddu counters on exit',
    slots: ['07:15 AM', '08:30 AM', '10:00 AM', '12:45 PM', '02:00 PM', '05:15 PM', '06:15 PM', '08:15 PM'],
    description: 'Priority queue reducing wait time by more than half across continuous morning and evening sessions.',
    highlights: ['Fastest continuous access', 'Ideal for Hyderabad day trips', 'Digital QR e-Pass accepted'],
    reportingPoint: 'West Special Queue Gate',
  },
  {
    id: 'vip-break',
    name: 'VIP Break Darshan',
    teluguName: 'వీఐపీ బ్రేక్ దర్శనం',
    price: 300,
    badge: 'Limited Quota',
    waitEstimate: '10–15 mins',
    prasadam: '1 Premium Laddu + Pulihora coupon',
    slots: ['09:00 AM – 10:00 AM', '04:00 PM – 05:00 PM'],
    description: 'Serene, low-crowd sanctum viewing during dedicated morning and post-Dwarabandhanam break windows.',
    highlights: ['Capped batch quota for calm darshan', 'Traditional attire mandatory', 'Closest sanctum viewing lane'],
    reportingPoint: 'VIP Protocol Entrance (North)',
  },
];

export const SEVA_CATALOG: SevaItem[] = [
  {
    id: 'suprabhata-seva',
    name: 'Suprabhata Seva',
    category: 'Daily',
    price: 50,
    timing: '04:00 AM – 04:30 AM',
    persons: 1,
    dayRule: 'Daily',
    prasadam: 'Theertham & Kumkum',
    description: 'Participate in the sacred dawn awakening hymns before the presiding Swayambhu deity.',
  },
  {
    id: 'nijabhishekam-single',
    name: 'Nijabhishekam',
    category: 'Daily',
    price: 250,
    timing: '05:30 AM – 06:30 AM',
    persons: 1,
    dayRule: 'Daily',
    prasadam: '1 Laddu & Vadamala',
    description: 'Morning holy ablution ritual performed amidst Pancharatra Agama Vedic chanting.',
    featured: true,
  },
  {
    id: 'nijabhishekam-couple',
    name: 'Nijabhishekam (Couple)',
    category: 'Daily',
    price: 500,
    timing: '05:30 AM – 06:30 AM',
    persons: 2,
    dayRule: 'Daily',
    prasadam: '2 Laddus & Kumkum',
    description: 'Sacred dawn abhishekam sankalpam performed in the names of a couple (Grihastha).',
  },
  {
    id: 'sahasra-namarchana',
    name: 'Sahasra Namarchana',
    category: 'Daily',
    price: 216,
    timing: '06:30 AM – 07:15 AM',
    persons: 2,
    dayRule: 'Daily',
    prasadam: '1 Laddu & Tulasi',
    description: 'Recitation of the thousand sacred names of Sri Lakshmi Narasimha Swamy with floral offerings.',
  },
  {
    id: 'swarna-pushparchana',
    name: 'Swarna Pushparchana',
    category: 'Daily',
    price: 516,
    timing: '07:15 AM – 09:00 AM',
    persons: 2,
    dayRule: 'Daily',
    prasadam: '2 Laddus (100g) & Swamy Vari Sesha Vastram',
    description: 'Ceremonial offering of golden lotus petals seeking prosperity, harmony, and divine grace.',
    featured: true,
  },
  {
    id: 'sudarshana-homam',
    name: 'Sri Sudarshana Narasimha Homam',
    category: 'Homam & Special',
    price: 1116,
    timing: '08:00 AM – 10:00 AM',
    persons: 2,
    dayRule: 'Daily',
    prasadam: '2 Laddus, Pulihora & Raksha',
    description: 'Powerful protective fire ritual invoking Sri Sudarshana Chakra and Lord Narasimha.',
    featured: true,
  },
  {
    id: 'kalyanotsavam',
    name: 'Nitya Kalyanotsavam',
    category: 'Daily',
    price: 1250,
    timing: '09:00 AM – 11:30 AM',
    persons: 2,
    dayRule: 'Daily',
    prasadam: '2 Laddus, Vastram & Akshinthalu',
    description: 'Celestial wedding celebration of Sri Lakshmi Narasimha Swamy and Andal Ammavaru.',
    featured: true,
  },
  {
    id: 'satyanarayana-vratham',
    name: 'Sri Satyanarayana Swamy Vratham',
    category: 'Festival & Vratam',
    price: 500,
    timing: '07:30 AM, 10:00 AM, 12:00 PM, 04:00 PM',
    persons: 2,
    dayRule: 'Daily (4 batches)',
    prasadam: 'Vratham Prasadam & 1 Laddu',
    description: 'Dedicated group vratham conducted four times daily inside the spacious Vratham Mandapam.',
  },
  {
    id: 'kumkumarchana',
    name: 'Kumkumarchana (Friday)',
    category: 'Weekly',
    price: 100,
    timing: '08:30 AM – 09:00 AM',
    persons: 1,
    dayRule: 'Fridays only',
    prasadam: 'Blessed Kumkum & Prasadam',
    description: 'Special Friday worship of Sri Andal Ammavaru at the Utsava Mandapam.',
  },
  {
    id: 'anjaneya-akupuja',
    name: 'Anjaneya Swamy Akupuja',
    category: 'Weekly',
    price: 316,
    timing: '09:00 AM – 11:00 AM',
    persons: 2,
    dayRule: 'Tuesdays only',
    prasadam: '1 Laddu & Vadamala',
    description: 'Betel-leaf archana honoring Kshetrapalaka Sri Anjaneya Swamy, guide of Sage Yadarishi.',
  },
  {
    id: 'andal-abhishekam',
    name: 'Andal Ammavari Abhishekam',
    category: 'Weekly',
    price: 216,
    timing: '07:30 AM – 08:30 AM',
    persons: 2,
    dayRule: 'Fridays only',
    prasadam: 'Blessed Turmeric & Kumkum',
    description: 'Weekly Friday sacred ablution dedicated to Goddess Andal Ammavaru.',
  },
  {
    id: 'jodu-seva',
    name: 'Jodu Seva',
    category: 'Daily',
    price: 500,
    timing: '05:00 PM – 06:45 PM',
    persons: 2,
    dayRule: 'Daily',
    prasadam: '2 Laddus & Kumkum',
    description: 'Combined evening darshan and archana seva performed during the serene twilight lamp hour.',
  },
  {
    id: 'pavalimpu-seva',
    name: 'Pavalimpu Seva',
    category: 'Daily',
    price: 50,
    timing: '09:00 PM – 09:30 PM',
    persons: 1,
    dayRule: 'Daily',
    prasadam: 'Evening Theertham',
    description: 'Devotional night-time rest offering accompanying the concluding Shayanotsavam hymns.',
  },
  {
    id: 'shathagatabhishekam',
    name: 'Astothara Shathagatabhishekam',
    category: 'Festival & Vratam',
    price: 750,
    timing: '04:30 AM – 07:00 AM',
    persons: 2,
    dayRule: 'Swathi Nakshatram only',
    prasadam: '2 Laddus & Kalasha Teertam',
    description: 'Performed monthly on Lord Narasimha’s birth star (Swathi) with 108 consecrated water pots.',
  },
  {
    id: 'laksha-tulasi',
    name: 'Sri Ammavari Laksha Tulasi Archana',
    category: 'Homam & Special',
    price: 2500,
    timing: '07:30 AM – 09:00 AM',
    persons: 2,
    dayRule: 'Advance booking',
    prasadam: '2 Laddus, Silk Vastram & Tulasi',
    description: 'Auspicious offering of 100,000 sacred tulasi leaves dedicated to Goddess Lakshmi.',
  },
  {
    id: 'annaprasana',
    name: 'Annaprasana (After Nivedhana)',
    category: 'Homam & Special',
    price: 216,
    timing: '12:15 PM (Post-Naivedyam)',
    persons: 4,
    dayRule: 'Daily',
    prasadam: 'Sanctified Payasam & Kumkum',
    description: 'Blessing ceremony for an infant’s first solid food offering inside the sacred precincts.',
  },
  {
    id: 'one-day-brahmotsavam',
    name: 'One-Day Brahmotsavam',
    category: 'Grand',
    price: 2001,
    timing: '09:00 AM – 11:30 AM',
    persons: 4,
    dayRule: 'Advance booking',
    prasadam: '4 Laddus & Sesha Vastram',
    description: 'Sponsored ceremonial seva mirroring the grandeur of the annual Brahmotsavam rituals.',
  },
  {
    id: 'five-day-brahmotsavam',
    name: 'Five-Day Brahmotsavam',
    category: 'Grand',
    price: 3516,
    timing: '09:00 AM – 11:30 AM (5 Days)',
    persons: 4,
    dayRule: 'Advance booking',
    prasadam: 'Special Prasadam & Silver memento',
    description: 'Extended five-day family sponsorship with daily sankalpam and Vedic blessings.',
  },
  {
    id: 'sarvaseva-pathakam',
    name: 'Sarvaseva Pathakam',
    category: 'Grand',
    price: 51116,
    timing: '04:00 AM – 09:00 PM',
    persons: 5,
    dayRule: 'Full-Day Sponsorship',
    prasadam: 'Full-day temple honours & Vastram',
    description: 'Highest patron endowment participating in every daily ritual from Suprabhatam to Pavalimpu.',
  },
];

export const ACCOMMODATION_BLOCKS: AccommodationBlock[] = [
  {
    id: 'pv-rooms',
    name: 'P.V. Rooms Block',
    location: 'Uphill',
    acType: 'Mixed',
    totalUnits: 53,
    nonAcCount: 42,
    acCount: 11,
    priceMin: 150,
    priceMax: 1000,
    capacity: 4,
    distance: '250m from Maharaja Gopuram',
    amenities: ['Hot Water', '24h Borewell Supply', 'CCTV Security', 'Lift Access'],
    image: TEMPLE_IMAGES.maharajaGopuram,
    description: 'Convenient uphill pilgrim block ideal for early morning Suprabhatam and Nijabhishekam attendees.',
  },
  {
    id: 'rg-rooms',
    name: 'R.G. Rooms Block',
    location: 'Uphill',
    acType: 'Mixed',
    totalUnits: 65,
    nonAcCount: 57,
    acCount: 8,
    priceMin: 100,
    priceMax: 1000,
    capacity: 4,
    distance: '300m from East Gopuram',
    amenities: ['Hot Water', 'Spacious Verandah', 'CCTV Security', 'SPF Patrol'],
    image: TEMPLE_IMAGES.colonnade,
    description: 'Well-maintained hilltop suites offering both economical Non-AC rooms and serene AC accommodations.',
  },
  {
    id: 'sri-chakra',
    name: 'Sri Chakra Complex',
    location: 'Uphill',
    acType: 'Non-AC',
    totalUnits: 77,
    nonAcCount: 77,
    acCount: 0,
    priceMin: 50,
    priceMax: 200,
    capacity: 4,
    distance: '350m from Queue Complex',
    amenities: ['RO Drinking Water', 'Clean Restrooms', 'Family Rooms', 'Shoe Stand Nearby'],
    image: TEMPLE_IMAGES.vimanaElevation,
    description: 'Largest hilltop choultry block designed for families seeking affordable, dignified overnight stays.',
  },
  {
    id: 'np-km-jn',
    name: 'K.M. / J.N. / N.P. Cottages',
    location: 'Uphill',
    acType: 'Non-AC',
    totalUnits: 88,
    nonAcCount: 88,
    acCount: 0,
    priceMin: 75,
    priceMax: 600,
    capacity: 5,
    distance: '400m from Main Temple',
    amenities: ['Quiet Hilltop Air', 'Parking Bay', 'Hot Water', '24h Security'],
    image: TEMPLE_IMAGES.prakaramLamps,
    description: 'Cluster of classic hilltop pilgrim rooms (K.M. 39, J.N. 40, N.P. 9) overlooking Yadadri slopes.',
  },
  {
    id: 'ln-sadanam',
    name: 'Lakshmi Nrusimha Sadanam',
    location: 'Downhill',
    acType: 'Non-AC',
    totalUnits: 78,
    nonAcCount: 78,
    acCount: 0,
    priceMin: 150,
    priceMax: 400,
    capacity: 4,
    distance: 'At Foothill Shuttle Terminal',
    amenities: ['Direct Electric Bus Access', 'Ample Parking', 'Drinking Water', 'Medical Desk'],
    image: TEMPLE_IMAGES.welcomeArch,
    description: 'Modern foothill pilgrim complex steps away from the TGSRTC electric shuttle boarding bay.',
  },
  {
    id: 'yogananda-nilayam',
    name: 'Yogananda Nilayam & Halls',
    location: 'Downhill',
    acType: 'Hall',
    totalUnits: 57,
    nonAcCount: 50,
    acCount: 0,
    priceMin: 100,
    priceMax: 250,
    capacity: 12,
    distance: 'Near Lakshmi Pushkarini',
    amenities: ['Group Dormitories', '7 Function Halls', 'Bathrooms & Lockers', 'Canteen Access'],
    image: TEMPLE_IMAGES.dhwajaStambham,
    description: '50 Non-AC rooms and 7 large pilgrim halls suited for bhajan groups, yatras, and extended families.',
  },
  {
    id: 'suites-yadarushi',
    name: '12 Suites Guest Houses & Yadarushi Nilayam',
    location: 'Downhill',
    acType: 'AC',
    totalUnits: 53,
    nonAcCount: 53,
    acCount: 0,
    priceMin: 250,
    priceMax: 2000,
    capacity: 4,
    distance: 'Downhill Presidential Precinct',
    amenities: ['Garden Grounds', 'Family Suites', 'Private Parking', '24h Helpdesk'],
    image: TEMPLE_IMAGES.goldenPortal,
    description: 'Includes 34 Suites Guest Houses, 17 Yadarushi Nilayam rooms, and 2 Keshava Nilayam VIP quarters.',
  },
];

export const FESTIVALS: FestivalItem[] = [
  {
    id: 'brahmotsavams',
    name: 'Annual Brahmotsavams',
    month: 'Phalguna (Feb – Mar)',
    duration: '11 Days',
    category: 'Major',
    highlight: 'Shudha Vidiya to Dwadasi',
    description: 'The grandest annual celebration featuring Garuda Vahanam, Rathotsavam, Harikathas, Bharatanatyam recitals, and Vedic Upanyasams.',
    image: TEMPLE_IMAGES.heroDusk,
  },
  {
    id: 'narasimha-jayanthi',
    name: 'Sri Narasimha Jayanthi Mahotsavam',
    month: 'Vaisakha (Apr – May)',
    duration: '3 Days',
    category: 'Major',
    highlight: 'Vaisakha Shudha Dwadasi – Chaturdasi',
    description: 'Appearance festival of Lord Narasimha marked by Ramayana, Mahabharata, Bhagavad Gita parayanams and discourses by Peethadhipathis.',
    image: TEMPLE_IMAGES.maharajaGopuram,
  },
  {
    id: 'swathi-nakshatram',
    name: 'Swathi Nakshatram Abhishekam',
    month: 'Every Month',
    duration: '1 Day (04:30 – 07:00 AM)',
    category: 'Monthly',
    highlight: 'Birth Star of Lord Narasimha',
    description: 'Astothara Shathagatabhishekam with 108 consecrated pots performed per Agama Shastra. Couple participation ticket: ₹750.',
    image: TEMPLE_IMAGES.goldenPortal,
  },
  {
    id: 'pavithrotsavams',
    name: 'Pavithrotsavams',
    month: 'Shravana (Jul – Aug)',
    duration: '3 Days',
    category: 'Major',
    highlight: 'Shudha Dashami – Dwadasi',
    description: 'Sacred purifying rites and silk-garland offerings seeking pardon for any unintentional ritual lapses across the year.',
    image: TEMPLE_IMAGES.colonnade,
  },
  {
    id: 'adhyayanotsavams',
    name: 'Adhyayanotsavams',
    month: 'Margashirsha (Dec – Jan)',
    duration: '6 Days',
    category: 'Seasonal',
    highlight: 'Begins on Vaikunta Ekadasi',
    description: 'Six days of melodious Divya Prabandham recitations and Uttara Dwara Darshan celebrations.',
    image: TEMPLE_IMAGES.prakaramLamps,
  },
  {
    id: 'dhanurmasam',
    name: 'Dhanurmasam (Margali)',
    month: 'Dec – Jan',
    duration: '30 Days',
    category: 'Seasonal',
    highlight: 'Daily Early Morning Thiruppavai',
    description: 'Pre-dawn chanting of Sri Andal Ammavaru’s Thiruppavai pasurams and special pongal naivedyam every morning.',
    image: TEMPLE_IMAGES.vimanaElevation,
  },
  {
    id: 'annakutotsavam',
    name: 'Annakutotsavam',
    month: 'Kartheeka Pournami (Nov)',
    duration: '1 Day',
    category: 'Seasonal',
    highlight: 'Full Moon Harvest Offering',
    description: 'Grand sacred food offering arranged in celebration of Kartheeka Pournami accompanied by lamp lighting across the hillock.',
    image: TEMPLE_IMAGES.dhwajaStambham,
  },
];

export const SACRED_FORMS: SacredForm[] = [
  {
    id: 'jwala',
    name: 'Sri Jwala Narasimha',
    sanskrit: 'श्री ज्वाला नृसिंह',
    epithet: 'Serpent-Shaped Flame',
    aspect: 'Radiant Energy & Protection',
    description: 'Appears in the form of a divine serpent-like flame radiating fierce protective brilliance upon the hill cave.',
    blessings: 'Removes fear, obstacles, and negative influences.',
    accent: '#FF8983',
  },
  {
    id: 'yogananda',
    name: 'Sri Yogananda Narasimha',
    sanskrit: 'श्री योगानन्द नृसिंह',
    epithet: 'Meditative Master',
    aspect: 'Serenity & Wisdom',
    description: 'Seated calmly in padmasana yoga posture, bestowing inner stillness, spiritual insight, and clarity of mind.',
    blessings: 'Ideal for students, seekers, and mental peace.',
    accent: '#60A5FA',
  },
  {
    id: 'gandabherunda',
    name: 'Sri Gandabherunda Narasimha',
    sanskrit: 'श्री गण्डभेरुण्ड नृसिंह',
    epithet: 'Subtle Formless Presence',
    aspect: 'Hidden Divine Grace',
    description: 'Manifested as a subtle, formless sacred imprint inside the rock cave, embodying boundless cosmic strength.',
    blessings: 'Grants resilience, healing, and spiritual protection.',
    accent: '#4ADE80',
  },
  {
    id: 'ugra',
    name: 'Sri Ugra Narasimha',
    sanskrit: 'श्री उग्र नृसिंह',
    epithet: 'Fierce Protector of Dharma',
    aspect: 'Righteous Valour',
    description: 'The dynamic protector form celebrated for upholding dharma and swiftly answering the sincere call of devotees.',
    blessings: 'Courage, justice, and victory over adversity.',
    accent: '#F3CE68',
  },
  {
    id: 'lakshmi',
    name: 'Sri Lakshmi Narasimha',
    sanskrit: 'श्री लक्ष्मी नृसिंह',
    epithet: 'Benevolent Presiding Deity',
    aspect: 'Compassion & Abundance',
    description: 'Peacefully embracing Goddess Lakshmi, showering auspicious grace, family harmony, and enduring prosperity.',
    blessings: 'Harmony, health, and abundance for the household.',
    accent: '#E5B84B',
  },
];

export const TENDER_NOTICES: TenderNotice[] = [
  {
    id: 'tnd-2026-01',
    refNo: 'Rc.No.YGD/E1/142/2026',
    date: '18 Dec 2026',
    closingDate: '08 Jan 2027',
    category: 'Auction',
    title: 'Annual Lease Auction — Human Hair Collection (Kalyana Katta)',
    summary: 'Sealed e-Procurement bids invited for collection and sorting rights at the foothill Kalyana Katta complex.',
    details: [
      'EMD deposit of ₹2,50,000 payable via DD drawn in favour of Executive Officer, SLNSD Yadagirigutta.',
      'Contract period: 12 months from date of handover at the foothill tonsure pavilion.',
      'Pre-bid inspection scheduled on 02 Jan 2027 at 11:00 AM inside the Executive Officer office block.',
    ],
    status: 'Active',
  },
  {
    id: 'tnd-2026-02',
    refNo: 'Rc.No.YGD/ENG/089/2026',
    date: '12 Dec 2026',
    closingDate: '04 Jan 2027',
    category: 'Tender',
    title: 'Maintenance of Gold-Plated Kalasams & Prakaram Illumination',
    summary: 'Annual preventive electrical and architectural lighting maintenance across all 7 gopurams and outer colonnades.',
    details: [
      'Open to Class-II licensed electrical contractors with heritage temple illumination experience.',
      'Scope covers LED architectural warm floodlights, surge arrestors, and ceremonial lamp arches.',
      'Online submission closes at 05:00 PM IST on 04 Jan 2027.',
    ],
    status: 'Active',
  },
  {
    id: 'tnd-2026-03',
    refNo: 'Rc.No.YGD/PRAS/211/2026',
    date: '05 Dec 2026',
    closingDate: '29 Dec 2026',
    category: 'Tender',
    title: 'Supply of Pure Cow Ghee & Dry Fruits for Madapalli Prasadam',
    summary: 'Quality-certified quarterly procurement of Agmark Grade-1 cow ghee, cashews, raisins, and cardamom for Laddu production.',
    details: [
      'Mandatory FSSAI & Agmark laboratory test certificates must accompany sample submission.',
      'Estimated monthly requirement: 14,500 kg pure cow ghee delivered to foothill stores.',
      'Opening of technical bids scheduled at 03:00 PM in Devasthanam Board Room.',
    ],
    status: 'Active',
  },
  {
    id: 'tnd-2026-04',
    refNo: 'ADV/YGD/DHAN/2026',
    date: '15 Dec 2026',
    closingDate: '14 Jan 2027',
    category: 'Festival Advisory',
    title: 'Dhanurmasam & Vaikunta Ekadasi Darshan Schedule Advisory',
    summary: 'Updated morning queue timings and special Thiruppavai chanting schedule for Margali month devotees.',
    details: [
      'Suprabhatam and Thiruppavai begin 30 minutes earlier during Dhanurmasam peak days.',
      'TGSRTC electric mini-bus shuttles operate every 2 minutes from 03:30 AM onwards.',
      'Devotees are advised to carry original government photo ID matching their e-Pass.',
    ],
    status: 'Upcoming',
  },
  {
    id: 'tnd-2026-05',
    refNo: 'NOTIF/YGD/ACC/2026',
    date: '22 Nov 2026',
    closingDate: '31 Mar 2027',
    category: 'Notification',
    title: 'Expansion of Electric Shuttle Fleet & Senior Queue Assistance',
    summary: 'Additional battery-operated buggies deployed between foothill parking bays and the Maharaja Gopuram entrance.',
    details: [
      'Complimentary wheelchair assistance available at both foothill and hilltop helpdesks.',
      'Round-trip TGSRTC electric ghat shuttle fare remains ₹20 per devotee.',
    ],
    status: 'Active',
  },
  {
    id: 'tnd-2026-06',
    refNo: 'Rc.No.YGD/BRAH/012/2026',
    date: '10 Feb 2026',
    closingDate: '28 Feb 2026',
    category: 'Notification',
    title: 'Annual Brahmotsavam 2026 Cultural Programme Archive',
    summary: 'Summary report of Harikathas, Vedic conferences, and pilgrim services during Phalguna Brahmotsavams.',
    details: [
      'Over 6.5 lakh devotees visited across the 11-day festival period.',
      'Free Annadanam served to 1.8 lakh pilgrims at the foothill Nitya Annadanam complex.',
    ],
    status: 'Archived',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    src: TEMPLE_IMAGES.heroDusk,
    title: 'Illuminated Hilltop at Dusk',
    caption: 'The grand Krishna Sila gopurams glowing in golden light against the royal twilight sky over Yadadri hillock.',
    category: 'Sanctum',
  },
  {
    id: 'g2',
    src: TEMPLE_IMAGES.maharajaGopuram,
    title: 'Golden Portal & Maharaja Gopuram',
    caption: 'Hand-carved black granite towers rising above gleaming gold-plated sanctuary doors.',
    category: 'Architecture',
  },
  {
    id: 'g3',
    src: TEMPLE_IMAGES.colonnade,
    title: 'Sculpted Prakaram Colonnade',
    caption: 'Monolithic Krishna Sila pillars framing the wide circumambulation corridor toward the eastern doorway.',
    category: 'Architecture',
  },
  {
    id: 'g4',
    src: TEMPLE_IMAGES.vimanaElevation,
    title: 'Towering Dravidian Elevation',
    caption: 'Multi-tiered granite architecture reconstructed using traditional lime-mortar joinery without steel.',
    category: 'Architecture',
  },
  {
    id: 'g5',
    src: TEMPLE_IMAGES.prakaramLamps,
    title: 'Ceremonial Lamp Arches',
    caption: 'Ornamental gilded arches encircling the hilltop courtyard overlooking the Bhuvanagiri plains.',
    category: 'Sanctum',
  },
  {
    id: 'g6',
    src: TEMPLE_IMAGES.goldenPortal,
    title: 'Sanctuary Doorway & Yali Guardians',
    caption: 'Intricately sculpted stone lions guarding the gold-clad gateway into the inner temple court.',
    category: 'Sanctum',
  },
  {
    id: 'g7',
    src: TEMPLE_IMAGES.gopuramGateway,
    title: 'Symmetrical Gateway Sculptures',
    caption: 'Hundreds of hand-chiselled mythological reliefs depicting Vaishnava iconography across every tier.',
    category: 'Architecture',
  },
  {
    id: 'g8',
    src: TEMPLE_IMAGES.dhwajaStambham,
    title: 'Sacred Dhwaja Stambham',
    caption: 'Historic temple flagstaff courtyard captured prior to the grand hilltop redevelopment.',
    category: 'Heritage',
  },
  {
    id: 'g9',
    src: TEMPLE_IMAGES.heritageGopuram,
    title: 'Heritage Gopuram Archive',
    caption: 'Traditional polychrome gopuram view preserving memories of the historic Yadagirigutta shrine.',
    category: 'Heritage',
  },
  {
    id: 'g10',
    src: TEMPLE_IMAGES.welcomeArch,
    title: 'Foothill Gateway & Ghat Ascent',
    caption: 'The iconic welcome arch leading pilgrims toward parking bays, Kalyana Katta, and electric shuttles.',
    category: 'Pilgrimage',
  },
];

export const HISTORY_MILESTONES = [
  {
    era: 'Tretayugam',
    title: 'Tapas of Sage Yadarishi',
    description:
      'Sage Yadarishi, son of Rishyasrunga and Santa Devi, performed intense penance inside a sacred cave with the blessings of Lord Anjaneya on this hill between Bhongir and Raigir.',
    image: TEMPLE_IMAGES.dhwajaStambham,
  },
  {
    era: 'Mythic Manifestation',
    title: 'Pancha Narasimha Kshetram',
    description:
      'Pleased with his devotion, Lord Narasimha manifested in five distinct forms: Jwala, Yogananda, Gandabherunda, Ugra, and Lakshmi Narasimha — revered together in the sanctum.',
    image: TEMPLE_IMAGES.goldenPortal,
  },
  {
    era: 'Historic Patronage',
    title: 'Grants, Heritage & Endowments',
    description:
      'Through centuries of royal patronage — including historic endowments such as the ₹82,825 grant under the 7th Nizam of Hyderabad and generations of devotee offerings — the hilltop shrine flourished.',
    image: TEMPLE_IMAGES.heritageGopuram,
  },
  {
    era: '2016 – 2022',
    title: 'Krishna Sila Grand Reconstruction',
    description:
      'Rebuilt by YTDA with ₹1,800 crore investment using hand-carved black granite (Krishna Sila) and lime-mortar joinery inspired by Kakatiya, Pallava, and Chola temple traditions.',
    image: TEMPLE_IMAGES.colonnade,
  },
  {
    era: '28 March 2022',
    title: 'Maha Kumbhabhishekam & Inauguration',
    description:
      'The magnificent seven-gopuram hilltop temple, gold-clad vimana, and expansive prakarams were consecrated and opened to lakhs of pilgrims from across India.',
    image: TEMPLE_IMAGES.heroDusk,
  },
];

export const TRAVEL_ROUTES = [
  {
    mode: 'From Hyderabad (MGBS)',
    distance: 65,
    unit: 'km',
    duration: '1 hr 35 min',
    detail: 'Frequent TGSRTC Express & Vajra AC buses via NH-163 (Warangal Highway).',
    icon: 'directions_bus',
  },
  {
    mode: 'From Secunderabad Junction',
    distance: 60,
    unit: 'km',
    duration: '1 hr 25 min',
    detail: 'Direct road route via Uppal, Ghatkesar, and Bhongir bypass.',
    icon: 'commute',
  },
  {
    mode: 'Nearest Railhead (Raigir)',
    distance: 5,
    unit: 'km',
    duration: '12 min',
    detail: 'Raigir (Yadadri) Railway Station served by MMTS/passenger & express trains.',
    icon: 'train',
  },
  {
    mode: 'From RGIA Airport (HYD)',
    distance: 105,
    unit: 'km',
    duration: '1 hr 50 min',
    detail: 'Smooth drive via Nehru Outer Ring Road (ORR) Exit 9 toward Bhongir.',
    icon: 'flight_land',
  },
];

export const NEARBY_STOPS = [
  {
    name: 'Surendrapuri Mythological Complex',
    distance: '3.5 km',
    desc: 'Dramatic life-size sculpture gardens recreating India’s revered epics and sacred shrines.',
    image: TEMPLE_IMAGES.welcomeArch,
  },
  {
    name: 'Bhongir Fort (Bhuvanagiri)',
    distance: '14 km',
    desc: 'Monolithic 10th-century egg-shaped granite rock fortress ideal for a sunrise trek.',
    image: TEMPLE_IMAGES.vimanaElevation,
  },
  {
    name: 'Swarnagiri Temple Hill',
    distance: '16 km',
    desc: 'Recently developed serene hilltop temple shrine making a natural one-day circuit.',
    image: TEMPLE_IMAGES.gopuramGateway,
  },
];

export const DOS_LIST = [
  'Wear traditional Indian attire (dhoti/kurta, saree, or salwar kameez) — mandatory for VIP & Seva queues.',
  'Carry the original government photo ID (Aadhaar / Voter ID / Passport) matching your online e-Pass.',
  'Park private vehicles at the foothill base complex and board the ₹20 round-trip TGSRTC electric shuttle uphill.',
  'Keep valuables safe and use the designated free cloakrooms and footwear stands near the base.',
  'Maintain serene silence, queue discipline, and respect Agama traditions inside the sanctum.',
  'Use official Devasthanam counters or this portal only; retain receipts for Prasadam collection.',
];

export const DONTS_LIST = [
  'Mobile phones, cameras, smartwatches, and recording devices are strictly prohibited past Maharaja Gopuram.',
  'Leather items (belts, purses, jackets), footwear, and umbrellas are not permitted inside the sanctum.',
  'Smoking, alcohol, tobacco, and non-vegetarian food are strictly forbidden anywhere on the sacred hillock.',
  'Do not engage unofficial touts or third-party agents promising paid sanctum shortcuts.',
  'Avoid carrying large luggage or plastic bags up the ghat road; utilize foothill locker facilities.',
  'Do not touch carved stone sculptures, light unapproved camphor, or litter around Pushkarini steps.',
];

export const QUEST_STOPS = [
  {
    id: 'gopuram',
    title: 'Maharaja Gopuram',
    subtitle: 'Seven-Tiered Gateway',
    pos: [0, 3.8, 12] as [number, number, number],
    target: [0, 2.5, 0] as [number, number, number],
    fact: 'Towering above the entrance plaza, the temple complex features seven hand-carved Krishna Sila gopurams joined using traditional lime mortar.',
    question: 'Which stone was exclusively sculpted for the rebuilt Yadadri temple?',
    options: ['White Marble', 'Krishna Sila (Black Granite)', 'Red Sandstone'],
    answer: 1,
  },
  {
    id: 'dhwaja',
    title: 'Dhwaja Stambham',
    subtitle: 'Sacred Golden Axis',
    pos: [8.5, 4.2, 6.8] as [number, number, number],
    target: [0, 2.2, 2.5] as [number, number, number],
    fact: 'The sacred flagstaff aligns spiritually with the inner sanctum, welcoming devotees past sculpted Garuda and guardian pillars.',
    question: 'Who blessed Sage Yadarishi during his penance on Yadagirigutta?',
    options: ['Lord Anjaneya (Hanuman)', 'Sage Valmiki', 'Lord Indra'],
    answer: 0,
  },
  {
    id: 'vimana',
    title: 'Swarna Vimana Sanctum',
    subtitle: 'Abode of Pancha Narasimha',
    pos: [-8.2, 6.2, -5.8] as [number, number, number],
    target: [0, 3.1, -1.2] as [number, number, number],
    fact: 'Within the cave-like Garbhagriha reside five divine manifestations of Lord Narasimha worshipped together as Pancha Narasimha Kshetram.',
    question: 'How many divine forms of Lord Narasimha are worshipped in the sanctum?',
    options: ['Three', 'Five', 'Seven'],
    answer: 1,
  },
  {
    id: 'prakaram',
    title: 'Prakaram Lamp Walk',
    subtitle: 'Aerial Evening Orbit',
    pos: [0, 12.5, 13.5] as [number, number, number],
    target: [0, 1.8, 0] as [number, number, number],
    fact: 'Encircled by carved pillared corridors and golden lamp arches, the hilltop temple accommodates thousands of pilgrims daily across serene twilight darshans.',
    question: 'During which hour do sanctum doors close daily for Dwarabandhanam?',
    options: ['12:00 PM – 01:00 PM', '03:00 PM – 04:00 PM', '06:00 PM – 07:00 PM'],
    answer: 1,
  },
];

export function getTempleLiveStatus() {
  // Compute IST (UTC+5:30)
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  const mins = ist.getHours() * 60 + ist.getMinutes();

  const timeStr = ist.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  if (mins < 240 || mins >= 1305) {
    return {
      isOpen: false,
      label: 'Sanctum Resting',
      detail: 'Opens 04:00 AM IST (Suprabhatam)',
      istTime: timeStr,
      currentId: 'shayanotsavam',
      queueWait: 'Closed',
    };
  }
  const active = DAILY_TIMINGS.find((t) => mins >= t.startMinutes && mins < t.endMinutes) || DAILY_TIMINGS[0];
  if (active.id === 'dwarabandhanam') {
    return {
      isOpen: false,
      label: 'Dwarabandhanam Break',
      detail: 'Reopens 04:00 PM IST',
      istTime: timeStr,
      currentId: active.id,
      queueWait: 'Break until 4 PM',
    };
  }
  return {
    isOpen: true,
    label: `Open Now • ${active.title}`,
    detail: active.timeRange,
    istTime: timeStr,
    currentId: active.id,
    queueWait: mins >= 435 && mins <= 690 ? '40–65 mins' : '25–45 mins',
  };
}
