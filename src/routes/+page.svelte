<script>
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Work from '$lib/components/Work.svelte';
	import Design from '$lib/components/Design.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Close from '$lib/components/Close.svelte';
	import Opener from '$lib/components/Opener.svelte';
	import SoundDock from '$lib/components/SoundDock.svelte';

	import { onMount } from 'svelte';
	import { initMotion } from '$lib/motion.js';
	import { initMirror } from '$lib/mirror.js';
	import { initAtelier } from '$lib/atelier.js';
	import { initLead } from '$lib/lead.js';
	import { initOpener, initSound } from '$lib/opener.js';

	onMount(() => {
		// The 3D pond loads after first paint, in its own file.
		window.__loadPond = () => import('$lib/pond/pond.js').then((m) => m.startPond);
		initSound();
		initOpener();
		const stops = [initMotion(), initMirror(), initAtelier(), initLead()];
		// Leaving for a project page: stop this page's scroll and resize listeners.
		return () => stops.forEach((f) => typeof f === 'function' && f());
	});

	// Used only by the single-file preview, which ships without the Svelte runtime.
	const staticScript = `<script>
document.addEventListener('DOMContentLoaded', ${initMotion.toString()});
document.addEventListener('DOMContentLoaded', ${initMirror.toString()});
document.addEventListener('DOMContentLoaded', ${initAtelier.toString()});
document.addEventListener('DOMContentLoaded', ${initLead.toString()});
document.addEventListener('DOMContentLoaded', ${initSound.toString()});
document.addEventListener('DOMContentLoaded', ${initOpener.toString()});
<\/script>`;
</script>

<svelte:head>
	<title>Samuel Do</title>
	<meta
		name="description"
		content="Samuel Do builds human-centered tools for the community, using AI to help people plan, decide, learn and avoid cognitive fatigue."
	/>
	{#if __STATIC_PREVIEW__}{@html staticScript}{/if}
</svelte:head>

<Opener />
<a class="skip" href="#main">Skip to content</a>
<Nav lead />
<main id="main">
	<Hero />
	<About />
	<Skills />
	<Work />
	<Design />
	<Experience />
</main>
<Close />
<SoundDock />
