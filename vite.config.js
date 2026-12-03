import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const single = process.env.PREVIEW_SINGLE === '1';

export default defineConfig({
	plugins: [sveltekit()],
	define: { __STATIC_PREVIEW__: JSON.stringify(single) },
	build: { assetsInlineLimit: single ? 100_000_000 : 4096 }
});
