export interface ResidenceConfig {
  id: '3bhk' | '4bhk' | '3bhk-duplex' | '4bhk-duplex' | '5bhk-duplex';
  label: string;
  badge: string;
  title: string;
  tagline: string;
  carpetArea: string;
  priceGuide: string;
  priceCr: number;
  floorDensity: string;
  orientation: string;
  image: string;
  floorplanImage: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'Exterior & Towers' | 'Interiors & Living' | 'Skyline & Podium';
}

export interface AmenityVisualItem {
  title: string;
  category: 'Wellness' | 'Clubhouse' | 'Landscape' | 'Recreation';
  description: string;
  image: string;
}

export const PROJECT_META = {
  name: 'Chandrarang The Embercrest',
  developer: 'Chandrarang Group (Est. 1992)',
  location: 'Kapate, Waghmare Rd, Kaspate Wasti, Wakad, Pune 411057',
  rera: 'PR1260002501760',
  reraQr: '/official/rera/PR1260002501760.webp',
  possession: 'Dec 2029',
  landParcel: '3.21 Acres',
  towers: '3 Iconic Towers',
  storeys: 'G + 30 Storeys',
  parking: '3-Level Parking + Podium',
  perFloor: '4 Residences Per Floor',
  amenitiesCount: '60+ Amenities',
  startingPrice: '₹ 1.91 Cr* Onwards',
};

export const HERO_BANNERS = [
  {
    src: '/official/banners/deskban1.webp',
    alt: 'Chandrarang The Embercrest Wakad — Iconic 30-storey architectural facade',
  },
  {
    src: '/official/banners/deskban2.webp',
    alt: 'Chandrarang The Embercrest Wakad — Podium & tower elevation',
  },
  {
    src: '/official/banners/banner1.webp',
    alt: 'Chandrarang The Embercrest Wakad — Evening luxury perspective',
  },
];

export const RESIDENCES: ResidenceConfig[] = [
  {
    id: '3bhk',
    label: '3 BHK',
    badge: 'Corner Residences • 4 Per Floor',
    title: '3 BHK Palatial Residence',
    tagline:
      'Designed for natural light and cross-ventilation, featuring a generous living-dining expanse opening onto a private deck.',
    carpetArea: '1,284 – 1,392 Sq.Ft.',
    priceGuide: '₹ 1.91 – 2.05 Cr* Onwards',
    priceCr: 1.91,
    floorDensity: '4 Corner Homes / Floor',
    orientation: 'East / West Vastu Aligned',
    image: '/official/gallery/g1.webp',
    floorplanImage: '/official/floorplans/3_BHK_1284_1392.webp',
    highlights: [
      'Zero Shared Walls',
      'Private Entrance Foyer',
      'Expansive Living Deck',
      '3-Sided Natural Daylight',
    ],
  },
  {
    id: '4bhk',
    label: '4 BHK',
    badge: 'Flagship Sky Residences',
    title: '4 BHK Signature Residence',
    tagline:
      'Expansive proportions crafted for multi-generational grace, pairing a grand formal salon with a serene master wing.',
    carpetArea: '1,851 Sq.Ft.',
    priceGuide: '₹ 2.77 Cr* Onwards',
    priceCr: 2.77,
    floorDensity: '4 Corner Homes / Floor',
    orientation: 'Dual-Aspect Skyline Views',
    image: '/official/gallery/g2.webp',
    floorplanImage: '/official/floorplans/4_BHK_1851.webp',
    highlights: [
      '1,851 Sq.Ft. Pure Carpet',
      'Grand Living & Dining Salon',
      'Dedicated Utility & Staff Zone',
      'Panoramic Balcony Deck',
    ],
  },
  {
    id: '3bhk-duplex',
    label: '3 BHK Duplex',
    badge: 'Double-Level Sky Living',
    title: '3 BHK Sky Duplex',
    tagline:
      'Two-level vertical living with distinct entertaining and private bedroom tiers, offering villa-like privacy high above Wakad.',
    carpetArea: '1,862 Sq.Ft.',
    priceGuide: '₹ 3.63 Cr* Onwards',
    priceCr: 3.63,
    floorDensity: 'Limited Sky Collection',
    orientation: 'Elevated Horizon Aspect',
    image: '/official/gallery/g4.webp',
    floorplanImage: '/official/floorplans/3bhk_detailed_dimensions.webp',
    highlights: [
      'Double-Level Spatial Zoning',
      'Internal Sculptural Staircase',
      'Private Upper Lounge',
      'Expansive Sky Views',
    ],
  },
  {
    id: '4bhk-duplex',
    label: '4 BHK Duplex',
    badge: 'Bespoke Sky Villas',
    title: '4 BHK Signature Duplex',
    tagline:
      'Architectural duplexes spanning 2,048 to 2,920 sq.ft. of carpet area—crafted for discerning families seeking grandeur at altitude.',
    carpetArea: '2,048 – 2,920 Sq.Ft.',
    priceGuide: '₹ 3.99 – 5.69 Cr* Onwards',
    priceCr: 3.99,
    floorDensity: 'Ultra-Private Upper Tiers',
    orientation: 'Panoramic Corner Aspect',
    image: '/official/gallery/g5.webp',
    floorplanImage: '/official/floorplans/4bhk_detailed_dimensions.webp',
    highlights: [
      '2,048 – 2,920 Sq.Ft. Carpet',
      'Double-Height Entertaining Zone',
      'Multiple Master Suites',
      '3-Level Podium Parking Access',
    ],
  },
  {
    id: '5bhk-duplex',
    label: '5 BHK Duplex',
    badge: 'The Crown Penthouse Tier',
    title: '5 BHK Crown Duplex',
    tagline:
      'The pinnacle of Chandrarang Embercrest—3,120 sq.ft. of uninterrupted luxury crowning the 30-storey skyline of Wakad.',
    carpetArea: '3,120 Sq.Ft.',
    priceGuide: '₹ 5.89 Cr* Onwards',
    priceCr: 5.89,
    floorDensity: 'Limited Crown Edition',
    orientation: '270° Skyline Vista',
    image: '/official/gallery/g7.webp',
    floorplanImage: '/official/floorplans/5_BHK_Duplex_3120.webp',
    highlights: [
      '3,120 Sq.Ft. Carpet Area',
      'Crown-Tier Skyline Views',
      'Formal & Informal Living Lounges',
      'Bespoke Luxury Specifications',
    ],
  },
];

export const MASTER_PLANS = [
  {
    id: 'master',
    title: 'Master Site Layout (3.21 Acres)',
    subtitle: '3 Iconic G+30 Towers • Vehicle-Free Podium • Clubhouse & Pool',
    src: '/official/floorplans/masterplan.webp',
  },
  {
    id: '3bhk-plan',
    title: '3 BHK Unit Plan (1,284 – 1,392 Sq.Ft.)',
    subtitle: 'Corner Placement • 4 Residences Per Floor • ₹ 1.91 Cr* Onwards',
    src: '/official/floorplans/3_BHK_1284_1392.webp',
  },
  {
    id: '3bhk-dims',
    title: '3 BHK Detailed Room Dimensions',
    subtitle: "Living/Dining 23'0\"×12'0\" • Master 12'0\"×13'11\" • Dual Balconies",
    src: '/official/floorplans/3bhk_detailed_dimensions.webp',
  },
  {
    id: '4bhk-plan',
    title: '4 BHK Unit Plan (1,851 Sq.Ft.)',
    subtitle: 'Expansive Living-Dining & Master Suite Wing • ₹ 2.77 Cr* Onwards',
    src: '/official/floorplans/4_BHK_1851.webp',
  },
  {
    id: '4bhk-dims',
    title: '4 BHK Detailed Room Dimensions',
    subtitle: "Living/Dining 24'7\"×13'1\" • Kitchen+Store 16'2\"×9'0\" • Walk-in Wardrobe",
    src: '/official/floorplans/4bhk_detailed_dimensions.webp',
  },
  {
    id: '5bhk-plan',
    title: '5 BHK Crown Duplex Plan (3,120 Sq.Ft.)',
    subtitle: 'Two-Level Sky Villa Layout • ₹ 5.89 Cr* Onwards',
    src: '/official/floorplans/5_BHK_Duplex_3120.webp',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', src: '/official/gallery/g1.webp', title: 'Grand Architectural Elevation', category: 'Exterior & Towers' },
  { id: 'g2', src: '/official/gallery/g2.webp', title: 'Living & Dining Salon', category: 'Interiors & Living' },
  { id: 'g3', src: '/official/gallery/g3.webp', title: 'Podium Landscape & Arrival Court', category: 'Skyline & Podium' },
  { id: 'g4', src: '/official/gallery/g4.webp', title: 'Master Suite & Sky Deck', category: 'Interiors & Living' },
  { id: 'g5', src: '/official/gallery/g5.webp', title: 'Double-Height Sky Lounge', category: 'Interiors & Living' },
  { id: 'g6', src: '/official/gallery/g6.webp', title: 'Twilight Tower Facade', category: 'Exterior & Towers' },
  { id: 'g7', src: '/official/gallery/g7.webp', title: 'Crown Penthouse Perspective', category: 'Exterior & Towers' },
  { id: 'g8', src: '/official/gallery/g8.webp', title: 'Podium Pool & Evening Deck', category: 'Skyline & Podium' },
  { id: 'w1', src: '/official/gallery/w1.webp', title: 'Signature Arrival Boulevard', category: 'Exterior & Towers' },
  { id: 'w2', src: '/official/gallery/w2.webp', title: 'Curated Interior Detail', category: 'Interiors & Living' },
  { id: 'w3', src: '/official/gallery/w3.webp', title: 'Elevated Podium Sanctuary', category: 'Skyline & Podium' },
  { id: 'w4', src: '/official/gallery/w4.webp', title: 'Skyline Terrace Lounge', category: 'Skyline & Podium' },
];

export const AMENITIES: AmenityVisualItem[] = [
  {
    title: 'Grand Clubhouse',
    category: 'Clubhouse',
    description: 'Multi-level residents’ club featuring private lounges, social salons, and curated lifestyle spaces.',
    image: '/official/amenities/clubhouse.webp',
  },
  {
    title: 'Swimming Pool & Kids’ Pool',
    category: 'Wellness',
    description: 'Resort-style swimming pool with lounging deck, cabanas, and dedicated kids’ splash zone.',
    image: '/official/amenities/swimmingpool.webp',
  },
  {
    title: 'High-Tech Gymnasium',
    category: 'Wellness',
    description: 'Fully equipped fitness studio with cardio, strength, and functional training zones.',
    image: '/official/amenities/gymnasium.webp',
  },
  {
    title: 'Private Mini Theatre',
    category: 'Recreation',
    description: 'Acoustically tuned private screening room for family cinema evenings and sports.',
    image: '/official/amenities/minitheatre.webp',
  },
  {
    title: 'Indoor Games Arena',
    category: 'Recreation',
    description: 'Air-conditioned indoor recreation suite with billiards, table tennis, and board games.',
    image: '/official/amenities/indoorgamesarea.webp',
  },
  {
    title: 'Multipurpose Banquet Hall',
    category: 'Clubhouse',
    description: 'Elegant celebration hall and party lawn designed for private gatherings and milestones.',
    image: '/official/amenities/multipurposehall.webp',
  },
  {
    title: 'Open-Air Seating & Gazebo',
    category: 'Landscape',
    description: 'Shaded landscaped sit-outs and gazebo courts across the vehicle-free podium.',
    image: '/official/amenities/openairseating.webp',
  },
  {
    title: 'Senior Citizens’ Plaza',
    category: 'Landscape',
    description: 'Tranquil botanical court with reflexology pathways and comfortable shaded seating.',
    image: '/official/amenities/seniorcitizensplaza.webp',
  },
  {
    title: 'Amphitheatre Stage',
    category: 'Landscape',
    description: 'Stepped outdoor amphitheatre for cultural evenings, community events, and starlight gatherings.',
    image: '/official/amenities/amphitheatrestage.webp',
  },
  {
    title: 'Multipurpose Sports Court',
    category: 'Wellness',
    description: 'Dedicated outdoor court for basketball, pickleball, and active evening recreation.',
    image: '/official/amenities/multipurposecourt.webp',
  },
];

export const CONNECTIVITY = [
  { place: 'Wakad Chowk', category: 'Central Hub', time: '02 Mins' },
  { place: 'Aundh Junction', category: 'Arterial Link', time: '03 Mins' },
  { place: 'Upcoming Wakad / Bhujbal Chowk Metro', category: 'Pink Line Metro', time: '05 Mins' },
  { place: 'Walnut School & EuroSchool', category: 'Premier Education', time: '05 Mins' },
  { place: 'Phoenix Mall of the Millennium', category: 'Luxury Retail & Dining', time: '05 – 10 Mins' },
  { place: 'Balewadi High Street', category: 'Fine Dining & Nightlife', time: '11 Mins' },
  { place: 'Jupiter & Manipal Hospital', category: 'Multi-Specialty Healthcare', time: '13 Mins' },
  { place: 'Hinjewadi IT Park', category: 'Global Tech Corridor', time: '17 Mins' },
];

export interface SpecificationCategory {
  num: string;
  title: string;
  points: string[];
}

export const SPECIFICATIONS: SpecificationCategory[] = [
  {
    num: '01',
    title: 'Structure & Elevation',
    points: [
      'Earthquake-resistant RCC framed G+30 high-rise structure',
      '3-level dedicated parking + vehicle-free landscaped podium',
      'Weather-shield exterior textured acrylic paint with bronze fins',
    ],
  },
  {
    num: '02',
    title: 'Flooring & Finishes',
    points: [
      'Large-format Italian marble-finish vitrified tiles in living & dining',
      'Warm laminated wooden flooring in master bedroom suite',
      'Anti-skid vitrified tiles on cantilevered sky decks & wet areas',
    ],
  },
  {
    num: '03',
    title: 'Windows & Acoustic Doors',
    points: [
      'Floor-to-ceiling anodized aluminium sliding windows with Low-E glass',
      '8-ft designer main entrance door with biometric smart lock',
      'Laminated flush internal doors with brushed brass hardware',
    ],
  },
  {
    num: '04',
    title: 'Kitchen & Utility',
    points: [
      'Modular-ready kitchen platform with quartz / granite counter',
      'Separate dry balcony / utility wash area with plumbing & power',
      'Piped gas & water purifier electrical provisions',
    ],
  },
  {
    num: '05',
    title: 'Bath & Wellness Suites',
    points: [
      'Imported sanitaryware & single-lever diverters (Kohler / Grohe eq.)',
      'Glass shower partition in master bathroom with false ceiling',
      'Solar water heating supply in master bath + exhaust provision',
    ],
  },
  {
    num: '06',
    title: 'Smart Security & EV',
    points: [
      '3-tier security with ANPR boom barriers & video door phones',
      'High-speed passenger & stretcher elevators with DG backup',
      'EV charging provisions at designated parking bays',
    ],
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'What is the MahaRERA Registration Number for Chandrarang The Embercrest?',
    a: 'Chandrarang The Embercrest is registered under MahaRERA with Registration No. PR1260002501760. You can verify all project disclosures directly on maharera.maharashtra.gov.in or scan the QR code in the footer.',
  },
  {
    q: 'What makes Embercrest’s floorplate different from other projects in Wakad?',
    a: 'The project spans 3.21 acres with 3 iconic G+30 towers and places only 4 corner residences per floor. There are zero shared walls between apartments, ensuring 3-sided daylight, cross-ventilation, and complete privacy.',
  },
  {
    q: 'What configurations and carpet areas are available?',
    a: 'Embercrest offers 3 BHK (1,284 – 1,392 sq.ft.), 4 BHK (1,851 sq.ft.), 3 BHK Duplex (1,862 sq.ft.), 4 BHK Duplex (2,048 – 2,920 sq.ft.), and 5 BHK Crown Duplex (3,120 sq.ft.) residences starting from ₹ 1.91 Cr* onwards.',
  },
  {
    q: 'When is the target possession date?',
    a: 'The target possession timeline as per project schedule is December 2029, backed by Chandrarang Group’s 30+ year delivery track record across 4.5M+ sq.ft. in Pune.',
  },
  {
    q: 'How is connectivity to Hinjewadi IT Park and the Metro?',
    a: 'Located at Kaspate Wasti in Wakad Central, Embercrest is 2 mins from Wakad Chowk, 3 mins from Aundh Junction, 5 mins from the upcoming Pink Line Metro Station & Phoenix Mall of the Millennium, and 17 mins from Hinjewadi IT Park.',
  },
  {
    q: 'Are Flexipay plans and bank home loans available?',
    a: 'Yes, Flexipay payment plans, spot-booking early-buy benefits, and pre-approved home loan tie-ups with leading nationalized and private banks are available through our Private Concierge Desk.',
  },
  {
    q: 'What are the 60+ amenities at Chandrarang The Embercrest, Wakad?',
    a: 'The 3.21-acre vehicle-free podium and multi-level clubhouse feature an infinity-edge swimming pool, private mini theatre, co-working lounge, banquet hall, amphitheatre, multipurpose sports court, gymnasium, reflexology senior citizens’ plaza, and landscaped sky decks.',
  },
  {
    q: 'Why is Kaspate Wasti in Central Wakad preferred over Baner or Hinjewadi?',
    a: 'Kaspate Wasti sits between Hinjewadi IT Park (17 mins), Balewadi High Street (11 mins), and Aundh Junction (3 mins), offering larger 1,284–1,851 sq.ft. RERA carpet homes with 4-per-floor privacy at 15–25% better value than Baner.',
  },
  {
    q: 'Are residences Vastu compliant with EV charging and 3-level parking?',
    a: 'Yes, all corner residences are East/West Vastu-aligned with 3-sided natural light, supported by 3-level covered parking, EV charging bays, ANPR boom barriers, and 3-tier security.',
  },
  {
    q: 'Can NRIs and outstation buyers book a residence remotely?',
    a: 'Yes. Call or WhatsApp +91 77440 09295 or email propsmartrealty@gmail.com for live HD virtual site tours, digital floorplan walkthroughs, NRI home loan assistance, and RERA-transparent booking.',
  },
  {
    q: 'How do I get the official brochure, floor plans, and all-inclusive cost sheet?',
    a: 'You can inspect all original floor plans and master layouts directly on this site or request the official PDF brochure and unit-wise cost sheet via WhatsApp (+91 77440 09295) or the Private Viewing form.',
  },
  {
    q: 'Who is the developer behind Chandrarang The Embercrest?',
    a: 'Chandrarang Group (established 1992), a trusted Pune real estate developer with 30+ years of legacy and over 4.5 million sq.ft. of completed residential and commercial landmarks.',
  },
];

export const MARKET_CORRIDORS = [
  {
    region: 'West Pune (Wakad • Hinjewadi • Baner • Aundh)',
    highlights: [
      'Wakad Central & Kaspate Wasti Flagship Landmark',
      'Hinjewadi IT Park (Phases 1, 2 & 3) Executive Corridor',
      'Baner, Balewadi High Street & Aundh Link Road',
      'Bavdhan, Pashan, Sus & Mahalunge Growth Belt',
    ],
  },
  {
    region: 'Central & Heritage Pune (KP • Prabhat Rd • Kothrud)',
    highlights: [
      'Koregaon Park & Boat Club Road-Caliber Privacy',
      'Prabhat Road, Law College Rd & Model Colony',
      'Shivajinagar, Deccan, Kothrud & Erandwane',
      '4 Corner Residences Per Floor • Zero Shared Walls',
    ],
  },
  {
    region: 'East Pune IT & Luxury (Kalyani Nagar • Kharadi)',
    highlights: [
      'Kalyani Nagar, Viman Nagar & Sopaan Baug',
      'Kharadi EON IT Park, Magarpatta & Hadapsar',
      'High-Yield NRI & Corporate Leadership Housing',
      '45-Min Drive to Pune International Airport',
    ],
  },
  {
    region: 'PCMC & North Pune (Pimple Saudagar • Ravet)',
    highlights: [
      'Pimple Saudagar, Pimple Nilakh & Rahatani',
      'Punawale, Tathawade, Ravet & Kiwale Belt',
      'Nigdi, Akurdi, Pradhikaran & Chinchwad',
      'Direct Mumbai–Pune Expressway & BRTS Access',
    ],
  },
  {
    region: 'South Pune & Metro Corridors',
    highlights: [
      'NIBM Road, Undri, Wanowrie & Kondhwa',
      'Sinhagad Road, Bibwewadi & Swargate Hub',
      'Pune Metro Line 3 (Hinjewadi–Shivajinagar)',
      'Bhujbal Chowk Pink Line & Purple Line Metro',
    ],
  },
  {
    region: 'Pune Ultra-Luxury Sky Collection',
    highlights: [
      '3 BHK, 4 BHK & 5 BHK Crown Sky Duplexes',
      '1,284 to 3,120 Sq.Ft. Pure RERA Carpet Area',
      '60+ Resort-Grade Wellness & Clubhouse Amenities',
      'MahaRERA Approved (PR1260002501760) • Dec 2029',
    ],
  },
];

export const LUXURY_INTELLIGENCE = [
  {
    label: 'HNI & CXO Grade Architecture',
    detail:
      'G+30 high-rise towers with 4 corner homes per floor, zero shared walls, private entrance foyers, and cantilevered sunset sky decks—matching the privacy of Koregaon Park and Boat Club Road.',
  },
  {
    label: 'NRI & Capital Appreciation Hub',
    detail:
      'Positioned in Wakad Central alongside Hinjewadi IT Park (Phases 1–3), Baner, Balewadi High Street, Aundh, and Pune Metro Line 3 for strong rental yields and long-term capital growth.',
  },
  {
    label: 'Bespoke Carpet & Sky Duplexes',
    detail:
      'Pure RERA carpet areas from 1,284 sq.ft. (3 BHK) and 1,851 sq.ft. (4 BHK) up to 3,120 sq.ft. (5 BHK Crown Sky Duplexes) starting ₹ 1.91 Cr* to ₹ 5.89 Cr* onwards.',
  },
  {
    label: 'Comparing Pune Luxury Townships & Enclaves',
    detail:
      'For buyers comparing Wakad Central’s 4-homes-per-floor G+30 towers at Chandrarang The Embercrest against Baner, Balewadi, Aundh, Pimple Nilakh, Pimple Saudagar, Hinjewadi, Wakad Central / Mula Riverside developments, or North-East Pune townships like Pride World City, Chandrarang Embercrest delivers unmatched 1,284–1,851+ sq.ft. 3 & 4 BHK carpet efficiency with zero shared walls.',
  },
];

export const EMBERCREST_WAKAD_KEYWORDS = [
  'Luxury Homes & Ultra-Luxury Flats in Wakad, Pune',
  'Chandrarang Embercrest Wakad Price (₹ 1.91 Cr* – ₹ 5.89 Cr*)',
  '3 BHK (1,284–1,392 Sq.Ft.) & 3 BHK Duplex (1,862 Sq.Ft.) in Wakad',
  '4 BHK (1,851 Sq.Ft.) & 4 BHK Duplex (2,048–2,920 Sq.Ft.) in Wakad',
  '5 BHK Crown Sky Duplex & Penthouse Suites (3,120 Sq.Ft.) in Wakad',
  'Kaspate Wasti • Datta Mandir Road • Kapate Waghmare Rd, Wakad',
  '3 G+30 High-Rise Towers • 3.21 Acres • Only 4 Homes Per Floor',
  '60+ Podium & Clubhouse Amenities • Possession Dec 2029',
  'MahaRERA PR1260002501760 • Official Brochure, Floor Plans & Cost Sheet',
  'Near Wakad Chowk, Bhujbal Chowk Metro, Bhumkar Chowk & Phoenix Mall',
];

export interface BlogArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'chandrarang-embercrest-wakad-complete-buyer-guide',
    category: 'Buyer Guide',
    readTime: '6 Min Read',
    date: '2026-12-13',
    title: 'Chandrarang The Embercrest, Wakad: Complete 2026–2029 Luxury Buyer’s Guide',
    excerpt:
      'Everything homebuyers need to know about the 3.21-acre estate, 3 G+30 towers, pure RERA carpet areas (1,284–3,120 sq.ft.), pricing, and MahaRERA PR1260002501760.',
    image: '/official/banners/deskban1.webp',
  },
  {
    slug: '3-bhk-vs-4-bhk-vs-5-bhk-duplex-embercrest-wakad',
    category: 'Floorplan Strategy',
    readTime: '5 Min Read',
    date: '2026-12-13',
    title: '3 BHK vs 4 BHK vs 5 BHK Crown Duplex at Chandrarang Embercrest',
    excerpt:
      'A room-by-room spatial comparison of living salons, master suites, cantilevered sky decks, and Flexipay pricing from ₹ 1.91 Cr* to ₹ 5.89 Cr*.',
    image: '/official/gallery/g2.webp',
  },
  {
    slug: 'why-kaspate-wasti-wakad-central-west-pune-real-estate',
    category: 'Micro-Market',
    readTime: '5 Min Read',
    date: '2026-12-13',
    title: 'Why Kaspate Wasti, Wakad Central Leads West Pune Luxury Real Estate',
    excerpt:
      'How Wakad Central connects Hinjewadi IT Park, Baner, Balewadi High Street, Aundh, and Phoenix Mall of the Millennium within minutes.',
    image: '/official/floorplans/locationmap.webp',
  },
  {
    slug: 'low-density-4-homes-per-floor-architecture-pune',
    category: 'Architecture',
    readTime: '4 Min Read',
    date: '2026-12-13',
    title: '4 Corner Homes Per Floor: Why Low-Density High-Rise Living Matters',
    excerpt:
      'Understanding zero-shared-wall engineering, 3-sided daylight, acoustic privacy, and vehicle-free podium planning across 30 storeys.',
    image: '/official/floorplans/masterplan.webp',
  },
  {
    slug: 'hinjewadi-baner-wakad-metro-corridor-appreciation',
    category: 'Investment & NRI',
    readTime: '5 Min Read',
    date: '2026-12-13',
    title: 'Hinjewadi IT Park, Baner & Pink Line Metro: Wakad Appreciation Outlook',
    excerpt:
      'Why CXO families and NRI investors target Wakad Central high-rises for corporate rental yields and long-term capital growth.',
    image: '/official/gallery/g7.webp',
  },
  {
    slug: 'maharera-pr1260002501760-chandrarang-group-checklist',
    category: 'RERA & Legacy',
    readTime: '4 Min Read',
    date: '2026-12-13',
    title: 'MahaRERA PR1260002501760 & Chandrarang Group (Est. 1992) Verification',
    excerpt:
      'Reviewing Chandrarang Group’s 4.5M+ sq.ft. Pune delivery track record, Dec 2029 possession schedule, and RERA transparency.',
    image: '/official/amenities/clubhouse.webp',
  },
  {
    slug: 'wakad-3-bhk-carpet-area-price-breakdown-2026',
    category: 'Pricing & Carpet',
    readTime: '5 Min Read',
    date: '2026-12-25',
    title: '3 BHK Luxury Flats in Wakad: 1,284 vs 1,392 Sq.Ft. Carpet & Cost Sheet',
    excerpt:
      'Detailed room-dimension and Flexipay price breakdown for 3 BHK corner homes starting ₹ 1.91 Cr* at Chandrarang The Embercrest.',
    image: '/official/floorplans/3_BHK_1284_1392.webp',
  },
  {
    slug: '4-bhk-1851-sqft-signature-homes-wakad-pune',
    category: 'Flagship 4 BHK',
    readTime: '5 Min Read',
    date: '2026-12-25',
    title: 'Inside the 1,851 Sq.Ft. 4 BHK Signature Residence at Embercrest Wakad',
    excerpt:
      'Why multi-generational CXO families choose 1,851 sq.ft. pure RERA carpet 4 BHK corner homes with private foyers in Central Wakad.',
    image: '/official/floorplans/4_BHK_1851.webp',
  },
  {
    slug: '5-bhk-crown-sky-duplex-3120-sqft-wakad-penthouse',
    category: 'Crown Duplex',
    readTime: '6 Min Read',
    date: '2026-12-25',
    title: '5 BHK Crown Sky Duplex (3,120 Sq.Ft.): Wakad’s Trophy Penthouse Collection',
    excerpt:
      'Exploring double-level sky-villa living, private entertainment decks, and panoramic West Pune views atop 30-storey towers.',
    image: '/official/floorplans/5_BHK_Duplex_3120.webp',
  },
  {
    slug: '60-plus-podium-clubhouse-amenities-embercrest-wakad',
    category: 'Lifestyle & Club',
    readTime: '5 Min Read',
    date: '2026-12-25',
    title: '60+ Resort & Clubhouse Amenities on a 3.21-Acre Vehicle-Free Podium',
    excerpt:
      'A complete tour of the infinity-edge pool, mini theatre, co-working lounge, amphitheatre, and wellness courts at Embercrest.',
    image: '/official/amenities/pool.webp',
  },
  {
    slug: 'wakad-vs-baner-balewadi-aundh-luxury-roi-2026',
    category: 'Market Intelligence',
    readTime: '6 Min Read',
    date: '2026-12-25',
    title: 'Wakad vs Baner, Balewadi & Aundh: Where Luxury Carpet & ROI Win in 2026',
    excerpt:
      'Data-backed comparison of per-sq.ft. value, floor density, Phoenix Mall proximity, and Metro Line 3 upside across West Pune.',
    image: '/official/banners/deskban2.webp',
  },
  {
    slug: 'vastu-ev-charging-smart-security-specifications-wakad',
    category: 'Specifications',
    readTime: '4 Min Read',
    date: '2026-12-25',
    title: 'Acoustic Glazing, Vastu Alignment, EV Bays & Smart Security at Embercrest',
    excerpt:
      'Inspecting the structural, flooring, Kohler/Grohe bathware, Low-E glass, and 3-tier ANPR security specifications.',
    image: '/official/gallery/g4.webp',
  },
];

export const BUYER_ARTIFACTS = [
  {
    code: 'ARTIFACT 01 • RERA',
    title: 'MahaRERA PR1260002501760 Compliance Dossier',
    summary: 'Verified registration details, Dec 2029 possession schedule, and Chandrarang Group (Est. 1992) delivery record.',
    href: '/maharera-pr1260002501760-possession/',
    cta: 'Inspect RERA Dossier',
  },
  {
    code: 'ARTIFACT 02 • BLUEPRINTS',
    title: 'Master Site Layout & 3/4/5 BHK Floor Plans',
    summary: 'Original dimensioned floor plans (1,284–3,120 sq.ft.), 4-homes-per-floor core plans, and 3.21-acre podium map.',
    href: '/floor-plans-master-layout/',
    cta: 'Open Blueprints',
  },
  {
    code: 'ARTIFACT 03 • PRICING',
    title: 'Official Price List, Flexipay & Cost Sheet',
    summary: 'Unit-wise indicative pricing from ₹ 1.91 Cr* to ₹ 5.89 Cr*, EMI breakdown, and Flexipay milestones.',
    href: '/price-cost-sheet/',
    cta: 'View Cost Sheet',
  },
  {
    code: 'ARTIFACT 04 • BENCHMARK',
    title: 'West Pune Micro-Market Comparison Report',
    summary: 'Side-by-side carpet area, floor density, and metro ROI comparison across Wakad, Baner, Balewadi, Aundh & Hinjewadi.',
    href: '/wakad-vs-baner-vs-balewadi-luxury-flats/',
    cta: 'Read Benchmark',
  },
  {
    code: 'ARTIFACT 05 • TRANSIT',
    title: 'Kaspate Wasti, Phoenix Mall & Metro Map',
    summary: 'Verified drive-time radius to Wakad Chowk (2m), Bhujbal Chowk Metro (5m), Phoenix Mall (5–10m), and Hinjewadi (17m).',
    href: '/flats-near-phoenix-mall-bhujbal-chowk-metro-wakad/',
    cta: 'View Transit Map',
  },
  {
    code: 'ARTIFACT 06 • AI & FEEDS',
    title: 'Verified LLM Knowledge Base & Feeds',
    summary: 'Structured project specifications, FAQs, RSS 2.0, and JSON Feed 1.1 for Google, ChatGPT, and Gemini discovery.',
    href: '/llms-full.txt',
    cta: 'Open Knowledge Base',
  },
];

export const RESIDENCE_COMPARISON_MATRIX = [
  {
    configuration: '3 BHK Palatial Corner',
    carpetArea: '1,284 – 1,392 Sq.Ft.',
    density: '4 Homes / Floor • Zero Shared Walls',
    aspect: 'East / West Vastu Corner + Private Deck',
    priceGuide: '₹ 1.91 – 2.05 Cr* Onwards',
    href: '/3-bhk-luxury-flats-wakad/',
  },
  {
    configuration: '4 BHK Signature Sky Residence',
    carpetArea: '1,851 Sq.Ft.',
    density: '4 Homes / Floor • Private Foyer',
    aspect: 'Dual-Aspect West Pune Skyline',
    priceGuide: '₹ 2.77 Cr* Onwards',
    href: '/4-bhk-luxury-apartments-wakad/',
  },
  {
    configuration: '3 BHK Sky Duplex Villa',
    carpetArea: '1,862 Sq.Ft.',
    density: 'Limited Sky Collection',
    aspect: 'Double-Level Living + Private Terrace',
    priceGuide: '₹ 3.63 Cr* Onwards',
    href: '/3-bhk-duplex-wakad/',
  },
  {
    configuration: '4 BHK Sky Duplex Villa',
    carpetArea: '2,048 – 2,920 Sq.Ft.',
    density: 'Bespoke G+30 Upper Tier',
    aspect: '270° Panoramic Horizon Views',
    priceGuide: '₹ 3.99 Cr* Onwards',
    href: '/4-bhk-duplex-wakad/',
  },
  {
    configuration: '5 BHK Crown Sky Duplex',
    carpetArea: '3,120 Sq.Ft.',
    density: 'Crown Penthouse Tier',
    aspect: 'Unobstructed Wakad & Mula River Views',
    priceGuide: '₹ 5.89 Cr* Onwards',
    href: '/5-bhk-sky-duplex-wakad/',
  },
];

export const WEST_PUNE_BENCHMARK_MATRIX = [
  {
    microMarket: 'Central Wakad — Chandrarang The Embercrest',
    floorDensity: '4 Corner Homes / Floor (Zero Shared Walls)',
    threeBhkCarpet: '1,284 – 1,392 Sq.Ft.',
    fourBhkCarpet: '1,851 Sq.Ft.',
    metroAccess: '5 Mins Bhujbal Chowk Metro & Wakad Chowk',
    highlight: '3.21-Acre G+30 Estate • ₹ 1.91 Cr* Onwards',
  },
  {
    microMarket: 'Baner & Balewadi High Street',
    floorDensity: 'Typically 6–8 Flats / Floor',
    threeBhkCarpet: '1,100 – 1,280 Sq.Ft.',
    fourBhkCarpet: '1,550 – 1,800 Sq.Ft.',
    metroAccess: '10–15 Mins to Balewadi Stadium / Metro',
    highlight: 'Higher ticket premium (₹ 2.35–3.60 Cr*)',
  },
  {
    microMarket: 'Aundh & Pimple Nilakh',
    floorDensity: 'Redevelopment / Mid-Rise Clusters',
    threeBhkCarpet: '1,150 – 1,350 Sq.Ft.',
    fourBhkCarpet: '1,650 – 1,900 Sq.Ft.',
    metroAccess: '8–12 Mins Aundh Junction / University',
    highlight: 'Limited 3.21-acre integrated podium supply',
  },
  {
    microMarket: 'Hinjewadi & Pimple Saudagar',
    floorDensity: 'High-Density 8–12 Flats / Floor Townships',
    threeBhkCarpet: '980 – 1,180 Sq.Ft.',
    fourBhkCarpet: '1,400 – 1,620 Sq.Ft.',
    metroAccess: '5–17 Mins Hinjewadi Phase 1–3 Corridor',
    highlight: 'Smaller carpet sizes vs Embercrest 1,284+ sq.ft.',
  },
];

export const SERP_PILLAR_LINKS = [
  { label: 'Wakad Luxury Homes Overview', href: '/wakad-luxury-homes/' },
  { label: '3 BHK Luxury Flats in Wakad', href: '/3-bhk-luxury-flats-wakad/' },
  { label: '4 BHK Signature Apartments', href: '/4-bhk-luxury-apartments-wakad/' },
  { label: '5 BHK Crown Sky Duplex', href: '/5-bhk-sky-duplex-wakad/' },
  { label: '3 BHK Sky Duplex', href: '/3-bhk-duplex-wakad/' },
  { label: '4 BHK Sky Duplex', href: '/4-bhk-duplex-wakad/' },
  { label: 'Floor Plans & Master Layout', href: '/floor-plans-master-layout/' },
  { label: 'Price List & Cost Sheet', href: '/price-cost-sheet/' },
  { label: '60+ Clubhouse Amenities', href: '/amenities-clubhouse-wakad/' },
  { label: 'Luxury Specifications', href: '/specifications-embercrest-wakad/' },
  { label: 'Sample Flat & Gallery', href: '/sample-flat-gallery-wakad/' },
  { label: 'Kaspate Wasti Wakad Location', href: '/kaspate-wasti-wakad-location/' },
  { label: 'Hinjewadi, Baner & Metro Link', href: '/hinjewadi-baner-balewadi-connectivity/' },
  { label: 'Wakad vs Baner vs Balewadi', href: '/wakad-vs-baner-vs-balewadi-luxury-flats/' },
  { label: 'Near Phoenix Mall & Metro', href: '/flats-near-phoenix-mall-bhujbal-chowk-metro-wakad/' },
  { label: '4 Homes Per Floor Privacy', href: '/4-homes-per-floor-zero-shared-wall-wakad/' },
  { label: 'West Pune Luxury Residences', href: '/west-pune-luxury-residences/' },
  { label: 'NRI & HNI Wakad Investment', href: '/nri-hni-investment-wakad-pune/' },
  { label: 'MahaRERA PR1260002501760', href: '/maharera-pr1260002501760-possession/' },
  { label: 'Chandrarang Group Legacy (1992)', href: '/chandrarang-group-pune-legacy-projects/' },
];
