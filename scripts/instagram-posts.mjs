import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('https://www.instagram.com/eeepgiseldateixeira/', { waitUntil: 'domcontentloaded', timeout: 90_000 });
await page.waitForTimeout(8_000);
const links = await page.locator('a[href*="/p/"], a[href*="/reel/"]').evaluateAll((nodes) => [...new Set(nodes.map((node) => node.href))]);
console.log(JSON.stringify(links.slice(0, 6), null, 2));
await browser.close();
