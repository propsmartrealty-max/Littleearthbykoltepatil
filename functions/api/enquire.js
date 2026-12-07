export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const targetEmail = context.env.ENQUIRY_EMAIL;
    if (!targetEmail) {
      return new Response(
        JSON.stringify({ success: false, message: 'Enquiry destination not configured.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://littleearthbykoltepatil.com',
        Referer: 'https://littleearthbykoltepatil.com/',
      },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: 'Could not send enquiry.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
