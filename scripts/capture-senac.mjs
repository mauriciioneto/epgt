import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(projectRoot, 'referencias', 'SENAC');
const url = 'https://www.sp.senac.br/ensino-medio-tecnico/';
const viewport = { width: 1920, height: 1080 };

await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: process.env.PLAYWRIGHT_HEADED !== '1' });
try {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120_000 });
  await page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {});
  await page.waitForTimeout(1_000);

  const pageInfo = await page.evaluate(() => ({
    title: document.title,
    height: document.documentElement.scrollHeight,
    blocked: /access denied|acesso negado/i.test(document.body.innerText.slice(0, 1200)),
  }));
  const status = response?.status() ?? 0;

  if (status === 403 || pageInfo.blocked) {
    console.error(`O Senac recusou o acesso automatizado (HTTP ${status}). Nenhuma captura foi salva.`);
    console.error(`Título retornado: ${pageInfo.title || '(sem título)'}`);
    process.exitCode = 2;
  } else if (status >= 400) {
    console.error(`O site respondeu com HTTP ${status}. Nenhuma captura foi salva.`);
    process.exitCode = 2;
  } else {
    // Percorre a página para acionar imagens que carregam conforme a rolagem.
    for (let y = 0; y < pageInfo.height; y += 780) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
      await page.waitForTimeout(450);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(900);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.allSettled([...document.images].map((img) => img.decode?.()));
    });

    const documentHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({ path: path.join(output, 'senac-pagina-completa.png'), fullPage: true });

    const step = viewport.height - 100;
    const maxScroll = Math.max(0, documentHeight - viewport.height);
    const positions = [0];
    while (positions.at(-1) < maxScroll) positions.push(Math.min(positions.at(-1) + step, maxScroll));

    for (let index = 0; index < positions.length; index += 1) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), positions[index]);
      await page.waitForTimeout(650);
      await page.screenshot({
        path: path.join(output, `senac-${String(index + 1).padStart(2, '0')}.png`),
        fullPage: false,
      });
    }

    console.log(`Capturas salvas em ${output}: ${positions.length} imagens sequenciais e uma imagem completa.`);
    console.log(`Título: ${pageInfo.title} · Altura: ${documentHeight}px · Status: HTTP ${status}`);
  }
} finally {
  await browser.close();
}
