import { TEMPLE_IMAGES } from './templeData';

export interface GopuramSpec {
  id: string;
  name: string;
  direction: string;
  tiers: string;
  heightFt: string;
  role: string;
  highlights: string;
}

export interface CraftTradition {
  dynasty: string;
  period: string;
  influence: string;
  elements: string[];
}

export interface MasterPlanZone {
  zone: string;
  area: string;
  purpose: string;
  capacity: string;
}

export interface HorizontalJourneyCard {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  statLabel: string;
  statValue: string;
  image: string;
  ctaLabel: string;
  to: string;
}

export const ANNOUNCEMENTS_TICKER = [
  'Temple Open Daily: 03:30 AM – 09:45 PM IST',
  'Midday Dwarabandhanam Break: 03:00 PM – 04:00 PM',
  'Seeghra Darshan ₹150 • VIP Break Darshan ₹300 (09–10 AM & 04–05 PM)',
  'TGSRTC Electric Ghat Shuttle: ₹20 Round-Trip Every 3 Minutes',
  'Monthly Swathi Nakshatram: Astothara Shathagatabhishekam ₹750 (Couple)',
  'Traditional Indian Attire Mandatory for VIP & Arjitha Seva Queues',
  'Mobile Phones & Leather Items Prohibited Beyond Maharaja Gopuram',
];

export const ARCHITECTURE_PILLARS = [
  {
    title: 'Krishna Sila Granite',
    metric: '2.5 Lakh Tonnes',
    detail:
      'Finely grained black granite hand-selected from historic Telangana & Andhra Pradesh quarries — prized for acoustic resonance, zero weathering, and ability to hold razor-sharp carvings for centuries.',
  },
  {
    title: 'Zero-Steel Lime Mortar',
    metric: '100% Traditional',
    detail:
      'Interlocking mortise-and-tenon granite blocks bonded strictly with ancient lime mortar (Sudha) blended with jaggery, karakkaya (myrobalan), and sand — engineered for a 1,000-year structural lifespan.',
  },
  {
    title: 'Gold & Silver Cladding',
    metric: '39 kg Gold • 1,753 t Silver',
    detail:
      'Gleaming gold-plated kalasams, sanctum doors, and Divya Vimana sheathing paired with intricate silver ornamental panels sculpted across inner prakaram entrances and Garuda shrines.',
  },
  {
    title: 'Sacred Master Plan',
    metric: '1,900 Acres (770 ha)',
    detail:
      'Reimagined as a serene hilltop spiritual town featuring pedestrian-only prakarams, separate uphill temple precinct, electric shuttle ghat roads, Pushkarini lake, and foothill accommodation complexes.',
  },
];

export const GOPURAM_SPECS: GopuramSpec[] = [
  {
    id: 'maharaja',
    name: 'Maharaja Gopuram (East Main)',
    direction: 'East Axis',
    tiers: '7 Tiers',
    heightFt: '83 ft',
    role: 'Grand ceremonial entrance facing the sunrise and main queue plaza.',
    highlights: 'Flanked by carved stone elephants, gold-clad doorway, and Vaishnava Avataram friezes.',
  },
  {
    id: 'west-raja',
    name: 'West Rajagopuram',
    direction: 'West Axis',
    tiers: '5 Tiers',
    heightFt: '54 ft',
    role: 'Primary exit and special priority queue access gate from the shuttle drop-off.',
    highlights: 'Symmetric Kakatiya-style yali brackets and intricate deepam wall niches.',
  },
  {
    id: 'north-raja',
    name: 'North Rajagopuram',
    direction: 'North Axis',
    tiers: '5 Tiers',
    heightFt: '54 ft',
    role: 'VIP Protocol & Vaikunta Ekadasi Uttara Dwara ceremonial gateway.',
    highlights: 'Direct corridor to Ashtalakshmi & Andal Ammavari shrines inside outer court.',
  },
  {
    id: 'south-raja',
    name: 'South Rajagopuram',
    direction: 'South Axis',
    tiers: '5 Tiers',
    heightFt: '54 ft',
    role: 'Links pilgrim circumambulation path toward the Kalyana Mandapam and Vratham halls.',
    highlights: 'Crowned with gleaming bronze-core gold kalasams catching twilight light.',
  },
  {
    id: 'inner-gopurams',
    name: 'Inner Prakaram Gopurams (×2)',
    direction: 'East & West Inner',
    tiers: '3 Tiers each',
    heightFt: '36 ft',
    role: 'Threshold portals framing the inner sacred courtyard and Dhwaja Stambham.',
    highlights: 'Adorned with Jaya–Vijaya dvarapalakas and Dashavatara medallion reliefs.',
  },
  {
    id: 'swarna-vimana',
    name: 'Divya Swarna Vimana',
    direction: 'Sanctum Crown',
    tiers: '5 Tiers (Gold-Clad)',
    heightFt: '50 ft',
    role: 'Towers directly above the Swayambhu Pancha Narasimha cave Garbhagriha.',
    highlights: 'Inspired by Chola and Dravidian vimana proportions, visible across Bhuvanagiri plains.',
  },
];

export const CRAFT_TRADITIONS: CraftTradition[] = [
  {
    dynasty: 'Kakatiya Tradition',
    period: '12th – 14th Century CE',
    influence: 'Warangal-rooted Telangana regional identity across outer colonnades and toranas.',
    elements: ['Polished lathe-turned black granite pillars', 'Intricate lotus medallion ceilings', 'Stepped Adhishthana plinth moldings'],
  },
  {
    dynasty: 'Chola & Dravidian Style',
    period: '9th – 13th Century CE',
    influence: 'Monumental pyramidal gopuram proportions and symmetrical sanctum axes.',
    elements: ['Multi-tiered barrel-vaulted Sala shikharas', 'Golden kalasam finials along ridge lines', 'Axial alignment of Dhwaja Stambham & sanctum'],
  },
  {
    dynasty: 'Pallava & Chalukya Reliefs',
    period: '6th – 11th Century CE',
    influence: 'Dynamic mythological storytelling carved directly into structural monoliths.',
    elements: ['Rearing Yali lion pillars flanking gateways', 'Dashavatara & Alwar narrative panels', 'Cave-temple reverence preserving Yadarishi’s cave'],
  },
  {
    dynasty: 'Pancharatra Agama Geometry',
    period: 'Timeless Canonical Treatise',
    influence: 'Sacred Vastu proportions governing lighting, acoustics, and ritual circumambulation.',
    elements: ['Dual concentric prakarams for crowd flow', 'Natural dawn sunlight axis into Garbhagriha', 'Separate Madapalli sacred kitchen wing'],
  },
];

export const MASTER_PLAN_ZONES: MasterPlanZone[] = [
  {
    zone: 'Hilltop Temple Precinct',
    area: '14.5 Acres',
    purpose: 'Main Krishna Sila complex, 7 gopurams, outer/inner prakarams, Alwar Mandapam & Andal shrine.',
    capacity: '25,000+ daily pilgrims',
  },
  {
    zone: 'Presidential & VVIP Precinct',
    area: '12 Acres',
    purpose: 'Protocol suites, quiet landscaped courtyards, and dedicated green approach road.',
    capacity: '15 suites & transit plaza',
  },
  {
    zone: 'Foothill Pilgrimage Complex',
    area: '45+ Acres',
    purpose: 'Lakshmi Pushkarini stepped tank, Kalyana Katta tonsure hall, Nitya Annadanam & electric shuttle hub.',
    capacity: '10,000+ meals daily',
  },
  {
    zone: 'Ring Road & Heritage Greens',
    area: '1,800+ Acres',
    purpose: 'Devarakonda hills buffer forest, landscaped floral gardens, parking bays & future Vedic university.',
    capacity: '5,000+ vehicle bays',
  },
];

export const HORIZONTAL_JOURNEY: HorizontalJourneyCard[] = [
  {
    id: 'hj-idol',
    step: '01',
    eyebrow: 'Garbhagriha Sanctum',
    title: 'Sri Lakshmi Narasimha Swamy',
    description:
      'Five Swayambhu forms — Jwala, Yogananda, Gandabherunda, Ugra, and Lakshmi Narasimha — worshipped together inside the sacred cave.',
    statLabel: 'Sacred Forms',
    statValue: 'Pancha (5)',
    image: TEMPLE_IMAGES.narasimhaIdol,
    ctaLabel: 'Divine Idol Darshan',
    to: '/#heritage',
  },
  {
    id: 'hj-gopuram',
    step: '02',
    eyebrow: 'Monumental Gateway',
    title: 'Seven Krishna Sila Gopurams',
    description:
      'Soaring 83 ft Maharaja Gopuram carved entirely from black granite with traditional lime-mortar joinery and zero structural steel.',
    statLabel: 'Main Tower',
    statValue: '83 Feet',
    image: TEMPLE_IMAGES.sanctumGopuramDusk,
    ctaLabel: 'Explore Architecture',
    to: '/history',
  },
  {
    id: 'hj-dhwaja',
    step: '03',
    eyebrow: 'Golden Sanctum Axis',
    title: 'Dhwaja Stambham & Vimana',
    description:
      'Gleaming gold-plated flagstaff aligned perfectly with the Divya Swarna Vimana towering above the eastern dawn axis.',
    statLabel: 'Gold Clad',
    statValue: '39 kg Gold',
    image: TEMPLE_IMAGES.sanctumDhwajaDusk,
    ctaLabel: 'Daily Ritual Schedule',
    to: '/timings',
  },
  {
    id: 'hj-colonnade',
    step: '04',
    eyebrow: 'Circumambulation Path',
    title: 'Sculpted Prakaram Colonnade',
    description:
      'Monolithic Kakatiya-inspired pillars and gilded lamp arches framing a serene circumambulation walk overlooking Bhuvanagiri.',
    statLabel: 'Total Area',
    statValue: '1,900 Acres',
    image: TEMPLE_IMAGES.colonnade,
    ctaLabel: 'Book Darshan Pass',
    to: '/darshan',
  },
  {
    id: 'hj-sevas',
    step: '05',
    eyebrow: 'Agama Worship',
    title: 'Arjitha Sevas & Homams',
    description:
      'From dawn Suprabhatam (₹50) and Nijabhishekam to Sudarshana Narasimha Homam (₹1,116) and Nitya Kalyanotsavam (₹1,250).',
    statLabel: 'Daily & Weekly',
    statValue: '19 Sevas',
    image: TEMPLE_IMAGES.goldenPortal,
    ctaLabel: 'View Seva Tariff',
    to: '/sevas',
  },
  {
    id: 'hj-stay',
    step: '06',
    eyebrow: 'Pilgrim Hospitality',
    title: 'Hilltop & Foothill Stays',
    description:
      '294 uphill rooms and 187 downhill rooms plus 7 pilgrim halls spanning economical choultries to serene AC suites.',
    statLabel: 'Total Capacity',
    statValue: '481 Rooms',
    image: TEMPLE_IMAGES.prakaramLamps,
    ctaLabel: 'Reserve Rooms',
    to: '/accommodation',
  },
];
