const BASE_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

const clean = (val, maxLen = 120) =>
  String(val ?? '')
    .trim()
    .replace(/[\r\n<>]/g, ' ')
    .slice(0, maxLen);

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      ...BASE_HEADERS,
      'Access-Control-Allow-Origin': 'https://littleearthbykoltepatil.com',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept',
    },
  });
}

export async function onRequestPost(context) {
  try {
    const raw = await context.request.json().catch(() => null);
    if (!raw || typeof raw !== 'object') {
      return new Response(
        JSON.stringify({ success: false, message: 'Invalid request payload.' }),
        { status: 400, headers: BASE_HEADERS }
      );
    }

    // Silent honeypot drop for automated spam bots
    if (raw._honey || raw.website) {
      return new Response(JSON.stringify({ success: true, message: 'Received.' }), {
        status: 200,
        headers: BASE_HEADERS,
      });
    }

    const name = clean(raw.Name ?? raw.name, 80);
    const phone = clean(raw.Phone ?? raw.phone, 24);
    const email = clean(raw.Email ?? raw.email, 120);
    const config = clean(raw.Configuration ?? raw.config, 60);
    const enquiryType = clean(raw.EnquiryType ?? raw.mode, 60);
    const date = clean(raw.PreferredDate ?? raw.date, 30);
    const time = clean(raw.PreferredTime ?? raw.time, 20);
    const sourceUrl = clean(raw.SourceURL, 240);

    if (!name || phone.replace(/\D/g, '').length < 8) {
      return new Response(
        JSON.stringify({ success: false, message: 'Please provide a valid name and phone number.' }),
        { status: 400, headers: BASE_HEADERS }
      );
    }

    const targetEmail = context.env.ENQUIRY_EMAIL;
    if (!targetEmail) {
      return new Response(
        JSON.stringify({ success: false, message: 'Enquiry destination not configured.' }),
        { status: 500, headers: BASE_HEADERS }
      );
    }

    // Explicit allowlist prevents injection of FormSubmit control headers (_cc, _redirect, etc.)
    const safePayload = {
      Name: name,
      Phone: phone,
      Email: email || 'Not provided',
      ...(config ? { Configuration: config } : {}),
      ...(enquiryType ? { EnquiryType: enquiryType } : {}),
      ...(date ? { PreferredDate: date } : {}),
      ...(time ? { PreferredTime: time } : {}),
      ...(sourceUrl ? { SourceURL: sourceUrl } : {}),
      _subject: `New Little Earth Kiwale ${enquiryType || 'Enquiry'} - ${name}${config ? ` (${config})` : ''}`,
      _template: 'table',
      _captcha: 'false',
    };

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://littleearthbykoltepatil.com',
        Referer: 'https://littleearthbykoltepatil.com/',
      },
      body: JSON.stringify(safePayload),
    });

    const data = await res.json().catch(() => ({}));
    return new Response(JSON.stringify(data), {
      status: res.ok ? 200 : res.status,
      headers: BASE_HEADERS,
    });
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: 'Could not send enquiry.' }),
      { status: 500, headers: BASE_HEADERS }
    );
  }
}
