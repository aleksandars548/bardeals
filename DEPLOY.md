# BarDeals.at v2 (Astro SSG) — Deployment & Go-Live Checklist

## 1. Before Pushing Live (5-Minute Config)
1. **Austrian Legal Details (Required before B2B outreach/monetisation):**
   - Edit `src/components/pages/LegalView.astro` and replace every `[TODO: ...]` placeholder with your real name/company, Austrian business address, phone, and WKO/VAT details.
2. **Affiliate & Stripe Checkout Links:**
   - Open `src/lib/i18n.ts`:
     - Replace `GYG_PARTNER_ID = 'BARDEALS_TODO'` with your GetYourGuide partner ID.
     - Once Stripe Payment Links are created for your €49/mo and €129/mo plans, update `STRIPE_PARTNER_49_URL` and `STRIPE_SPOTLIGHT_129_URL`.
3. **Cookieless Analytics (GDPR-Compliant in Austria):**
   - Enable free **Cloudflare Web Analytics** on Cloudflare Pages and uncomment the beacon script in `src/layouts/BaseLayout.astro`. (Unconsented Google Analytics 4 has been removed.)

## 2. Deploy Free on Cloudflare Pages (Recommended — supports 301 `_redirects`)
1. Push `bardeals-astro` to your GitHub repository.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Attach your custom domain `bardeals.at` (and `www.bardeals.at` → 301 to `bardeals.at`).
4. Cloudflare Pages automatically honors `public/_redirects`, preserving 100% of your legacy `.html` rankings via clean HTTP 301 redirects.

## 3. Submit Fresh Sitemap in Google Search Console
- Submit `https://bardeals.at/sitemap-index.xml` in Google Search Console (and remove the old static `sitemap.xml` reference once indexed).

## 4. Adding More Vienna (or Graz / Innsbruck / Salzburg) Venues
- Simply add an object to `src/data/venues.ts` and run `npm run build` — Astro automatically generates:
  - Both `/bars/<slug>/` (EN) and `/de/bars/<slug>/` (DE) pages with full `BarOrPub` + `Offer` JSON-LD
  - Homepage & District page live cards + interactive Leaflet map pins
  - Updated `sitemap-index.xml` & reciprocal `hreflang` links
