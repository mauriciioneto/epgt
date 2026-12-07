import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const target = path.resolve('referencias/PROA');
await mkdir(target, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto('https://www.proa.org.br/', { waitUntil: 'networkidle', timeout: 120_000 });
await page.emulateMedia({ reducedMotion: 'reduce' });

await page.evaluate(async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const height = document.documentElement.scrollHeight;
  for (let y = 0; y < height; y += 700) {
    window.scrollTo(0, y);
    await wait(220);
  }
  window.scrollTo(0, 0);
  await wait(800);
  await Promise.all([...document.images].map((img) => img.complete
    ? Promise.resolve()
    : new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
      })));
  await document.fonts.ready;
});

await page.screenshot({ path: path.join(target, 'proa-full.png'), fullPage: true });

const viewportHeight = 1080;
const overlap = 100;
const step = viewportHeight - overlap;
const documentHeight = await page.evaluate(() => document.documentElement.scrollHeight);
let index = 1;

for (let y = 0; y < documentHeight; y += step) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await page.waitForTimeout(700);
  await page.screenshot({
    path: path.join(target, `proa-${String(index).padStart(2, '0')}.png`),
    fullPage: false,
  });
  index += 1;
}

console.log(JSON.stringify({ documentHeight, captures: index - 1, target }, null, 2));
await browser.close();
