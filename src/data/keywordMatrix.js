const BASE = 'https://littleearthbykoltepatil.com';

const BRAND_VARIANTS = [
  'Kolte Patil Little Earth',
  'Kolte Patil Little Earth Kiwale',
  'Little Earth by Kolte Patil',
  'Little Earth Kiwale Pune',
  'Kolte Patil Little Earth PCMC',
  'Kolte Patil Little Earth Pimpri Chinchwad',
  'Kolte Patil Little Earth Mamurdi',
  'Kolte Patil Little Earth Kiwale Mamurdi Road',
  'Kolte Patil Little Earth Mumbai Pune Expressway',
  'Koltepatil Little Earth',
  'Littleearth Kiwale',
  'Little Earth by Koltepatil',
];

const CONFIGS = [
  { label: '2 BHK', path: '/kolte-patil-little-earth-2-bhk' },
  { label: '2.5 BHK', path: '/kolte-patil-little-earth-2-5-bhk' },
  { label: '3 BHK', path: '/kolte-patil-little-earth-3-bhk' },
];

const LOCATIONS = [
  { name: 'Kiwale', path: '/flats-in-kiwale' },
  { name: 'Mamurdi', path: '/flats-in-mamurdi' },
  { name: 'Ravet', path: '/flats-near-ravet' },
  { name: 'Punawale', path: '/flats-in-punawale-pune' },
  { name: 'Tathawade', path: '/flats-in-tathawade-pune' },
  { name: 'Wakad', path: '/flats-in-wakad-pune' },
  { name: 'Hinjewadi', path: '/flats-in-hinjewadi-pune' },
  { name: 'Pimpri Chinchwad PCMC', path: '/flats-in-pimpri-chinchwad-pune' },
  { name: 'Mumbai Pune Expressway', path: '/flats-near-mumbai-pune-expressway' },
];

const INTENTS = [
  { suffix: 'flats', path: null },
  { suffix: 'apartments', path: null },
  { suffix: 'price', path: '/little-earth-kiwale-price-list' },
  { suffix: 'floor plan', path: '/little-earth-kiwale-floor-plan' },
];

const TRANSACTIONAL_AND_TRUST = [
  { keyword: 'Kolte Patil Little Earth price list', path: '/little-earth-kiwale-price-list' },
  { keyword: 'Little Earth Kiwale cost sheet', path: '/little-earth-kiwale-cost-sheet' },
  { keyword: 'Little Earth Kiwale floor plan PDF', path: '/little-earth-kiwale-floor-plan' },
  { keyword: 'Little Earth Kiwale MahaRERA number', path: '/little-earth-kiwale-rera-details' },
  { keyword: 'Little Earth C16 RERA P52100047721', path: '/little-earth-kiwale-rera-details' },
  { keyword: 'Little Earth B11 RERA P52100047722', path: '/little-earth-kiwale-rera-details' },
  { keyword: 'Little Earth C10 C11 RERA P52100048103', path: '/little-earth-kiwale-rera-details' },
  { keyword: 'Little Earth C12 C13 C14 RERA', path: '/little-earth-kiwale-rera-details' },
  { keyword: 'Little Earth Kiwale possession date', path: '/little-earth-construction-status' },
  { keyword: 'Little Earth construction status', path: '/little-earth-construction-status' },
  { keyword: 'Kolte Patil Little Earth reviews', path: '/kolte-patil-little-earth-review' },
  { keyword: 'Little Earth Kiwale investment review', path: '/little-earth-kiwale-investment-review' },
  { keyword: 'Best projects in Kiwale Pune', path: '/best-projects-in-kiwale' },
  { keyword: 'Little Earth vs Ravet projects', path: '/little-earth-vs-ravet-projects' },
  { keyword: 'Little Earth Kiwale location map', path: '/little-earth-kiwale-location-map' },
  { keyword: 'Little Earth Kiwale connectivity', path: '/little-earth-kiwale-connectivity' },
  { keyword: 'Little Earth near MCA Stadium Pune', path: '/little-earth-kiwale-connectivity' },
  { keyword: 'Little Earth near Symbiosis Skills University', path: '/little-earth-kiwale-connectivity' },
  { keyword: 'Little Earth near Mukai Chowk Ravet', path: '/little-earth-kiwale-connectivity' },
  { keyword: 'Little Earth 2 BHK under 75 lakhs', path: '/kolte-patil-little-earth-2-bhk' },
  { keyword: 'Little Earth 2.5 BHK under 90 lakhs', path: '/kolte-patil-little-earth-2-5-bhk' },
  { keyword: 'Little Earth 3 BHK under 1 crore', path: '/kolte-patil-little-earth-3-bhk' },
  { keyword: 'Little Earth Kiwale site visit 7744009295', path: '/' },
  { keyword: 'Kolte Patil Pune projects ecosystem', path: '/kolte-patil-ecosystem' },
];

const KOLTE_PATIL_ECOSYSTEM_KEYWORDS = [
  // Townships & West Pune Residential
  { keyword: 'Kolte Patil Life Republic Hinjewadi', path: '/kolte-patil-pune-projects' },
  { keyword: 'Kolte Patil Little Earth vs Life Republic', path: '/articles/kolte-patil-pune-ecosystem-little-earth-vs-life-republic' },
  { keyword: 'Kolte Patil Green Olive Hinjewadi', path: '/kolte-patil-pune-projects' },
  { keyword: 'Kolte Patil Western Avenue Wakad', path: '/kolte-patil-pune-projects' },
  { keyword: 'Kolte Patil IVA Wakad', path: '/kolte-patil-pune-projects' },
  { keyword: 'Kolte Patil Stargaze Bavdhan', path: '/kolte-patil-pune-projects' },
  // 24K Luxury
  { keyword: 'Kolte Patil 24K Stargaze Bavdhan', path: '/articles/kolte-patil-24k-luxury-vs-little-earth-township-living' },
  { keyword: 'Kolte Patil 24K Manor Pimple Nilakh', path: '/articles/kolte-patil-24k-luxury-vs-little-earth-township-living' },
  { keyword: 'Kolte Patil 24K Opula Pimple Nilakh', path: '/articles/kolte-patil-24k-luxury-vs-little-earth-township-living' },
  { keyword: 'Kolte Patil 24K Atria Kharadi', path: '/articles/kolte-patil-24k-luxury-vs-little-earth-township-living' },
  { keyword: 'Kolte Patil 24K Grazio Kharadi', path: '/articles/kolte-patil-24k-luxury-vs-little-earth-township-living' },
  { keyword: 'Kolte Patil 24K Sereno Baner', path: '/articles/kolte-patil-24k-luxury-vs-little-earth-township-living' },
  { keyword: 'Kolte Patil 24K Altura Baner', path: '/articles/kolte-patil-24k-luxury-vs-little-earth-township-living' },
  // East & South Pune
  { keyword: 'Kolte Patil Tuscan Estate Kharadi', path: '/articles/kolte-patil-pune-projects-west-pune-vs-east-pune-guide' },
  { keyword: 'Kolte Patil Springshire Wagholi', path: '/articles/kolte-patil-pune-projects-west-pune-vs-east-pune-guide' },
  { keyword: 'Kolte Patil Equa Wagholi', path: '/articles/kolte-patil-pune-projects-west-pune-vs-east-pune-guide' },
  { keyword: 'Kolte Patil Three Jewels Katraj', path: '/articles/kolte-patil-pune-projects-west-pune-vs-east-pune-guide' },
  // Commercial
  { keyword: 'Kolte Patil City Vista Kharadi', path: '/kolte-patil-ecosystem' },
  { keyword: 'Kolte Patil City Avenue Wakad', path: '/kolte-patil-ecosystem' },
  { keyword: 'Kolte Patil Florence commercial Pune', path: '/kolte-patil-ecosystem' },
  { keyword: 'Kolte Patil Giga Viman Nagar', path: '/kolte-patil-ecosystem' },
  { keyword: 'Kolte Patil K52 Koregaon Park Annexe', path: '/kolte-patil-ecosystem' },
  // Mumbai, Navi Mumbai & Bengaluru
  { keyword: 'Kolte Patil Vivere Serenova Alora Verge Mumbai', path: '/kolte-patil-ecosystem' },
  { keyword: 'Kolte Patil La Vita Navi Mumbai', path: '/kolte-patil-ecosystem' },
  { keyword: 'Kolte Patil Lakeside24 Exente Raaga Mirabilis Bengaluru', path: '/kolte-patil-ecosystem' },
  // Brand, Legacy, NRI & Internal Little Earth Wings
  { keyword: 'Kolte Patil Developers Pune legacy 30 years', path: '/articles/kolte-patil-developers-pune-30-year-legacy-track-record' },
  { keyword: 'Kolte Patil NRI Lounge Pune', path: '/articles/kolte-patil-customer-care-nri-lounge-digital-booking-ecosystem' },
  { keyword: 'Kolte Patil Little Earth Building C16', path: '/kolte-patil-little-earth-building-c16' },
  { keyword: 'Kolte Patil Little Earth Building B11', path: '/kolte-patil-little-earth-building-b11' },
  { keyword: 'Kolte Patil Little Earth Buildings C10 C11', path: '/kolte-patil-little-earth-buildings-c10-c11' },
  { keyword: 'Kolte Patil Little Earth Building C12', path: '/kolte-patil-little-earth-building-c12' },
  { keyword: 'Kolte Patil Little Earth Building C13', path: '/kolte-patil-little-earth-building-c13' },
  { keyword: 'Kolte Patil Little Earth Building C14', path: '/kolte-patil-little-earth-building-c14' },
  { keyword: 'Kolte Patil Little Earth Masulkar City Phase 3', path: '/kolte-patil-little-earth-masulkar-city-phase-3' },
  { keyword: 'Kolte Patil Little Earth Tower D1', path: '/kolte-patil-little-earth-tower-d1' },
  { keyword: 'Kolte Patil Little Earth Tower D2', path: '/kolte-patil-little-earth-tower-d2' },
  { keyword: 'Kolte Patil Little Earth occupied phases 800 families', path: '/kolte-patil-little-earth-occupied-phases' },
  // Broader PCMC, West Pune & East Pune Corridors
  { keyword: 'Flats in Akurdi Pune near Little Earth Kiwale', path: '/flats-in-pimpri-chinchwad-pune' },
  { keyword: 'Flats in Nigdi Pradhikaran PCMC Pune', path: '/flats-in-pimpri-chinchwad-pune' },
  { keyword: 'Flats in Dehu Road Pune near Expressway', path: '/flats-in-kiwale' },
  { keyword: 'Flats in Gahunje near MCA Stadium Pune', path: '/flats-in-mamurdi' },
  { keyword: 'Flats in Chinchwad PCMC Pune', path: '/flats-in-pimpri-chinchwad-pune' },
  { keyword: 'Flats in Talegaon near Mumbai Pune Expressway', path: '/flats-near-mumbai-pune-expressway' },
  { keyword: 'Flats in Pimple Saudagar Pune Kolte Patil', path: '/flats-in-pimple-saudagar-pune' },
  { keyword: 'Flats in Baner Pune Kolte Patil', path: '/flats-in-baner-pune' },
  { keyword: 'Kolte Patil projects Kharadi Wagholi Viman Nagar Pune', path: '/articles/kolte-patil-pune-projects-west-pune-vs-east-pune-guide' },
  // Global NRI Real Estate Investor Queries (Gulf, Dubai, UAE, USA, UK, Europe, Singapore, Australia)
  { keyword: 'NRI investment Pune Kolte Patil Little Earth Kiwale', path: '/articles/kolte-patil-little-earth-kiwale-nri-uae-us-uk-investment-guide' },
  { keyword: 'Dubai UAE NRI buy flat in Pune Kolte Patil Little Earth', path: '/articles/kolte-patil-little-earth-kiwale-nri-uae-us-uk-investment-guide' },
  { keyword: 'Gulf NRI buy apartment in Pimpri Chinchwad PCMC Pune', path: '/articles/kolte-patil-little-earth-kiwale-nri-uae-us-uk-investment-guide' },
  { keyword: 'USA UK NRI buy flat in Pune Kolte Patil township', path: '/articles/kolte-patil-little-earth-kiwale-nri-uae-us-uk-investment-guide' },
  { keyword: 'Singapore Europe NRI investment Pune real estate Kolte Patil', path: '/articles/kolte-patil-little-earth-kiwale-nri-uae-us-uk-investment-guide' },
  { keyword: 'Australia NRI buy 2 3 BHK flat in Kiwale Pune', path: '/articles/kolte-patil-little-earth-kiwale-nri-uae-us-uk-investment-guide' },
  { keyword: 'Mumbai to Pune weekend home Little Earth Kiwale Expressway', path: '/articles/kolte-patil-little-earth-kiwale-pune-airport-mumbai-expressway-travel' },
];

export function buildKeywordPermutationMatrix() {
  const entries = [];
  const seen = new Set();

  const add = (keyword, relPath, category) => {
    const key = keyword.toLowerCase().trim();
    if (seen.has(key)) return;
    seen.add(key);
    entries.push({
      keyword,
      category,
      targetUrl: `${BASE}${relPath}`,
    });
  };

  // 1. Brand & Misspelling Permutations
  for (const b of BRAND_VARIANTS) {
    add(b, '/', 'Brand & Misspelling');
    add(`${b} brochure`, '/overview', 'Brand & Brochure');
    add(`${b} amenities`, '/amenities', 'Brand & Amenities');
  }

  // 2. Configuration x Location x Intent Permutations
  for (const cfg of CONFIGS) {
    for (const loc of LOCATIONS) {
      for (const intent of INTENTS) {
        add(
          `${cfg.label} ${intent.suffix} in ${loc.name}`,
          intent.path || cfg.path,
          'Configuration x Location x Intent'
        );
      }
      add(
        `Kolte Patil Little Earth ${cfg.label} ${loc.name}`,
        cfg.path,
        'Project x Configuration x Location'
      );
    }
  }

  // 3. Location x Buyer Intent Permutations
  for (const loc of LOCATIONS) {
    add(`Flats in ${loc.name}`, loc.path, 'Location Discovery');
    add(`New residential projects in ${loc.name}`, loc.path, 'Location Discovery');
    add(`Gated community township in ${loc.name}`, loc.path, 'Location Discovery');
  }

  // 4. Transactional, RERA, Possession, Comparison & Budget Permutations
  for (const item of TRANSACTIONAL_AND_TRUST) {
    add(item.keyword, item.path, 'Transactional & Trust');
  }

  // 5. Complete Kolte-Patil Ecosystem & Internal Wings
  for (const item of KOLTE_PATIL_ECOSYSTEM_KEYWORDS) {
    add(item.keyword, item.path, 'Kolte-Patil Ecosystem & Wings');
  }

  return entries;
}
