import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
// Kept in src/ so the publish step (which copies src/ and this file) takes it along.
import themeAttr from './src/theme-attr.js';

const single = process.env.PREVIEW_SINGLE === '1';

export default defineConfig({
	plugins: [sveltekit()],
	define: { __STATIC_PREVIEW__: JSON.stringify(single) },
	// The "Dark Version" switch: every night style also answers to <html data-theme>.
	css: { postcss: { plugins: [themeAttr()] } },
	build: { assetsInlineLimit: single ? 100_000_000 : 4096 }
});
