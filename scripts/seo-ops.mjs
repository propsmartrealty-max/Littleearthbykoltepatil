import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const base = 'https://littleearthbykoltepatil.com';
const sitemapPath = path.resolve('public/sitemap.xml');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

console.log(`Loaded ${urls.length} canonical URLs from public/sitemap.xml`);

// 1. Ping IndexNow (Bing, DuckDuckGo, Yahoo, Yandex, AI Search)
try {
  const idxRes = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'littleearthbykoltepatil.com',
      key: 'littleearth2026indexnowkey',
      keyLocation: `${base}/littleearth2026indexnowkey.txt`,
      urlList: urls,
    }),
  });
  console.log(`IndexNow status: ${idxRes.status} (${urls.length} URLs)`);
} catch (err) {
  console.error('IndexNow error:', err.message);
}

// 2. Optional Google Search Console & Indexing API (set GSC_SA_JSON_PATH env var)
const saPath = process.env.GSC_SA_JSON_PATH;
if (saPath && fs.existsSync(saPath)) {
  const sa = JSON.parse(fs.readFileSync(saPath, 'utf8'));
  const b64 = (s) =>
    Buffer.from(s).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const now = Math.floor(Date.now() / 1000);
  const h = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const c = b64(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters https://www.googleapis.com/auth/indexing',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );
  const sig = crypto
    .createSign('RSA-SHA256')
    .update(`${h}.${c}`)
    .sign(sa.private_key, 'base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const tokRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${h}.${c}.${sig}`,
    }),
  });
  const { access_token: token } = await tokRes.json();

  for (const sm of [`${base}/sitemap-index.xml`, `${base}/sitemap.xml`, `${base}/image-sitemap.xml`]) {
    const r = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
        'sc-domain:littleearthbykoltepatil.com'
      )}/sitemaps/${encodeURIComponent(sm)}`,
      { method: 'PUT', headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`GSC Sitemap ${sm}: ${r.status}`);
  }

  for (const u of urls) {
    const r = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: u, type: 'URL_UPDATED' }),
    });
    console.log(`Google Indexing API [${r.status}] ${u}`);
  }
} else {
  console.log('Set GSC_SA_JSON_PATH=/path/to/sa.json to also submit to GSC & Google Indexing API.');
}
