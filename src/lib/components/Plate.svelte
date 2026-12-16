<script>
	// The picture at the top of a project card, and the hero of its page.
	// Shares a view-transition name so the card grows into the page.
	import { shots } from '$lib/shots.js';
	import Sketch from './Sketch.svelte';
	import AuditArt from './AuditArt.svelte';
	import small from '$lib/assets/study-small.svg?raw';
	import poster from '$lib/assets/nemo-poster.svg';

	let { project, big = false } = $props();
	const keys = { atelier: 'atelierPlan', planner: 'newWeek' };
	const key = $derived(keys[project.plate] ?? project.plate);
	const alts = {
		roadmap: "BearRok's Roadmap page for a demo student aiming at software engineering, with options grouped into directions",
		atelier: shots.atelierPlan.alt,
		planner: shots.newWeek.alt
	};
</script>

<div class="plate {project.plate}" class:big style="view-transition-name: plate-{project.slug}">
	{#if project.plate === 'roadmap' || project.plate === 'atelier' || project.plate === 'planner'}
		<picture class:adapts={shots[key].dark}>
			{#if shots[key].dark}<source media="(prefers-color-scheme: dark)" srcset={shots[key].dark} />{/if}
			<img
				src={shots[key].src}
				alt={alts[project.plate]}
				width={shots[key].w}
				height={shots[key].h}
				loading={big ? 'eager' : 'lazy'}
			/>
		</picture>
	{:else if project.plate === 'sketch'}
		<div class="sk"><Sketch svg={small} class="plate-sketch" amt={0.06} /></div>
		<p class="hand">Claude leads, six workers build</p>
	{:else if project.plate === 'poster'}
		<!-- Nemo's hackathon poster, redrawn as a vector with the project name under the event lines. -->
		<img
			class="adapts"
			src={poster}
			alt="Poster for the Durable Intelligence hackathon by Anthropic and Microsoft, Systems of Intelligence, San Francisco, Saturday, December 12, 2026, with the name Nemo above a glowing network globe"
			width="1600"
			height="900"
			loading={big ? 'eager' : 'lazy'}
		/>
	{:else}
		<div class="audit"><AuditArt /></div>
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
		font-size: 1rem;
	}
	.sketch .hand {
		position: absolute;
		bottom: 12px;
		right: 16px;
	}
	.audit {
		width: 100%;
		height: 100%;
		background: linear-gradient(160deg, var(--canvas) 40%, var(--lapis-tint));
	}
	.poster {
		background: #030304;
	}
	.big {
		border-radius: 24px;
	}
	.big .hand {
		font-size: 1.25rem;
	}
	.plate picture {
		display: contents;
	}
	@media (prefers-color-scheme: dark) {
		.atelier {
			background: var(--surface);
		}
	}
</style>
