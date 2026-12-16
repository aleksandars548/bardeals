import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://bardeals.at';

let flattened = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    // Astro with trailingSlash:'always' turns `/foo.html` redirects into `dist/foo.html/index.html`.
    // On GitHub Pages, that causes `/foo.html` -> 301 -> `/foo.html/` -> 200 meta refresh (2 hops + conflicting noindex).
    // Flatten every `*.html/index.html` redirect directory into a single flat `*.html` file with clean canonical + immediate redirect.
    if (entry.name.endsWith('.html')) {
      const indexFile = path.join(full, 'index.html');
      if (fs.existsSync(indexFile)) {
        const html = fs.readFileSync(indexFile, 'utf8');
        const match = html.match(/url=([^">]+)/i) || html.match(/href="([^"]+)"/i);
        if (match) {
          const targetPath = match[1].startsWith('http')
            ? match[1].replace(SITE_URL, '')
            : match[1];
          const canonical = `${SITE_URL}${targetPath}`;
          const flatHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved to ${targetPath} | BarDeals.at</title><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0;url=${targetPath}"><script>window.location.replace(${JSON.stringify(targetPath)} + window.location.search + window.location.hash);</script></head><body><p>This page has permanently moved to <a href="${targetPath}">${canonical}</a>.</p></body></html>`;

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
console.log(`[flatten-html-redirects] Flattened ${flattened} legacy .html redirect files in dist/`);
