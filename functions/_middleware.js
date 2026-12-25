export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (
    url.hostname === 'www.littleearthbykoltepatil.com' ||
    url.hostname.endsWith('.pages.dev')
  ) {
    const cleanPath =
      url.pathname.length > 1 && url.pathname.endsWith('/')
        ? url.pathname.slice(0, -1)
        : url.pathname;
    const target = `https://littleearthbykoltepatil.com${cleanPath}${url.search}`;
    return Response.redirect(target, 301);
  }

  // Canonicalize trailing slashes on non-root, non-API HTML routes (prevents GSC duplicate/308 loop)
  if (
    url.pathname.length > 1 &&
    url.pathname.endsWith('/') &&
    !url.pathname.startsWith('/api/') &&
    !url.pathname.startsWith('/assets/') &&
    !url.pathname.startsWith('/.well-known/')
  ) {
    const target = `https://littleearthbykoltepatil.com${url.pathname.slice(0, -1)}${url.search}`;
    return Response.redirect(target, 301);
  }

  // Cloudflare "Markdown for Agents" content negotiation on non-API HTML routes
  const accept = context.request.headers.get('Accept') || '';
  if (
    !url.pathname.startsWith('/api/') &&
    !url.pathname.startsWith('/assets/') &&
    !url.pathname.startsWith('/.well-known/') &&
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
      headers.set(
        'Link',
        '<https://littleearthbykoltepatil.com/.well-known/mcp.json>; rel="mcp", <https://littleearthbykoltepatil.com/api/ai-search>; rel="search"'
      );
      return new Response(mdRes.body, { status: 200, headers });
    }
  }

  const response = await context.next();
  const nextHeaders = new Headers(response.headers);
  nextHeaders.set('X-AI-Agent-Ready', 'true');
  nextHeaders.set('X-Cloudflare-AI-Search', 'enabled');
  if ((nextHeaders.get('Content-Type') || '').includes('text/html')) {
    nextHeaders.append('Vary', 'Accept');
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: nextHeaders,
  });
}
