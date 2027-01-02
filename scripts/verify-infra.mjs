import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const jsonFiles = [
  'dist/.well-known/ai-catalog.json',
  'dist/.well-known/ard.json',
  'dist/.well-known/mcp.json',
  'dist/.well-known/nlweb.json',
  'dist/.well-known/agent-card.json',
  'dist/.well-known/ai-plugin.json',
  'dist/.well-known/openapi.json',
  'dist/feed.json',
  'dist/seo-master-manifest.json',
  'dist/keyword-permutation-matrix.json',
  'dist/google-content-plan.json',
  'dist/google-content-strategy.json',
  'dist/offpage-optimization-plan.json',
  'dist/gemini-ai-search-briefs.json',
];

for (const file of jsonFiles) {
  JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
}

const sitemap = fs.readFileSync(path.resolve('dist/sitemap.xml'), 'utf8');
const urlCount = (sitemap.match(/<loc>/g) || []).length;

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'assets' && entry.name !== '.well-known') {
      walk(full);
    } else if (
      entry.name.endsWith('.html') &&
      entry.name !== '404.html' &&
      !/^google[a-f0-9]{16}\.html$/i.test(entry.name)
    ) {
      htmlFiles.push(full);
    }
  }
}
walk(path.resolve('dist'));

let longTitles = 0;
let missingAlt = 0;
const seenTitles = new Map();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1]?.trim() || '';
  if (title.length > 72) longTitles++;
  if (title) seenTitles.set(title, (seenTitles.get(title) || 0) + 1);
  if (!/<img[^>]+alt="[^"]+"/i.test(html)) missingAlt++;
}
const dupTitles = [...seenTitles.entries()].filter(([, c]) => c > 1);

for (const fnFile of ['functions/_middleware.js', 'functions/api/ai-search.js', 'functions/api/seo-boost.js', 'functions/api/health.js', 'functions/api/enquire.js']) {
  execSync(`node --check ${fnFile}`, { stdio: 'inherit' });
}

const securityTxt = path.resolve('dist/.well-known/security.txt');
if (!fs.existsSync(securityTxt)) {
  console.error('Missing dist/.well-known/security.txt');
  process.exit(1);
}

const mcp = JSON.parse(fs.readFileSync(path.resolve('dist/.well-known/mcp.json'), 'utf8'));
const mcpManifestEntry = (mcp.resources || []).find((r) => r.uri?.endsWith('/seo-master-manifest.json'));
if (mcpManifestEntry && !mcpManifestEntry.name.includes(`(${urlCount} URLs)`)) {
  console.error(`Stale URL count in mcp.json: "${mcpManifestEntry.name}" (expected ${urlCount} URLs)`);
  process.exit(1);
}

const aiPlugin = JSON.parse(fs.readFileSync(path.resolve('dist/.well-known/ai-plugin.json'), 'utf8'));
if (aiPlugin?.api?.type !== 'openapi' || !aiPlugin?.api?.url?.endsWith('/.well-known/openapi.json')) {
  console.error('Invalid dist/.well-known/ai-plugin.json: missing api.type="openapi" or api.url');
  process.exit(1);
}

const homeHtml = fs.readFileSync(path.resolve('dist/index.html'), 'utf8');
for (const token of ['P52100078759', 'A031262401295', 'get_little_earth_seo_boost']) {
  if (!homeHtml.includes(token)) {
    console.error(`dist/index.html missing expected WebMCP/disclosure token: ${token}`);
    process.exit(1);
  }
}

const agentCardRaw = fs.readFileSync(path.resolve('dist/.well-known/agent-card.json'), 'utf8');
for (const token of ['P52100078759', 'A031262401295', 'little-earth-grounded-ai-search']) {
  if (!agentCardRaw.includes(token)) {
    console.error(`dist/.well-known/agent-card.json missing expected token: ${token}`);
    process.exit(1);
  }
}

// Strict RFC 9309 robots.txt directive validation (prevents Lighthouse/Googlebot errors)
const robotsLines = fs.readFileSync(path.resolve('dist/robots.txt'), 'utf8').split(/\r?\n/);
const validRobotsDirectives = new Set(['user-agent', 'allow', 'disallow', 'sitemap']);
for (const [idx, raw] of robotsLines.entries()) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const colon = line.indexOf(':');
  const directive = colon > 0 ? line.slice(0, colon).trim().toLowerCase() : '';
  if (!validRobotsDirectives.has(directive)) {
    console.error(`Invalid robots.txt directive at line ${idx + 1}: "${line}"`);
    process.exit(1);
  }
}

// Verify sitemap-index references both sitemap.xml and image-sitemap.xml
const sitemapIndex = fs.readFileSync(path.resolve('dist/sitemap-index.xml'), 'utf8');
if (!sitemapIndex.includes('/sitemap.xml') || !sitemapIndex.includes('/image-sitemap.xml')) {
  console.error('dist/sitemap-index.xml missing sitemap.xml or image-sitemap.xml');
  process.exit(1);
}

// Verify zero trailing slashes on non-root sitemap <loc> entries
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const badLocs = locs.filter((u) => u !== 'https://littleearthbykoltepatil.com/' && u.endsWith('/'));
if (badLocs.length > 0) {
  console.error('Trailing-slash canonical URLs found in sitemap.xml:', badLocs.slice(0, 5));
  process.exit(1);
}

if (longTitles > 0 || dupTitles.length > 0 || missingAlt > 0 || htmlFiles.length !== urlCount) {
  console.error({ htmlCount: htmlFiles.length, urlCount, longTitles, dupTitles, missingAlt });
  process.exit(1);
}

console.log(
  `Enterprise Infra Verification PASSED: ${jsonFiles.length} JSON manifests, ${htmlFiles.length} SSR HTML pages, ${urlCount} sitemap URLs, 0 truncated titles, 0 missing alt tags.`
);
