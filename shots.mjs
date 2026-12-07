// Takes the entry's screenshots: serves game/ on a local port, opens each
// ?shot= preset in headless Chromium at 1280x720, and saves a JPEG.
// Run from the entry directory with the server already up:
//   node serve.ts --port 8091 &  node shots.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const shots = JSON.parse(readFileSync(new URL('./shots.json', import.meta.url), 'utf8'));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
for (const shot of shots) {
  await page.goto(`http://127.0.0.1:8091/${shot.query}`, { waitUntil: 'load' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `./screenshots/${shot.name}`, type: 'jpeg', quality: 84 });
  console.log(shot.name);
}
await browser.close();
