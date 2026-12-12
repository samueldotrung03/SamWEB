<script>
	// The picture at the top of a project card, and the hero of its page.
	// Shares a view-transition name so the card grows into the page.
	import { shots } from '$lib/shots.js';
	import Sketch from './Sketch.svelte';
	import small from '$lib/assets/study-small.svg?raw';

	let { project, big = false } = $props();
	const key = $derived(project.plate === 'atelier' ? 'atelierPlan' : project.plate);
	const alts = {
		roadmap: "BearRok's Roadmap page for a demo student aiming at software engineering, with options grouped into directions",
		atelier: shots.atelierPlan.alt
	};
</script>

<div class="plate {project.plate}" class:big style="view-transition-name: plate-{project.slug}">
	{#if project.plate === 'roadmap' || project.plate === 'atelier'}
		<img
			src={shots[key].src}
			alt={alts[project.plate]}
			width={shots[key].w}
			height={shots[key].h}
			loading={big ? 'eager' : 'lazy'}
		/>
	{:else if project.plate === 'sketch'}
		<div class="sk"><Sketch svg={small} class="plate-sketch" amt={0.06} /></div>
		<p class="hand">Claude leads, six workers build</p>
	{:else}
		<div class="type" aria-hidden="true">
			<span class="big-n">100+</span>
			<span class="hand">checks across nine categories</span>
			<span class="langs">English · Tiếng Việt</span>
		</div>
	{/if}
</div>

<style>
	.plate {
		position: relative;
		aspect-ratio: 16 / 9;
		border-radius: 16px;
		overflow: hidden;
		background: var(--canvas);
		border: 1px solid var(--border);
		display: grid;
		place-items: center;
	}
	.plate img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top center;
		transition: transform 0.7s var(--ease-out);
	}
	.atelier {
		background: #f3efe7;
	}
	.sk {
		width: 46%;
		aspect-ratio: 1;
	}
	.sk :global(.plate-sketch) {
		width: 100%;
		height: 100%;
	}
	.hand {
		font-family: var(--hand);
		font-style: italic;
		color: var(--sepia);
		font-size: 16px;
	}
	.sketch .hand {
		position: absolute;
		bottom: 12px;
		right: 16px;
	}
	.type {
		display: grid;
		justify-items: center;
		gap: 4px;
		text-align: center;
	}
	.big-n {
		font-size: 64px;
		font-weight: 600;
		letter-spacing: -0.04em;
		line-height: 1;
		color: var(--lapis);
	}
	.langs {
		font-size: 12px;
		font-weight: 500;
		color: var(--ink-muted);
		letter-spacing: 0.04em;
	}
	.big {
		border-radius: 24px;
	}
	.big .big-n {
		font-size: 96px;
	}
	.big .hand {
		font-size: 20px;
	}
</style>
