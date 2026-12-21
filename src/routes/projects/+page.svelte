<script>
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { projects, projectFilters, sections } from '$lib/content.js';
	import { initMotion } from '$lib/motion.js';
	import { initFilters } from '$lib/filters.js';
	import Nav from '$lib/components/Nav.svelte';
	import ProjectList from '$lib/components/ProjectList.svelte';
	import Close from '$lib/components/Close.svelte';

	// Only groups that hold at least one project get a chip.
	const chips = projectFilters.filter((f) => f.id === 'all' || projects.some((p) => p.filters.includes(f.id)));
	let stops = [];
	afterNavigate(() => {
		stops.forEach((f) => typeof f === 'function' && f());
		stops = [initFilters(), initMotion()];
	});
	onMount(() => () => stops.forEach((f) => typeof f === 'function' && f()));

	const staticScript = `<script>document.addEventListener('DOMContentLoaded', ${initMotion.toString()});document.addEventListener('DOMContentLoaded', ${initFilters.toString()});<\/script>`;
</script>

<svelte:head>
	<title>{sections.work.page} · Samuel Do</title>
	<meta name="description" content="Every project Samuel Do has built: AI agent teams, planners and research tools, with filters by group." />
	{#if __STATIC_PREVIEW__}{@html staticScript}{/if}
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<Nav home="{base}/" here="projects" />
<main id="main" tabindex="-1" class="all">
	<div class="wrap">
		<header class="head" data-reveal>
			<p class="fig">{sections.work.fig}</p>
			<h1 class="h2">{sections.work.page}</h1>
			<p class="lede">{sections.work.pageLede}</p>
		</header>
		<div class="bar" role="group" aria-label="Show projects by group" data-filters-bar>
			{#each chips as f}
				<button type="button" class="chip" data-filter={f.id} aria-pressed={f.id === 'all' ? 'true' : 'false'}>
					{f.label} <span class="n" data-count-of>{f.id === 'all' ? projects.length : projects.filter((p) => p.filters.includes(f.id)).length}</span>
				</button>
			{/each}
		</div>
		<p class="shown" data-shown aria-live="polite">{projects.length} projects shown</p>
		<ProjectList items={projects} filters level={2} />

		<nav class="pager" aria-label="Keep exploring">
			<a href="{base}/#about"><span aria-hidden="true">←</span> About</a>
			<a class="next" href="{base}/story/">Next: My story <span aria-hidden="true">→</span></a>
		</nav>
	</div>
</main>
<Close />

<style>
	.all {
		padding: 72px 0 96px;
	}
	/* Back and Next at the end, the same row as on My story and My resume. */
	.pager {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 16px;
		align-items: center;
		margin-top: 56px;
		padding-top: 24px;
		border-top: 1px solid var(--border);
		font-weight: 500;
	}
	.pager a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		width: fit-content;
	}
	.pager .next {
		grid-column: 3;
		justify-self: end;
	}
	@media (max-width: 600px) {
		.pager {
			grid-template-columns: 1fr;
		}
		.pager .next {
			grid-column: auto;
			justify-self: start;
		}
	}
	.head {
		display: grid;
		gap: 12px;
		max-width: 760px;
		margin-bottom: 32px;
	}
	h1 {
		margin: 0;
	}
	.lede {
		margin: 0;
		color: var(--ink-muted);
		font-size: 1.125rem;
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	.chip {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 40px;
		padding: 0 16px;
		border: 1px solid var(--border);
		border-radius: var(--r-control);
		background: rgb(255 255 255 / 0.75);
		color: var(--ink);
		font: 500 0.9375rem/1 var(--sans);
		cursor: pointer;
		transition:
			background-color 0.25s var(--ease-soft),
			color 0.25s var(--ease-soft),
			border-color 0.25s var(--ease-soft),
			transform 0.2s var(--ease-out);
	}
	.chip:hover {
		border-color: var(--lapis);
	}
	.chip:active {
		transform: scale(0.96);
	}
	.chip:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 2px;
	}
	.chip[aria-pressed='true'] {
		background: var(--lapis);
		border-color: var(--lapis);
		color: #fff;
	}
	.chip[aria-pressed='true'] .n {
		opacity: 0.9;
	}
	.n {
		font-size: 0.8125rem;
		opacity: 0.7;
		font-variant-numeric: tabular-nums;
	}
	.shown {
		margin: 18px 0 14px;
		font-size: 0.875rem;
		color: var(--ink-muted);
	}
	@media (pointer: coarse) {
		.chip {
			min-height: 44px;
		}
	}
	@media (prefers-color-scheme: dark) {
		.chip {
			background: rgb(30 34 44 / 0.75);
		}
		.chip[aria-pressed='true'] {
			background: var(--fill-accent);
			border-color: var(--fill-accent);
		}
	}
</style>
