export type PageRoute = 'home' | 'services' | 'portfolio' | 'about' | 'quote';

export const COMPANY_INFO = {
  name: 'Pool Joker Uganda Limited',
  shortName: 'Pool Joker Uganda',
  rating: '5.0',
  reviewCount: 9,
  phoneDisplay: '0751 666283',
  phoneHref: 'tel:+256751666283',
  whatsappNumber: '256751666283',
  address: 'Salaama Rd, Kampala',
  serviceArea: 'Kampala, Entebbe, Jinja, and neighboring East African countries',
  hours: 'Open 24 hours',
  tagline: 'Building pools, creating memories.',
  category: 'Swimming pool contractor',
};

export const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'about', label: 'About Us' },
  { id: 'quote', label: 'Request Quote' },
];

export const ALL_SERVICE_OPTIONS: string[] = [
  'Custom swimming pool design',
  'Swimming pool construction',
  'Fibreglass swimming pool construction',
  'Jetted lap pool construction',
  'Above-ground pool installation',
  'Swimming pool water feature construction',
  'Swimming pool crack repair',
  'Swimming pool resurfacing',
  'Swimming pool tile repair',
  'Swimming pool renovation',
  'Swimming pool cleaning',
  'Swimming pool water analysis',
  'Water treatment & pool chemicals',
  'Pool Joker Algicure & Chlorine 90 order',
  'Swimming pool equipment repair',
  'Swimming pool equipment maintenance',
  'Pool equipment supply & installation',
  'Swimming pool water feature maintenance',
  'Swimming pool water feature repairs',
  'Swimming pool summerisation',
  'General construction',
  'General repairs & maintenance',
  'Pool consultation & site inspection',
];

export interface ServicePillar {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryServiceOption: string;
  includedServices: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    id: 'construction',
    title: 'New Pool & Civil Construction',
    subtitle: 'Reinforced concrete, fibreglass shells & lap pools',
    description:
      'From excavation and steel rebar cages to leak-free waterproof shells and precision ceramic tiling, we build residential and commercial pools engineered for Ugandan soil conditions.',
    image: '/assets/aistudio/image_91ddefe1.png',
    imageAlt: 'Crew assembling steel rebar cage and curved masonry inside an excavated swimming pool shell',
    primaryServiceOption: 'Swimming pool construction',
    includedServices: [
      'Swimming pool construction',
      'Fibreglass swimming pool construction',
      'Jetted lap pool construction',
      'Above-ground pool installation',
      'General construction',
    ],
  },
  {
    number: '02',
    id: 'design',
    title: 'Custom Design & Hydraulic Engineering',
    subtitle: 'Architectural layouts, water circulation & consultation',
    description:
      'Every project begins with site-specific layout planning and hydraulic circulation engineering—balancing visual flow, sun shelves, spas, and efficient pump turnover.',
    image: '/assets/aistudio/image_f8e52ddd.png',
    imageAlt: 'Twilight architectural swimming pool featuring a lap lane, raised spa, and circular sunken fire lounge',
    primaryServiceOption: 'Custom swimming pool design',
    includedServices: [
      'Custom swimming pool design',
      'Design',
      'Pool consultation & site inspection',
    ],
  },
  {
    number: '03',
    id: 'renovation',
    title: 'Crack Repair, Resurfacing & Tile Renovation',
    subtitle: 'Structural waterproofing & ceramic tile restoration',
    description:
      'Stop recurring leaks and transform aging basins. We diagnose structural cracks, strip failing finishes, apply high-grade waterproofing screeds, and re-tile with crisp ceramic lines.',
    image: '/assets/aistudio/image_b47a9ca5.png',
    imageAlt: 'Tile masons installing blue ceramic tiles and grey stone coping around a dual-zone pool',
    primaryServiceOption: 'Swimming pool renovation',
    includedServices: [
      'Swimming pool crack repair',
      'Swimming pool resurfacing',
      'Swimming pool tile repair',
      'Swimming pool renovation',
      'General repairs & maintenance',
    ],
  },
  {
    number: '04',
    id: 'water-features',
    title: 'Water Features & Jetted Additions',
    subtitle: 'Cascades, raised spas & integrated acoustic water walls',
    description:
      'Enhance residential compounds, hotels, and apartments with custom water features, spillover spas, deck jets, and dedicated maintenance or mechanical repair for existing installations.',
    image: '/assets/aistudio/image_1a27167c.png',
    imageAlt: 'Custom courtyard swimming pool with circular spa feature, shallow sun shelf, and deck lighting',
    primaryServiceOption: 'Swimming pool water feature construction',
    includedServices: [
      'Swimming pool water feature construction',
      'Swimming pool water feature maintenance',
      'Swimming pool water feature repairs',
    ],
  },
  {
    number: '05',
    id: 'chemicals',
    title: 'Cleaning, Water Analysis & Pool Chemicals',
    subtitle: 'Crystal-clear water chemistry & Pool Joker chemical supply',
    description:
      'Keep your water balanced, sanitized, and safe every day of the week. We provide routine vacuuming, water analysis, algae recovery, and direct supply of Pool Joker Chlorine 90 and Algicure.',
    image: '/assets/aistudio/image_0582060d.png',
    imageAlt: 'Clear blue apartment courtyard pool during scheduled vacuuming and water treatment service',
    primaryServiceOption: 'Water treatment & pool chemicals',
    includedServices: [
      'Swimming pool cleaning',
      'Swimming pool water analysis',
      'Water treatment & pool chemicals',
      'Pool Joker Algicure & Chlorine 90 order',
    ],
  },
  {
    number: '06',
    id: 'equipment',
    title: 'Equipment Supply, Repair & Summerisation',
    subtitle: 'Pumps, sand filters, piping & 24-hour technical support',
    description:
      'Reliable filtration starts in the pump room. Our technicians service, repair, and replace pumps, multiport valves, skimmers, underwater lights, and handle seasonal summerisation.',
    image: '/assets/aistudio/image_a46236c0.png',
    imageAlt: 'Shimmering blue swimming pool with stainless steel ladder and filtration circulation',
    primaryServiceOption: 'Swimming pool equipment repair',
    includedServices: [
      'Swimming pool equipment repair',
      'Swimming pool equipment maintenance',
      'Pool equipment supply & installation',
      'Swimming pool summerisation',
    ],
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Custom Design'
  | 'Construction & Tiling'
  | 'Structural & Waterproofing'
  | 'Cleaning & Maintenance'
  | 'Pool Chemicals';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Custom Design',
  'Construction & Tiling',
  'Structural & Waterproofing',
  'Cleaning & Maintenance',
  'Pool Chemicals',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  scope: string;
  description: string;
  image: string;
  featured?: boolean;
  wide?: boolean;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'twilight-lap-lounge',
    title: 'Architectural Lap Pool & Sunken Fire Lounge',
    category: 'Custom Design',
    location: 'Kampala Concept',
    scope: 'Custom Design · LED Perimeter · Raised Spa',
    description:
      'Full-compound aquatic design pairing a continuous lap lane with a raised overflow spa, sunken fire-pit lounge, and in-water sun shelf seating.',
    image: '/assets/aistudio/image_f8e52ddd.png',
    featured: true,
    wide: true,
  },
  {
    id: 'dual-zone-tiling',
    title: 'Dual-Zone Lap & Shallow Ceramic Tiling',
    category: 'Construction & Tiling',
    location: 'Kampala',
    scope: 'Ceramic Tile · Stone Coping · Step Division',
    description:
      'Skilled masonry team finishing cobalt blue border tiles, lane markers, and natural grey stone coping across a two-depth residential pool.',
    image: '/assets/aistudio/image_b47a9ca5.png',
    featured: true,
  },
  {
    id: 'courtyard-spa-design',
    title: 'Tropical Courtyard Pool & Circular Spa',
    category: 'Custom Design',
    location: 'Kampala Residence',
    scope: 'Custom Geometry · Sun Shelf · Living Wall',
    description:
      'Curved central spa island surrounded by shallow lounging ledges, deck jets, and timber decking framed by tropical greenery.',
    image: '/assets/aistudio/image_1a27167c.png',
    featured: true,
  },
  {
    id: 'apartment-courtyard-pool',
    title: 'Multi-Unit Courtyard Pool & Filtration Care',
    category: 'Cleaning & Maintenance',
    location: 'Kampala',
    scope: 'Skimmer Servicing · Vacuuming · Water Treatment',
    description:
      'Completed rectangular tiled courtyard pool maintained to crystal-clear clarity with routine vacuuming, skimmer servicing, and balanced chlorination.',
    image: '/assets/aistudio/image_0582060d.png',
    featured: true,
  },
  {
    id: 'rebar-curved-wall',
    title: 'Steel Rebar Grid & Curved Feature Masonry',
    category: 'Structural & Waterproofing',
    location: 'Kampala Site',
    scope: 'Steel Reinforcement · Curved Wall · Structural Shell',
    description:
      'High-density steel rebar mesh tied across floor and block retaining walls with a custom curved entry feature prior to concrete pouring.',
    image: '/assets/aistudio/image_91ddefe1.png',
    featured: true,
  },
  {
    id: 'residence-atrium-build',
    title: 'Modern Residence Courtyard Ceramic Installation',
    category: 'Construction & Tiling',
    location: 'Kampala',
    scope: 'General Construction · Wall & Floor Tiling',
    description:
      'Full pool build nestled inside a contemporary multi-storey residence courtyard with precision azure wall tiling and drainage setup.',
    image: '/assets/aistudio/image_8922c24a.png',
    featured: true,
  },
  {
    id: 'crystal-clear-maintenance',
    title: 'Crystal-Clear Ceramic Pool & Ladder Finish',
    category: 'Cleaning & Maintenance',
    location: 'Kampala',
    scope: 'Water Analysis · Stainless Ladder · Deep Cleaning',
    description:
      'Active filtration and vacuum treatment restoring mirror-clear turquoise water across a residential lap pool with stainless entry rails.',
    image: '/assets/aistudio/image_a46236c0.png',
  },
  {
    id: 'waterproof-screed-shell',
    title: 'Leak-Free Waterproof Shell & Screed Troweling',
    category: 'Structural & Waterproofing',
    location: 'Kampala Site',
    scope: 'Waterproofing · Return Piping · Concrete Rendering',
    description:
      'Multi-coat waterproof mortar rendering over reinforced concrete walls with pressure-tested return inlet lines before tile installation.',
    image: '/assets/aistudio/image_1adf13b2.png',
  },
  {
    id: 'hillside-timber-shuttering',
    title: 'Hillside Pool Excavation & Timber Formwork',
    category: 'Structural & Waterproofing',
    location: 'Kampala Hills',
    scope: 'Civil Engineering · Formwork Bracing · Retaining Wall',
    description:
      'Heavy-duty timber shuttering and structural bracing engineered to support poured concrete walls on a sloped hillside site.',
    image: '/assets/aistudio/image_24ed5142.png',
  },
  {
    id: 'block-shell-foundation',
    title: 'Compacted Base & Block Retaining Perimeter',
    category: 'Construction & Tiling',
    location: 'Kampala',
    scope: 'Excavation · Block Masonry · Sub-Base Prep',
    description:
      'Precision-leveled concrete sub-base and perimeter blockwork setting the structural footprint for a large rectangular family pool.',
    image: '/assets/aistudio/image_fd2b04a0.png',
  },
  {
    id: 'pool-joker-chlorine-90',
    title: 'Pool Joker Chlorine 90 Granular Sanitizer',
    category: 'Pool Chemicals',
    location: 'Salaama Rd Supply',
    scope: 'Water Treatment · Algae & Bacteria Control',
    description:
      'High-strength stabilized Chlorine 90 granules formulated to keep pool water crystal clear while eliminating algae, viruses, and bacteria.',
    image: '/assets/aistudio/image_9d9acd6c.png',
  },
  {
    id: 'pool-joker-algicure',
    title: 'Pool Joker Algicure 5L Concentrated Algicide',
    category: 'Pool Chemicals',
    location: 'Salaama Rd Supply',
    scope: 'Black & Green Algae Removal · Water Treatment',
    description:
      'Fast-acting copper-based algicide in 5-litre jerrycans designed to clear stubborn black and green algae blooms across residential and hotel pools.',
    image: '/assets/aistudio/image_7432b5ae.png',
  },
];

export interface ClientReview {
  id: string;
  name: string;
  badge?: string;
  timeframe: string;
  priceNote?: string;
  servicesUsed: string;
  tileType?: string;
  quote: string;
  ownerReply?: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rollin-guide',
    name: 'Rollin Isaac',
    badge: 'Local Guide · 21 reviews',
    timeframe: '5 days ago',
    servicesUsed: 'Aquatic Construction & Hydraulics',
    quote:
      'Pool Joker Uganda Limited stands out as a dependable, highly technical specialist in East Africa’s aquatic construction industry. For clients looking for structural longevity, leak-free waterproofing, and efficient hydraulic designs rather than shortcut solutions, the company delivers professional, high-standard results across commercial and individual residential projects.',
  },
  {
    id: 'benjamin-oluka',
    name: 'Benjamin Oluka',
    timeframe: '1 month ago',
    priceNote: 'Great price',
    servicesUsed: 'General construction, Cleaning, Design, Water feature maintenance, Crack repair',
    quote:
      'We couldn’t be happier with our decision to go with this team for our pool. From the very first consultation, they listened to exactly what we wanted without any annoying sales pressure, and their design team turned our backyard into an absolute oasis. The crew arrived on time every day, kept the yard incredibly clean, and finished the entire build two weeks ahead of schedule.',
    ownerReply: 'Thanks benj',
  },
  {
    id: 'mununuzi-timothy',
    name: 'Mununuzi Timothy',
    timeframe: '1 month ago',
    priceNote: 'Great price',
    servicesUsed: 'Fibreglass swimming pool construction, General construction & Pool chemicals',
    quote:
      'Pool Joker Uganda Limited is one of the best companies in Uganda at selling chemicals for pool cleaning. They are also so good at pool construction. They built for me a pool that looks like heaven. Everyone that wants chemicals for pool cleaning or wants to construct a swimming pool should reach out to Pool Joker Uganda Limited.',
  },
  {
    id: 'chef-gadafi',
    name: 'Chef Gadafi',
    timeframe: '5 days ago',
    priceNote: 'Reasonable price',
    servicesUsed: 'Jetted lap pool construction & Recovery',
    quote:
      'I highly recommend Pool Joker. My pool was really a disaster and I was almost giving up on it, but ever since I started working with them, I’ve never faced any other issues with my pool. Thx Pool Joker.',
    ownerReply: 'Building pools, creating memories — Pool Joker Uganda Limited.',
  },
  {
    id: 'boyka-256',
    name: 'Boyka256 Ug',
    timeframe: '1 day ago',
    priceNote: 'Reasonable price',
    servicesUsed: 'Swimming pool water feature maintenance',
    quote: 'They’re transparent, trustworthy and delivering services on time.',
    ownerReply: 'Transparent and trust is what Pool Joker Uganda Limited stands for. We are here for your pool anytime in Kampala.',
  },
  {
    id: 'patrick-byamugisha',
    name: 'Patrick Byamugisha',
    timeframe: '2 days ago',
    priceNote: 'Great price',
    servicesUsed: 'General construction',
    tileType: 'Ceramic',
    quote:
      'For better pool construction and renovations in Uganda and neighboring countries contact Pool Joker Uganda Limited. Their workforce is excellent.',
  },
  {
    id: 'edigar-agaba',
    name: 'Edigar Agaba',
    timeframe: '10 hours ago',
    priceNote: 'Great price',
    servicesUsed: 'General construction',
    tileType: 'Ceramic',
    quote: 'Great of all.',
  },
  {
    id: 'rollin-general',
    name: 'Rollin Isaac',
    timeframe: '2 days ago',
    priceNote: 'Great price',
    servicesUsed: 'General construction',
    tileType: 'Ceramic',
    quote: 'Nice experience ever got.',
  },
  {
    id: 'molly-bako',
    name: 'Molly Bako',
    timeframe: '1 month ago',
    servicesUsed: 'Pool construction & quality service',
    quote: 'It’s a good swimming pool company. They have quality work, let’s support them.',
  },
];

export const CONSTRUCTION_STEPS = [
  {
    step: '01',
    title: 'Site Survey & Hydraulic Design',
    description:
      'We inspect soil conditions, compound elevation, and drainage first—designing skimmer, main drain, and return pipe layouts for efficient circulation with zero dead zones.',
    image: '/assets/aistudio/image_fd2b04a0.png',
    imageAlt: 'Compacted foundation base and concrete block perimeter on Ugandan red soil',
  },
  {
    step: '02',
    title: 'Shuttering & Steel Rebar Cage',
    description:
      'Timber formwork bracing and tied steel reinforcement grids ensure every concrete wall and floor slab resists ground movement without structural cracking.',
    image: '/assets/aistudio/image_24ed5142.png',
    imageAlt: 'Timber formwork and bracing across a hillside swimming pool excavation',
  },
  {
    step: '03',
    title: 'Waterproofing & Ceramic Tiling',
    description:
      'Multi-layer waterproof screed plastering followed by precision ceramic tile laying and natural stone coping creates a durable, leak-free basin.',
    image: '/assets/aistudio/image_1adf13b2.png',
    imageAlt: 'Technicians applying smooth waterproof cement plaster inside a pool shell',
  },
  {
    step: '04',
    title: 'Commissioning & 24/7 Care',
    description:
      'Once filled, we balance water chemistry using Chlorine 90 and Algicure, test pump filtration pressure, and support clients 24 hours a day.',
    image: '/assets/aistudio/image_a46236c0.png',
    imageAlt: 'Finished shimmering blue swimming pool with stainless steel ladder and filtration',
  },
];
