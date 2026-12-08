// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
	output: 'static',
	site: 'https://myzjx.com',
	trailingSlash: 'ignore',
	compressHTML: true,
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover',
	},
	build: {
		inlineStylesheets: 'always',
	},
	integrations: [mdx()],
});
