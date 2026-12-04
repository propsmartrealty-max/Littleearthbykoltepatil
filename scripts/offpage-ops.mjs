import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES } from '../src/data/articlesData.js';
import { VLOGS, PUNE_DIRECTORY_ENTRIES } from '../src/data/vlogsData.js';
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
    sitemapIndex: `${base}/sitemap-index.xml`,
    aiCatalog: `${base}/.well-known/ai-catalog.json`,
    llmsTxt: `${base}/llms.txt`,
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
  anchorTextClusterMap: GOOGLE_CONTENT_PLAN.map((c) => ({
    anchor: c.primaryKeyword,
    targetUrl: c.targetUrl,
    intent: c.intent,
  })),
};

const offpageJson = JSON.stringify(offpagePlan, null, 2);

for (const dir of ['dist', 'public', '.']) {
  const resolved = path.resolve(dir);
  if (fs.existsSync(resolved)) {
    fs.writeFileSync(path.join(resolved, 'rss.xml'), rssXml);
    fs.writeFileSync(path.join(resolved, 'offpage-optimization-plan.json'), offpageJson);
  }
}

console.log(
  `Generated rss.xml (${rssItems.length} items) and offpage-optimization-plan.json (${offpagePlan.anchorTextClusterMap.length} anchor clusters).`
);
