import adapter from '@sveltejs/adapter-static';

const single = process.env.PREVIEW_SINGLE === '1';

/** @type {import('@sveltejs/kit').Config} */
export default {
	kit: {
		adapter: adapter({ pages: single ? 'preview' : 'build', assets: single ? 'preview' : 'build', fallback: single ? undefined : '404.html' }),
		// The preview build packs everything into one HTML file so it can be shared as a single page.
		output: single ? { bundleStrategy: 'inline' } : {},
		inlineStyleThreshold: single ? Infinity : 0,
		// GitHub Pages serves the site under /<repo name>; the workflow sets BASE_PATH for that build.
		paths: { relative: true, base: single ? '' : process.env.BASE_PATH || '' }
	}
};
