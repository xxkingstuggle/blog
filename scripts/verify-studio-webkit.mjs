import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { webkit } from 'playwright';

const origin = 'http://127.0.0.1:4373';
const listedArticles = readdirSync('src/content/blog')
	.filter((name) => /\.mdx?$/.test(name))
	.filter((name) => {
		const source = readFileSync(join('src/content/blog', name), 'utf8');
		const match = source.match(/^---\n([\s\S]*?)\n---/);
		assert.ok(match, `frontmatter missing in ${name}`);
		const data = parse(match[1]);
		return !data.draft && data.listed !== false;
	})
	.map((name) => `/posts/${name.replace(/\.mdx?$/, '')}/`);
const hiddenArticle = '/posts/ecom-rag-triage-eval-workbench/';
const expectedSoftware = ['usblinkmic', 'dim-wallpaper', 'zjx-download', 'tintpane', 'thought-navigator', 'route-lens']
	.map((slug) => `/software/${slug}/`);
const runtimeErrors = [];
const failedResponses = [];
const checkedLinks = new Set();
const results = [];
let serverOutput = '';
let browser;

mkdirSync('artifacts', { recursive: true });
const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4373'], {
	stdio: ['ignore', 'pipe', 'pipe'],
	detached: true,
	env: { ...process.env, ASTRO_PREVIEW_BACKGROUND: '1' },
});

const ready = new Promise((resolve, reject) => {
	const deadline = setTimeout(() => reject(new Error(`Preview startup timed out:\n${serverOutput}`)), 30000);
	const observe = (chunk) => {
		serverOutput += String(chunk);
		if (serverOutput.includes(origin)) {
			clearTimeout(deadline);
			resolve();
		}
	};
	server.stdout.on('data', observe);
	server.stderr.on('data', observe);
	server.once('error', (error) => { clearTimeout(deadline); reject(error); });
	server.once('exit', (code) => {
		clearTimeout(deadline);
		reject(new Error(`Preview exited (${code}):\n${serverOutput}`));
	});
});

function watchPage(page) {
	page.on('pageerror', (error) => runtimeErrors.push(`${page.url()}: ${error.message}`));
	page.on('response', (response) => {
		if (response.url().startsWith(origin) && response.status() >= 400 && !response.url().includes('/api/')) {
			failedResponses.push(`${response.status()} ${response.url()}`);
		}
	});
}

async function visit(page, path) {
	const response = await page.goto(`${origin}${path}`, { waitUntil: 'load' });
	assert.ok([200, 304].includes(response?.status() ?? 0), `${path}: unexpected status ${response?.status()}`);
	await page.evaluate(() => document.fonts.ready);
}

async function captureFullPage(page, path) {
	const broken = await page.evaluate(async () => {
		const step = Math.max(300, Math.floor(window.innerHeight * 0.75));
		for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
			window.scrollTo(0, y);
			await new Promise((resolve) => setTimeout(resolve, 45));
		}
		window.scrollTo(0, 0);
		const imgs = [...document.querySelectorAll('img')].filter((img) => img.offsetParent !== null);
		await Promise.all(
			imgs.map((img) =>
				img.complete ? img.decode?.().catch(() => {}) : new Promise((resolve) => {
					img.addEventListener('load', resolve, { once: true });
					img.addEventListener('error', resolve, { once: true });
				}),
			),
		);
		return imgs.filter((img) => img.naturalWidth === 0).map((img) => img.src);
	});
	assert.deepEqual(broken, [], `${path}: broken images`);
	await page.screenshot({ path, fullPage: true });
}

async function assertViewport(page, label) {
	const geometry = await page.evaluate(() => ({
		width: innerWidth,
		scroll: document.documentElement.scrollWidth,
		overflow: [...document.querySelectorAll('main *')].filter((element) => {
			const bounds = element.getBoundingClientRect();
			return bounds.width && (bounds.right > innerWidth + 2 || bounds.left < -2);
		}).slice(0, 6).map((element) => `${element.tagName}.${element.className}`),
	}));
	assert.ok(geometry.scroll <= geometry.width + 2, `${label}: ${JSON.stringify(geometry)}`);
}

async function assertInternalLinks(page) {
	const hrefs = await page.locator('a[href]').evaluateAll((links) => links
		.map((link) => link.getAttribute('href'))
		.filter((href) => href?.startsWith('/') || href?.startsWith('#')));
	for (const href of hrefs) {
		const url = new URL(href, page.url());
		const key = `${url.pathname}${url.hash}`;
		if (checkedLinks.has(key)) continue;
		checkedLinks.add(key);
		const path = decodeURIComponent(url.pathname).replace(/^\/+/, '');
		const candidates = [join('dist', path, 'index.html'), join('dist', path)];
		const file = candidates.find((candidate) => existsSync(candidate) && !candidate.endsWith('/'));
		assert.ok(file, `missing internal target ${key} linked from ${page.url()}`);
		if (url.hash) {
			const html = readFileSync(file, 'utf8');
			assert.ok(html.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `missing anchor ${key}`);
		}
	}
}

async function assertNavigation(page, path) {
	const expected = path.startsWith('/software') ? '/software/' : '/';
	for (const selector of ['.studio-primary-nav', '.studio-dock-links']) {
		assert.equal(await page.locator(`${selector} a[aria-current="page"]`).getAttribute('href'), expected);
		assert.equal(await page.locator(`${selector} a`).count(), 2);
	}
	const publicLinks = await page.locator('.site-header a, .studio-mobile-dock a, .site-footer a')
		.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
	assert.ok(publicLinks.every((href) => !/^\/(?:about|admin|login|workbench|tags|links|archive)(?:\/|$)/.test(href ?? '')));
}

async function assertMobileControls(page) {
	const targets = await page.locator('.studio-dock-links a, .studio-dock-menu > summary, .launch-view-tab, .launch-subnav-back, .launch-subnav-cta, .launch-download-item')
		.evaluateAll((elements) => elements.filter((element) => element.getClientRects().length)
			.map((element) => ({ text: element.textContent?.trim(), height: element.getBoundingClientRect().height })));
	assert.ok(targets.every((target) => target.height >= 43.5), `small touch target: ${JSON.stringify(targets)}`);
	const navPlacement = await page.locator('.studio-mobile-dock').evaluate((dock) => {
		const dockRect = dock.getBoundingClientRect();
		const mainRect = document.querySelector('main')?.getBoundingClientRect();
		return { dockBottom: dockRect.bottom, mainTop: mainRect?.top ?? 0 };
	});
	assert.ok(navPlacement.dockBottom <= navPlacement.mainTop + 2, `mobile header overlaps content: ${JSON.stringify(navPlacement)}`);
}

async function verifyPrivateApps(desktop, mobile) {
	await visit(desktop, '/admin-shell/apps/');
	assert.equal(await desktop.locator('.studio-app-card').count(), 3);
	assert.equal(await desktop.locator('.studio-app-preview').count(), 3);
	assert.equal(await desktop.locator('.studio-app-emblem').count(), 0);
	await assertViewport(desktop, 'private app index');

	let saved = { title: '', body: '' };
	let revision = 0;
	const history = [];
	await mobile.route('**/api/admin/session', (route) => route.fulfill({
		status: 200, contentType: 'application/json', body: JSON.stringify({ csrfToken: randomUUID() }),
	}));
	await mobile.route('**/api/admin/apps/studio-notes/documents/main**', async (route) => {
		const request = route.request();
		const path = new URL(request.url()).pathname;
		const reply = (data, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(data) });
		if (path.endsWith('/history')) return reply({ history: [...history].reverse() });
		if (path.endsWith('/restore')) return reply({ error: 'Restore is covered by Worker tests' }, 422);
		if (request.method() === 'GET') return reply({ content: saved, revision, updatedAt: revision ? new Date().toISOString() : null });
		if (request.method() === 'PUT') {
			const input = request.postDataJSON();
			if (input.expectedRevision !== revision) return reply({ error: 'conflict', code: 'revision_conflict' }, 409);
			saved = input.content;
			revision += 1;
			history.push({ revision, content: { ...saved }, savedAt: new Date().toISOString() });
			return reply({ content: saved, revision, updatedAt: new Date().toISOString(), saved: true });
		}
		return reply({ error: 'unsupported test request' }, 405);
	});
	await visit(mobile, '/admin-shell/apps/studio-notes/');
	await mobile.locator('#note-body:not([disabled])').waitFor();
	for (const selector of ['#note-body', '#note-title']) {
		assert.ok(await mobile.locator(selector).evaluate((element) => parseFloat(getComputedStyle(element).fontSize)) >= 16, `${selector} needs 16px on mobile`);
	}
	await mobile.locator('#note-title').fill('本地模拟测试');
	await mobile.locator('#note-body').fill('只写入模拟 API，不接触真实便笺。');
	await mobile.waitForFunction(() => document.querySelector('#note-status')?.textContent?.includes('所有修改已保存'));
	assert.equal(saved.title, '本地模拟测试');
	assert.equal(saved.body, '只写入模拟 API，不接触真实便笺。');
	assert.ok(revision >= 1);
	await mobile.locator('#note-history').click();
	await mobile.locator('#note-history-panel:not([hidden])').waitFor();
	assert.ok(await mobile.locator('#note-history-list li').count() >= 1);

	saved = { title: '另一页面', body: '模拟远端已保存的更新' };
	revision += 1;
	await mobile.evaluate(() => window.dispatchEvent(new Event('focus')));
	await mobile.waitForFunction(() => document.querySelector('#note-title')?.value === '另一页面');
	assert.equal(await mobile.locator('#note-body').inputValue(), '模拟远端已保存的更新');

	mobile.on('dialog', (dialog) => dialog.accept());
	await mobile.locator('#note-import-file').setInputFiles({
		name: 'studio-backup.json',
		mimeType: 'application/json',
		buffer: Buffer.from(JSON.stringify({
			format: 'myzjx-private-app/v1', appId: 'studio-notes', documentKey: 'main',
			content: { title: '导入测试', body: '从模拟备份恢复' },
		})),
	});
	await mobile.waitForFunction(() => document.querySelector('#note-status')?.textContent?.includes('所有修改已保存'));
	assert.equal(saved.title, '导入测试');
	await mobile.evaluate((currentRevision) => {
		localStorage.setItem('myzjx:studio-notes:unsynced:v1', JSON.stringify({
			title: '本地草稿恢复', body: '模拟离线内容', baseRevision: currentRevision, timestamp: Date.now(),
		}));
	}, revision);
	await mobile.reload({ waitUntil: 'load' });
	await mobile.waitForFunction(() => document.querySelector('#note-status')?.textContent?.includes('所有修改已保存'));
	assert.equal(saved.title, '本地草稿恢复');
	assert.equal(saved.body, '模拟离线内容');
	assert.equal(await mobile.evaluate(() => localStorage.getItem('myzjx:studio-notes:unsynced:v1')), null);
	await assertViewport(mobile, 'private notes');
	await mobile.screenshot({ path: 'artifacts/blog-notes-mobile.png', fullPage: true });
}

async function run() {
	await ready;
	browser = await webkit.launch({ headless: true });
	const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
	const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
	watchPage(desktop);
	watchPage(mobile);

	await visit(desktop, '/posts/');
	const archiveLinks = await desktop.locator('.article-row').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
	assert.deepEqual([...archiveLinks].sort(), [...listedArticles].sort());
	const dates = await desktop.locator('.article-row time').evaluateAll((elements) => elements.map((element) => element.getAttribute('datetime')));
	assert.deepEqual(dates, [...dates].sort().reverse());
	await visit(desktop, '/');
	assert.equal(await desktop.locator('main .gallery-card, main .gallery-hero').count(), 0);
	assert.deepEqual(await desktop.locator('.article-row').evaluateAll((links) => links.map((link) => link.getAttribute('href'))), archiveLinks.slice(0, 8));
	assert.ok(await desktop.locator('a.blog-more').isVisible());

	await desktop.locator('.studio-primary-nav a[href="/software/"]').click();
	await desktop.waitForURL(`${origin}/software/`);
	const softwareLinks = await desktop.locator('.gallery-card').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
	assert.deepEqual(softwareLinks, expectedSoftware);
	await assertNavigation(desktop, '/software/');
	await desktop.locator('.studio-primary-nav a[href="/"]').click();
	await desktop.waitForURL(`${origin}/`);
	await assertNavigation(desktop, '/');

	for (const resource of ['/rss.xml', '/sitemap.xml']) {
		const response = await fetch(`${origin}${resource}`);
		assert.equal(response.status, 200);
		const xml = await response.text();
		for (const article of listedArticles) assert.ok(xml.includes(`https://myzjx.com${article}`), `${resource} misses ${article}`);
		assert.ok(!xml.includes(hiddenArticle), `${resource} contains unlisted article`);
		assert.ok(!xml.includes('https://myzjx.com/about/'), `${resource} contains retired about page`);
	}
	await visit(desktop, hiddenArticle);
	assert.equal(await desktop.locator('meta[name="robots"][content*="noindex"]').count(), 1);
	assert.equal(await desktop.locator('.next-article-card').count(), 0);
	await desktop.goto(`${origin}/about/`);
	await desktop.waitForURL(`${origin}/`);
	assert.equal(await desktop.locator('main h1').textContent(), '文章');

	const routes = ['/', '/posts/', '/software/', ...listedArticles, ...expectedSoftware];
	for (const width of [1440, 768, 390, 320]) {
		const page = width > 720 ? desktop : mobile;
		await page.setViewportSize({ width, height: width > 720 ? 900 : 844 });
		for (const theme of ['light', 'dark']) {
			await page.context().addCookies([{ name: 'xingx-color-mode', value: theme, url: origin }]);
			for (const path of routes) {
				await visit(page, path);
				assert.equal(await page.locator('main h1').count(), 1, `one h1: ${path}`);
				assert.equal(await page.locator('html').getAttribute('data-color-mode'), theme);
				assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `https://myzjx.com${path}`);
				await assertViewport(page, `${width}px ${theme} ${path}`);
				await assertNavigation(page, path);
				await assertInternalLinks(page);
				if (width <= 720) await assertMobileControls(page);
				if (path.startsWith('/posts/') && path !== '/posts/') {
					assert.equal(await page.locator('.article-prose').count(), 1);
					assert.equal(await page.locator('.article-rail, .article-mobile-toc').count(), 0);
					assert.equal(await page.locator('meta[name="robots"][content*="noindex"]').count(), 0);
				}
			}
			results.push(`${width}px ${theme}: ${routes.length} public routes passed`);
		}
	}

	await desktop.setViewportSize({ width: 1440, height: 900 });
	await desktop.context().addCookies([{ name: 'xingx-color-mode', value: 'light', url: origin }]);
	await visit(desktop, '/');
	await captureFullPage(desktop, 'artifacts/blog-home-desktop.png');
	await desktop.locator('.site-header [data-theme-value="dark"]').click();
	await desktop.waitForFunction(() => document.documentElement.dataset.colorMode === 'dark');
	await desktop.reload();
	assert.equal(await desktop.locator('html').getAttribute('data-color-mode'), 'dark');
	await captureFullPage(desktop, 'artifacts/blog-home-dark.png');
	await desktop.locator('.site-header [data-theme-value="light"]').click();
	await visit(desktop, '/software/');
	await captureFullPage(desktop, 'artifacts/blog-software-desktop.png');
	await visit(desktop, '/posts/single-domain-private-digital-space/');
	await captureFullPage(desktop, 'artifacts/blog-article-desktop.png');

	await visit(desktop, '/software/usblinkmic/');
	const tabs = desktop.locator('[data-stage-tab]');
	assert.equal(await tabs.count(), 4);
	await tabs.first().focus();
	await desktop.keyboard.press('ArrowRight');
	assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true');
	assert.equal(await desktop.locator('[data-stage-pane="1"]').isVisible(), true);
	for (let index = 0; index < await tabs.count(); index += 1) {
		await tabs.nth(index).click();
		assert.equal(await desktop.locator(`[data-stage-pane="${index}"]`).isVisible(), true);
		assert.equal(await desktop.locator('[data-stage-pane]:not([hidden])').count(), 1);
	}
	await tabs.first().click();
	await captureFullPage(desktop, 'artifacts/blog-usblinkmic-desktop.png');

	await mobile.setViewportSize({ width: 390, height: 844 });
	await mobile.context().addCookies([{ name: 'xingx-color-mode', value: 'light', url: origin }]);
	await visit(mobile, '/');
	await captureFullPage(mobile, 'artifacts/blog-home-mobile.png');
	await mobile.locator('.studio-dock-menu > summary').click();
	await mobile.locator('.studio-dock-panel-appearance [data-theme-value="dark"]').click();
	await mobile.waitForFunction(() => document.documentElement.dataset.colorMode === 'dark');
	await mobile.locator('.studio-dock-menu > summary').click();
	await captureFullPage(mobile, 'artifacts/blog-home-mobile-dark.png');
	await mobile.locator('.studio-dock-links a[href="/software/"]').click();
	await mobile.waitForURL(`${origin}/software/`);
	await assertNavigation(mobile, '/software/');
	await captureFullPage(mobile, 'artifacts/blog-software-mobile.png');
	await visit(mobile, '/software/usblinkmic/');
	await captureFullPage(mobile, 'artifacts/blog-usblinkmic-mobile.png');
	await visit(mobile, '/posts/single-domain-private-digital-space/');
	await captureFullPage(mobile, 'artifacts/blog-article-mobile.png');
	await verifyPrivateApps(desktop, mobile);

	assert.deepEqual(runtimeErrors, []);
	assert.deepEqual(failedResponses, []);
	results.push(`RSS, sitemap, redirects and ${checkedLinks.size} internal links passed`);
	results.push('Theme persistence, mobile navigation, gallery keyboard/click switching passed');
	results.push('Private app shell and mocked notes save/history/refresh/import/recovery passed');
	results.push('No production login or private data accessed; no real iPhone or software device testing performed');
	writeFileSync('artifacts/blog-webkit-results.txt', `${results.join('\n')}\n`);
	console.log(results.join('\n'));
	console.log('Blog WebKit verification PASS');
}

try {
	await run();
} finally {
	await browser?.close();
	writeFileSync('artifacts/blog-preview.log', serverOutput);
	if (server.pid) {
		try {
			process.kill(-server.pid, 'SIGTERM');
		} catch (error) {
			if (error.code !== 'ESRCH') throw error;
		}
	}
}
