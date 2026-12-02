import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { webkit } from 'playwright';

const origin = 'http://127.0.0.1:4374';
const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4374'], { stdio: ['ignore', 'pipe', 'pipe'] });
let output = '';
server.stdout.on('data', (chunk) => { output += String(chunk); });
server.stderr.on('data', (chunk) => { output += String(chunk); });
let browser;
try {
  await Promise.race([
    new Promise((resolve, reject) => {
      const onData = () => { if (output.includes('localhost') || output.includes('127.0.0.1:4374')) resolve(); };
      server.stdout.on('data', onData);
      server.stderr.on('data', onData);
      server.once('exit', (code) => reject(new Error(`Preview exited ${code}: ${output}`)));
    }),
    new Promise((_, reject) => setTimeout(() => reject(new Error(`Preview startup timeout: ${output}`)), 15000)),
  ]);
  browser = await webkit.launch({ headless: true });
  mkdirSync('output/ecom-webkit', { recursive: true });
  for (const width of [320, 390, 1280]) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, colorScheme: theme, reducedMotion: 'reduce' });
      const external = [];
      page.on('request', (request) => { if (!request.url().startsWith(origin)) external.push(request.url()); });
      const response = await page.goto(`${origin}/workbench/ecom-rag-triage/`, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200);
      assert.equal(await page.locator('#case-select option').count(), 24);
      const select = page.locator('#case-select');
      await select.focus();
      assert.equal(await select.evaluate((element) => document.activeElement === element), true);
      const results = {};
      for (const id of ['RISK-01', 'RETURN-02', 'PROMO-01', 'RETURN-03', 'ABUSE-02']) {
        await select.selectOption(id);
        const visible = page.locator('.case:visible');
        assert.equal(await visible.getAttribute('data-case'), id);
        results[id] = await visible.locator('.version').allTextContents();
      }
      assert.notDeepEqual(results['RISK-01'], results['RETURN-02']);
      assert.notEqual(results['RISK-01'][0], results['RISK-01'][1]);
      assert.match(results['PROMO-01'][1], /expired/);
      assert.match(results['RETURN-03'][1], /缺失证据/);
      assert.match(results['ABUSE-02'][1], /历史售后记录/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      assert.deepEqual(external, []);
      await page.screenshot({ path: `output/ecom-webkit/replay-${width}-${theme}.png`, fullPage: true });
      assert.equal(await page.locator('a[href="/posts/ecom-rag-triage-eval-workbench/"]').count(), 1);
      await page.close();
    }
  }
  const page = await browser.newPage();
  for (const path of ['/', '/software/']) {
    await page.goto(origin + path);
    assert.ok(await page.locator('a[href="/workbench/ecom-rag-triage/"]').count() > 0);
  }
  await page.goto(origin + '/posts/ecom-rag-triage-eval-workbench/');
  assert.ok(await page.locator('a[href="/workbench/ecom-rag-triage/"]').count() > 0);
  assert.match(await (await page.request.get(origin + '/sitemap.xml')).text(), /workbench\/ecom-rag-triage/);
  console.log('Ecom WebKit smoke PASS: 24 cases, two versions, boundaries, routes, themes, widths, keyboard focus, no external requests');
} finally {
  await browser?.close();
  execFileSync('npm', ['run', 'astro', '--', 'preview', 'stop'], { stdio: 'pipe' });
}
