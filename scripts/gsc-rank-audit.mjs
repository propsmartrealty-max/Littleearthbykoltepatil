import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const saPath = process.env.GSC_SA_JSON_PATH;
if (!saPath || !fs.existsSync(saPath)) {
  console.error('Set GSC_SA_JSON_PATH=/path/to/sa.json to run Google Search Console rank & CTR audit.');
  process.exit(1);
}

const sa = JSON.parse(fs.readFileSync(saPath, 'utf8'));
const b64 = (s) =>
  Buffer.from(s).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
const now = Math.floor(Date.now() / 1000);
const h = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
const c = b64(
  JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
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

const endDate = new Date().toISOString().slice(0, 10);
const startDate = new Date(Date.now() - 28 * 86400 * 1000).toISOString().slice(0, 10);
const siteUrl = encodeURIComponent('https://littleearthbykoltepatil.com/');

const queryRes = await fetch(
  `https://www.googleapis.com/webmasters/v3/sites/${siteUrl}/searchAnalytics/query`,
  {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      startDate,
      endDate,
      dimensions: ['query', 'page'],
      rowLimit: 250,
    }),
  }
);

const data = await queryRes.json();
const rows = data.rows || [];

const strikingDistance = rows
  .filter((r) => r.position > 1.5 && r.position <= 15 && r.impressions >= 1)
  .sort((a, b) => b.impressions - a.impressions)
  .slice(0, 25);

const lowCtrOpportunities = rows
  .filter((r) => r.impressions >= 10 && r.ctr < 0.05)
  .sort((a, b) => b.impressions - a.impressions)
  .slice(0, 25);

const report = {
  generatedAt: new Date().toISOString(),
  siteUrl: 'https://littleearthbykoltepatil.com/',
  dateRange: { startDate, endDate },
  totalRows: rows.length,
  totals: {
    clicks: rows.reduce((s, r) => s + (r.clicks || 0), 0),
    impressions: rows.reduce((s, r) => s + (r.impressions || 0), 0),
  },
  strikingDistanceQueries: strikingDistance.map((r) => ({
    query: r.keys[0],
    page: r.keys[1],
    position: Number(r.position.toFixed(2)),
    impressions: r.impressions,
    clicks: r.clicks,
    ctrPct: Number((r.ctr * 100).toFixed(2)),
  })),
  lowCtrOpportunities: lowCtrOpportunities.map((r) => ({
    query: r.keys[0],
    page: r.keys[1],
    position: Number(r.position.toFixed(2)),
    impressions: r.impressions,
    clicks: r.clicks,
    ctrPct: Number((r.ctr * 100).toFixed(2)),
  })),
  topQueries: rows.slice(0, 25).map((r) => ({
    query: r.keys[0],
    page: r.keys[1],
    position: Number(r.position.toFixed(2)),
    impressions: r.impressions,
    clicks: r.clicks,
    ctrPct: Number((r.ctr * 100).toFixed(2)),
  })),
};

fs.writeFileSync(path.resolve('gsc-performance-report.json'), JSON.stringify(report, null, 2));
console.log(
  `GSC Audit (${startDate} to ${endDate}): ${report.totalRows} query-page rows | ${report.totals.impressions} impressions | ${report.totals.clicks} clicks | ${strikingDistance.length} striking-distance | ${lowCtrOpportunities.length} low-CTR`
);
