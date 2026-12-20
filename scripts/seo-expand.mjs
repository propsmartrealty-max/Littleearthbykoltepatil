import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { ARTICLES, RESEARCH_ARTIFACTS } from '../src/data/articlesData.js';
import { VLOGS, PUNE_DIRECTORY_ENTRIES } from '../src/data/vlogsData.js';
import { WEST_PUNE_MICRO_MARKETS, KOLTE_PATIL_PORTFOLIO } from '../src/data/ecosystemData.js';
import { GOOGLE_CONTENT_PLAN } from '../src/data/contentPlan.js';

const base = 'https://littleearthbykoltepatil.com';

// 1. Run full build (Vite + 41 SEO Routes + Sitemaps + RSS + Off-Page Plan)
console.log('Step 1: Running production build + programmatic route/sitemap/offpage generators...');
execSync('npm run build', { stdio: 'inherit' });

// 2. Generate unified seo-master-manifest.json
const sitemapXml = fs.readFileSync(path.resolve('public/sitemap.xml'), 'utf8');
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const offpagePlan = JSON.parse(
  fs.readFileSync(path.resolve('public/offpage-optimization-plan.json'), 'utf8')
);

const masterManifest = {
  generatedAt: new Date().toISOString(),
  domain: base,
  totals: {
    canonicalUrls: urls.length,
    articles: ARTICLES.length,
    researchArtifacts: RESEARCH_ARTIFACTS.length,
    vlogs: VLOGS.length,
    directoryCitations: PUNE_DIRECTORY_ENTRIES.length,
    westPuneMicroMarkets: WEST_PUNE_MICRO_MARKETS.length,
    koltePatilPortfolioProjects: KOLTE_PATIL_PORTFOLIO.length,
  },
  canonicalUrls: urls,
  westPuneMicroMarkets: WEST_PUNE_MICRO_MARKETS.map((m) => ({
    ...m,
    url: `${base}${m.path}`,
  })),
  articles: ARTICLES.map((a) => ({
    title: a.title,
    category: a.category,
    url: `${base}/articles/${a.slug}`,
  })),
  vlogs: VLOGS.map((v) => ({
    title: v.title,
    category: v.category,
    url: `${base}/vlogs`,
    targetUrl: `${base}${v.targetPath}`,
  })),
  directoryCitations: PUNE_DIRECTORY_ENTRIES,
  offPageKeywordClusters: GOOGLE_CONTENT_PLAN,
  offpagePlan,
  geminiAiSearchBriefsEndpoint: `${base}/gemini-ai-search-briefs.json`,
};

const json = JSON.stringify(masterManifest, null, 2);
for (const dir of ['dist', 'public', '.']) {
  fs.writeFileSync(path.resolve(dir, 'seo-master-manifest.json'), json);
}
console.log(
  `Step 2: Generated seo-master-manifest.json (${urls.length} URLs, ${ARTICLES.length} articles, ${VLOGS.length} vlogs).`
);

// 3. Refresh Gemini AI Search Briefs when GEMINI_API_KEY is configured
if (process.env.GEMINI_API_KEY) {
  console.log('Step 3: Refreshing Gemini AI Search Briefs via gemini-3.5-flash-lite...');
  execSync('npm run seo:gemini', { stdio: 'inherit' });
}

// 4. Propagate across Google (GSC + Indexing API) & IndexNow
console.log('Step 4: Propagating across Google Search Console, Google Indexing API & IndexNow...');
execSync('npm run seo:ops', { stdio: 'inherit' });
