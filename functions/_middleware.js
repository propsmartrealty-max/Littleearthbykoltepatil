export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (
    url.hostname === 'www.littleearthbykoltepatil.com' ||
    url.hostname.endsWith('.pages.dev')
  ) {
    const target = `https://littleearthbykoltepatil.com${url.pathname}${url.search}`;
    return Response.redirect(target, 301);
  }
  return context.next();
}
