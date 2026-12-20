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

  return entries;
}
