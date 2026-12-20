<script>
	import { about } from '$lib/content.js';
	import Sketch from './Sketch.svelte';
	import frame from '$lib/assets/study-frame.svg?raw';
	import portrait from '$lib/assets/portrait-scene.webp'; // portrait.webp is the original cut-out, kept to switch back
	// Behind him: Berkeley's Campanile painted in Van Gogh's brushwork (Dec 20, his ask), with a moonlit copy for night.
	import sceneDay from '$lib/assets/portrait-bg-day.webp';
	import sceneNight from '$lib/assets/portrait-bg-night.webp';
	import SceneGlow from './SceneGlow.svelte';

	// It sits inside My story's own column: no outer margins, the page gives its id and figure title.
	let { id, fig } = $props();

	// His quote, split into words of letters. It starts in mirror writing; lib/mirror.js turns it to read and back.
	const quote = `“${about.quote}”`;
	const qwords = quote.split(' ');
</script>

<section class="about" {id} aria-labelledby="{id}-title">
	<div class="grid">
		<figure class="portrait" data-reveal="scale" data-breathe style="--amt: 0.06">
			<picture class="scene">
				<source media="(prefers-color-scheme: dark)" srcset={sceneNight} />
				<img src={sceneDay} alt="" width="820" height="1024" decoding="async" />
			</picture>
			<SceneGlow />
			<Sketch svg={frame} class="frame" delay={200} amt={0.03} />
			<img class="photo" src={portrait} alt="Samuel Do, smiling, in a navy blazer and light blue shirt" width="750" height="788" loading="lazy" />
		</figure>
		<div class="notes">
			<p class="fig" data-reveal="wipe">{fig}</p>
			<h2 class="h2" id="{id}-title" data-reveal style="--d: 80ms">{about.title}</h2>
			<p class="body" data-reveal style="--d: 160ms">{about.body}</p>
			<div class="quote" data-reveal style="--d: 220ms">
				<blockquote id="quote-text">
					<span class="morph-stage" data-word="0" data-text={quote} aria-hidden="true"
						><span class="word mirrored">{#each qwords as w, i}<span class="w">{#each [...w] as ch}<span class="l">{ch}</span>{/each}</span>{i < qwords.length - 1 ? ' ' : ''}{/each}</span></span
					>
					<span class="sr-only">{quote}</span>
				</blockquote>
				<button type="button" class="mirror-btn" aria-controls="quote-text" aria-pressed="true" data-mirror={about.mirror.label}>{about.mirror.label}</button>
			</div>
			<dl class="facts" data-reveal style="--d: 280ms">
				{#each about.education as [k, v]}
					<div class="wide">
						<dt class="eyebrow">{k}</dt>
						<dd>{v}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: minmax(220px, 380px) minmax(0, 1fr);
		gap: clamp(40px, 6vw, 88px);
		align-items: center;
	}
	.portrait {
		position: relative;
		margin: 0;
		aspect-ratio: 4 / 5;
		border-radius: var(--r-card);
		background: radial-gradient(ellipse 70% 60% at 50% 42%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.45) 70%, transparent);
		display: grid;
		place-items: end center;
	}
	/* Cut out from its white backdrop, so he stands inside the study's circle and square. */
	.photo {
		position: relative;
		width: 92%;
		height: auto;
		margin-bottom: 0;
		filter: drop-shadow(0 18px 30px rgba(61, 45, 28, 0.18));
	}
	.scene {
		position: absolute;
		inset: 0;
		overflow: hidden;
		border-radius: inherit;
	}
	.scene img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.portrait :global(.frame) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.notes {
		display: grid;
		gap: 20px;
		max-width: 680px;
	}
	.body {
		font-size: 1.1875rem;
		color: var(--ink-muted);
	}
	.quote {
		display: grid;
		justify-items: start;
		gap: 12px;
	}
	blockquote {
		margin: 0;
		width: 100%;
		padding-left: 20px;
		border-left: 1.5px solid var(--sepia-soft);
		font-family: var(--hand);
		font-style: italic;
		font-size: 1.5rem;
		line-height: 1.35;
		color: var(--ink);
	}
	/* The readable quote and its mirror share one cell while their letters trade places. */
	.morph-stage {
		display: grid;
		justify-items: start;
	}
	.morph-stage :global(.word) {
		grid-area: 1 / 1;
		display: block;
		width: fit-content;
		max-width: 100%;
	}
	/* Mirror writing: the whole quote turned over, as in Leonardo's notebooks. */
	.morph-stage :global(.word.mirrored) {
		transform: scaleX(-1);
		color: var(--sepia);
	}
	.morph-stage :global(.w) {
		display: inline-block;
		white-space: nowrap;
	}
	.morph-stage :global(.l) {
		display: inline-block;
		will-change: transform, opacity;
	}
	.mirror-btn {
		margin-left: 20px;
		font: 500 0.875rem/1 var(--sans);
		color: var(--sepia);
		background: transparent;
		border: 1px solid var(--sepia-soft);
		border-radius: var(--r-control);
		padding: 8px 12px;
		min-height: 36px;
		cursor: pointer;
		transition:
			background-color 0.25s var(--ease-soft),
			transform 0.3s var(--ease-out);
	}
	.mirror-btn:hover {
		background: rgba(139, 107, 74, 0.08);
	}
	.mirror-btn:active {
		transform: scale(0.95);
		transition-duration: 0.08s;
	}
	@media (pointer: coarse) {
		.mirror-btn {
			min-height: 44px;
		}
	}
	.facts {
		margin: 8px 0 0;
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 20px 24px;
	}
	.facts div {
		grid-column: span 2;
		border-top: 1px solid var(--border);
		padding-top: 14px;
		display: grid;
		align-content: start;
		gap: 4px;
	}
	.facts .wide {
		grid-column: span 3;
	}
	dd {
		margin: 0;
		font-size: 0.9375rem;
	}
	@media (max-width: 820px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.portrait {
			width: min(260px, 72vw);
		}
		.body {
			font-size: 1.0625rem;
		}
		blockquote {
			font-size: 1.3125rem;
		}
		.facts {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.facts div,
		.facts .wide {
			grid-column: auto;
			padding: 12px 0;
		}
	}
	@media (prefers-color-scheme: dark) {
		.portrait {
			background: radial-gradient(ellipse 70% 60% at 50% 42%, rgba(160, 180, 230, 0.16), rgba(160, 180, 230, 0.06) 70%, transparent);
		}
		.photo {
			filter: drop-shadow(0 18px 30px rgba(0, 0, 0, 0.45));
		}
		.mirror-btn:hover {
			background: rgba(201, 167, 127, 0.12);
		}
	}
</style>
