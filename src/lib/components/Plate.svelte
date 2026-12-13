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
	{:else if project.plate === 'orbit'}
		<!-- Nemo's first orbit as a notebook drawing: Earth, the orbit, and its two heights. -->
		<svg class="orbit-art" viewBox="0 0 640 360" role="img" aria-label="Drawing of the first orbit around Earth, 184.6 km at its lowest and 307.8 km at its highest">
			<g class="construct">
				<line x1="40" y1="180" x2="600" y2="180" />
				<line x1="300" y1="30" x2="300" y2="330" />
				<circle cx="300" cy="180" r="148" />
			</g>
			<circle class="earth" cx="300" cy="180" r="92" />
			<g class="land">
				<ellipse cx="300" cy="180" rx="38" ry="92" />
				<ellipse cx="300" cy="180" rx="76" ry="92" />
				<path d="M216 142h168M210 218h180" />
			</g>
			<ellipse class="path" cx="318" cy="180" rx="168" ry="122" />
			<circle class="craft" cx="486" cy="180" r="7" />
			<line class="tick" x1="150" y1="180" x2="208" y2="180" />
			<line class="tick" x1="486" y1="180" x2="392" y2="180" />
			<text class="hand-svg" x="140" y="174" text-anchor="end">184.6 km</text>
			<text class="hand-svg" x="500" y="174">307.8 km</text>
		</svg>
		<p class="hand orbit-note">First orbit, tick 3151</p>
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
	.orbit {
		background: linear-gradient(160deg, var(--canvas) 30%, var(--lapis-tint));
	}
	.orbit-art {
		width: 84%;
		height: 76%;
		margin-bottom: 9%;
		overflow: visible;
	}
	.construct line,
	.construct circle {
		fill: none;
		stroke: var(--sepia-soft);
		stroke-width: 0.8;
		stroke-dasharray: 2 6;
	}
	.earth {
		fill: var(--lapis-wash);
		stroke: var(--sepia);
		stroke-width: 1.4;
	}
	.land ellipse,
	.land path {
		fill: none;
		stroke: var(--sepia);
		stroke-width: 1.1;
		opacity: 0.7;
	}
	.path {
		fill: none;
		stroke: var(--lapis);
		stroke-width: 1.8;
		stroke-dasharray: 7 6;
	}
	.craft {
		fill: var(--lapis);
	}
	.tick {
		stroke: var(--sepia);
		stroke-width: 1;
	}
	.hand-svg {
		font-family: var(--hand);
		font-style: italic;
		font-size: 19px;
		fill: var(--sepia);
	}
	@media (max-width: 640px) {
		.hand-svg {
			font-size: 30px;
		}
	}
	.orbit-note {
		position: absolute;
		bottom: 12px;
		right: 16px;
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
