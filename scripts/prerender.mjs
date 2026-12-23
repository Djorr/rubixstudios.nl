import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteHead(template, meta) {
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeUrl = escapeHtml(meta.canonical);
  const safeImg = escapeHtml(meta.ogImage);

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${safeUrl}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${safeUrl}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${safeImg}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${safeImg}" />`);

  const extraScripts = (meta.jsonLd || [])
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n    ');

  html = html.replace('<!--ssr-head-->', extraScripts);
  return html;
}

function buildSitemapXml(entries) {
  const today = new Date().toISOString().slice(0, 10);
  const rows = entries
    .map(
      (e) => `  <url>
    <loc>${escapeHtml(e.canonical)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>
`;
}

async function main() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  if (!template.includes('<!--ssr-outlet-->')) {
    throw new Error('dist/index.html is missing the <!--ssr-outlet--> placeholder');
  }

  console.log('[prerender] Building SSR bundle...');
  await build({
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
  });

  const entryPath = path.join(ssrDir, 'entry-server.js');
  const { render, getRouteMeta, PRERENDER_ROUTES } = await import(pathToFileURL(entryPath).href);

  let ok = 0;
  const sitemapEntries = [];

  for (const route of PRERENDER_ROUTES) {
    try {
      const meta = getRouteMeta(route);
      const appHtml = render(route);
      const htmlWithHead = injectRouteHead(template, meta);
      const html = htmlWithHead.replace('<!--ssr-outlet-->', appHtml);
      const outFile =
        route === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, route.replace(/^\//, ''), 'index.html');
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, html, 'utf-8');
      sitemapEntries.push(meta);
      ok += 1;
    } catch (err) {
      console.error(`[prerender] Failed on route ${route}:`, err);
      throw err;
    }
  }

  // Generate fresh sitemap.xml with all 36 pre-rendered routes into both dist/ and public/
  const sitemapXml = buildSitemapXml(sitemapEntries);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Pre-rendered ${ok} routes with unique SEO/GEO head tags + generated sitemap.xml.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
