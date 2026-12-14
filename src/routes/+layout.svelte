<script>
	import '@fontsource/inter/latin-400.css';
	import '@fontsource/inter/latin-500.css';
	import '@fontsource/inter/latin-600.css';
	import '@fontsource/im-fell-english/latin-400-italic.css';
	import '../app.css';
	import '$lib/styles/atelier.css';
	import Scene from '$lib/components/Scene.svelte';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	let { children } = $props();

	const isProject = (url) => !!url && /\/projects\/[^/]+\/?$/.test(url.pathname);

	// Safari's own swipe-back already animates the page; don't animate it a second time.
	let uaSwiped = false;
	onMount(() => {
		// The site's code is running: app.html's load-failure fallback stands down.
		window.__siteUp = true;
		if (!isProject(location)) window.__projDepth = 0;
		const onPop = (e) => (uaSwiped = !!e.hasUAVisualTransition);
		window.addEventListener('popstate', onPop, true);
		return () => window.removeEventListener('popstate', onPop, true);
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
			.finally(() => html.classList.remove('nav-jump'));
		const swiped = window.__swipeBack;
		window.__swipeBack = false;
		if (nav.type === 'popstate' && uaSwiped) {
			uaSwiped = false;
			return;
		}
		if (!document.startViewTransition) {
			// Older browsers: the incoming page still slides, without a picture of the old one.
			if (!dir || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
			nav.complete.then(() => {
				const main = document.querySelector('[data-swipe-view]') ?? document.getElementById('main');
				if (!main) return;
				main.animate(
					dir === 'push'
						? [{ transform: 'translateX(100%)' }, { transform: 'none' }]
						: [{ transform: 'translateX(-28%)', opacity: 0.6 }, { transform: 'none', opacity: 1 }],
					{ duration: swiped ? 300 : 460, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
				);
			});
			return;
		}
		if (dir) html.classList.add('vt-' + dir);
		return new Promise((resolve) => {
			const t = document.startViewTransition(async () => {
				resolve();
				await nav.complete;
				showInView();
			});
			t.finished.finally(() => html.classList.remove('vt-push', 'vt-pop', 'vt-swipe'));
		});
	});
</script>

<Scene />
<!-- Soft blurred edges at the top and bottom of the screen, so the page seems to scroll
     under glass rather than being cut off by the window (app.css, "Scroll edges"). -->
<div class="scroll-edge scroll-edge-top" aria-hidden="true"></div>
<div class="scroll-edge scroll-edge-bottom" aria-hidden="true"></div>
{@render children()}
