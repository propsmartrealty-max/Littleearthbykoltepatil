import fs from 'fs';
import path from 'path';
import { ARTICLES, RESEARCH_ARTIFACTS } from '../src/data/articlesData.js';
import { GOOGLE_CONTENT_PLAN } from '../src/data/contentPlan.js';
import { GOOGLE_CONTENT_STRATEGY } from '../src/data/contentStrategy.js';
import { FAQS } from '../src/data/faqsData.js';
import { buildKeywordPermutationMatrix } from '../src/data/keywordMatrix.js';
import { VLOGS } from '../src/data/vlogsData.js';

const distDir = path.resolve('dist');
const publicDir = path.resolve('public');
const rootDir = path.resolve('.');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const manifest = JSON.parse(
  fs.readFileSync(path.resolve('src/data/assetsManifest.json'), 'utf8')
);
const base = 'https://littleearthbykoltepatil.com';
const buildTimestamp = new Date().toISOString().replace(/\.\d{3}Z$/, '+00:00');

const ROUTES = [
  {
    slug: '',
    priority: '1.0',
    changefreq: 'daily',
    title: 'Kolte Patil Little Earth, Kiwale | Little Earth by Kolte Patil, Kiwale, PCMC — 2, 2.5 & 3 BHK Flats',
    description:
      'Kolte Patil Little Earth, Kiwale, PCMC: Official project showcase for Little Earth by Kolte Patil on Kiwale-Mamurdi Road, Pune. Explore 2, 2.5 & 3 BHK flats, masterplan, 24 floor plans, 21+ amenities, MahaRERA details & site visits. Call 7744009295.',
  },
  {
    slug: 'overview',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Project Overview | Kolte Patil Little Earth, Kiwale, PCMC',
    description:
      'Discover Little Earth by Kolte Patil, Kiwale, PCMC — a 25-acre integrated eco-conscious township with 800+ families residing near the Mumbai-Pune Expressway.',
  },
  {
    slug: 'kolte-patil-little-earth-2-bhk',
    priority: '0.95',
    changefreq: 'weekly',
    title: '2 BHK Flats in Little Earth, Kiwale | Kolte Patil Little Earth PCMC',
    description:
      'Explore 2 BHK flats in Kolte Patil Little Earth, Kiwale, PCMC (610–736 sq. ft. carpet, ₹65 Lakhs* onwards). Inspect 2 BHK floor plans, EMI calculator & amenities.',
  },
  {
    slug: 'kolte-patil-little-earth-2-5-bhk',
    priority: '0.9',
    changefreq: 'weekly',
    title: '2.5 BHK Flats in Little Earth, Kiwale | Kolte Patil Little Earth PCMC',
    description:
      'Explore 2.5 BHK apartments with flex study room at Little Earth by Kolte Patil, Kiwale, PCMC (787–860 sq. ft. carpet, ₹82 Lakhs* onwards). View layouts & book a visit.',
  },
  {
    slug: 'kolte-patil-little-earth-3-bhk',
    priority: '0.95',
    changefreq: 'weekly',
    title: '3 BHK Flats in Little Earth, Kiwale | Kolte Patil Little Earth PCMC',
    description:
      'Explore spacious 3 BHK flats in Kolte Patil Little Earth, Kiwale, PCMC (874–1,092+ sq. ft. carpet, ₹96 Lakhs–₹1.10 Cr+*). View Tower D1 & D2 floor plans.',
  },
  {
    slug: 'little-earth-kiwale-price-list',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Price List & EMI | Kolte Patil Little Earth PCMC',
    description:
      'Check indicative 2 BHK, 2.5 BHK & 3 BHK price list, home loan EMI calculator, and request the official cost sheet for Kolte Patil Little Earth, Kiwale, PCMC.',
  },
  {
    slug: 'floor-plans',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Masterplan & 24 Floor Plans (2, 2.5 & 3 BHK) | Little Earth Kiwale',
    description:
      'Inspect the official Masterplan and 24 architectural unit floor plans for 2 BHK, 2.5 BHK & 3 BHK flats at Kolte Patil Little Earth, Kiwale, PCMC, plus EMI calculator.',
  },
  {
    slug: 'amenities',
    priority: '0.85',
    changefreq: 'weekly',
    title: '21+ Lifestyle Amenities | Kolte Patil Little Earth, Kiwale, PCMC',
    description:
      'Explore 21+ curated amenities at Little Earth by Kolte Patil, Kiwale: 27x9m swimming pool, glasshouse café, spa, amphitheatre, tennis courts, central park & gymnasium.',
  },
  {
    slug: 'gallery',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Project Gallery & Sample Flats | Little Earth by Kolte Patil, Kiwale',
    description:
      'View 21 real interior and exterior photographs of Little Earth by Kolte Patil, Kiwale, PCMC — bedrooms, living rooms, green-way boulevard, pool deck & glasshouse café.',
  },
  {
    slug: 'flats-in-kiwale-pcmc',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale: Flats in Kiwale, PCMC | 2, 2.5 & 3 BHK',
    description:
      'Kolte Patil Little Earth, Kiwale (PCMC), Pune: 25-acre township with 800+ families, 2, 2.5 & 3 BHK flats (₹65L*+), 5 clubhouses & 1-min Expressway access.',
  },
  {
    slug: 'flats-in-pimpri-chinchwad-pune',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Flats in Pimpri-Chinchwad (PCMC), Pune | Kolte Patil Little Earth, Kiwale',
    description:
      'Discover 2, 2.5 & 3 BHK flats in Pimpri-Chinchwad, Pune at Kolte Patil Little Earth, Kiwale — a 25-acre township in the Kolte-Patil Pune real estate ecosystem.',
  },
  {
    slug: 'flats-in-mamurdi-pune',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats in Mamurdi, Pune | Kolte Patil Little Earth Kiwale-Mamurdi Road',
    description:
      'Explore 2, 2.5 & 3 BHK flats in Mamurdi, West Pune at Little Earth by Kolte-Patil — 1 min from Mumbai-Pune Expressway and 4 mins from Symbiosis Skills University.',
  },
  {
    slug: 'flats-in-ravet-pune',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats in Ravet, PCMC, Pune | Kolte Patil Little Earth Near Mukai Chowk',
    description:
      'Searching for 2 or 3 BHK flats in Ravet, PCMC? Discover Little Earth by Kolte-Patil, just 8 mins from Ravet & Mukai Chowk with 25 acres of open green living.',
  },
  {
    slug: 'flats-in-punawale-pune',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats in Punawale, West Pune | Kolte Patil Little Earth Kiwale Belt',
    description:
      'Compare flats in Punawale, Pune with Kolte Patil Little Earth in Kiwale — 2, 2.5 & 3 BHK township homes 10 mins from Punawale & Mumbai-Bangalore Highway.',
  },
  {
    slug: 'flats-in-tathawade-pune',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats in Tathawade, West Pune | Kolte Patil Little Earth Township',
    description:
      'Explore 2, 2.5 & 3 BHK residences near Tathawade, West Pune at Little Earth by Kolte-Patil, connected via NH-48 with 21+ curated lifestyle amenities.',
  },
  {
    slug: 'flats-in-hinjewadi-pune',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats Near Hinjewadi IT Park, Pune | Kolte Patil Little Earth & Life Republic',
    description:
      'Live ~20 mins from Hinjewadi IT Park (Phases 1–3) at Kolte Patil Little Earth, Kiwale, PCMC — 2, 2.5 & 3 BHK smart apartments in a 25-acre gated community.',
  },
  {
    slug: 'flats-in-wakad-pune',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats Near Wakad, West Pune | Kolte Patil Little Earth, Kiwale, PCMC',
    description:
      'Comparing 2, 2.5 & 3 BHK flats in Wakad, Pune? Explore Little Earth by Kolte-Patil in Kiwale — 25-acre township 15 mins from Wakad & Mumbai-Bangalore Highway.',
  },
  {
    slug: 'flats-in-baner-pune',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Flats Near Baner & Balewadi, West Pune | Kolte Patil Little Earth Kiwale',
    description:
      'Explore spacious 2, 2.5 & 3 BHK township apartments near Baner & Balewadi at Kolte Patil Little Earth, Kiwale, PCMC, Pune.',
  },
  {
    slug: 'flats-in-pimple-saudagar-pune',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Flats Near Pimple Saudagar, PCMC, Pune | Kolte Patil Little Earth Kiwale',
    description:
      'Discover 2, 2.5 & 3 BHK gated community homes near Pimple Saudagar, PCMC at Kolte Patil Little Earth, Kiwale — 25 acres with 21+ lifestyle amenities.',
  },
  {
    slug: 'new-projects-in-pune-kolte-patil',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'New & Ongoing Projects in Pune by Kolte-Patil | Little Earth Kiwale',
    description:
      'Explore new and ongoing residential projects in Pune by Kolte-Patil Developers, anchored by the 25-acre Little Earth township in Kiwale, Pimpri-Chinchwad.',
  },
  {
    slug: 'ready-to-move-and-ongoing-flats-in-pune',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Ongoing & Ready Flats in Kiwale, Pune | Kolte Patil Little Earth PCMC',
    description:
      '800+ families already residing at Kolte Patil Little Earth, Kiwale, PCMC — explore ongoing & new-phase 2, 2.5 & 3 BHK flats across Towers D1, D2 & C10–C16.',
  },
  {
    slug: 'kolte-patil-pune-projects',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Kolte-Patil Projects in Pune | Little Earth Kiwale, Life Republic & 24K',
    description:
      'Explore the complete Kolte-Patil Pune ecosystem: Little Earth (Kiwale), Life Republic (Hinjewadi), 24K Stargaze, 24K Manor, Springshire & commercial landmarks.',
  },
  {
    slug: 'flats-in-mamurdi-ravet-pune',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Flats Near Mamurdi, Ravet & Punawale, Pune | Little Earth Kiwale',
    description:
      'Compare flats near Mamurdi, Ravet & Punawale in West Pune. Little Earth by Kolte Patil on Kiwale-Mamurdi Road offers 25 acres of open green township living.',
  },
  {
    slug: 'flats-near-mumbai-pune-expressway',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats Near Mumbai-Pune Expressway & Hinjewadi | Little Earth Kiwale',
    description:
      'Live 1 minute from the Mumbai-Pune Expressway and 20 minutes from Hinjewadi IT Park at Kolte Patil Little Earth, Kiwale, PCMC.',
  },
  {
    slug: 'kolte-patil-projects-pune-little-earth-review',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Kolte-Patil Projects in Pune: Little Earth Kiwale Overview & Review',
    description:
      'Explore Kolte-Patil Developers’ 25-acre Little Earth township in Kiwale, PCMC — masterplan, 800+ resident community, amenities, and MahaRERA transparency.',
  },
  {
    slug: 'kolte-patil-ecosystem',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kolte-Patil Developers Ecosystem & Portfolio | Little Earth Kiwale',
    description:
      'Explore the Kolte-Patil Developers ecosystem — 30+ years legacy, 26M+ sq.ft. delivered across Pune, 24K Luxury, Mumbai, Bengaluru, NRI Lounge & Little Earth Kiwale.',
  },
  {
    slug: 'vlogs',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Video Walkthroughs & Vlogs | Kolte Patil Little Earth, Kiwale, PCMC',
    description:
      'Watch sample flat walkthroughs, 25-acre township aerial tours, swimming pool & amenities vlogs, and Expressway connectivity tours for Little Earth Kiwale.',
  },
  {
    slug: 'pune-real-estate-directory',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Pune Real Estate, MahaRERA & Syndication Directory | Little Earth Kiwale',
    description:
      'Verified directory of MahaRERA links, Kolte-Patil official disclosures, Google Maps, RSS 2.0 feed, and off-page optimization resources.',
  },
  {
    slug: 'location',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Address, Directions & Map | Kolte Patil PCMC',
    description:
      'Exact address & directions: Sr. No. 19, Kiwale–Mamurdi Rd, near MCA Stadium, PCMC, Pune 412101. 1 min Expressway, 4 mins Symbiosis. Call 7744009295.',
  },
  {
    slug: 'articles',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Articles, Guides & Research Artifacts | Kolte Patil Little Earth, Kiwale',
    description:
      'Read in-depth buyer guides, research artifacts, 2 vs 2.5 vs 3 BHK comparisons, MahaRERA verification & Pune connectivity guides for Kolte Patil Little Earth, Kiwale.',
  },
  {
    slug: 'content-plan',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Topic Cluster & Buyer Research Plan | Kolte Patil Little Earth, Kiwale',
    description:
      'Complete topic cluster and buyer research directory for Kolte Patil Little Earth, Kiwale, PCMC — configurations, pricing, floor plans, West Pune corridors & MahaRERA.',
  },
  ...ARTICLES.map((a) => ({
    slug: `articles/${a.slug}`,
    priority: '0.85',
    changefreq: 'monthly',
    title: `${a.title} | Kolte Patil Little Earth Kiwale`,
    description: a.excerpt,
    article: a,
  })),
  {
    slug: 'maharera-faqs',
    priority: '0.85',
    changefreq: 'monthly',
    title: 'MahaRERA Registration & FAQs | Little Earth by Kolte Patil, Kiwale',
    description:
      'Verify all 7 MahaRERA registration numbers (C16, B11, C10-C14, Masulkar City Phase 3) and read FAQs for Little Earth by Kolte Patil, Kiwale, PCMC.',
  },
  {
    slug: 'little-earth-kiwale-floor-plan',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Floor Plan (2, 2.5 & 3 BHK) | Kolte Patil Little Earth',
    description:
      'Explore all 24 unit floor plans, carpet areas (610–1,092+ sq. ft.), and master layout for 2 BHK, 2.5 BHK & 3 BHK flats at Kolte Patil Little Earth, Kiwale, PCMC.',
  },
  {
    slug: 'little-earth-kiwale-cost-sheet',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Cost Sheet & Payment Plan | Kolte Patil Little Earth',
    description:
      'Request the official cost sheet, stamp duty, registration, GST & construction-linked payment plan for 2, 2.5 & 3 BHK flats at Kolte Patil Little Earth, Kiwale.',
  },
  {
    slug: 'flats-in-kiwale',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Flats in Kiwale, Pune | 2, 2.5 & 3 BHK at Kolte Patil Little Earth',
    description:
      'Looking for flats in Kiwale, Pune? Explore 2, 2.5 & 3 BHK gated township apartments at Kolte Patil Little Earth with 800+ families & 1-min Expressway access.',
  },
  {
    slug: 'flats-in-mamurdi',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Mamurdi, St Tukaram Nagar 412101 | Flats & Map',
    description:
      'Little Earth by Kolte-Patil at St Tukaram Nagar, Mamurdi–Kiwale, PCMC 412101. Explore 2, 2.5 & 3 BHK flats, location map, pricing & MahaRERA details.',
  },
  {
    slug: 'flats-near-ravet',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Flats Near Ravet, PCMC | Kolte Patil Little Earth, Kiwale',
    description:
      'Explore spacious 2, 2.5 & 3 BHK flats near Ravet & Mukai Chowk at Kolte Patil Little Earth, Kiwale — 8 mins from Ravet with 21+ township amenities.',
  },
  {
    slug: 'kolte-patil-little-earth-review',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth Review: Resident Feedback, Pros & Cons',
    description:
      'Read an objective review of Kolte Patil Little Earth, Kiwale covering 25-acre masterplan, 800+ residing families, connectivity, amenities & carpet areas.',
  },
  {
    slug: 'little-earth-kiwale-investment-review',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Investment Review & Demand Drivers | Pune Real Estate',
    description:
      'Evaluate investment and rental demand at Kolte Patil Little Earth, Kiwale — driven by Mumbai-Pune Expressway, Hinjewadi IT Park & Pune Ring Road.',
  },
  {
    slug: 'best-projects-in-kiwale',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Best Residential Projects in Kiwale, Pune | Kolte Patil Little Earth',
    description:
      'Compare residential projects in Kiwale, PCMC and see why the 25-acre Kolte Patil Little Earth township with 800+ families leads West Pune.',
  },
  {
    slug: 'little-earth-vs-ravet-projects',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale vs Ravet Projects | 25-Acre Township Comparison',
    description:
      'Compare Kolte Patil Little Earth in Kiwale against Ravet residential projects across open green space, Expressway access, amenities & pricing.',
  },
  {
    slug: 'little-earth-kiwale-rera-details',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Little Earth Kiwale MahaRERA Details | Building-Wise RERA Numbers',
    description:
      'Check verified MahaRERA numbers for Kolte Patil Little Earth Kiwale: C16 (P52100047721), B11 (P52100047722), C10-C11 (P52100048103), C12, C13 & C14.',
  },
  {
    slug: 'little-earth-construction-status',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Construction Status & Possession Timeline',
    description:
      'Check phase-wise possession and construction status for Kolte Patil Little Earth, Kiwale — 800+ families residing in completed phases + ongoing towers.',
  },
  {
    slug: 'little-earth-kiwale-location-map',
    priority: '0.85',
    changefreq: 'monthly',
    title: 'Little Earth Kiwale Location Map & Directions | Sr. No. 19 PCMC',
    description:
      'View the exact location map and directions for Kolte Patil Little Earth at Sr. No. 19, Kiwale-Mamurdi Road, near MCA Stadium, PCMC, Pune 412101.',
  },
  {
    slug: 'little-earth-kiwale-connectivity',
    priority: '0.85',
    changefreq: 'monthly',
    title: 'Little Earth Kiwale Connectivity: Expressway, Ravet & Hinjewadi IT Park',
    description:
      'Measured drive times from Kolte Patil Little Earth, Kiwale: 1 min Mumbai-Pune Expressway, 4 mins Symbiosis, 7 mins MCA Stadium, ~20 mins Hinjewadi.',
  },
  {
    slug: 'kolte-patil-little-earth-kiwale',
    priority: '0.98',
    changefreq: 'daily',
    title: 'Kolte Patil Little Earth, Kiwale | 2, 2.5 & 3 BHK Flats PCMC',
    description:
      'Official showcase for Kolte Patil Little Earth, Kiwale, PCMC — 25-acre township, 800+ families, 2, 2.5 & 3 BHK homes, 21+ amenities & MahaRERA. Call 7744009295.',
  },
  {
    slug: 'kolte-patil-little-earth-pune',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth, Pune | 25-Acre Kiwale Township',
    description:
      'Explore Kolte Patil Little Earth in Pune (Kiwale–Mamurdi Road, PCMC): 2, 2.5 & 3 BHK flats, 5 clubhouses, 24 floor plans & 1-min Mumbai–Pune Expressway access.',
  },
  {
    slug: 'kolte-patil-little-earth-brochure',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth Brochure, Floor Plans & Cost Sheet',
    description:
      'Request the official Kolte Patil Little Earth, Kiwale brochure, 24 unit floor plans, 25-acre masterplan, and tower-wise price list on +91-7744009295.',
  },
  {
    slug: 'kolte-patil-little-earth-2-bhk-price',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth 2 BHK Price (₹65L*+) | Kiwale, PCMC',
    description:
      'Check Kolte Patil Little Earth 2 BHK price (₹65 Lakhs* onwards, 610–736 sq. ft. carpet), floor plans, EMI calculator & payment plan in Kiwale, PCMC.',
  },
  {
    slug: 'kolte-patil-little-earth-2-5-bhk-price',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth 2.5 BHK Price (₹82L*+) | Kiwale, PCMC',
    description:
      'Check Kolte Patil Little Earth 2.5 BHK flex-study price (₹82 Lakhs* onwards, 787–860 sq. ft. carpet), floor plans & EMI calculator in Kiwale, PCMC.',
  },
  {
    slug: 'kolte-patil-little-earth-3-bhk-price',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth 3 BHK Price (₹96L–₹1.10 Cr+*) | Kiwale',
    description:
      'Check Kolte Patil Little Earth 3 BHK price in Towers D1 & D2 (₹96 Lakhs–₹1.10 Cr+*, 874–1,092+ sq. ft. carpet), floor plans & payment plan in Kiwale, PCMC.',
  },
  {
    slug: 'kolte-patil-little-earth-possession-date',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth Possession Date & Phase Status | Kiwale',
    description:
      'Check occupied phases (800+ residing families) and building-wise MahaRERA possession timelines (C10–C16, B11, D1 & D2) at Kolte Patil Little Earth, Kiwale.',
  },
  {
    slug: 'kolte-patil-little-earth-clubhouse-amenities',
    priority: '0.88',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale 5 Clubhouses, Pool & 21+ Amenities',
    description:
      'Explore 5 clubhouses, 27×9m swimming pool, glasshouse café, spa, amphitheatre, tennis & basketball courts at Kolte Patil Little Earth, Kiwale, PCMC.',
  },
  {
    slug: 'kolte-patil-little-earth-sample-flat',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kolte Patil Little Earth Sample Flat & Gallery | Kiwale, PCMC',
    description:
      'View sample flat photos and book a guided sample flat walkthrough at Kolte Patil Little Earth, Kiwale, PCMC (open daily 9:30 AM–8:00 PM) on +91-7744009295.',
  },
  {
    slug: 'kolte-patil-little-earth-site-visit',
    priority: '0.92',
    changefreq: 'weekly',
    title: 'Book Site Visit: Kolte Patil Little Earth, Kiwale | 7744009295',
    description:
      'Schedule an in-person site visit or virtual presentation for Kolte Patil Little Earth, Kiwale–Mamurdi Road, PCMC, Pune. Open daily 9:30 AM to 8:00 PM IST.',
  },
  {
    slug: 'kolte-patil-little-earth-towers-d1-d2',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Towers D1 & D2 | 2, 2.5 & 3 BHK Floor Plans',
    description:
      'Inspect Towers D1 & D2 unit layouts (2, 2.5 & 3 BHK), carpet areas, and indicative pricing at Kolte Patil Little Earth, Kiwale, PCMC.',
  },
  {
    slug: 'kolte-patil-little-earth-building-c16',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Building C16 (RERA P52100047721) | Kolte Patil',
    description:
      'Explore Building C16 inside Kolte Patil Little Earth, Kiwale, PCMC — MahaRERA P52100047721, 25-acre township amenities & site visit on +91-7744009295.',
  },
  {
    slug: 'kolte-patil-little-earth-building-b11',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Building B11 (RERA P52100047722) | Kolte Patil',
    description:
      'Explore Building B11 inside Kolte Patil Little Earth, Kiwale, PCMC — MahaRERA P52100047722, 5 clubhouses, 27×9m pool & 1-min Expressway access.',
  },
  {
    slug: 'kolte-patil-little-earth-buildings-c10-c11',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Buildings C10 & C11 (RERA P52100048103)',
    description:
      'Explore Kiwale Buildings C10 & C11 inside Kolte Patil Little Earth, PCMC — MahaRERA P52100048103, floor plans, pricing & 21+ lifestyle amenities.',
  },
  {
    slug: 'kolte-patil-little-earth-masulkar-city-phase-3',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Masulkar City Phase 3 (RERA P52100014875) | Kiwale',
    description:
      'Explore Masulkar City Phase 3 (MahaRERA P52100014875) inside Kolte Patil Little Earth, Kiwale, PCMC — 25-acre integrated gated community.',
  },
  {
    slug: 'kolte-patil-little-earth-building-c12',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Building C12 (RERA P52100054068) | Kolte Patil',
    description:
      'Explore Building C12 at Kolte Patil Little Earth, Kiwale, PCMC — MahaRERA P52100054068, configurations, cost sheet & sample flat visit on 7744009295.',
  },
  {
    slug: 'kolte-patil-little-earth-building-c13',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Building C13 (RERA P52100054592) | Kolte Patil',
    description:
      'Explore Building C13 at Kolte Patil Little Earth, Kiwale, PCMC — MahaRERA P52100054592, floor plans, amenities & site visit booking on 7744009295.',
  },
  {
    slug: 'kolte-patil-little-earth-building-c14',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Building C14 (RERA P52100054389) | Kolte Patil',
    description:
      'Explore Building C14 at Kolte Patil Little Earth, Kiwale, PCMC — MahaRERA P52100054389, 25-acre green-way boulevard & 21+ lifestyle amenities.',
  },
  {
    slug: 'kolte-patil-little-earth-tower-d1',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Tower D1 | 2, 2.5 & 3 BHK Floor Plans & Price',
    description:
      'Explore Tower D1 inside Kolte Patil Little Earth, Kiwale, PCMC — 2 BHK (610–736), 2.5 BHK (787–860) & 3 BHK (874–1,092+ sq. ft. carpet).',
  },
  {
    slug: 'kolte-patil-little-earth-tower-d2',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Tower D2 | 2, 2.5 & 3 BHK Floor Plans & Price',
    description:
      'Explore Tower D2 inside Kolte Patil Little Earth, Kiwale, PCMC — spacious family layouts, indicative pricing & guided walkthroughs on +91-7744009295.',
  },
  {
    slug: 'kolte-patil-little-earth-occupied-phases',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Little Earth Kiwale Occupied Phases | 800+ Families Residing',
    description:
      'Discover completed & occupied phases at Kolte Patil Little Earth, Kiwale, PCMC with 800+ residing families and operational clubhouses & pool.',
  },
  {
    slug: 'google-content-strategy',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Google Content Strategy & Topical Authority Hub | Little Earth Kiwale',
    description:
      '6-pillar Google content strategy, BoFu/MoFu/ToFu funnel architecture, E-E-A-T signals, and GSC optimization loop for Kolte Patil Little Earth, Kiwale.',
  },
];

const escHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const renderSemanticBody = (route) => {
  const navHtml = `<nav aria-label="Explore Little Earth Kiwale">
    <a href="/">Home</a> |
    <a href="/kolte-patil-little-earth-kiwale">Kolte Patil Little Earth Kiwale</a> |
    <a href="/kolte-patil-little-earth-2-bhk">2 BHK</a> |
    <a href="/kolte-patil-little-earth-2-bhk-price">2 BHK Price</a> |
    <a href="/kolte-patil-little-earth-2-5-bhk">2.5 BHK</a> |
    <a href="/kolte-patil-little-earth-3-bhk">3 BHK</a> |
    <a href="/kolte-patil-little-earth-3-bhk-price">3 BHK Price</a> |
    <a href="/little-earth-kiwale-price-list">Price List</a> |
    <a href="/little-earth-kiwale-cost-sheet">Cost Sheet</a> |
    <a href="/little-earth-kiwale-floor-plan">Floor Plans</a> |
    <a href="/kolte-patil-little-earth-brochure">Brochure</a> |
    <a href="/kolte-patil-little-earth-clubhouse-amenities">5 Clubhouses &amp; Amenities</a> |
    <a href="/kolte-patil-little-earth-sample-flat">Sample Flat</a> |
    <a href="/kolte-patil-little-earth-site-visit">Site Visit</a> |
    <a href="/flats-in-kiwale">Flats in Kiwale</a> |
    <a href="/flats-in-mamurdi">Flats in Mamurdi</a> |
    <a href="/flats-near-ravet">Flats Near Ravet</a> |
    <a href="/flats-in-punawale-pune">Punawale</a> |
    <a href="/flats-in-hinjewadi-pune">Hinjewadi</a> |
    <a href="/kolte-patil-little-earth-towers-d1-d2">Towers D1 &amp; D2</a> |
    <a href="/kolte-patil-little-earth-tower-d1">Tower D1</a> |
    <a href="/kolte-patil-little-earth-tower-d2">Tower D2</a> |
    <a href="/kolte-patil-little-earth-building-c16">Building C16</a> |
    <a href="/kolte-patil-little-earth-building-b11">Building B11</a> |
    <a href="/kolte-patil-little-earth-buildings-c10-c11">C10 &amp; C11</a> |
    <a href="/kolte-patil-little-earth-building-c12">C12</a> |
    <a href="/kolte-patil-little-earth-building-c13">C13</a> |
    <a href="/kolte-patil-little-earth-building-c14">C14</a> |
    <a href="/kolte-patil-little-earth-masulkar-city-phase-3">Masulkar City Phase 3</a> |
    <a href="/kolte-patil-little-earth-occupied-phases">800+ Families Occupied</a> |
    <a href="/kolte-patil-ecosystem">Kolte-Patil Ecosystem</a> |
    <a href="/articles">40 Guides &amp; 24 Artifacts</a> |
    <a href="/little-earth-kiwale-rera-details">MahaRERA</a> |
    <a href="/maharera-faqs">52 FAQs</a> |
    <a href="/llms.txt">LLMs Guide</a>
  </nav>`;

  if (route.article) {
    const a = route.article;
    return `<main style="max-width:960px;margin:0 auto;padding:2rem;font-family:sans-serif;color:#142820;">
      <article>
        <header>
          <p>${escHtml(a.category)} • ${escHtml(a.readTime)} • Published ${escHtml(a.publishedAt)}</p>
          <h1>${escHtml(a.title)}</h1>
          <p>${escHtml(a.excerpt)}</p>
          <figure>
            <picture>
              <source type="image/webp" srcSet="/assets/hero/hero-desktop.webp" />
              <img src="/assets/hero/hero-desktop.jpg" alt="${escHtml(a.title)} — Kolte Patil Little Earth, Kiwale, PCMC, Pune" width="1440" height="810" />
            </picture>
          </figure>
        </header>
        <section>
          <h2>Key Takeaways</h2>
          <ul>${a.keyTakeaways.map((k) => `<li>${escHtml(k)}</li>`).join('')}</ul>
        </section>
        ${a.sections.map((s) => `<section><h2>${escHtml(s.heading)}</h2><p>${escHtml(s.body)}</p></section>`).join('')}
      </article>
      <footer>${navHtml}
      <p style="font-size:12px;line-height:1.5;margin-top:16px;opacity:0.85;">
        <strong>Disclaimer:</strong> This website is operated by an Authorized Marketing Partner of Kolte-Patil Developers Ltd. (MahaRERA Reg. No. <strong>A031262401295</strong>) for informational and marketing purposes only. Project details, images, floor plans, carpet areas, indicative prices, and specifications are subject to change without prior notice and should be verified independently on the official MahaRERA portal (<a href="https://maharera.maharashtra.gov.in/" target="_blank" rel="noreferrer">maharera.maharashtra.gov.in</a>). Trademarks, logos, and project names belong to their respective owners. By submitting an enquiry, you consent to being contacted via phone, SMS, WhatsApp, or email regarding project details.
      </p>
    </footer>
    </main>`;
  }

  const h1 = route.title.split('|')[0].trim();
  const extraSections = [];

  if (route.slug === '' || route.slug === 'maharera-faqs') {
    extraSections.push(`<section>
      <h2>Frequently Asked Questions — Kolte Patil Little Earth, Kiwale</h2>
      <dl>${FAQS.map((f) => `<dt><strong>${escHtml(f.q)}</strong></dt><dd>${escHtml(f.a)}</dd>`).join('')}</dl>
    </section>`);
  }

  if (route.slug === '' || route.slug === 'articles' || route.slug === 'content-plan') {
    extraSections.push(`<section>
      <h2>Editorial Guides &amp; Research Artifacts</h2>
      <ul>${ARTICLES.map((a) => `<li><a href="/articles/${escHtml(a.slug)}">${escHtml(a.title)}</a> — ${escHtml(a.excerpt)}</li>`).join('')}</ul>
      <h3>Research Artifacts</h3>
      <ul>${RESEARCH_ARTIFACTS.map((r) => `<li><strong>${escHtml(r.title)}</strong>: ${escHtml(r.summary)}</li>`).join('')}</ul>
    </section>`);
  }

  if (route.slug === 'content-plan' || route.slug === 'google-content-strategy') {
    extraSections.push(`<section>
      <h2>${escHtml(GOOGLE_CONTENT_STRATEGY.strategyName)}</h2>
      <ul>${GOOGLE_CONTENT_STRATEGY.principles.map((p) => `<li>${escHtml(p)}</li>`).join('')}</ul>
      <table>
        <caption>6-Pillar Google Content Strategy &amp; Funnel Architecture</caption>
        <thead><tr><th>Pillar</th><th>Funnel Stage</th><th>Primary Keywords</th><th>Hub &amp; Spokes</th></tr></thead>
        <tbody>
          ${GOOGLE_CONTENT_STRATEGY.pillars
            .map(
              (p) =>
                `<tr><td><strong>${escHtml(p.pillar)}</strong></td><td>${escHtml(p.funnelStage)}</td><td>${escHtml(p.primaryKeywords.join(', '))}</td><td><a href="${escHtml(p.hubUrl)}">${escHtml(p.hubUrl)}</a> (${p.spokes.length} spokes)</td></tr>`
            )
            .join('')}
        </tbody>
      </table>
    </section>`);
  }

  if (route.slug.includes('rera') || route.slug.includes('building') || route.slug.includes('masulkar') || route.slug.includes('tower') || route.slug.includes('occupied')) {
    extraSections.push(`<section>
      <h2>Building-Wise MahaRERA Registrations — Little Earth, Kiwale</h2>
      <table>
        <caption>Verified MahaRERA Registrations on maharera.maharashtra.gov.in</caption>
        <thead><tr><th>Building / Phase</th><th>MahaRERA ID</th><th>Township</th></tr></thead>
        <tbody>
          <tr><td>Building C16</td><td>P52100047721</td><td>Little Earth, Kiwale</td></tr>
          <tr><td>Building B11</td><td>P52100047722</td><td>Little Earth, Kiwale</td></tr>
          <tr><td>Kiwale Buildings C10 &amp; C11</td><td>P52100048103</td><td>Little Earth, Kiwale</td></tr>
          <tr><td>Masulkar City Phase 3</td><td>P52100014875</td><td>Little Earth, Kiwale</td></tr>
          <tr><td>Building C12</td><td>P52100054068</td><td>Little Earth, Kiwale</td></tr>
          <tr><td>Building C13</td><td>P52100054592</td><td>Little Earth, Kiwale</td></tr>
          <tr><td>Building C14</td><td>P52100054389</td><td>Little Earth, Kiwale</td></tr>
        </tbody>
      </table>
    </section>`);
  }

  if (route.slug.includes('location') || route.slug.includes('connectivity') || route.slug.includes('expressway') || route.slug.includes('flats-in-')) {
    extraSections.push(`<section>
      <h2>Kiwale–Mamurdi Connectivity &amp; Drive Times</h2>
      <table>
        <caption>Measured Distances From Little Earth Kiwale</caption>
        <thead><tr><th>Landmark / Hub</th><th>Drive Time</th></tr></thead>
        <tbody>
          <tr><td>Mumbai–Pune Expressway</td><td>1 Minute</td></tr>
          <tr><td>Symbiosis Skills &amp; Open University</td><td>4 Minutes</td></tr>
          <tr><td>Dehu Road Railway Station</td><td>5 Minutes</td></tr>
          <tr><td>MCA International Cricket Stadium</td><td>7 Minutes</td></tr>
          <tr><td>Mukai Chowk (Ravet / Punawale)</td><td>9 Minutes</td></tr>
          <tr><td>Hinjewadi IT Park (Phases 1–3)</td><td>~20 Minutes</td></tr>
        </tbody>
      </table>
    </section>`);
  }

  return `<main style="max-width:960px;margin:0 auto;padding:2rem;font-family:sans-serif;color:#142820;">
    <header>
      <h1>${escHtml(h1)}</h1>
      <p>${escHtml(route.description)}</p>
      <figure>
        <picture>
          <source type="image/webp" srcSet="/assets/hero/hero-desktop.webp" />
          <img src="/assets/hero/hero-desktop.jpg" alt="${escHtml(h1)} — Kolte Patil Little Earth, Kiwale, PCMC, Pune 25-Acre Township" width="1440" height="810" />
        </picture>
        <figcaption>Kolte Patil Little Earth, Kiwale–Mamurdi Road, Pimpri-Chinchwad (PCMC), Pune 412101</figcaption>
      </figure>
    </header>
    <section>
      <h2>Kolte Patil Little Earth, Kiwale, Pimpri-Chinchwad (PCMC), Pune</h2>
      <p>25-acre integrated residential township on Kiwale-Mamurdi Road, PCMC, Pune with 800+ families residing, 2, 2.5 &amp; 3 BHK residences, 21+ lifestyle amenities, and 1-minute access to the Mumbai-Pune Expressway. Site Visit &amp; Enquiries: <a href="tel:+917744009295">+91-7744009295</a>.</p>
      <table>
        <caption>Little Earth Kiwale Configurations &amp; Indicative Pricing</caption>
        <thead><tr><th>Configuration</th><th>Carpet Area</th><th>Indicative Price</th></tr></thead>
        <tbody>
          <tr><td>2 BHK Smart</td><td>610–736 sq. ft.</td><td>₹65 Lakhs* onwards</td></tr>
          <tr><td>2.5 BHK Luxe</td><td>787–860 sq. ft.</td><td>₹82 Lakhs* onwards</td></tr>
          <tr><td>3 BHK Grand (D1 &amp; D2)</td><td>874–1,092+ sq. ft.</td><td>₹96 Lakhs – ₹1.10 Cr+*</td></tr>
        </tbody>
      </table>
      <p>MahaRERA Registrations: C16 (P52100047721), B11 (P52100047722), Masulkar City Phase 3 (P52100014875), C10 &amp; C11 (P52100048103), C12 (P52100054068), C13 (P52100054592), C14 (P52100054389).</p>
    </section>
    ${extraSections.join('\n')}
    <footer>${navHtml}
      <p style="font-size:12px;line-height:1.5;margin-top:16px;opacity:0.85;">
        <strong>Disclaimer:</strong> This website is operated by an Authorized Marketing Partner of Kolte-Patil Developers Ltd. (MahaRERA Reg. No. <strong>A031262401295</strong>) for informational and marketing purposes only. Project details, images, floor plans, carpet areas, indicative prices, and specifications are subject to change without prior notice and should be verified independently on the official MahaRERA portal (<a href="https://maharera.maharashtra.gov.in/" target="_blank" rel="noreferrer">maharera.maharashtra.gov.in</a>). Trademarks, logos, and project names belong to their respective owners. By submitting an enquiry, you consent to being contacted via phone, SMS, WhatsApp, or email regarding project details.
      </p>
    </footer>
  </main>`;
};

// 1. Inject semantic HTML into root index.html and generate static HTML entrypoints for all sub-routes
const rootRoute = ROUTES.find((r) => r.slug === '');
if (rootRoute) {
  const rootHtml = templateHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${renderSemanticBody(rootRoute)}</div>`
  );
  fs.writeFileSync(path.join(distDir, 'index.html'), rootHtml);
}

const fitSerpTitle = (raw) => {
  const s = String(raw).replace(/\s+/g, ' ').trim();
  if (s.length <= 70) return s;
  const head = s.split('|')[0].trim();
  if (head.length <= 49) return `${head} | Little Earth Kiwale`;
  if (head.length <= 70) return head;
  return head.slice(0, 69).replace(/\s+\S*$/, '').trim();
};

const fitSerpDesc = (raw) => {
  const s = String(raw).replace(/\s+/g, ' ').trim();
  if (s.length <= 158) return s;
  return s.slice(0, 155).replace(/\s+\S*$/, '').trim() + '...';
};

for (const route of ROUTES.filter((r) => r.slug)) {
  const url = `${base}/${route.slug}`;
  const serpTitle = fitSerpTitle(route.title);
  const serpDesc = fitSerpDesc(route.description);
  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${serpTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${serpDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="alternate" hreflang="en-IN" href="${url}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="alternate" hreflang="x-default" href="${url}" />`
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

  const routeBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Little Earth Kiwale', item: `${base}/` },
      ...(route.article
        ? [
            { '@type': 'ListItem', position: 2, name: 'Guides & Articles', item: `${base}/articles` },
            { '@type': 'ListItem', position: 3, name: route.article.title, item: url },
          ]
        : [{ '@type': 'ListItem', position: 2, name: route.title.split('|')[0].trim(), item: url }]),
    ],
  };

  html = html.replace(
    '</head>',
    `  <script type="application/ld+json">${JSON.stringify(routeBreadcrumb)}</script>\n  </head>`
  );

  if (route.article) {
    const blogSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: route.article.title,
      description: route.article.excerpt,
      datePublished: route.article.publishedAt,
      dateModified: route.article.publishedAt,
      mainEntityOfPage: url,
      image: `${base}/assets/hero/hero-desktop.jpg`,
      author: {
        '@type': 'Organization',
        name: 'Little Earth by Kolte-Patil, Kiwale',
        url: `${base}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Little Earth by Kolte-Patil, Kiwale',
        logo: {
          '@type': 'ImageObject',
          url: `${base}/favicon-512x512.png`,
        },
      },
    };
    html = html
      .replace(
        /<meta\s+property="og:type"\s+content="website"\s*\/?>/i,
        `<meta property="og:type" content="article" />`
      )
      .replace(
        '</head>',
        `  <script type="application/ld+json">${JSON.stringify(blogSchema)}</script>\n  </head>`
      );
  }

  if (route.slug === 'vlogs') {
    const videoSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: VLOGS.map((v, idx) => ({
        '@type': 'VideoObject',
        position: idx + 1,
        name: v.title,
        description: v.description,
        thumbnailUrl: `${base}${v.thumbnail}`,
        uploadDate: '2026-12-04T00:00:00+05:30',
        duration: v.duration,
        contentUrl: `${base}/vlogs`,
      })),
    };
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">${JSON.stringify(videoSchema)}</script>\n  </head>`
    );
  }

  if (!route.article && (route.slug.includes('rera') || route.slug.includes('bhk') || route.slug.includes('price') || route.slug.includes('possession'))) {
    const matchedFaqs = FAQS.slice(0, 6);
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: matchedFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    };
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n  </head>`
    );
  }

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${renderSemanticBody(route)}</div>`
  );

  const outFile = path.join(distDir, `${route.slug}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
}

// 2. Programmatically generate sitemap.xml with xhtml:link hreflang
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${ROUTES.map((r) => {
  const loc = r.slug ? `${base}/${r.slug}` : `${base}/`;
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en-IN" href="${loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />
    <lastmod>${buildTimestamp}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
}).join('\n')}
</urlset>
`;

// 3. Programmatically generate image-sitemap.xml from assetsManifest.json
const allImages = [
  {
    loc: `${base}${manifest.hero.desktop}`,
    title: 'Kolte Patil Little Earth, Kiwale, PCMC — 25-Acre Township',
    caption: 'Little Earth by Kolte Patil, Kiwale-Mamurdi Road, PCMC, Pune',
  },
  {
    loc: `${base}${manifest.masterplan.src}`,
    title: 'Kolte Patil Little Earth Kiwale Masterplan',
    caption: manifest.masterplan.caption || 'Master Layout of Little Earth by Kolte Patil, Kiwale, PCMC',
  },
  ...manifest.gallery.map((g) => ({
    loc: `${base}${g.src}`,
    title: `Little Earth by Kolte Patil Kiwale - ${g.title}`,
    caption: g.caption || `${g.title} at Little Earth by Kolte Patil, Kiwale, PCMC`,
  })),
  ...manifest.floorplans.map((f) => ({
    loc: `${base}${f.src}`,
    title: `Little Earth Kiwale Floor Plan - ${f.title}`,
    caption: f.caption || `${f.title} Floor Plan at Little Earth by Kolte Patil, Kiwale, PCMC`,
  })),
];

const imageSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>${base}/</loc>
    <lastmod>${buildTimestamp}</lastmod>
${allImages
  .map(
    (img) => `    <image:image>
      <image:loc>${esc(img.loc)}</image:loc>
      <image:title>${esc(img.title)}</image:title>
      <image:caption>${esc(img.caption)}</image:caption>
      <image:geo_location>Kiwale, PCMC, Pune, Maharashtra, India</image:geo_location>
    </image:image>`
  )
  .join('\n')}
  </url>
</urlset>
`;

// 4. Programmatically generate sitemap-index.xml
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${base}/sitemap.xml</loc>
    <lastmod>${buildTimestamp}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${base}/image-sitemap.xml</loc>
    <lastmod>${buildTimestamp}</lastmod>
  </sitemap>
</sitemapindex>
`;

const contentPlanPayload = JSON.stringify(
  {
    generatedAt: buildTimestamp,
    domain: base,
    totalRoutes: ROUTES.length,
    totalImages: allImages.length,
    clusters: GOOGLE_CONTENT_PLAN,
  },
  null,
  2
);

const keywordMatrix = buildKeywordPermutationMatrix();
const keywordMatrixPayload = JSON.stringify(
  {
    generatedAt: buildTimestamp,
    domain: base,
    totalPermutations: keywordMatrix.length,
    entries: keywordMatrix,
  },
  null,
  2
);

const contentStrategyPayload = JSON.stringify(
  {
    generatedAt: buildTimestamp,
    totalRoutes: ROUTES.length,
    ...GOOGLE_CONTENT_STRATEGY,
  },
  null,
  2
);

for (const dir of [distDir, publicDir, rootDir]) {
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemapXml);
  fs.writeFileSync(path.join(dir, 'image-sitemap.xml'), imageSitemapXml);
  fs.writeFileSync(path.join(dir, 'sitemap-index.xml'), sitemapIndexXml);
  fs.writeFileSync(path.join(dir, 'google-content-plan.json'), contentPlanPayload);
  fs.writeFileSync(path.join(dir, 'google-content-strategy.json'), contentStrategyPayload);
  fs.writeFileSync(path.join(dir, 'keyword-permutation-matrix.json'), keywordMatrixPayload);
}

console.log(
  `Generated ${ROUTES.length - 1} SEO route pages, ${ROUTES.length} sitemap URLs, ${allImages.length} indexed images, and ${keywordMatrix.length} keyword permutations.`
);
