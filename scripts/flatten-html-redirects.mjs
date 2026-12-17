import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://bardeals.at';
const TODAY_ISO = new Date().toISOString().slice(0, 10);

let flattened = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    // Flatten Astro's `*.html/index.html` redirect directories into clean single-hop flat `*.html` files
    // with full absolute URLs, canonical tag, instant meta-refresh + JS replace, and ZERO noindex.
    if (entry.name.endsWith('.html')) {
      const indexFile = path.join(full, 'index.html');
      if (fs.existsSync(indexFile)) {
        const html = fs.readFileSync(indexFile, 'utf8');
        const match = html.match(/url=([^">]+)/i) || html.match(/href="([^"]+)"/i);
        if (match) {
          const rawTarget = match[1].trim();
          const targetPath = rawTarget.startsWith('http')
            ? rawTarget.replace(SITE_URL, '')
            : rawTarget;
          const absoluteTarget = `${SITE_URL}${targetPath}`;
          const flatHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting to ${targetPath}</title><link rel="canonical" href="${absoluteTarget}"><meta http-equiv="refresh" content="0; url=${absoluteTarget}"><script>window.location.replace(${JSON.stringify(absoluteTarget)} + window.location.search + window.location.hash);</script></head><body><p>Moved permanently to <a href="${absoluteTarget}">${absoluteTarget}</a>.</p></body></html>`;

          fs.rmSync(full, { recursive: true, force: true });
          fs.writeFileSync(full, flatHtml, 'utf8');
          flattened++;
          continue;
        }
      }
    }

    walk(full);
  }
}

walk(distDir);
console.log(`[postbuild-seo] Flattened ${flattened} legacy .html redirect stubs in dist/`);

// Generate clean standalone dist/sitemap.xml from dist/sitemap-0.xml with YYYY-MM-DD <lastmod>
const sitemap0 = path.join(distDir, 'sitemap-0.xml');
const sitemapXml = path.join(distDir, 'sitemap.xml');
if (fs.existsSync(sitemap0)) {
  const xml = fs
    .readFileSync(sitemap0, 'utf8')
    .replace(/<lastmod>(\d{4}-\d{2}-\d{2})T[^<]+<\/lastmod>/g, `<lastmod>$1</lastmod>`)
    .replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${TODAY_ISO}</lastmod>`);
  fs.writeFileSync(sitemap0, xml, 'utf8');
  fs.writeFileSync(sitemapXml, xml, 'utf8');
  const urlCount = (xml.match(/<loc>/g) || []).length;
  console.log(`[postbuild-seo] Wrote dist/sitemap.xml & updated sitemap-0.xml (${urlCount} clean URLs, lastmod=${TODAY_ISO})`);
}
