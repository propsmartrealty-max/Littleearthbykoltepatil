const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'X-AI-Agent-Ready': 'true',
  'X-Cloudflare-AI-Search': 'enabled',
  'X-Content-Type-Options': 'nosniff',
};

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

export async function onRequest(context) {
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(context.request.url);
  const targetQuery = (url.searchParams.get('q') || 'Kolte Patil Little Earth Kiwale PCMC').trim().slice(0, 120);

  let briefs = null;
  let manifestTotals = null;
  try {
    const [bRes, mRes] = await Promise.all([
      context.env.ASSETS.fetch(new Request(`${url.origin}/gemini-ai-search-briefs.json`)),
      context.env.ASSETS.fetch(new Request(`${url.origin}/seo-master-manifest.json`)),
    ]);
    if (bRes.ok) {
      briefs = await bRes.json();
      if (Array.isArray(briefs.topSearchIntents)) {
        briefs.topSearchIntents = briefs.topSearchIntents.map((item) => ({
          ...item,
          targetUrl: canonicalizeUrl(item.targetUrl),
        }));
      }
      if (Array.isArray(briefs.ctrRecommendations)) {
        briefs.ctrRecommendations = briefs.ctrRecommendations.map((item) => ({
          ...item,
          targetUrl: canonicalizeUrl(item.targetUrl),
        }));
      }
    }
    if (mRes.ok) manifestTotals = (await mRes.json())?.totals || null;
  } catch (_) {}

  let liveOptimization = null;
  const apiKey = context.env.GEMINI_API_KEY;
  if (apiKey && url.searchParams.get('live') === '1') {
    const prompt = `You are a Google Search SEO specialist for Kolte Patil Little Earth, Kiwale, Pimpri-Chinchwad (PCMC), Pune (25-acre township, 2/2.5/3 BHK, 800+ families, MahaRERA C10-C16/B11/Phase 3, phone +91-7744009295).
For the target query "${targetQuery}", return a valid JSON object (no markdown fences) with:
- "titleTag" (max 60 chars, factual, high CTR)
- "metaDescription" (max 155 chars, factual, includes CTA)
- "faqQuestion" (natural buyer question)
- "faqAnswer" (max 35 words, strictly factual)`;

    for (const model of ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite']) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6500);
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            liveOptimization = { model, ...JSON.parse(raw) };
            break;
          }
        }
      } catch (_) {} finally {
        clearTimeout(timer);
      }
    }
  }

  return new Response(
    JSON.stringify(
      {
        service: 'Cloudflare Pages Gemini SEO Boost',
        project: 'Kolte Patil Little Earth, Kiwale, PCMC, Pune',
        query: targetQuery,
        geminiConfigured: Boolean(apiKey),
        totals: manifestTotals,
        cachedBriefs: briefs,
        liveOptimization,
      },
      null,
      2
    ),
    {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=1800, must-revalidate',
      },
    }
  );
}
