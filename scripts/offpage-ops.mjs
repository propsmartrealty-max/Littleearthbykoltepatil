import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES, RESEARCH_ARTIFACTS } from '../src/data/articlesData.js';
import { VLOGS, PUNE_DIRECTORY_ENTRIES } from '../src/data/vlogsData.js';
import { WEST_PUNE_MICRO_MARKETS, KOLTE_PATIL_PORTFOLIO } from '../src/data/ecosystemData.js';
import { GOOGLE_CONTENT_PLAN } from '../src/data/contentPlan.js';

const base = 'https://littleearthbykoltepatil.com';
const nowIso = new Date().toISOString();
const pubDate = new Date().toUTCString();

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// 1. Programmatically generate RSS 2.0 Syndication Feed (Blogs + Vlogs)
const rssItems = [
  ...ARTICLES.map((a) => ({
    title: a.title,
    link: `${base}/articles/${a.slug}`,
    guid: `${base}/articles/${a.slug}`,
    description: a.excerpt,
    category: a.category,
    pubDate: new Date(a.publishedAt).toUTCString(),
  })),
  ...VLOGS.map((v) => ({
    title: v.title,
    link: `${base}/vlogs`,
    guid: `${base}/vlogs#${v.id}`,
    description: v.description,
    category: v.category,
    pubDate,
  })),
];

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Kolte Patil Little Earth, Kiwale, Pimpri-Chinchwad — Blogs &amp; Vlogs</title>
    <link>${base}/</link>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Official guides, research artifacts, and video walkthroughs for Little Earth by Kolte-Patil, Kiwale, PCMC, Pune.</description>
    <language>en-IN</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
${rssItems
  .map(
    (item) => `    <item>
      <title>${esc(item.title)}</title>
      <link>${esc(item.link)}</link>
      <guid isPermaLink="false">${esc(item.guid)}</guid>
      <category>${esc(item.category)}</category>
      <pubDate>${item.pubDate}</pubDate>
      <description>${esc(item.description)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;

// 2. Programmatically generate AI Off-Page Optimization Plan JSON
const offpagePlan = {
  generatedAt: nowIso,
  canonicalDomain: base,
  napCitation: {
    name: 'Little Earth by Kolte-Patil, Kiwale, Pimpri-Chinchwad',
    address:
      'Sr. No. 19, Kiwale-Mamurdi Road, Kiwale, near MCA International Cricket Stadium, Pimpri-Chinchwad (PCMC), Pune, Maharashtra 412101',
    phone: '+91-7744009295',
    website: `${base}/`,
    googleMapsUrl: 'https://maps.google.com/?q=Kolte+Patil+Little+Earth+Kiwale+Pune+412101',
  },
  syndicationEndpoints: {
    rssFeed: `${base}/rss.xml`,
    atomFeed: `${base}/atom.xml`,
    jsonFeed: `${base}/feed.json`,
    sitemapIndex: `${base}/sitemap-index.xml`,
    aiCatalog: `${base}/.well-known/ai-catalog.json`,
    ardManifest: `${base}/.well-known/ard.json`,
    llmsTxt: `${base}/llms.txt`,
    llmsFullTxt: `${base}/llms-full.txt`,
  },
  gbpWeeklyPostTemplates: [
    {
      topic: '2, 2.5 & 3 BHK Residences in Kiwale, PCMC',
      cta: 'LEARN_MORE',
      targetUrl: `${base}/kolte-patil-little-earth-2-bhk`,
      copy: 'Explore 2, 2.5 & 3 BHK flats at Kolte Patil Little Earth, Kiwale, Pimpri-Chinchwad — 25-acre township, 800+ families, 1 min from Mumbai-Pune Expressway. Call 7744009295.',
    },
    {
      topic: 'Masterplan & 24 Floor Plans',
      cta: 'BOOK',
      targetUrl: `${base}/floor-plans`,
      copy: 'Inspect the 25-acre Masterplan and 24 unit floor plans across Towers D1 & D2 at Little Earth by Kolte-Patil, Kiwale.',
    },
    {
      topic: 'West Pune & Hinjewadi Commuter Advantage',
      cta: 'LEARN_MORE',
      targetUrl: `${base}/flats-in-hinjewadi-pune`,
      copy: 'Live 1 min from Mumbai-Pune Expressway and ~20 mins from Hinjewadi IT Park, Punawale, Ravet & Tathawade.',
    },
  ],
  youtubeVlogSeoPack: VLOGS.map((v) => ({
    title: v.title,
    description: `${v.description} Explore floor plans & book a site visit: ${base}${v.targetPath} | Call 7744009295.`,
    backlinkTarget: `${base}${v.targetPath}`,
    duration: v.duration,
  })),
  verifiedDirectoryCitations: PUNE_DIRECTORY_ENTRIES,
  mediumLinkedinSyndicationPack: ARTICLES.slice(0, 8).map((a) => ({
    title: a.title,
    canonicalUrl: `${base}/articles/${a.slug}`,
    summary: a.excerpt,
    suggestedTags: ['Kolte Patil Little Earth', 'Kiwale Pune', 'PCMC Real Estate', '2 BHK 3 BHK Pune'],
  })),
  quoraRedditQaSeedPack: [
    {
      question: 'Is Kolte Patil Little Earth in Kiwale, Pune good for families and IT professionals?',
      answerSummary:
        'Little Earth by Kolte-Patil spans 25 acres on Kiwale–Mamurdi Road, PCMC with 800+ families already residing, 5 clubhouses, 21+ amenities, and 1-min access to the Mumbai–Pune Expressway (~20 mins to Hinjewadi IT Park).',
      citationUrl: `${base}/kolte-patil-little-earth-review`,
    },
    {
      question: 'What are the 2 BHK, 2.5 BHK, and 3 BHK prices and MahaRERA numbers for Little Earth Kiwale?',
      answerSummary:
        '2 BHK (610–736 sq. ft.) starts ₹65L*+, 2.5 BHK (787–860 sq. ft.) ₹82L*+, and 3 BHK in Towers D1 & D2 (874–1,092+ sq. ft.) ₹96L–₹1.10 Cr+*. Building-wise MahaRERA IDs include P52100047721 (C16), P52100047722 (B11), P52100048103 (C10–C11), P52100054068 (C12), P52100054592 (C13), P52100054389 (C14), and P52100014875 (Phase 3).',
      citationUrl: `${base}/little-earth-kiwale-rera-details`,
    },
  ],
  anchorTextClusterMap: GOOGLE_CONTENT_PLAN.map((c) => ({
    anchor: c.primaryKeyword,
    targetUrl: c.targetUrl,
    intent: c.intent,
  })),
};

// 3. Programmatically generate Atom 1.0 & JSON Feed 1.1 synced with RSS 2.0
const atomXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Kolte Patil Little Earth, Kiwale, Pimpri-Chinchwad — Guides &amp; Vlogs</title>
  <id>${base}/</id>
  <link href="${base}/" rel="alternate" type="text/html" />
  <link href="${base}/atom.xml" rel="self" type="application/atom+xml" />
  <updated>${nowIso}</updated>
  <author>
    <name>Little Earth by Kolte-Patil, Kiwale</name>
    <uri>${base}/</uri>
  </author>
${rssItems
  .map(
    (item) => `  <entry>
    <title>${esc(item.title)}</title>
    <id>${esc(item.guid)}</id>
    <link href="${esc(item.link)}" rel="alternate" type="text/html" />
    <updated>${new Date(item.pubDate).toISOString()}</updated>
    <category term="${esc(item.category)}" />
    <summary>${esc(item.description)}</summary>
  </entry>`
  )
  .join('\n')}
</feed>
`;

const jsonFeed = JSON.stringify(
  {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'Kolte Patil Little Earth, Kiwale, Pimpri-Chinchwad — Guides & Vlogs',
    home_page_url: `${base}/`,
    feed_url: `${base}/feed.json`,
    description:
      'Official guides, research artifacts, and video walkthroughs for Little Earth by Kolte-Patil, Kiwale, PCMC, Pune.',
    language: 'en-IN',
    icon: `${base}/favicon-512x512.png`,
    favicon: `${base}/favicon-48x48.png`,
    authors: [{ name: 'Little Earth by Kolte-Patil, Kiwale', url: `${base}/` }],
    items: [
      ...ARTICLES.map((a) => ({
        id: `${base}/articles/${a.slug}`,
        url: `${base}/articles/${a.slug}`,
        title: a.title,
        summary: a.excerpt,
        content_text: `${a.excerpt}\n\nKey Takeaways:\n${a.keyTakeaways.map((k) => `- ${k}`).join('\n')}\n\n${a.sections.map((s) => `${s.heading}: ${s.body}`).join('\n\n')}`,
        date_published: new Date(a.publishedAt).toISOString(),
        tags: [a.category, 'Kolte Patil Little Earth', 'Kiwale', 'PCMC', 'Pune Real Estate'],
      })),
      ...VLOGS.map((v) => ({
        id: `${base}/vlogs#${v.id}`,
        url: `${base}${v.targetPath}`,
        title: v.title,
        summary: v.description,
        content_text: v.description,
        date_published: nowIso,
        tags: [v.category, 'Little Earth Kiwale Walkthrough'],
      })),
    ],
  },
  null,
  2
);

const offpageJson = JSON.stringify(offpagePlan, null, 2);

// 4. Programmatically generate unified seo-master-manifest.json synced with sitemap.xml
const sitemapPath = path.resolve('public/sitemap.xml');
const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const canonicalUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const masterManifest = {
  generatedAt: nowIso,
  domain: base,
  totals: {
    canonicalUrls: canonicalUrls.length,
    articles: ARTICLES.length,
    researchArtifacts: RESEARCH_ARTIFACTS.length,
    vlogs: VLOGS.length,
    directoryCitations: PUNE_DIRECTORY_ENTRIES.length,
    westPuneMicroMarkets: WEST_PUNE_MICRO_MARKETS.length,
    koltePatilPortfolioProjects: KOLTE_PATIL_PORTFOLIO.length,
  },
  canonicalUrls,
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

const masterManifestJson = JSON.stringify(masterManifest, null, 2);

for (const dir of ['dist', 'public', '.']) {
  const resolved = path.resolve(dir);
  if (fs.existsSync(resolved)) {
    fs.writeFileSync(path.join(resolved, 'rss.xml'), rssXml);
    fs.writeFileSync(path.join(resolved, 'atom.xml'), atomXml);
    fs.writeFileSync(path.join(resolved, 'feed.json'), jsonFeed);
    fs.writeFileSync(path.join(resolved, 'offpage-optimization-plan.json'), offpageJson);
    fs.writeFileSync(path.join(resolved, 'seo-master-manifest.json'), masterManifestJson);
  }
}

console.log(
  `Generated rss.xml, atom.xml, feed.json (${rssItems.length} items), offpage-optimization-plan.json (${offpagePlan.anchorTextClusterMap.length} anchor clusters), and seo-master-manifest.json (${canonicalUrls.length} URLs).`
);
