// Renders the code-built project mockups (components/mockups) into
// public/projects/<screen-id>.png at 1200×1584 (card ratio 1:1.32, PRD spec).
// Cards then use next/image (AVIF/WebP), which is far cheaper to lay out and
// raster than ~1,000 DOM nodes. Drop real screenshots in with the same file
// names (png/jpg/webp/avif) to replace a mockup.
//
//   1. npm run build && npm start   (or next start -p 3100)
//   2. node scripts/render-mockups.mjs  (shoots the internal /mockups page) [--base http://localhost:3100] [--force]
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'projects');
const base = process.argv.includes('--base')
  ? process.argv[process.argv.indexOf('--base') + 1]
  : 'http://localhost:3100';
const force = process.argv.includes('--force');
mkdirSync(outDir, { recursive: true });

const hasReal = (id) =>
  ['avif', 'webp', 'jpg', 'jpeg'].some((ext) => existsSync(path.join(outDir, `${id}.${ext}`)));

const css = '.site-nav, .skip-link { display: none !important; }';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1400, height: 1000 },
  deviceScaleFactor: 2,
});
const page = await ctx.newPage();
const shoot = async (url, selector, idOf) => {
  await page.goto(base + url, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: css });
  await page.evaluate(() => document.fonts.ready);
  for (const el of await page.$$(selector)) {
    const id = await idOf(el);
    if (!id) continue;
    const file = path.join(outDir, `${id}.png`);
    if (hasReal(id)) {
      console.log(`- ${id}: real screenshot present, skipped`);
      continue;
    }
    if (existsSync(file) && !force) {
      console.log(`- ${id}: exists (use --force to re-render)`);
      continue;
    }
    await el.scrollIntoViewIfNeeded();
    await el.screenshot({ path: file });
    console.log(`✓ ${path.relative(root, file)}`);
  }
};

await shoot('/mockups', '[data-shot]', (el) => el.getAttribute('data-shot'));
await browser.close();
