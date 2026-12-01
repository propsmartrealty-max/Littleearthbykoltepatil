# Cloudflare WAF Bot Whitelisting & Google Search Console (GSC) Checklist

## 1. Cloudflare WAF: Whitelist Verified Googlebots & Search Crawlers
To ensure Cloudflare Bot Fight Mode or Managed Challenges never block Googlebot or the GSC URL Inspection Tool:
1. Open **Cloudflare Dashboard** → select `littleearthbykoltepatil.com` → **Security** → **WAF** → **Custom rules** → **Create rule**.
2. **Rule Name**: `Whitelist Verified Search & Google Inspection Bots`
3. **Expression**:
   ```text
   (cf.client.bot) or (http.user_agent contains "Googlebot") or (http.user_agent contains "Google-InspectionTool") or (http.user_agent contains "Googlebot-Image") or (http.user_agent contains "Bingbot")
   ```
4. **Action**: `Skip` → select **All remaining custom rules**, **Super Bot Fight Mode**, **Managed Rules**, and **Rate Limiting**.
5. Deploy the rule and place it at **Priority 1**.

## 2. Google Search Console (GSC) Setup
1. Open **Google Search Console** → **Add Property** → **Domain** (`littleearthbykoltepatil.com`).
2. Verify via the **Cloudflare DNS TXT** record (one-click auto-verify if Cloudflare is connected).
3. Go to **Sitemaps** and submit:
   - `https://littleearthbykoltepatil.com/sitemap-index.xml`
   - `https://littleearthbykoltepatil.com/sitemap.xml`
   - `https://littleearthbykoltepatil.com/image-sitemap.xml`
4. Open **URL Inspection** → enter `https://littleearthbykoltepatil.com/` → click **Test Live URL** (verifies `Google-InspectionTool` receives `200 OK` and renders the full page) → click **Request Indexing**.
