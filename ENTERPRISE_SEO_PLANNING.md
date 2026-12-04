# Enterprise SEO Planning & 90-Day Pune Real Estate Growth Playbook

## 1. Automated Technical Architecture (Already Live)
- **29 Clean Canonical URLs** (zero `#` fragments) with dedicated pre-rendered HTML entrypoints, unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `BreadcrumbList`, and `BlogPosting` / `Product` / `RealEstateListing` / `AggregateOffer` / `FAQPage` / `SpeakableSpecification` JSON-LD.
- **Programmatic Sitemaps**: `sitemap-index.xml`, `sitemap.xml` (29 URLs with `hreflang="en-IN"`), and `image-sitemap.xml` (47 images with `image:geo_location`).
- **Edge & Bot Hardening**: Cloudflare Pages `301` consolidation (`www` + `*.pages.dev` -> `https://littleearthbykoltepatil.com/`), SSL `strict`, TLS 1.3, HTTP `Link:` discovery headers, `llms.txt`, `.well-known/ai-catalog.json`, and WAF Bot Whitelist (`Googlebot`, `Google-InspectionTool`, `Googlebot-Image`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `PerplexityBot`).
- **Automated Ops**: Run `GSC_SA_JSON_PATH=/path/to/sa.json npm run seo:ops` after any content update to ping IndexNow + Google Search Console + Google Indexing API.

## 2. 90-Day Pune & PCMC Authority Cadence
- **Weeks 1–2 (Indexing & Analytics)**:
  - Wire GA4 (`G-...`) / GTM (`GTM-...`) for enquiry, WhatsApp, and phone call conversion tracking.
  - Monitor GSC **Page indexing** and **Core Web Vitals** across all 29 routes.
- **Weeks 3–6 (Local Pack & Citation Velocity)**:
  - Link `https://littleearthbykoltepatil.com/` and `7744009295` to your verified **Google Business Profile** in Kiwale, PCMC.
  - Build consistent NAP citations across Pune real estate portals, YouTube walkthroughs, and press releases.
- **Weeks 7–12 (Content Freshness & Conversion)**:
  - Publish monthly construction progress / possession updates and West Pune infrastructure briefings (Pune Ring Road, Hinjewadi Metro Line 3) in `src/data/articlesData.js` and re-run `npm run build && npm run seo:ops`.
