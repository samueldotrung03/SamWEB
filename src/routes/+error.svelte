<script>
	// A link that leads nowhere (an old or mistyped address) lands here instead of GitHub's
	// plain 404 page, with the top bar and a way back.
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import Nav from '$lib/components/Nav.svelte';
	import GlassButton from '$lib/components/GlassButton.svelte';
	import { notFound } from '$lib/content.js';
</script>

<svelte:head>
	<title>{notFound.title} · Samuel Do</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<Nav home="{base}/" here="" />
<main id="main" tabindex="-1" class="missing">
	<p class="eyebrow">{page.status === 404 ? notFound.fig : `Error ${page.status}`}</p>
	<h1 class="h2">{notFound.title}</h1>
	<p class="lede">{notFound.lede}</p>
	<GlassButton material="tinted" href="{base}/">{notFound.home}</GlassButton>
</main>

<style>
	.missing {
		max-width: 640px;
		margin: 0 auto;
		padding: clamp(140px, 22vh, 220px) 24px 120px;
		display: grid;
		justify-items: start;
		gap: 16px;
	}
	.lede {
		margin: 0 0 12px;
		font-size: 1.25rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}
</style>
