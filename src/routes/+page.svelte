<script>
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Work from '$lib/components/Work.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Close from '$lib/components/Close.svelte';

	import { onMount } from 'svelte';
	import { initMotion } from '$lib/motion.js';
	import { initMirror } from '$lib/mirror.js';

	onMount(() => {
		initMotion();
		initMirror();
	});

	// Used only by the single-file preview, which ships without the Svelte runtime.
	const staticScript = `<script>
document.addEventListener('click', function (e) {
	var r = e.target.closest('.reveal');
	if (r) {
		var d = document.getElementById(r.getAttribute('aria-controls')), show = r.getAttribute('aria-expanded') !== 'true';
		r.setAttribute('aria-expanded', String(show));
		r.textContent = show ? 'Hide the note' : 'Show the note';
		d.classList.toggle('closed', !show);
	}
});
document.addEventListener('DOMContentLoaded', ${initMotion.toString()});
document.addEventListener('DOMContentLoaded', ${initMirror.toString()});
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

<a class="skip" href="#main">Skip to content</a>
<Nav />
<main id="main">
	<Hero />
	<About />
	<Work />
	<Experience />
</main>
<Close />
