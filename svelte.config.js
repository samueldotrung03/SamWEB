import adapter from '@sveltejs/adapter-static';

const single = process.env.PREVIEW_SINGLE === '1';

/** @type {import('@sveltejs/kit').Config} */
export default {
	kit: {
		adapter: adapter({ pages: single ? 'preview' : 'build', assets: single ? 'preview' : 'build', fallback: undefined }),
		// The preview build packs everything into one HTML file so it can be shared as a single page.
		output: single ? { bundleStrategy: 'inline' } : {},
		inlineStyleThreshold: single ? Infinity : 0,
		paths: { relative: true }
	}
};
