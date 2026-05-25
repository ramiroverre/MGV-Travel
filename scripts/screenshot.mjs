import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const imagesDir = join(root, 'images');

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

function serve(port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let path = join(root, decodeURIComponent((req.url || '/').split('?')[0]));
      if (path.endsWith('/') || !extname(path)) path = join(path, 'index.html');
      if (!path.startsWith(root)) {
        res.writeHead(403);
        res.end();
        return;
      }
      try {
        const data = readFileSync(path);
        res.writeHead(200, { 'Content-Type': MIME[extname(path)] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end();
      }
    });
    server.listen(port, () => resolve(server));
  });
}

async function capture(label) {
  if (!existsSync(imagesDir)) mkdirSync(imagesDir, { recursive: true });
  const server = await serve(8765);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('http://127.0.0.1:8765/index.html', { waitUntil: 'networkidle', timeout: 60000 });

  const sections = [
    { id: 'inicio', file: `${label}-hero.png` },
    { id: 'destinos', file: `${label}-destinos.png` },
    { id: 'galeria', file: `${label}-galeria.png` },
    { id: 'resenas', file: `${label}-resenas.png` },
    { id: 'nosotros', file: `${label}-nosotros.png` },
  ];

  await page.screenshot({ path: join(imagesDir, `${label}-fullpage.png`), fullPage: true });

  for (const { id, file } of sections) {
    const el = page.locator(`#${id}`);
    if (await el.count()) {
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await el.screenshot({ path: join(imagesDir, file) });
    }
  }

  const broken = await page.evaluate(() => {
    return [...document.querySelectorAll('img')].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => ({
      src: img.src,
      alt: img.alt,
    }));
  });
  console.log(JSON.stringify({ label, broken }, null, 2));

  await browser.close();
  server.close();
}

const label = process.argv[2] || 'before';
await capture(label);
