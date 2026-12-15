import assetsManifest from './assetsManifest.json';

export const ASSETS = assetsManifest;

export const HERO_METRICS = [
  { value: '800+', label: 'Happy Families Residing' },
  { value: '25 Acres', label: 'Integrated Township' },
  { value: '2, 2.5 & 3 BHK', label: 'Smart Residences' },
  { value: '21+', label: 'Curated Lifestyle Amenities' },
  { value: '1 Min', label: 'Mumbai–Pune Expressway' },
];

export const CONFIGURATIONS = [
  {
    id: '2bhk',
    name: '2 BHK',
    path: '/kolte-patil-little-earth-2-bhk',
    tagline: 'Efficient, well-ventilated layouts crafted for modern families',
    carpetRange: '610 – 736 sq. ft.',
    priceRange: '₹65 Lakhs* onwards',
    basePriceLakhs: 65,
    filterKey: '2 BHK',
  },
  {
    id: '2.5bhk',
    name: '2.5 BHK',
    path: '/kolte-patil-little-earth-2-5-bhk',
    tagline: 'Extra flex room for work-from-home, study, or guest suite',
    carpetRange: '787 – 860 sq. ft.',
    priceRange: '₹82 Lakhs* onwards',
    basePriceLakhs: 82,
    filterKey: '2.5 BHK',
  },
  {
    id: '3bhk',
    name: '3 BHK',
    path: '/kolte-patil-little-earth-3-bhk',
    tagline: 'Expansive residences in Towers D1 & D2 with panoramic greens',
    carpetRange: '874 – 1,092+ sq. ft.',
    priceRange: '₹96 Lakhs – ₹1.10 Cr+*',
    basePriceLakhs: 98,
    filterKey: '3 BHK',
  },
];

export const CONNECTIVITY = [
  {
    time: '1 Min',
    place: 'Mumbai-Pune Expressway',
    type: 'Expressway',
    detail: 'Begin your road trips in no time and let travelling put you at ease',
  },
  {
    time: '4 Mins',
    place: 'Symbiosis Skills & Open University',
    type: 'Education',
    detail: 'Quality education for kids, just a stone’s throw away',
  },
  {
    time: '5 Mins',
    place: 'Central Business Districts',
    type: 'Work & Retail',
    detail: 'Quick access to thriving commercial and IT corridors in PCMC',
  },
  {
    time: '5 Mins',
    place: 'Dehu Road Railway Station',
    type: 'Rail Transit',
    detail: 'With railways so close, be on track with your travel plans',
  },
  {
    time: '7 Mins',
    place: 'MCA International Stadium',
    type: 'Landmark',
    detail: 'Reach the Maharashtra Cricket Team’s home ground in no time',
  },
  {
    time: '9 Mins',
    place: 'Mukai Chauk',
    type: 'Junction',
    detail: 'Hassle-free reach toward Ravet, Nigdi, and Wakad in minutes',
  },
  {
    time: '22 Mins',
    place: 'Aditya Birla Hospital',
    type: 'Healthcare',
    detail: 'Top-class multi-specialty healthcare facilities in close vicinity',
  },
];

export const RERA_RECORDS = [
  { building: 'Building C16', rera: 'P52100047721' },
  { building: 'Building B11', rera: 'P52100047722' },
  { building: 'Masulkar City Phase 3', rera: 'P52100014875' },
  { building: 'Kiwale Buildings C10 & C11', rera: 'P52100048103' },
  { building: 'Building C12', rera: 'P52100054068' },
  { building: 'Building C13', rera: 'P52100054592' },
  { building: 'Building C14', rera: 'P52100054389' },
];

export { FAQS } from './faqsData.js';

export const PUNE_CORRIDORS = [
  {
    corridor: 'Kiwale & Mamurdi (PCMC)',
    highlight: 'Expressway Gateway',
    summary:
      'Direct 1-minute access to the Mumbai–Pune Expressway, Symbiosis Skills University, and MCA Stadium makes Kiwale–Mamurdi one of West Pune’s fastest-growing residential corridors.',
  },
  {
    corridor: 'Ravet, Punawale & Tathawade',
    highlight: 'Social & Retail Belt',
    summary:
      'Minutes from Mukai Chowk, high-street retail, CBSE/ICSE schools, and multi-specialty hospitals—offering established PCMC urban convenience with lower township density.',
  },
  {
    corridor: 'Hinjewadi IT Park & Wakad',
    highlight: 'Employment Hub',
    summary:
      'Smooth arterial connectivity (~20 mins) to Hinjewadi Phases 1–3, Wakad, and Baner—ideal for IT professionals seeking spacious 2, 2.5 & 3 BHK gated township homes.',
  },
  {
    corridor: 'Akurdi, Nigdi & Pradhikaran',
    highlight: 'PCMC Civic Core',
    summary:
      'Connected to Dehu Road Railway Station (5 mins), PCMC industrial/MIDC belts, and upcoming Pune Ring Road infrastructure.',
  },
];

export const TOPICAL_CLUSTER_LINKS = [
  { label: 'Little Earth Kiwale Overview', path: '/overview', sectionId: 'overview' },
  { label: '2 BHK Flats in Little Earth Kiwale', path: '/kolte-patil-little-earth-2-bhk', sectionId: 'plans', configId: '2bhk', planFilter: '2 BHK' },
  { label: '2.5 BHK Flats in Little Earth Kiwale', path: '/kolte-patil-little-earth-2-5-bhk', sectionId: 'plans', configId: '2.5bhk', planFilter: '2.5 BHK' },
  { label: '3 BHK Flats in Little Earth Kiwale', path: '/kolte-patil-little-earth-3-bhk', sectionId: 'plans', configId: '3bhk', planFilter: '3 BHK' },
  { label: 'Little Earth Kiwale Price List & EMI', path: '/little-earth-kiwale-price-list', sectionId: 'plans' },
  { label: 'Masterplan & 24 Floor Plans', path: '/floor-plans', sectionId: 'plans' },
  { label: '21+ Township Amenities & Clubhouses', path: '/amenities', sectionId: 'amenities' },
  { label: 'Project Gallery & Sample Flats', path: '/gallery', sectionId: 'gallery' },
  { label: 'Flats in Kiwale, PCMC, Pune', path: '/flats-in-kiwale-pcmc', sectionId: 'pune-market' },
  { label: 'Flats in Mamurdi, Pune', path: '/flats-in-mamurdi-pune', sectionId: 'pune-market' },
  { label: 'Flats in Ravet, PCMC', path: '/flats-in-ravet-pune', sectionId: 'pune-market' },
  { label: 'Flats in Punawale, Pune', path: '/flats-in-punawale-pune', sectionId: 'pune-market' },
  { label: 'Flats in Tathawade, Pune', path: '/flats-in-tathawade-pune', sectionId: 'pune-market' },
  { label: 'Flats Near Hinjewadi IT Park', path: '/flats-in-hinjewadi-pune', sectionId: 'pune-market' },
  { label: 'Flats Near Wakad, Pune', path: '/flats-in-wakad-pune', sectionId: 'pune-market' },
  { label: 'Flats Near Baner, West Pune', path: '/flats-in-baner-pune', sectionId: 'pune-market' },
  { label: 'Flats Near Pimple Saudagar, PCMC', path: '/flats-in-pimple-saudagar-pune', sectionId: 'pune-market' },
  { label: 'New Projects in Pune — Kolte-Patil', path: '/new-projects-in-pune-kolte-patil', sectionId: 'kolte-patil-ecosystem' },
  { label: 'Ongoing & Ready Flats in Pune', path: '/ready-to-move-and-ongoing-flats-in-pune', sectionId: 'plans' },
  { label: 'Flats Near Mamurdi, Ravet & Punawale', path: '/flats-in-mamurdi-ravet-pune', sectionId: 'pune-market' },
  { label: 'Flats Near Mumbai–Pune Expressway', path: '/flats-near-mumbai-pune-expressway', sectionId: 'connectivity' },
  { label: 'Kolte-Patil Projects in Pune', path: '/kolte-patil-pune-projects', sectionId: 'kolte-patil-ecosystem' },
  { label: 'Kolte-Patil Pune Legacy & Overview', path: '/kolte-patil-projects-pune-little-earth-review', sectionId: 'overview' },
  { label: 'Kolte-Patil Ecosystem & Portfolio', path: '/kolte-patil-ecosystem', sectionId: 'kolte-patil-ecosystem' },
  { label: 'Video Walkthroughs & Vlogs', path: '/vlogs', sectionId: 'vlogs' },
  { label: 'Pune Real Estate & RERA Directory', path: '/pune-real-estate-directory', sectionId: 'directory' },
  { label: 'Kiwale, Mamurdi & PCMC Location', path: '/location', sectionId: 'connectivity' },
  { label: 'MahaRERA Details & Buyer FAQs', path: '/maharera-faqs', sectionId: 'faqs' },
];
