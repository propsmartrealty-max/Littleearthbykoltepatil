export async function onRequest(context) {
  const url = new URL(context.request.url);
  let totalUrls = null;
  try {
    const res = await context.env.ASSETS.fetch(new Request(`${url.origin}/seo-master-manifest.json`));
    if (res.ok) {
      const m = await res.json();
      totalUrls = m?.totals?.canonicalUrls ?? null;
    }
  } catch (_) {}

  return new Response(
    JSON.stringify(
      {
        status: 'ok',
        service: 'littleearthbykoltepatil-edge',
        canonicalUrl: 'https://littleearthbykoltepatil.com/',
        totalCanonicalUrls: totalUrls,
        geminiConfigured: Boolean(context.env.GEMINI_API_KEY),
        openaiConfigured: Boolean(context.env.OPENAI_API_KEY),
        aiAgentReady: true,
        edgeFeatures: [
          'http3',
          'brotli',
          'early_hints',
          'tls_1.2',
          'markdown_negotiation',
          'cloudflare_ai_search',
          'gemini_3_5_flash_lite',
        ],
        timestamp: new Date().toISOString(),
      },
      null,
      2
    ),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
        'X-AI-Agent-Ready': 'true',
      },
    }
  );
}
