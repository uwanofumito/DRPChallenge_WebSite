// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
	// Public URL of the site (used for canonical links and social previews).
	site: 'https://www.drp-challenge.com',
	compressHTML: true,
	// The pages live under /drp-challenge/ so the files can be copied back and
	// forth with the lab site; on the stand-alone domain the root forwards there.
	redirects: {
		'/': '/drp-challenge/',
	},
});
