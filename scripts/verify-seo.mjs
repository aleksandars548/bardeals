/**
 * Automated SEO, redirect, link, metadata, schema & sitemap verifier for BarDeals.at.
 * Run after `npm run build`: `node scripts/verify-seo.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const SITE = 'https://bardeals.at';

const REQUIRED_34_REDIRECTS = [
  ['bars.html', '/bars/'],
  ['de/bars.html', '/de/bars/'],
  ['blog.html', '/blog/'],
  ['de/blog.html', '/de/blog/'],
  ['clubs.html', '/vienna/late-night-happy-hour/'],
  ['de/clubs.html', '/de/wien/late-night-bars/'],
  ['blog/best-sports-bars-vienna-world-cup-2026.html', '/blog/best-sports-bars-vienna/'],
  ['de/blog/best-sports-bars-vienna-world-cup-2026.html', '/de/blog/beste-sportsbars-wien/'],
  ['blog/where-to-watch-eurovision-2026-vienna.html', '/blog/'],
  ['de/blog/where-to-watch-eurovision-2026-vienna.html', '/de/blog/'],
  ...[
    'admiral-arena-prater',
    'belushis',
    'bukowski-the-pub',
    'charlie-ps',
    'daiquiri-shotothek',
    'hard-rock-cafe-vienna',
    'jo-and-joe-vienna',
    'matiki-bar',
    'meinz-sportsbar',
    'santos-wieden',
    'the-long-hall',
    'the-short-hall',
  ].flatMap((slug) => [
    [`bars/${slug}.html`, `/bars/${slug}/`],
    [`de/bars/${slug}.html`, `/de/bars/${slug}/`],
  ]),
];

const PRIORITY_TITLE_CHECKS = [
  ['/', 'Happy Hour Vienna: Live Drink Deals & Cheap Bars | BarDeals'],
  ['/de/', 'Happy Hour Wien: Aktuelle Drink-Deals & Bars | BarDeals'],
  ['/bars/santos-wieden/', 'Santos Wieden Happy Hour Times & Cocktail Deals | BarDeals'],
  ['/de/bars/santos-wieden/', 'Santos Wieden Happy Hour Zeiten & Cocktail-Deals | BarDeals'],
  ['/bars/charlie-ps/', "Charlie P's Vienna: Medical Tuesday, Happy Hour & Quiz"],
  ['/de/bars/charlie-ps/', "Charlie P's Wien: Medical Tuesday, Happy Hour & Pub Quiz"],
  ['/bars/hard-rock-cafe-vienna/', 'Hard Rock Cafe Vienna Happy Hour & 20% Discount | BarDeals'],
  ['/de/bars/hard-rock-cafe-vienna/', 'Hard Rock Cafe Wien Happy Hour & 20% Rabatt | BarDeals'],
];

const PRIORITY_MAX60_ROUTES = [
  '/',
  '/de/',
  '/bars/',
  '/de/bars/',
  '/bars/santos-wieden/',
  '/de/bars/santos-wieden/',
  '/bars/charlie-ps/',
  '/de/bars/charlie-ps/',
  '/bars/hard-rock-cafe-vienna/',
  '/de/bars/hard-rock-cafe-vienna/',
  '/vienna/cheap-drinks/',
  '/de/wien/guenstig-trinken/',
  '/vienna/cocktail-happy-hour/',
  '/de/wien/cocktail-happy-hour/',
  '/vienna/bars-open-now/',
  '/de/wien/bars-jetzt-geoeffnet/',
  '/vienna/sports-bars/',
  '/de/wien/sportsbars/',
  '/blog/best-sports-bars-vienna/',
  '/de/blog/beste-sportsbars-wien/',
  '/blog/best-irish-pubs-pub-quiz-vienna/',
  '/de/blog/beste-irish-pubs-pub-quiz-wien/',
];

const INDEXED_ANCHORS = [
  'santos-wieden',
  'charlie-ps',
  'the-short-hall',
  'belushis',
  'hard-rock-cafe-vienna',
  'the-long-hall',
];

const DEMAND_TARGETS = [
  'daiquiri-shotothek',
  'bukowski-the-pub',
  'meinz-sportsbar',
  'admiral-arena-prater',
  'jo-and-joe-vienna',
  'matiki-bar',
];

const EN_INTENT_HUBS = [
  '/vienna/cheap-drinks/',
  '/vienna/cocktail-happy-hour/',
  '/vienna/bars-open-now/',
  '/vienna/sports-bars/',
  '/vienna/student-bars/',
  '/vienna/two-for-one-drinks/',
  '/vienna/beer-and-food-deals/',
  '/vienna/late-night-happy-hour/',
  '/vienna/group-bookings/',
];

const DE_INTENT_HUBS = [
  '/de/wien/guenstig-trinken/',
  '/de/wien/cocktail-happy-hour/',
  '/de/wien/bars-jetzt-geoeffnet/',
  '/de/wien/sportsbars/',
  '/de/wien/studentenbars/',
  '/de/wien/1-plus-1-drinks/',
  '/de/wien/bier-und-food-deals/',
  '/de/wien/late-night-bars/',
  '/de/wien/gruppenbuchung/',
];

const checks = [];
function record(name, pass, detail = '') {
  checks.push({ name, pass, detail });
}

function decodeHtml(str) {
  return str
    .replace(/&#38;/g, '&')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const allHtmlFiles = walkHtml(distDir);
const livePages = new Map(); // route -> { file, html }
const redirectStubs = new Map(); // relPath -> { file, html }

for (const file of allHtmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  if (rel === 'index.html' || rel.endsWith('/index.html')) {
    const route = rel === 'index.html' ? '/' : `/${rel.slice(0, -'index.html'.length)}`;
    livePages.set(route, { file, html });
  } else {
    redirectStubs.set(rel, { file, html });
  }
}

// 1. Verify all 34 required legacy .html redirect stubs
{
  const errs = [];
  for (const [legacyRel, targetRoute] of REQUIRED_34_REDIRECTS) {
    const stubPath = path.join(distDir, legacyRel);
    if (!fs.existsSync(stubPath) || !fs.statSync(stubPath).isFile()) {
      errs.push(`Missing flat redirect stub: ${legacyRel}`);
      continue;
    }
    const html = fs.readFileSync(stubPath, 'utf8');
    const absTarget = `${SITE}${targetRoute}`;
    if (/noindex/i.test(html)) errs.push(`Stub contains noindex: ${legacyRel}`);
    if (!html.includes(`<link rel="canonical" href="${absTarget}"`)) {
      errs.push(`Missing/wrong canonical in ${legacyRel} (expected ${absTarget})`);
    }
    if (!html.includes(`<meta http-equiv="refresh" content="0; url=${absTarget}"`)) {
      errs.push(`Missing/wrong meta refresh in ${legacyRel}`);
    }
    if (!html.includes(`window.location.replace("${absTarget}"`)) {
      errs.push(`Missing/wrong JS redirect in ${legacyRel}`);
    }
    if (!html.includes(`<a href="${absTarget}"`)) {
      errs.push(`Missing fallback <a> link in ${legacyRel}`);
    }
    if (!livePages.has(targetRoute)) {
      errs.push(`Redirect target does not exist in dist/: ${legacyRel} -> ${targetRoute}`);
    }
  }
  record(
    'Phase 1: 34 legacy .html redirect stubs (no noindex, absolute canonical/refresh/JS, valid target)',
    errs.length === 0,
    errs.length === 0 ? `${REQUIRED_34_REDIRECTS.length}/34 stubs OK (${redirectStubs.size} total stubs)` : errs.slice(0, 8).join('; ')
  );
}

// 2. Zero .html internal links & zero broken internal links / images
{
  const dotHtmlLinks = [];
  const brokenLinks = [];
  const brokenImages = [];
  const hrefRe = /href="(\/[^"#?]*)"/g;
  const srcRe = /<img[^>]+src="(\/[^"#?]*)"/g;

  for (const [route, { html }] of livePages.entries()) {
    for (const m of html.matchAll(hrefRe)) {
      const target = m[1];
      if (
        target.startsWith('/assets/') ||
        target.startsWith('/_astro/') ||
        target.startsWith('/favicon') ||
        /\.(png|ico|svg|css|js|webmanifest|webp|jpg|jpeg)$/i.test(target)
      ) {
        const assetFile = path.join(distDir, target.slice(1));
        if (!fs.existsSync(assetFile)) brokenLinks.push(`${route} -> ${target}`);
        continue;
      }
      if (target.endsWith('.html')) {
        dotHtmlLinks.push(`${route} -> ${target}`);
        continue;
      }
      const norm = target.endsWith('/') ? target : `${target}/`;
      if (!livePages.has(norm)) {
        brokenLinks.push(`${route} -> ${target}`);
      }
    }
    for (const m of html.matchAll(srcRe)) {
      const img = m[1];
      const imgFile = path.join(distDir, img.slice(1));
      if (!fs.existsSync(imgFile)) brokenImages.push(`${route} -> ${img}`);
    }
  }

  record(
    'Phase 2: Zero internal .html links across all live pages',
    dotHtmlLinks.length === 0,
    dotHtmlLinks.length === 0 ? `0 .html links across ${livePages.size} pages` : dotHtmlLinks.slice(0, 6).join('; ')
  );
  record(
    'Phase 2: Zero broken internal links or missing local images',
    brokenLinks.length === 0 && brokenImages.length === 0,
    brokenLinks.length === 0 && brokenImages.length === 0
      ? `All links & images resolve cleanly across ${livePages.size} pages`
      : [...brokenLinks, ...brokenImages].slice(0, 6).join('; ')
  );
}

// 3. Canonicals, reciprocal hreflang & static EN/DE switcher
{
  const errs = [];
  const hreflangMap = new Map();
  for (const [route, { html }] of livePages.entries()) {
    const can = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const expectedCan = `${SITE}${route}`;
    if (can !== expectedCan) errs.push(`Canonical mismatch on ${route}: got ${can}`);

    const enAlt = html.match(/<link rel="alternate" hreflang="en" href="([^"]+)"/)?.[1];
    const deAlt = html.match(/<link rel="alternate" hreflang="de-AT" href="([^"]+)"/)?.[1];
    const xdef = html.match(/<link rel="alternate" hreflang="x-default" href="([^"]+)"/)?.[1];
    if (!enAlt || !deAlt || !xdef) {
      errs.push(`Missing hreflang tags on ${route}`);
    } else {
      if (xdef !== enAlt) errs.push(`x-default != en on ${route}`);
      hreflangMap.set(route, { enAlt, deAlt });
    }

    // Verify static HTML language switcher links to exact counterpart
    const enRel = enAlt?.replace(SITE, '');
    const deRel = deAlt?.replace(SITE, '');
    if (enRel && !html.includes(`href="${enRel}"`) && !html.includes(`href="${enAlt}"`)) {
      errs.push(`Missing static EN switcher link on ${route}`);
    }
    if (deRel && !html.includes(`href="${deRel}"`) && !html.includes(`href="${deAlt}"`)) {
      errs.push(`Missing static DE switcher link on ${route}`);
    }
  }

  for (const [route, { enAlt, deAlt }] of hreflangMap.entries()) {
    const enRoute = enAlt.replace(SITE, '');
    const deRoute = deAlt.replace(SITE, '');
    if (!livePages.has(enRoute)) errs.push(`hreflang en target missing: ${route} -> ${enRoute}`);
    if (!livePages.has(deRoute)) errs.push(`hreflang de-AT target missing: ${route} -> ${deRoute}`);
    const counterpartRoute = route === enRoute ? deRoute : enRoute;
    const counter = hreflangMap.get(counterpartRoute);
    if (!counter || counter.enAlt !== enAlt || counter.deAlt !== deAlt) {
      errs.push(`Non-reciprocal hreflang between ${route} and ${counterpartRoute}`);
    }
  }

  record(
    'Phase 2: 100% self-referencing canonicals, reciprocal hreflang & static language switcher',
    errs.length === 0,
    errs.length === 0 ? `${livePages.size}/${livePages.size} pages verified` : errs.slice(0, 6).join('; ')
  );
}

// 4. Crawlability: Homepages, Directories, and Inbound Cross-Links to 6 Demand Venues
{
  const errs = [];
  const enBarRoutes = [...livePages.keys()].filter((r) => /^\/bars\/[^/]+\/$/.test(r));
  const deBarRoutes = [...livePages.keys()].filter((r) => /^\/de\/bars\/[^/]+\/$/.test(r));
  const enDistrictRoutes = [...livePages.keys()].filter((r) => /^\/vienna\/district\/[^/]+\/$/.test(r));
  const deDistrictRoutes = [...livePages.keys()].filter((r) => /^\/de\/wien\/bezirk\/[^/]+\/$/.test(r));

  const homeEn = livePages.get('/')?.html || '';
  const homeDe = livePages.get('/de/')?.html || '';
  for (const hub of [...EN_INTENT_HUBS, ...enDistrictRoutes, '/bars/', '/blog/']) {
    if (!homeEn.includes(`href="${hub}"`)) errs.push(`Homepage / missing static link to ${hub}`);
  }
  for (const hub of [...DE_INTENT_HUBS, ...deDistrictRoutes, '/de/bars/', '/de/blog/']) {
    if (!homeDe.includes(`href="${hub}"`)) errs.push(`Homepage /de/ missing static link to ${hub}`);
  }

  const dirEn = livePages.get('/bars/')?.html || '';
  const dirDe = livePages.get('/de/bars/')?.html || '';
  for (const bar of enBarRoutes) {
    if (!dirEn.includes(`href="${bar}"`)) errs.push(`/bars/ missing static link to ${bar}`);
  }
  for (const bar of deBarRoutes) {
    if (!dirDe.includes(`href="${bar}"`)) errs.push(`/de/bars/ missing static link to ${bar}`);
  }

  for (const langPrefix of ['', '/de']) {
    for (const demandSlug of DEMAND_TARGETS) {
      const targetHref = `href="${langPrefix}/bars/${demandSlug}/"`;
      const inboundCount = INDEXED_ANCHORS.filter((anchor) =>
        (livePages.get(`${langPrefix}/bars/${anchor}/`)?.html || '').includes(targetHref)
      ).length;
      if (inboundCount === 0) {
        errs.push(`Demand bar ${langPrefix}/bars/${demandSlug}/ has 0 inbound links from indexed anchors`);
      }
    }
  }

  record(
    'Phase 3: Static crawl links on /, /de/, /bars/, /de/bars/ & cross-links to 6 demand bars',
    errs.length === 0,
    errs.length === 0
      ? `${enBarRoutes.length} EN + ${deBarRoutes.length} DE bars linked statically; all 6 demand venues cross-linked`
      : errs.slice(0, 6).join('; ')
  );
}

// 5. Title & Meta Description lengths + Exact Priority Title Checks
{
  const titleErrs = [];
  const descErrs = [];
  const priorityErrs = [];

  for (const [route, expectedTitle] of PRIORITY_TITLE_CHECKS) {
    const html = livePages.get(route)?.html || '';
    const actual = decodeHtml(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() || '');
    if (actual !== expectedTitle) {
      priorityErrs.push(`${route}: expected "${expectedTitle}", got "${actual}"`);
    }
  }

  for (const [route, { html }] of livePages.entries()) {
    const title = decodeHtml(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() || '');
    const desc = decodeHtml(html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim() || '');
    const maxTitle = PRIORITY_MAX60_ROUTES.includes(route) ? 60 : 65;
    if (!title || title.length > maxTitle) {
      titleErrs.push(`${route} (${title.length}c > ${maxTitle}c): "${title}"`);
    }
    if (desc.length < 100 || desc.length > 160) {
      descErrs.push(`${route} (${desc.length}c): "${desc}"`);
    }
  }

  record(
    'Phase 4: Exact priority titles & mobile title length bounds (<=60 priority, <=65 all)',
    priorityErrs.length === 0 && titleErrs.length === 0,
    priorityErrs.length === 0 && titleErrs.length === 0
      ? `All ${livePages.size} titles within limits (8/8 exact priority matches)`
      : [...priorityErrs, ...titleErrs].slice(0, 6).join('; ')
  );
  record(
    'Phase 4: Meta descriptions between 100 and 160 chars across all live pages',
    descErrs.length === 0,
    descErrs.length === 0 ? `All ${livePages.size} descriptions within 100–160 chars` : descErrs.slice(0, 6).join('; ')
  );
}

// 6. Structured Data (JSON-LD)
{
  const schemaErrs = [];
  let totalBlocks = 0;

  for (const [route, { html }] of livePages.entries()) {
    const types = new Set();
    let faqCount = 0;
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      totalBlocks++;
      try {
        const parsed = JSON.parse(m[1]);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        for (const item of list) {
          if (item['@type']) types.add(item['@type']);
          if (item['@type'] === 'FAQPage' && Array.isArray(item.mainEntity)) {
            faqCount = item.mainEntity.length;
          }
        }
      } catch (e) {
        schemaErrs.push(`Invalid JSON-LD on ${route}: ${e.message}`);
      }
    }

    if (/^(\/de)?\/bars\/[^/]+\/$/.test(route)) {
      if (!types.has('BarOrPub')) schemaErrs.push(`Missing BarOrPub schema on ${route}`);
      if (!types.has('BreadcrumbList')) schemaErrs.push(`Missing BreadcrumbList schema on ${route}`);
      if (!types.has('FAQPage') || faqCount < 2) schemaErrs.push(`Missing/short FAQPage schema on ${route}`);
    }

    const isListHub =
      route === '/bars/' ||
      route === '/de/bars/' ||
      /^\/vienna\/district\/[^/]+\/$/.test(route) ||
      /^\/de\/wien\/bezirk\/[^/]+\/$/.test(route) ||
      EN_INTENT_HUBS.includes(route) ||
      DE_INTENT_HUBS.includes(route);

    if (isListHub) {
      if (!types.has('ItemList')) schemaErrs.push(`Missing ItemList schema on ${route}`);
      if (!types.has('BreadcrumbList')) schemaErrs.push(`Missing BreadcrumbList schema on ${route}`);
    }
  }

  record(
    'Phase 5: Valid JSON-LD (BarOrPub+FAQPage+BreadcrumbList on bars; ItemList+BreadcrumbList on hubs)',
    schemaErrs.length === 0,
    schemaErrs.length === 0 ? `${totalBlocks} JSON-LD blocks valid across ${livePages.size} pages` : schemaErrs.slice(0, 6).join('; ')
  );
}

// 7. sitemap.xml, sitemap-0.xml & robots.txt
{
  const indexablePages = [...livePages.entries()].filter(
    ([, { html }]) => !/<meta name="robots" content="noindex/i.test(html)
  );
  const indexableSet = new Set(indexablePages.map(([r]) => `${SITE}${r}`));
  const smErrs = [];
  for (const smName of ['sitemap.xml', 'sitemap-0.xml']) {
    const smPath = path.join(distDir, smName);
    if (!fs.existsSync(smPath)) {
      smErrs.push(`Missing dist/${smName}`);
      continue;
    }
    const xml = fs.readFileSync(smPath, 'utf8');
    if (!xml.includes('<urlset') || !xml.includes('</urlset>')) {
      smErrs.push(`Malformed XML wrapper in ${smName}`);
    }
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
    if (locs.length !== indexableSet.size) {
      smErrs.push(`${smName} URL count ${locs.length} != indexable pages ${indexableSet.size}`);
    }
    for (const loc of locs) {
      if (!loc.startsWith(`${SITE}/`) || !loc.endsWith('/') || loc.includes('.html')) {
        smErrs.push(`Invalid URL in ${smName}: ${loc}`);
      }
      if (!indexableSet.has(loc)) {
        smErrs.push(`Non-indexable or missing URL in ${smName}: ${loc}`);
      }
      if (/eurovision-2026|world-cup-2026/i.test(loc)) {
        smErrs.push(`Retired 2026 event URL in ${smName}: ${loc}`);
      }
    }
    if (lastmods.length !== locs.length || lastmods.some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d))) {
      smErrs.push(`Invalid or missing YYYY-MM-DD <lastmod> in ${smName}`);
    }
  }

  const robotsPath = path.join(distDir, 'robots.txt');
  const robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : '';
  if (!robots.includes('User-agent: *') || !robots.includes('Allow: /') || !robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) {
    smErrs.push('robots.txt missing required User-agent/Allow/Sitemap directives');
  }

  record(
    'Phase 6: sitemap.xml, sitemap-0.xml (clean URLs, YYYY-MM-DD lastmod, 0 .html) & robots.txt',
    smErrs.length === 0,
    smErrs.length === 0
      ? `${indexableSet.size} clean indexable canonical URLs in sitemap.xml (4 noindex legal pages excluded) + robots.txt OK`
      : smErrs.slice(0, 6).join('; ')
  );
}

console.log('\n=== BarDeals.at SEO Verification Report ===');
let passed = 0;
let failed = 0;
for (const c of checks) {
  const icon = c.pass ? 'PASS' : 'FAIL';
  if (c.pass) passed++;
  else failed++;
  console.log(`[${icon}] ${c.name}`);
  if (c.detail) console.log(`       ${c.detail}`);
}
console.log(`\nSummary: ${passed}/${checks.length} passed, ${failed} failed.\n`);
process.exit(failed === 0 ? 0 : 1);
