import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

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
  const { render, PRERENDER_ROUTES } = await import(pathToFileURL(entryPath).href);

  let ok = 0;
  for (const route of PRERENDER_ROUTES) {
    try {
      const appHtml = render(route);
      const html = template.replace('<!--ssr-outlet-->', appHtml);
      const outFile =
        route === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, route.replace(/^\//, ''), 'index.html');
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, html, 'utf-8');
      ok += 1;
    } catch (err) {
      console.error(`[prerender] Failed on route ${route}:`, err);
      throw err;
    }
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Pre-rendered ${ok} routes into dist/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
