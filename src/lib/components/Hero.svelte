<script>
	import { hero, person } from '$lib/content.js';
	import GlassNote from './GlassNote.svelte';
	import Sketch from './Sketch.svelte';
	import study from '$lib/assets/study-hero.svg?raw';
	import screen from '$lib/assets/bearplans-track.webp';

</script>

<section class="hero" id="top" aria-labelledby="promise">
	<div class="wrap grid">
		<div class="copy">
			<p class="fig">{hero.fig}</p>
			<h1 id="promise">{hero.promise}</h1>
			<p class="lede">{hero.lede[0]}<em class="stress">{hero.lede[1]}</em>{hero.lede[2]}</p>
			<div class="actions">
				<a class="btn btn-primary" href="#work">See my work</a>
				<a class="btn btn-secondary" href="mailto:{person.email}">Email me</a>
			</div>
			<p class="meta">{hero.meta}</p>
		</div>

		<figure class="scene" data-tilt aria-label="BearPlans, my planner, with a focus countdown running">
			<div class="glow" aria-hidden="true"></div>
			<Sketch svg={study} class="study" amt={0.05} />
			<div class="screen">
				<img
					src={screen}
					alt="BearPlans Track view: a 45-minute countdown on Lab 10, hypothesis testing, at 43:18, with a pine seedling growing and the week's streak below"
					width="640"
					height="800"
				/>
			</div>
			<svg class="leader" viewBox="0 0 80 120" aria-hidden="true">
				<path d="M4 118 C 14 80, 36 30, 76 4" />
				<circle cx="76" cy="4" r="2.5" />
			</svg>
			<GlassNote class="hero-note" {...hero.proof} />
			<figcaption class="fig caption">time, as it grows</figcaption>
		</figure>

		<div class="mirror">
			<p id="mirror-text" class="mirror-text">
				<span class="morph-stage" data-word="0" aria-hidden="true"
					><span class="w" style="transform: perspective(500px) rotateY(180deg)">saper vedere</span></span
				>
				<span class="sr-only" lang="it">saper vedere</span>
				<span class="sr-only">, Leonardo's phrase for knowing how to see</span>
			</p>
			<svg class="goo" width="0" height="0" aria-hidden="true" focusable="false">
				<filter id="goo">
					<feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 16 -5" />
				</filter>
			</svg>
			<button type="button" class="mirror-btn" aria-controls="mirror-text" aria-pressed="false">
				Read the mirror note
			</button>
		</div>
	</div>
</section>

<style>
	.hero {
		padding: 48px 0 80px;
		position: relative;
		overflow-x: clip;
	}
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
		gap: 48px;
		align-items: center;
		position: relative;
	}
	.copy {
		display: grid;
		gap: 22px;
		max-width: 560px;
	}
	/* The copy arrives line by line, like a page being set. */
	.copy > :global(*) {
		animation: rise 0.9s var(--ease-out) backwards;
	}
	.copy > :nth-child(2) {
		animation-delay: 0.08s;
	}
	.copy > :nth-child(3) {
		animation-delay: 0.18s;
	}
	.copy > :nth-child(4) {
		animation-delay: 0.28s;
	}
	.copy > :nth-child(5) {
		animation-delay: 0.38s;
	}
	h1 {
		font-size: clamp(40px, 5vw, 66px);
		line-height: 1.02;
		font-weight: 600;
		letter-spacing: -0.035em;
	}
	.lede {
		font-size: 19px;
		color: var(--ink-muted);
		max-width: 30em;
	}
	/* His emphasis on cognitive fatigue, in the hand of the margin notes. */
	.stress {
		font-family: var(--hand);
		font-style: italic;
		font-size: 1.12em;
		color: var(--lapis);
		white-space: nowrap;
	}
	.actions {
		display: flex;
		gap: 12px;
		flex-wrap: wrap;
		margin-top: 4px;
	}
	.meta {
		font-size: 13px;
		color: var(--ink-muted);
	}

	.scene {
		position: relative;
		margin: 0;
		aspect-ratio: 1 / 1;
		width: 100%;
		max-width: 620px;
		justify-self: end;
	}
	.glow {
		position: absolute;
		inset: 8% 4% 4% 10%;
		border-radius: 50%;
		background: radial-gradient(closest-side, var(--lapis-wash), transparent 72%);
		opacity: 0.75;
	}
	.scene :global(.study) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0.9;
	}
	.screen {
		position: absolute;
		right: 6%;
		top: 9%;
		width: 52%;
		border-radius: var(--r-screen);
		overflow: hidden;
		background: var(--surface);
		box-shadow:
			0 1px 2px rgba(29, 27, 24, 0.08),
			0 30px 70px -24px rgba(61, 45, 28, 0.35);
		outline: 1px solid rgba(230, 223, 210, 0.9);
		animation: rise 0.9s 0.15s var(--ease-out) backwards;
		transform: perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition: transform 0.6s var(--ease-out);
	}
	.screen img {
		width: 100%;
		height: auto;
	}
	.scene :global(.hero-note) {
		position: absolute;
		left: 2%;
		top: 61%;
		z-index: 2;
		/* rises in, then floats a few pixels, like paper on still air */
		animation:
			rise 0.9s 0.45s var(--ease-out) backwards,
			float 7s 1.4s ease-in-out infinite;
		transform: perspective(1000px) rotateX(calc(var(--rx, 0deg) * 0.6)) rotateY(calc(var(--ry, 0deg) * 0.6));
		transition: transform 0.6s var(--ease-out);
	}
	.leader {
		position: absolute;
		left: 30%;
		top: 22%;
		width: 16%;
		height: auto;
		z-index: 3;
		overflow: visible;
	}
	.leader {
		animation: fade 0.6s 1s ease backwards;
	}
	.leader path {
		fill: none;
		stroke: var(--sepia);
		stroke-width: 1.2;
		stroke-dasharray: 3 4;
		opacity: 0.8;
	}
	.leader circle {
		fill: var(--sepia);
	}
	.caption {
		position: absolute;
		right: 10%;
		bottom: 2%;
		font-size: 16px;
	}

	.mirror {
		position: absolute;
		right: var(--gutter);
		top: -12px;
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.mirror-text {
		font-family: var(--hand);
		font-style: italic;
		color: var(--sepia);
		font-size: 19px;
	}
	/* Both words share one cell while they melt into each other. */
	.morph-stage {
		display: inline-grid;
		justify-items: end;
		align-items: center;
	}
	.morph-stage :global(.w) {
		grid-area: 1 / 1;
		display: inline-block;
		white-space: nowrap;
		will-change: filter, opacity, transform;
	}
	/* The threshold turns overlapping blur into liquid letters. Only while melting,
	   so the words rest crisp. */
	.morph-stage:global(.melting) {
		filter: url(#goo);
	}
	.goo {
		position: absolute;
		width: 0;
		height: 0;
	}
	.mirror-btn {
		font: 500 12px/1 var(--sans);
		color: var(--sepia);
		background: transparent;
		border: 1px solid var(--sepia-soft);
		border-radius: var(--r-control);
		padding: 7px 12px;
		cursor: pointer;
	}
	.mirror-btn {
		transition:
			background-color 0.25s var(--ease-soft),
			transform 0.35s var(--ease-press);
	}
	.mirror-btn:hover {
		background: rgba(139, 107, 74, 0.08);
	}
	.mirror-btn:active {
		transform: scale(0.95);
		transition-duration: 0.08s;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(18px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
	@keyframes fade {
		from {
			opacity: 0;
		}
	}
	@keyframes float {
		50% {
			translate: 0 -6px;
		}
	}

	@media (max-width: 960px) {
		.hero {
			padding: 32px 0 72px;
		}
		.grid {
			grid-template-columns: 1fr;
			gap: 28px;
		}
		.scene {
			justify-self: stretch;
			max-width: none;
			aspect-ratio: auto;
			display: grid;
			gap: 16px;
			padding-top: 12px;
		}
		.scene :global(.study) {
			inset: -4% -10% auto;
			width: 120%;
			height: auto;
			aspect-ratio: 1;
		}
		.glow {
			inset: 0 -10% 30%;
		}
		.screen {
			position: relative;
			right: auto;
			top: auto;
			width: min(78%, 360px);
			justify-self: center;
		}
		.scene :global(.hero-note) {
			position: relative;
			left: auto;
			top: auto;
			width: 100%;
			justify-self: stretch;
		}
		.leader {
			display: none;
		}
		.caption {
			position: static;
			justify-self: center;
		}
		.mirror {
			position: static;
			order: 3;
		}
	}
</style>
