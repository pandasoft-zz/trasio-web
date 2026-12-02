// Makes the sample PDFs of a printed itinerary for the feature page:
// public/samples/itinerar-a4.pdf and itinerar-a5.pdf, from the public trip
// "Vranov, smyčka – Česká, železniční stanice" on the stage.
//
//   node scripts/clips/sample-pdf.mjs
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP } from './scenarios.mjs';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/samples');
const PLAN = 'deee7677-8add-49a6-847b-7b0a3ccdf94b';

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--lang=cs-CZ'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'cs-CZ', timezoneId: 'Europe/Prague' });
await ctx.addInitScript(() => { try { localStorage.setItem('i18nextLng', 'cs'); } catch (e) {} });
// The app opens the print dialog itself; page.pdf() prints instead.
await ctx.addInitScript(() => { window.print = () => {}; });
const page = await ctx.newPage();
fs.mkdirSync(OUT, { recursive: true });

for (const [template, label, file] of [['A4', 'Mapa a průběh · A4', 'itinerar-a4.pdf'], ['A5', 'Kapesní · A5', 'itinerar-a5.pdf']]) {
  await page.emulateMedia({ media: 'screen' });
  await page.goto(`${APP}/itinerary?plan=${PLAN}`);
  await page.getByRole('button', { name: 'Tisk' }).first().click();
  await page.getByText(label).click();
  await page.getByRole('button', { name: 'Vytvořit PDF' }).click();
  await page.getByText('Připraveno k tisku').waitFor({ timeout: 60000 });
  await page.waitForTimeout(3000);
  // The print styles of the app set the page size (@page).
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: path.join(OUT, file), preferCSSPageSize: true, printBackground: true, format: template });
  console.log(file, Math.round(fs.statSync(path.join(OUT, file)).size / 1024), 'kB');
}
await browser.close();
