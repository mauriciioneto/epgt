import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const base = 'http://127.0.0.1:4173';
const routes = [
  '/', '/a-escola/', '/acessibilidade/', '/contato/', '/ensino-medio-tecnico/',
  '/cursos/administracao/', '/cursos/guia-de-turismo/',
  '/cursos/seguranca-cibernetica/', '/cursos/seguranca-do-trabalho/',
];
const output = path.resolve('qa');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [];
const revealPage = async (page) => page.evaluate(async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  for (let top = 0; top < document.documentElement.scrollHeight; top += 650) {
    window.scrollTo({ top, behavior: 'instant' });
    await wait(120);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  await wait(800);
});

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`${route}: ${message.text()}`); });
  page.on('pageerror', (error) => errors.push(`${route}: ${error.message}`));
  const response = await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded', timeout: 30_000 });
  await page.waitForTimeout(500);
  await revealPage(page);
  await page.evaluate(() => document.fonts.ready);
  if (!response?.ok()) errors.push(`${route}: HTTP ${response?.status()}`);
  const result = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelectorAll('h1').length,
    lang: document.documentElement.lang,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    clash: document.fonts.check('700 32px "Clash Grotesk"'),
    helvetica: document.fonts.check('400 16px "Helvetica Neue"'),
    bodyFont: getComputedStyle(document.body).fontFamily,
    missingAlt: [...document.images].filter((image) => !image.hasAttribute('alt')).length,
    brokenImages: [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).length,
    hiddenReveals: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity === '0').length,
  }));
  if (!result.title || result.h1 !== 1 || result.lang !== 'pt-BR' || result.overflow || result.missingAlt || result.brokenImages || result.hiddenReveals || !result.clash || !result.helvetica || !result.bodyFont.includes('Helvetica Neue')) {
    errors.push(`${route}: ${JSON.stringify(result)}`);
  }
  await page.close();
}

const desktop = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await desktop.goto(base, { waitUntil: 'domcontentloaded' });
await desktop.waitForTimeout(1_500);
await revealPage(desktop);
await desktop.locator('.intro-grid').screenshot({ path: path.join(output, 'epgt-tipografia-detalhe.png') });
await desktop.screenshot({ path: path.join(output, 'epgt-home-desktop.png'), fullPage: true });
await desktop.close();

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
await mobile.goto(base, { waitUntil: 'domcontentloaded' });
await mobile.waitForTimeout(1_500);
await mobile.locator('.menu-toggle').click();
if (!await mobile.locator('.main-nav').evaluate((node) => node.classList.contains('open'))) errors.push('/: mobile menu did not open');
await mobile.keyboard.press('Escape');
if (await mobile.locator('.main-nav').evaluate((node) => node.classList.contains('open'))) errors.push('/: mobile menu did not close on Escape');
await revealPage(mobile);
await mobile.screenshot({ path: path.join(output, 'epgt-home-mobile.png'), fullPage: true });
await mobile.close();

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Validated ${routes.length} routes with responsive typography, layout, and no browser errors.`);
