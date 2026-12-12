<script>
	import '@fontsource/inter/latin-400.css';
	import '@fontsource/inter/latin-500.css';
	import '@fontsource/inter/latin-600.css';
	import '@fontsource/im-fell-english/latin-400-italic.css';
	import '../app.css';
	import '$lib/styles/atelier.css';
	import Scene from '$lib/components/Scene.svelte';
	import { onNavigate } from '$app/navigation';
	let { children } = $props();

	// Moving between the home page and a project page frosts one into the other,
	// and the project's picture grows from its card into the page.
	onNavigate((navigation) => {
		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<Scene />
<!-- Soft blurred edges at the top and bottom of the screen, so the page seems to scroll
     under glass rather than being cut off by the window (app.css, "Scroll edges"). -->
<div class="scroll-edge scroll-edge-top" aria-hidden="true"></div>
<div class="scroll-edge scroll-edge-bottom" aria-hidden="true"></div>
{@render children()}
