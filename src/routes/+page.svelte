<script>
	import Nav from '$lib/components/Nav.svelte';
	import Intro from '$lib/components/Intro.svelte';
	import Featured from '$lib/components/Featured.svelte';
	import Design from '$lib/components/Design.svelte';
	import Close from '$lib/components/Close.svelte';
	import Opener from '$lib/components/Opener.svelte';
	import SoundDock from '$lib/components/SoundDock.svelte';

	import { onMount } from 'svelte';
	import { initMotion } from '$lib/motion.js';
	import { initAtelier } from '$lib/atelier.js';
	import { initOpener, initSound } from '$lib/opener.js';
	import { createAngler } from '$lib/opener/angler.js';

	onMount(() => {
		initSound();
		// The live water for the opening scene loads in its own file, only when it runs.
		window.__loadRiver = () => import('$lib/opener/river.js').then((m) => m.startRiver);
		window.__createAngler = createAngler;
		const stops = [initOpener(), initMotion(), initAtelier()];
		// Leaving for another page: stop the opening scene and this page's scroll and resize listeners.
		return () => stops.forEach((f) => typeof f === 'function' && f());
	});

	// Used only by the single-file preview, which ships without the Svelte runtime.
	const staticScript = `<script>
document.addEventListener('DOMContentLoaded', ${initMotion.toString()});
document.addEventListener('DOMContentLoaded', ${initAtelier.toString()});
document.addEventListener('DOMContentLoaded', ${initSound.toString()});
window.__createAngler = ${createAngler.toString()};
document.addEventListener('DOMContentLoaded', ${initOpener.toString()});
<\/script>`;
</script>

<svelte:head>
	<title>Samuel Do</title>
	<meta
		name="description"
		content="Samuel Do defines and builds AI products for students and is looking for a summer 2027 product management internship."
	/>
	{#if __STATIC_PREVIEW__}{@html staticScript}{/if}
</svelte:head>

<Opener />
<a class="skip" href="#main">Skip to content</a>
<Nav />
<main id="main" tabindex="-1">
	<Intro />
	<Featured />
	<Design />
</main>
<Close />
<SoundDock />
