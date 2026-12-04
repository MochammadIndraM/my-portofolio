// Screenshot + layout QA with Playwright (uses the locally installed Chrome).
//
//   node scripts/shoot.mjs --out <dir> [--base http://localhost:3100] [--paths /,/work/muatmuat]
//                          [--sizes 375x812,1440x900] [--modes motion,reduced,nojs]
//                          [--stops 0,#experience,#story@0.45] [--wait 6500] [--settle 900]
//
// Stops: a number = multiples of the viewport height, "#id" = top of that element,
// "#id@p" = progress p (0..1) through a tall pinned section.
// Reports console errors, horizontal scroll and visible text cut off at the viewport edge.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const argv = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, arr) => {
    if (a.startsWith('--'))
      acc.push([a.slice(2), arr[i + 1]?.startsWith('--') ? 'true' : (arr[i + 1] ?? 'true')]);
    return acc;
  }, []),
);
const base = argv.base ?? 'http://localhost:3100';
const out = argv.out ?? 'shots';
const paths = (argv.paths ?? '/').split(',');
const sizes = (argv.sizes ?? '375x812,1440x900').split(',').map((s) => s.split('x').map(Number));
const modes = (argv.modes ?? 'motion').split(',');
const stops = (argv.stops ?? '0').split(',');
const wait = Number(argv.wait ?? 1500);
const settle = Number(argv.settle ?? 900);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: argv.channel ?? 'chrome', headless: true });
let problems = 0;

for (const p of paths) {
  for (const [w, h] of sizes) {
    for (const mode of modes) {
      const ctx = await browser.newContext({
        viewport: { width: w, height: h },
        deviceScaleFactor: 1,
        reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference',
        javaScriptEnabled: mode !== 'nojs',
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto(base + p, { waitUntil: 'networkidle' });
      await page.waitForTimeout(wait);

      for (const [i, stop] of stops.entries()) {
        const y = await page.evaluate((s) => {
          const H = window.innerHeight;
          if (s.startsWith('#')) {
            const [sel, prog] = s.split('@');
            const el = document.querySelector(sel);
            if (!el) return 0;
            const top = el.getBoundingClientRect().top + window.scrollY;
            if (prog === undefined) return top;
            return top + Number(prog) * (el.offsetHeight - H);
          }
          return Number(s) * H;
        }, stop);
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(settle);
        const slug = p === '/' ? 'home' : p.replace(/\//g, '_').replace(/^_/, '');
        const file = path.join(out, `${slug}-${w}x${h}-${mode}-${String(i).padStart(2, '0')}.png`);
        await page.screenshot({ path: file });

        const report = await page.evaluate(() => {
          const W = document.documentElement.clientWidth;
          const hscroll = document.documentElement.scrollWidth > W + 1;
          const cut = [];
          const els = document.querySelectorAll(
            'main h1, main h2, main h3, main p, main li, main a, main button, footer p, footer a, .site-nav a',
          );
          for (const el of els) {
            if (el.closest('[data-offscreen-ok], details:not([open])')) continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.bottom < 0 || r.top > window.innerHeight) continue;
            const cs = getComputedStyle(el);
            if (cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
            if (r.right > W + 1 || r.left < -1) {
              cut.push(
                `${el.tagName.toLowerCase()}.${el.className || ''} "${(el.textContent || '').trim().slice(0, 40)}" [${Math.round(r.left)}→${Math.round(r.right)}]`,
              );
            }
          }
          return { hscroll, cut: cut.slice(0, 8) };
        });
        const tag = `${slug} ${w}x${h} ${mode} stop ${stop}`;
        if (report.hscroll) {
          problems++;
          console.log(`✗ ${tag}: horizontal scroll`);
        }
        if (report.cut.length) {
          problems++;
          console.log(`✗ ${tag}: cut off →\n    ${report.cut.join('\n    ')}`);
        }
        console.log(`  saved ${file}`);
      }
      if (errors.length) {
        problems++;
        console.log(
          `✗ ${p} ${w}x${h} ${mode}: console errors:\n    ${errors.slice(0, 6).join('\n    ')}`,
        );
      }
      await ctx.close();
    }
  }
}
await browser.close();
console.log(problems ? `\n${problems} problem(s) found` : '\nNo layout problems found');
process.exitCode = problems ? 1 : 0;
