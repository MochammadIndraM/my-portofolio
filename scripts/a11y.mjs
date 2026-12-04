// Accessibility audit with axe-core in the local Chrome (WCAG 2.1 A/AA + best practices).
//   node scripts/a11y.mjs [--base http://localhost:3100] [--paths /,/work/muatmuat] [--modes reduced,motion]
import { chromium } from 'playwright-core';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const argv = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, arr) => {
    if (a.startsWith('--')) acc.push([a.slice(2), arr[i + 1]]);
    return acc;
  }, []),
);
const base = argv.base ?? 'http://localhost:3100';
const paths = (argv.paths ?? '/,/work/muatmuat,/work/rsgm-unej').split(',');
const modes = (argv.modes ?? 'reduced,motion').split(',');
const sizes = (argv.sizes ?? '1440x900,375x812').split(',').map((s) => s.split('x').map(Number));

const browser = await chromium.launch({ channel: argv.channel ?? 'chrome', headless: true });
let total = 0;
for (const path of paths) {
  for (const mode of modes) {
    for (const [width, height] of sizes) {
      const ctx = await browser.newContext({
        viewport: { width, height },
        reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference',
      });
      const page = await ctx.newPage();
      await page.goto(base + path, { waitUntil: 'networkidle' });
      await page.waitForTimeout(mode === 'motion' ? 6500 : 500);
      await page.addScriptTag({ path: axePath });
      const result = await page.evaluate(async () =>
        axe.run(document, {
          runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
        }),
      );
      const v = result.violations;
      total += v.length;
      console.log(
        `${v.length ? '✗' : '✓'} ${path} ${mode} ${width}x${height}: ${v.length} violation(s)`,
      );
      for (const item of v) {
        console.log(`   - [${item.impact}] ${item.id}: ${item.help} (${item.nodes.length})`);
        item.nodes.slice(0, 3).forEach((n) => console.log(`       ${n.target.join(' ')}`));
      }
      await ctx.close();
    }
  }
}
await browser.close();
process.exitCode = total ? 1 : 0;
