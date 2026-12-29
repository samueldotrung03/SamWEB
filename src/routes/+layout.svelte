<script>
	import '@fontsource/inter/latin-400.css';
	import '@fontsource/inter/latin-500.css';
	import '@fontsource/inter/latin-600.css';
	import '@fontsource/im-fell-english/latin-400-italic.css';
	import '../app.css';
	import '$lib/styles/atelier.css';
	import Scene from '$lib/components/Scene.svelte';
	import { onMount } from 'svelte';
	import { onNavigate, afterNavigate } from '$app/navigation';
	import { scheme } from '$lib/content.js';
	import { initSchemeNote } from '$lib/scheme.js';
	import { initPaint } from '$lib/paint.js';
	import { initSlide } from '$lib/slide.js';
	let { children } = $props();

	const isProject = (url) => !!url && /\/projects\/[^/]+\/?$/.test(url.pathname);

	// Safari's own swipe-back already animates the page; don't animate it a second time.
	let uaSwiped = false;
	// Used only by the single-file preview, which ships without the Svelte runtime.
	const staticScript = `<script>document.addEventListener('DOMContentLoaded', ${initSchemeNote.toString()});document.addEventListener('DOMContentLoaded', ${initPaint.toString()});document.addEventListener('DOMContentLoaded', ${initSlide.toString()});<\/script>`;
	onMount(() => {
		// The site's code is running: app.html's load-failure fallback stands down.
		window.__siteUp = true;
		// Lets Safari on iPhone show the pressed look (:active) on buttons.
		const noop = () => {};
		document.addEventListener('touchstart', noop, { passive: true });
		if (!isProject(location)) window.__projDepth = 0;
		const onPop = (e) => (uaSwiped = !!e.hasUAVisualTransition);
		window.addEventListener('popstate', onPop, true);
		const stopNote = initSchemeNote();
		initPaint();
		initSlide();
		return () => {
			window.removeEventListener('popstate', onPop, true);
			if (stopNote) stopNote();
		};
	});

	// A visit that starts on another page reaches the home page's slider later: get its brush
	// ready then, and let its light run while it is on screen.
	afterNavigate(() => {
		window.__paint?.watch?.();
		window.__slide?.watch?.();
	});

	// How many project pages deep we are since the home page (null when unknown, such as
	// when a project page was opened directly). The back link uses it to step back home.
	function trackDepth(nav, toProject) {
		const d = window.__projDepth;
		if (!toProject) window.__projDepth = 0;
		else if (nav.type === 'popstate') window.__projDepth = d == null ? null : Math.max(0, d + (nav.delta ?? 0));
		else if (!isProject(nav.from?.url)) {
			window.__projDepth = 1;
			// Where the visit into project pages started (the list, or the home page).
			window.__projFrom = nav.from?.url?.pathname ?? null;
		}
		else window.__projDepth = d == null ? null : d + 1;
	}

	// The arriving page is pictured right away for the slide, so whatever is already on
	// screen shows at once instead of waiting to fade in as you scroll.
	function showInView() {
		const h = window.innerHeight;
		document.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => {
			const r = el.getBoundingClientRect();
			if (r.top < h && r.bottom > 0) el.classList.add('in');
		});
	}

	// Opening a project slides it in from the right; going back slides it out to the right.
	// Between other pages, one page frosts into the other. Reduced motion: a quick fade.
	onNavigate((nav) => {
		const from = nav.from?.url;
		const to = nav.to?.url;
		if (!from || !to || from.pathname === to.pathname) return;
		const fromProject = isProject(from);
		const toProject = isProject(to);
		trackDepth(nav, toProject);

		let dir = null;
		if (nav.type === 'popstate') {
			if (fromProject || toProject) dir = (nav.delta ?? -1) < 0 ? 'pop' : 'push';
		} else if (toProject) dir = 'push';
		else if (fromProject) dir = 'pop';

		const html = document.documentElement;
		// A page change lands at its place at once (the slide is the motion); smooth
		// scrolling is only for moving within a page.
		html.classList.add('nav-jump');
		nav.complete
			.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
			.finally(() => html.classList.remove('nav-jump'))
			// A cancelled page change rejects nav.complete; that is fine, not an error.
			.catch(() => {});
		const swiped = window.__swipeBack;
		window.__swipeBack = false;
		if (nav.type === 'popstate' && uaSwiped) {
			uaSwiped = false;
			return;
		}
		if (!document.startViewTransition) {
			// Older browsers: the incoming page still slides, without a picture of the old one.
			if (!dir || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
			nav.complete
				.then(() => {
					const main = document.querySelector('[data-swipe-view]') ?? document.getElementById('main');
					if (!main) return;
					main.animate(
						dir === 'push'
							? [{ transform: 'translateX(100%)' }, { transform: 'none' }]
							: [{ transform: 'translateX(-28%)', opacity: 0.6 }, { transform: 'none', opacity: 1 }],
						{ duration: swiped ? 300 : 460, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
					);
				})
				.catch(() => {});
			return;
		}
		if (dir) html.classList.add('vt-' + dir);
		return new Promise((resolve) => {
			const t = document.startViewTransition(async () => {
				resolve();
				await nav.complete;
				showInView();
			});
			t.finished.finally(() => html.classList.remove('vt-push', 'vt-pop', 'vt-swipe')).catch(() => {});
		});
	});
</script>

<svelte:head>
	{#if __STATIC_PREVIEW__}{@html staticScript}{/if}
</svelte:head>

<Scene />
<!-- Soft blurred edges at the top and bottom of the screen, so the page seems to scroll
     under glass rather than being cut off by the window (app.css, "Scroll edges"). -->
<div class="scroll-edge scroll-edge-top" aria-hidden="true"></div>
<div class="scroll-edge scroll-edge-bottom" aria-hidden="true"></div>
{@render children()}

<!-- A small note while the site changes with the light or dark setting (src/lib/scheme.js). -->
<div
	class="scheme-note glass"
	data-scheme-note
	data-to-dark={scheme.toDark}
	data-to-light={scheme.toLight}
	data-dark-on={scheme.darkOn}
	data-light-on={scheme.lightOn}
	hidden
>
	<span class="spin" aria-hidden="true"></span>
	<span role="status" data-scheme-text></span>
	<span class="bar" aria-hidden="true"><i data-scheme-bar></i></span>
</div>

<style>
	.scheme-note {
		position: fixed;
		left: 50%;
		bottom: max(20px, calc(env(safe-area-inset-bottom) + 12px));
		z-index: 90;
		display: flex;
		align-items: center;
		gap: 10px;
		min-height: 44px;
		max-width: calc(100vw - 32px);
		padding: 0 18px 0 14px;
		border-radius: 999px;
		font: 500 0.9375rem/1.2 var(--sans);
		white-space: nowrap;
		color: var(--ink);
		transform: translate(-50%, 8px);
		opacity: 0;
		pointer-events: none;
		transition:
			opacity 0.3s var(--ease-soft),
			transform 0.3s var(--ease-out);
	}
	.scheme-note[hidden] {
		display: none;
	}
	.scheme-note:global(.is-on) {
		opacity: 1;
		transform: translate(-50%, 0);
	}
	.spin {
		flex: none;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		border: 2px solid currentColor;
		border-right-color: transparent;
		opacity: 0.8;
	}
	/* Done: the spinner turns into a check mark. */
	.scheme-note:global(.is-done) .spin {
		width: 7px;
		height: 12px;
		margin: 0 4px 3px 5px;
		border-radius: 0;
		border-width: 0 2px 2px 0;
		border-color: currentColor;
		transform: rotate(45deg);
		animation: none;
	}
	.bar {
		flex: none;
		position: relative;
		width: 56px;
		height: 4px;
		border-radius: 2px;
		overflow: hidden;
		background: rgba(127, 127, 127, 0.28);
	}
	.bar i {
		position: absolute;
		inset: 0;
		background: var(--lapis);
		transform-origin: left;
		transform: scaleX(0.05);
		transition: transform 0.25s var(--ease-out);
	}
	@media (prefers-reduced-motion: no-preference) {
		.spin {
			animation: spin 0.8s linear infinite;
		}
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.scheme-note {
			transition: none;
			transform: translate(-50%, 0);
		}
	}
	@media print {
		.scheme-note {
			display: none !important;
		}
	}
</style>
