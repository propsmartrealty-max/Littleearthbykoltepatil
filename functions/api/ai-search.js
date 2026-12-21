const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization',
  'X-AI-Agent-Ready': 'true',
  'X-Cloudflare-AI-Search': 'enabled',
};

const CORE_FACTS = [
  {
    title: 'Kolte Patil Little Earth, Kiwale — Township Overview',
    url: 'https://littleearthbykoltepatil.com/',
    category: 'Overview',
    text: '25-acre integrated gated residential township on Kiwale–Mamurdi Road, PCMC, Pune 412101 with 800+ families residing, 21+ lifestyle amenities, 5 clubhouses, and 1-minute Mumbai–Pune Expressway access. Contact: +91-7744009295.',
  },
  {
    title: '2 BHK Smart Residences (610–736 sq. ft. carpet)',
    url: 'https://littleearthbykoltepatil.com/kolte-patil-little-earth-2-bhk',
    category: 'Configurations',
    text: '2 BHK flats in Little Earth Kiwale range from 610 to 736 sq. ft. carpet area, indicative pricing ₹65 Lakhs* onwards.',
  },
  {
    title: '2.5 BHK Luxe Flex-Study Residences (787–860 sq. ft. carpet)',
    url: 'https://littleearthbykoltepatil.com/kolte-patil-little-earth-2-5-bhk',
    category: 'Configurations',
    text: '2.5 BHK flats in Little Earth Kiwale range from 787 to 860 sq. ft. carpet area with a dedicated study/WFH room, indicative pricing ₹82 Lakhs* onwards.',
  },
  {
    title: '3 BHK Grand Residences in Towers D1 & D2 (874–1,092+ sq. ft. carpet)',
    url: 'https://littleearthbykoltepatil.com/kolte-patil-little-earth-3-bhk',
    category: 'Configurations',
    text: '3 BHK flats in Towers D1 & D2 range from 874 to 1,092+ sq. ft. carpet area, indicative pricing ₹96 Lakhs to ₹1.10 Cr+*.',
  },
  {
    title: 'Building-Wise MahaRERA Registrations',
    url: 'https://littleearthbykoltepatil.com/little-earth-kiwale-rera-details',
    category: 'MahaRERA',
    text: 'C16: P52100047721 | B11: P52100047722 | C10 & C11: P52100048103 | Masulkar City Phase 3: P52100014875 | C12: P52100054068 | C13: P52100054592 | C14: P52100054389.',
  },
];

function scoreItem(item, tokens) {
  const hay = `${item.title || ''} ${item.category || ''} ${item.text || ''} ${item.url || ''}`.toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (hay.includes(t)) score += t.length > 3 ? 2 : 1;
  }
  return score;
}

async function generateGeminiAnswer(apiKey, query, ranked) {
  if (!apiKey || !query) return null;
  try {
    const contextText = ranked
      .map((r, i) => `[${i + 1}] ${r.title} (${r.url}): ${r.text}`)
      .join('\n');
    const prompt = `You are the official AI advisor for Kolte Patil Little Earth, Kiwale, PCMC, Pune.
Answer the user's question concisely (under 80 words) using ONLY the verified facts below, and cite the relevant URL or phone (+91-7744009295) when helpful.

User Question: ${query}

Verified Facts:
${contextText}`;

    for (const model of ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite']) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 220 },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (txt) return txt;
      }
    }
    return null;
  } catch (_) {
    return null;
  }
}

export async function onRequest(context) {
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(context.request.url);
  let query = url.searchParams.get('q') || url.searchParams.get('query') || '';
  const format = url.searchParams.get('format') || '';

  if (!query && context.request.method === 'POST') {
    try {
      const body = await context.request.json();
      query = body?.query || body?.q || '';
    } catch (_) {}
  }

  const normalized = String(query).trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter((t) => t.length >= 2);

  const docs = [...CORE_FACTS];
  try {
    const assetOrigin = url.origin;
    const [briefsRes, manifestRes] = await Promise.all([
      context.env.ASSETS.fetch(new Request(`${assetOrigin}/gemini-ai-search-briefs.json`)),
      context.env.ASSETS.fetch(new Request(`${assetOrigin}/seo-master-manifest.json`)),
    ]);

    if (briefsRes.ok) {
      const briefs = await briefsRes.json();
      for (const intent of briefs.topSearchIntents || []) {
        docs.push({
          title: intent.query,
          url: intent.targetUrl,
          category: 'AI Citation Brief',
          text: intent.aiCitationAnswer,
        });
      }
    }

    if (manifestRes.ok) {
      const manifest = await manifestRes.json();
      for (const art of manifest.articles || []) {
        docs.push({
          title: art.title,
          url: art.url,
          category: art.category || 'Article',
          text: `${art.title} — ${art.category} guide for Kolte Patil Little Earth, Kiwale, PCMC.`,
        });
      }
      for (const mm of manifest.westPuneMicroMarkets || []) {
        docs.push({
          title: `${mm.name} — ${mm.driveTime} from Little Earth Kiwale`,
          url: mm.url,
          category: 'West Pune Micro-Market',
          text: `${mm.drivers}. ${mm.advantage}`,
        });
      }
    }
  } catch (_) {}

  const ranked = tokens.length
    ? docs
        .map((d) => ({ ...d, score: scoreItem(d, tokens) }))
        .filter((d) => d.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
    : docs.slice(0, 8).map((d) => ({ ...d, score: 1 }));

  const geminiAnswer = await generateGeminiAnswer(context.env.GEMINI_API_KEY, query, ranked);

  const accept = context.request.headers.get('Accept') || '';
  if (format === 'markdown' || accept.includes('text/markdown')) {
    const md = [
      `# Kolte Patil Little Earth, Kiwale — AI Search Results`,
      query ? `> Query: ${query}` : '> Canonical Overview',
      ...(geminiAnswer ? ['', `## Gemini AI Summary`, geminiAnswer] : []),
      '',
      '## Grounded Sources',
      ...ranked.map((r) => `- **[${r.title}](${r.url})** (${r.category}): ${r.text}`),
      '',
      `- Full Knowledge Base: https://littleearthbykoltepatil.com/llms-full.txt`,
      `- Contact: +91-7744009295`,
    ].join('\n');
    return new Response(md, {
      status: 200,
      headers: { ...CORS_HEADERS, 'Content-Type': 'text/markdown; charset=utf-8' },
    });
  }

  return new Response(
    JSON.stringify(
      {
        provider: 'Cloudflare Pages AI Search + Gemini',
        geminiEnabled: Boolean(context.env.GEMINI_API_KEY),
        model: context.env.GEMINI_API_KEY ? 'gemini-3.5-flash-lite' : null,
        project: 'Little Earth by Kolte-Patil, Kiwale, PCMC, Pune',
        query: query || null,
        geminiAnswer,
        totalMatches: ranked.length,
        results: ranked,
        knowledgeBase: 'https://littleearthbykoltepatil.com/llms-full.txt',
        contactPhone: '+91-7744009295',
      },
      null,
      2
    ),
    {
      status: 200,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
    }
  );
}
