import fs from 'node:fs';
import path from 'node:path';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Missing GEMINI_API_KEY environment variable. Run: GEMINI_API_KEY=your_key npm run seo:gemini');
  process.exit(1);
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
2. "topSearchIntents": array of 8 high-intent search queries covering Kolte Patil Little Earth Kiwale, 2/2.5/3 BHK, price, MahaRERA, and West Pune (Ravet, Punawale, Mamurdi, Hinjewadi), each with "query", "targetUrl", and "aiCitationAnswer" (max 35 words, factual).
3. "koltePatilEcosystemLinks": array of 4 ecosystem cross-links connecting Little Earth Kiwale with Kolte-Patil's Pune portfolio.
4. "ctrRecommendations": array of up to 4 factual title/snippet improvements targeting the live GSC striking-distance queries above (each with "targetUrl", "suggestedTitle" <= 60 chars, "reason").`;

const models = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];
let usedModel = null;
let parsed = null;

for (const model of models) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
    const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    parsed = JSON.parse(rawText);
    usedModel = model;
    break;
  }

  console.warn(`Gemini model ${model} returned ${res.status}; trying fallback...`);
}

if (!parsed) {
  console.warn('All Gemini models temporarily unavailable; preserving existing gemini-ai-search-briefs.json.');
  process.exit(0);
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
  `Generated gemini-ai-search-briefs.json via ${usedModel} (${(output.topSearchIntents || []).length} AI citation briefs).`
);
