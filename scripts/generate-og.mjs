// Generates public/og.png — the home board, settled, at Open Graph size.
// Run against a local preview: `npm run preview` then `node scripts/generate-og.mjs`.
import { chromium } from 'playwright';

const base = process.env.BASE ?? 'http://localhost:4321';
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1, // matches og:image:width/height declared in PageShell
  reducedMotion: 'reduce', // capture the settled board, never the scramble
});

await page.goto(`${base}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
console.log('captured:', page.url(), '|', await page.title(), '|', (await page.locator('h1').first().innerText()).replace(/\s+/g, ' ').slice(0, 60));
await page.screenshot({ path: 'public/og.png' });

await browser.close();
console.log('public/og.png written');
