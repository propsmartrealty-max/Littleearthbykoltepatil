import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const base = 'https://littleearthbykoltepatil.com';

const ROUTES = [
  {
    slug: 'overview',
    title: 'Project Overview | Kolte Patil Little Earth, Kiwale, PCMC',
    description:
      'Discover Little Earth by Kolte Patil, Kiwale, PCMC — a 25-acre integrated eco-conscious township with 800+ families residing near the Mumbai-Pune Expressway.',
  },
  {
    slug: 'kolte-patil-little-earth-2-bhk',
    title: '2 BHK Flats in Little Earth, Kiwale | Kolte Patil Little Earth PCMC',
    description:
      'Explore 2 BHK flats in Kolte Patil Little Earth, Kiwale, PCMC (610–736 sq. ft. carpet, ₹65 Lakhs* onwards). Inspect 2 BHK floor plans, EMI calculator & amenities.',
  },
  {
    slug: 'kolte-patil-little-earth-2-5-bhk',
    title: '2.5 BHK Flats in Little Earth, Kiwale | Kolte Patil Little Earth PCMC',
    description:
      'Explore 2.5 BHK apartments with flex study room at Little Earth by Kolte Patil, Kiwale, PCMC (787–860 sq. ft. carpet, ₹82 Lakhs* onwards). View layouts & book a visit.',
  },
  {
    slug: 'kolte-patil-little-earth-3-bhk',
    title: '3 BHK Flats in Little Earth, Kiwale | Kolte Patil Little Earth PCMC',
    description:
      'Explore spacious 3 BHK flats in Kolte Patil Little Earth, Kiwale, PCMC (874–1,092+ sq. ft. carpet, ₹96 Lakhs–₹1.10 Cr+*). View Tower D1 & D2 floor plans.',
  },
  {
    slug: 'little-earth-kiwale-price-list',
    title: 'Little Earth Kiwale Price List & EMI | Kolte Patil Little Earth PCMC',
    description:
      'Check indicative 2 BHK, 2.5 BHK & 3 BHK price list, home loan EMI calculator, and request the official cost sheet for Kolte Patil Little Earth, Kiwale, PCMC.',
  },
  {
    slug: 'amenities',
    title: '21+ Lifestyle Amenities | Kolte Patil Little Earth, Kiwale, PCMC',
    description:
      'Explore 21+ curated amenities at Little Earth by Kolte Patil, Kiwale: 27x9m swimming pool, glasshouse café, spa, amphitheatre, tennis courts, central park & gymnasium.',
  },
  {
    slug: 'gallery',
    title: 'Project Gallery & Sample Flats | Little Earth by Kolte Patil, Kiwale',
    description:
      'View 21 real interior and exterior photographs of Little Earth by Kolte Patil, Kiwale, PCMC — bedrooms, living rooms, green-way boulevard, pool deck & glasshouse café.',
  },
  {
    slug: 'floor-plans',
    title: 'Masterplan & 24 Floor Plans (2, 2.5 & 3 BHK) | Little Earth Kiwale',
    description:
      'Inspect the official Masterplan and 24 architectural unit floor plans for 2 BHK, 2.5 BHK & 3 BHK flats at Kolte Patil Little Earth, Kiwale, PCMC, plus EMI calculator.',
  },
  {
    slug: 'location',
    title: 'Location & Connectivity | Kolte Patil Little Earth, Kiwale, PCMC',
    description:
      'Located at Sr. No. 19, Kiwale-Mamurdi Road, PCMC, Pune — 1 min from Mumbai-Pune Expressway, 4 mins from Symbiosis Skills University & 7 mins from MCA Stadium.',
  },
  {
    slug: 'maharera-faqs',
    title: 'MahaRERA Registration & FAQs | Little Earth by Kolte Patil, Kiwale',
    description:
      'Verify all 7 MahaRERA registration numbers (C16, B11, C10-C14, Masulkar City Phase 3) and read FAQs for Little Earth by Kolte Patil, Kiwale, PCMC.',
  },
  {
    slug: 'flats-in-kiwale-pcmc',
    title: 'Flats in Kiwale, PCMC, Pune | Kolte Patil Little Earth 2, 2.5 & 3 BHK',
    description:
      'Looking for flats in Kiwale, PCMC, Pune? Explore 2, 2.5 & 3 BHK gated township apartments at Kolte Patil Little Earth with 800+ families & 21+ amenities.',
  },
  {
    slug: 'flats-in-mamurdi-ravet-pune',
    title: 'Flats Near Mamurdi, Ravet & Punawale, Pune | Little Earth Kiwale',
    description:
      'Compare flats near Mamurdi, Ravet & Punawale in West Pune. Little Earth by Kolte Patil on Kiwale-Mamurdi Road offers 25 acres of open green township living.',
  },
  {
    slug: 'flats-near-mumbai-pune-expressway',
    title: 'Flats Near Mumbai-Pune Expressway & Hinjewadi | Little Earth Kiwale',
    description:
      'Live 1 minute from the Mumbai-Pune Expressway and 20 minutes from Hinjewadi IT Park at Kolte Patil Little Earth, Kiwale, PCMC.',
  },
  {
    slug: 'kolte-patil-projects-pune-little-earth-review',
    title: 'Kolte-Patil Projects in Pune: Little Earth Kiwale Overview & Review',
    description:
      'Explore Kolte-Patil Developers’ 25-acre Little Earth township in Kiwale, PCMC — masterplan, 800+ resident community, amenities, and MahaRERA transparency.',
  },
];

for (const route of ROUTES) {
  const url = `${base}/${route.slug}`;
  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${route.title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${route.description}" />`
    );

  const outDir = path.join(distDir, route.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
}

console.log('Generated static SEO HTML entrypoints for', ROUTES.length, 'clean routes.');
