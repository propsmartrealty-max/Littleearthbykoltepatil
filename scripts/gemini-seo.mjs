import fs from 'node:fs';
import path from 'node:path';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Missing GEMINI_API_KEY environment variable. Run: GEMINI_API_KEY=your_key npm run seo:gemini');
  process.exit(1);
}

function canonicalizeUrl(raw) {
  if (!raw || typeof raw !== 'string') return raw;
  try {
    const u = new URL(raw);
    if (u.pathname.length > 1 && u.pathname.endsWith('/')) {
      u.pathname = u.pathname.replace(/\/+$/, '');
    }
    return u.toString();
  } catch (_) {
    return raw;
  }
}

function parseJsonLoose(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch (_) {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch (_) {}
    }
    return null;
  }
}

const llmsFull = fs.readFileSync(path.resolve('public/llms-full.txt'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.resolve('public/seo-master-manifest.json'), 'utf8'));
const gscPath = path.resolve('gsc-performance-report.json');
const gscStriking = fs.existsSync(gscPath)
  ? (JSON.parse(fs.readFileSync(gscPath, 'utf8')).strikingDistanceQueries || []).slice(0, 8)
  : [];

const prompt = `You are an Enterprise Google Search & Generative Engine Optimization (GEO) analyst.
Given this authoritative knowledge base for Kolte Patil Little Earth, Kiwale, Pimpri-Chinchwad (PCMC), Pune (${manifest.totals.canonicalUrls} canonical URLs, ${manifest.totals.articles} articles, ${manifest.totals.researchArtifacts} research artifacts):

${llmsFull.slice(0, 6000)}
${gscStriking.length ? `\nLive Google Search Console striking-distance queries (pos 2-15):\n${JSON.stringify(gscStriking)}` : ''}

Return a valid JSON object (no markdown fences) with:
1. "entitySummary": concise 2-sentence canonical entity definition for AI Overviews & LLM citations.
2. "topSearchIntents": array of 8 high-intent search queries covering Kolte Patil Little Earth Kiwale, 2/2.5/3 BHK, price, MahaRERA, and West Pune (Ravet, Punawale, Mamurdi, Hinjewadi), each with "query", "targetUrl" (no trailing slash except root), and "aiCitationAnswer" (max 35 words, factual).
3. "koltePatilEcosystemLinks": array of 4 ecosystem cross-links connecting Little Earth Kiwale with Kolte-Patil's Pune portfolio.
4. "ctrRecommendations": array of up to 4 factual title/snippet improvements targeting the live GSC striking-distance queries above (each with "targetUrl" (no trailing slash except root), "suggestedTitle" <= 60 chars, "reason").`;

const models = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];
let usedModel = null;
let parsed = null;

for (const model of models) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.2,
          },
        }),
      }
    );

    if (res.ok) {
      const payload = await res.json();
      const rawText = payload?.candidates?.[0]?.content?.parts
        ?.map((p) => (typeof p?.text === 'string' ? p.text : ''))
        .join('') || '';
      const candidateParsed = parseJsonLoose(rawText);
      if (
        candidateParsed &&
        typeof candidateParsed.entitySummary === 'string' &&
        candidateParsed.entitySummary.trim().length > 20 &&
        Array.isArray(candidateParsed.topSearchIntents) &&
        candidateParsed.topSearchIntents.length > 0
      ) {
        parsed = candidateParsed;
        usedModel = model;
        break;
      }
      console.warn(`Gemini model ${model} returned invalid/partial JSON; trying fallback...`);
    } else {
      console.warn(`Gemini model ${model} returned ${res.status}; trying fallback...`);
    }
  } catch (err) {
    console.warn(`Gemini model ${model} error (${err.message}); trying fallback...`);
  } finally {
    clearTimeout(timer);
  }
}

if (!parsed) {
  console.warn('All Gemini models temporarily unavailable; preserving existing gemini-ai-search-briefs.json.');
  process.exit(0);
}

// Canonicalize all URLs to prevent trailing-slash drift
if (Array.isArray(parsed.topSearchIntents)) {
  parsed.topSearchIntents = parsed.topSearchIntents.map((item) => ({
    ...item,
    targetUrl: canonicalizeUrl(item.targetUrl),
  }));
}
if (Array.isArray(parsed.koltePatilEcosystemLinks)) {
  parsed.koltePatilEcosystemLinks = parsed.koltePatilEcosystemLinks.map((item) => ({
    ...item,
    url: canonicalizeUrl(item.url),
  }));
}
if (Array.isArray(parsed.ctrRecommendations)) {
  parsed.ctrRecommendations = parsed.ctrRecommendations.map((item) => ({
    ...item,
    targetUrl: canonicalizeUrl(item.targetUrl),
  }));
}

const output = {
  generatedAt: new Date().toISOString(),
  model: usedModel,
  canonicalDomain: 'https://littleearthbykoltepatil.com',
  ...parsed,
};

const jsonStr = JSON.stringify(output, null, 2);
for (const dir of ['public', 'dist']) {
  const resolved = path.resolve(dir);
  if (fs.existsSync(resolved)) {
    fs.writeFileSync(path.join(resolved, 'gemini-ai-search-briefs.json'), jsonStr);
  }
}

console.log(
  `Generated gemini-ai-search-briefs.json via ${usedModel} (${(output.topSearchIntents || []).length} AI citation briefs, canonical URLs normalized).`
);
