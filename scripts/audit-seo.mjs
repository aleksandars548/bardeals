import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const PUBLIC_REDIRECTS = path.resolve('public/_redirects');

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else if (ent.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

function decodeHtml(s) {
  return s
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
}

const files = walk(DIST).sort();
const errors = [];
const warnings = [];
let faqSchemas = 0;
let faqPairs = 0;
let faqMismatches = 0;
let brokenLinks = 0;
let brokenImages = 0;
const canonicalMap = new Map();

for (const file of files) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const head = (html.match(/<head[^>]*>([\s\S]*?)<\/head>/i) || [])[1] || '';
  const isNoindex = /name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(head);

  const title = decodeHtml((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
  const desc = decodeHtml((head.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) || [])[1] || '').trim();
  const canonical = (head.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) || [])[1] || '';
  const h1Count = (html.match(/<h1\b/gi) || []).length;

  if (!title) errors.push(`${rel}: missing <title>`);
  if (!desc) errors.push(`${rel}: missing meta description`);
  if (!canonical) errors.push(`${rel}: missing canonical`);
  if (h1Count !== 1) errors.push(`${rel}: expected 1 H1, found ${h1Count}`);
  if (/\b(Vienna\s+Vienna|Wien\s+Wien)\b/i.test(title) || /\b(Vienna\s+Vienna|Wien\s+Wien)\b/i.test(desc)) {
    errors.push(`${rel}: duplicate city name in title/desc -> "${title}"`);
  }
  if (!isNoindex && title.length > 72) {
    warnings.push(`${rel}: long title (${title.length} chars) -> ${title}`);
  }

  const hreflangMatches = [...head.matchAll(/<link[^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["']/gi)];
  const hreflangs = Object.fromEntries(hreflangMatches.map((m) => [m[1], m[2]]));
  if (!isNoindex) {
    for (const code of ['en', 'de', 'de-AT', 'x-default']) {
      if (!hreflangs[code]) errors.push(`${rel}: missing hreflang="${code}"`);
    }
    canonicalMap.set(canonical, { rel, hreflangs });
  } else if (hreflangMatches.length > 0) {
    errors.push(`${rel}: noindex page should not emit hreflang`);
  }

  // Visible text for FAQ verification
  const visible = decodeHtml(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
  );

  // JSON-LD check
  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!isNoindex && scripts.length < 2) {
    warnings.push(`${rel}: only ${scripts.length} JSON-LD blocks`);
  }
  for (const m of scripts) {
    try {
      const obj = JSON.parse(m[1]);
      if (obj['@type'] === 'FAQPage') {
        faqSchemas++;
        for (const item of obj.mainEntity || []) {
          faqPairs++;
          const q = String(item.name || '').replace(/\s+/g, ' ').trim();
          const a = String(item.acceptedAnswer?.text || '').replace(/\s+/g, ' ').trim();
          if (!visible.includes(q) || !visible.includes(a)) {
            faqMismatches++;
            errors.push(`${rel}: FAQ mismatch for "${q}"`);
          }
        }
      }
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }

  // Internal link check
  for (const m of html.matchAll(/\bhref=["'](\/[^"'#?]*)/g)) {
    const target = m[1];
    if (target.startsWith('//')) continue;
    const candidate = target.endsWith('/')
      ? path.join(DIST, target, 'index.html')
      : path.join(DIST, target);
    const altCandidate = path.join(DIST, target, 'index.html');
    if (!fs.existsSync(candidate) && !fs.existsSync(altCandidate)) {
      brokenLinks++;
      errors.push(`${rel}: broken internal link ${target}`);
    }
  }

  // Local image check
  for (const m of html.matchAll(/<img[^>]*src=["'](\/[^"']+)["'][^>]*>/gi)) {
    const src = m[1];
    const full = path.join(DIST, src);
    if (!fs.existsSync(full)) {
      brokenImages++;
      errors.push(`${rel}: missing image ${src}`);
    }
    if (/Vienna\s+Vienna|Wien\s+Wien/i.test(m[0])) {
      errors.push(`${rel}: duplicate city in img alt -> ${m[0]}`);
    }
  }
}

// Reciprocal hreflang check
let reciprocalChecked = 0;
for (const [url, info] of canonicalMap.entries()) {
  for (const altUrl of [info.hreflangs.en, info.hreflangs.de]) {
    if (!altUrl) continue;
    reciprocalChecked++;
    const partner = canonicalMap.get(altUrl);
    if (!partner) {
      errors.push(`${info.rel}: hreflang target ${altUrl} not found in built indexable pages`);
    } else if (partner.hreflangs.en !== info.hreflangs.en || partner.hreflangs.de !== info.hreflangs.de) {
      errors.push(`${info.rel}: non-reciprocal hreflang with ${altUrl}`);
    }
  }
}

// Sitemap check
const sitemapXml = fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const lastmodCount = (sitemapXml.match(/<lastmod>/g) || []).length;
for (const su of sitemapUrls) {
  if (/\/(404|impressum|privacy|datenschutz)\b/.test(su)) {
    errors.push(`sitemap-0.xml contains noindex/error URL: ${su}`);
  }
  if (!canonicalMap.has(su)) {
    errors.push(`sitemap-0.xml URL not in built indexable pages: ${su}`);
  }
}
if (lastmodCount !== sitemapUrls.length) {
  errors.push(`sitemap-0.xml lastmod count (${lastmodCount}) !== url count (${sitemapUrls.length})`);
}

// Redirects check
const redirectsText = fs.readFileSync(PUBLIC_REDIRECTS, 'utf8');
let redirectTargetsChecked = 0;
for (const line of redirectsText.split(/\r?\n/)) {
  const clean = line.trim();
  if (!clean || clean.startsWith('#')) continue;
  const parts = clean.split(/\s+/);
  const dest = parts[1];
  if (dest && dest.startsWith('/')) {
    redirectTargetsChecked++;
    const p = dest.endsWith('/') ? path.join(DIST, dest, 'index.html') : path.join(DIST, dest);
    if (!fs.existsSync(p)) {
      errors.push(`_redirects target missing in dist: ${dest}`);
    }
  }
}

console.log('=== BARDEALS.AT V2 (ASTRO) FULL TECHNICAL SEO AUDIT ===');
console.log(`Total HTML pages built:       ${files.length}`);
console.log(`Indexable pages audited:      ${canonicalMap.size}`);
console.log(`Sitemap URLs (with lastmod):  ${sitemapUrls.length} (${lastmodCount} lastmod)`);
console.log(`Reciprocal hreflang checks:   ${reciprocalChecked}`);
console.log(`FAQPage schemas / Q&A pairs:  ${faqSchemas} schemas / ${faqPairs} pairs (${faqMismatches} mismatches)`);
console.log(`301 redirect targets verified:${redirectTargetsChecked}`);
console.log(`Broken internal links / imgs: ${brokenLinks} links / ${brokenImages} images`);
console.log(`Errors: ${errors.length} | Warnings: ${warnings.length}`);
if (warnings.length) {
  console.log('\nWarnings:');
  for (const w of warnings) console.log('  - ' + w);
}
if (errors.length) {
  console.log('\nErrors:');
  for (const e of errors) console.log('  - ' + e);
  process.exit(1);
}
