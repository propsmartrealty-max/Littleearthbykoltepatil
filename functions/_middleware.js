export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (
    url.hostname === 'www.littleearthbykoltepatil.com' ||
    url.hostname.endsWith('.pages.dev')
  ) {
    const target = `https://littleearthbykoltepatil.com${url.pathname}${url.search}`;
    return Response.redirect(target, 301);
  }

  // Cloudflare "Markdown for Agents" content negotiation on homepage
  const accept = context.request.headers.get('Accept') || '';
  if (
    (url.pathname === '/' || url.pathname === '/index.html') &&
    accept.includes('text/markdown') &&
    !accept.includes('text/html')
  ) {
    const mdRes = await context.env.ASSETS.fetch(new Request(`${url.origin}/llms-full.txt`));
    if (mdRes.ok) {
      const headers = new Headers(mdRes.headers);
      headers.set('Content-Type', 'text/markdown; charset=utf-8');
      headers.set('Vary', 'Accept');
      headers.set('X-AI-Agent-Ready', 'true');
      headers.set('X-Cloudflare-AI-Search', 'enabled');
      return new Response(mdRes.body, { status: 200, headers });
    }
  }

  const response = await context.next();
  const nextHeaders = new Headers(response.headers);
  nextHeaders.set('X-AI-Agent-Ready', 'true');
  nextHeaders.set('X-Cloudflare-AI-Search', 'enabled');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: nextHeaders,
  });
}
