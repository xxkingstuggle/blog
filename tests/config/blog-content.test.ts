import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { parse } from 'yaml';

const articles = readdirSync('src/content/blog')
	.filter((name) => /\.mdx?$/.test(name))
	.map((name) => {
		const source = readFileSync(`src/content/blog/${name}`, 'utf8');
		const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
		assert.ok(match, `${name} needs frontmatter`);
		return {
			slug: name.replace(/\.mdx?$/, ''),
			data: parse(match[1]) as Record<string, unknown>,
			body: match[2],
		};
	});

test('curated blog restores selected articles and keeps the synthetic workbench unlisted', () => {
	const listed = articles.filter(({ data }) => data.listed !== false && data.draft !== true);
	for (const slug of ['dim-wallpaper-macos-desktop-overlay', 'tintpane-chromium-pwa-theme-engine', 'zjx-download-native-architecture', 'webkit-assertions-over-visual-guessing']) {
		assert.ok(listed.some((article) => article.slug === slug), `missing restored article ${slug}`);
	}
	assert.equal(articles.find(({ slug }) => slug === 'ecom-rag-triage-eval-workbench')?.data.listed, false);
	for (const article of articles) {
		assert.equal(article.data.presentation, 'article');
		assert.ok(Number.isFinite(new Date(String(article.data.pubDate)).getTime()));
		if (article.data.updatedDate) {
			assert.ok(new Date(String(article.data.pubDate)) <= new Date(String(article.data.updatedDate)));
		}
		assert.doesNotMatch(article.body, /\/Users\/|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
		for (const match of article.body.matchAll(/\]\(\/posts\/([^/#)]+)\/?\)/g)) {
			assert.ok(articles.some(({ slug }) => slug === match[1]), `missing article ${match[1]}`);
		}
	}
});

test('home is article-first and public navigation has no resume or private entries', () => {
	const home = readFileSync('src/pages/index.astro', 'utf8');
	const header = readFileSync('src/components/SiteHeader.astro', 'utf8');
	const footer = readFileSync('src/components/SiteFooter.astro', 'utf8');
	assert.match(home, /<BlogIndex limit=\{8\}/);
	assert.doesNotMatch(home, /GalleryCard|WORKBENCH|gallery-hero/);
	for (const source of [header, footer]) {
		assert.doesNotMatch(source, /href=["']\/(?:about|admin|login|workbench)/);
	}
	assert.match(header, /label: '文章'/);
	assert.match(header, /label: '软件'/);
});

test('both legacy about URLs redirect without changing the authenticated API routing', () => {
	const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
		redirects: Array<{ source: string; destination: string; permanent: boolean }>;
	};
	for (const source of ['/about', '/about/']) {
		assert.deepEqual(config.redirects.find((rule) => rule.source === source), { source, destination: '/', permanent: true });
	}
	assert.match(readFileSync('src/pages/about.astro', 'utf8'), /Astro.redirect\('\/', 301\)/);
	assert.doesNotMatch(readFileSync('src/pages/sitemap.xml.ts', 'utf8'), /path: '\/about\/'/);
});

test('software gallery files exist and version caveats remain beside downloads', () => {
	const source = readFileSync('src/lib/software.ts', 'utf8');
	assert.equal([...source.matchAll(/^\t\tslug: '/gm)].length, 6);
	for (const match of source.matchAll(/src: '(\/media\/[^']+)'/g)) {
		assert.ok(existsSync(`public${match[1]}`), `missing image ${match[1]}`);
	}
	assert.match(source, /Mac 端为 v4\.0\.18，配套 Android 包为 v4\.0\.17/);
	assert.match(source, /没有连接 Android 真机/);
	assert.match(source, /插件清单仍写 3\.0\.0/);
	assert.match(source, /AGY 插件/);
	assert.match(source, /不能鉴定底层实际执行模型/);
	const template = readFileSync('src/pages/software/[slug].astro', 'utf8');
	assert.ok(template.indexOf('{product.availabilityNotice}') < template.indexOf('{product.downloads.map'));
	assert.doesNotMatch(source, /PUBLIC_WORKBENCH|独立设计|零损耗|零中断/);
});
