#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}" "${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence directory}"
/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
/usr/bin/time -p node --input-type=module <<'NODE'
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const runtime = join(process.env.HOME, '.local/share/omgithub-playwright');
const require = createRequire(join(runtime, 'package.json'));
let chromium;
try { ({ chromium } = require('playwright')); }
catch (error) { console.error('Browser automation is unavailable:', error.message); process.exit(75); }
let config;
try { config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8')); }
catch (error) { console.error('Browser configuration is unavailable:', error.message); process.exit(75); }
if (process.platform === 'linux') {
  try { process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim(); }
  catch (error) { console.error('Browser display is unavailable:', error.message); process.exit(75); }
}
const url = process.env.CAPTURE_URL;
const output = process.env.CAPTURE_DIR;
let browser;
let exitCode = 0;
const infrastructureError = error => /timeout|net::|navigation|browser.*(?:closed|launch)|target.*closed|connection.*refused|failed to launch/i.test(error?.message || '');
try {
  try { browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }); }
  catch (error) { console.error('Temporary browser launch failure:', error.message); process.exit(75); }
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    let page;
    try {
      page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      page.setDefaultTimeout(20000);
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      const response = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
      if (!response || !response.ok()) {
        const status = response?.status();
        console.error(`Preview navigation returned HTTP ${status ?? 'no response'}: ${url}`);
        exitCode = !status || [408, 429, 500, 502, 503, 504].includes(status) ? 75 : 1;
        break;
      }
      await page.locator('body').waitFor({ state: 'visible', timeout: 10000 });
      await page.waitForFunction(() => document.readyState === 'complete' && document.body && document.body.innerText.trim().length > 0, { timeout: 10000 });
      await page.waitForFunction(() => document.fonts.status === 'loaded', { timeout: 10000 });
      await page.waitForTimeout(700);
      const rendered = await page.evaluate(() => {
        const canvas = [...document.querySelectorAll('canvas')].some(node => node.width > 0 && node.height > 0 && node.getBoundingClientRect().width > 0);
        return { text: document.body.innerText.trim().length, canvas, width: document.documentElement.scrollWidth };
      });
      if (!rendered.text || !rendered.canvas) throw new Error('Page content did not render correctly: expected visible text and a rendered game canvas.');
      if (pageErrors.length) throw new Error(`Page runtime error: ${pageErrors.join('; ')}`);
      await page.screenshot({ path: join(output, `final-${name}.png`), fullPage: true, timeout: 30000 });
      console.log(`Saved ${name} screenshot at ${width}x${height}: ${join(output, `final-${name}.png`)}`);
      await page.close();
    } catch (error) {
      console.error(`${name} capture failed:`, error.message);
      exitCode = infrastructureError(error) ? 75 : 1;
      break;
    }
  }
} finally {
  if (browser) {
    try { await browser.close(); }
    catch (error) { console.error('Browser close failed:', error.message); if (!exitCode) exitCode = 75; }
  }
}
process.exit(exitCode);
function documentHasCanvasRequired() { return process.env.CAPTURE_REQUIRE_CANVAS === '1'; }
NODE
