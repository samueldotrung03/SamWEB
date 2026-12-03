<script>
	import { about } from '$lib/content.js';
	import Sketch from './Sketch.svelte';
	import frame from '$lib/assets/study-frame.svg?raw';
</script>

<section class="about" id="about" aria-labelledby="about-title">
	<div class="wrap grid">
		<figure class="portrait" data-reveal="scale" data-breathe style="--amt: 0.06">
			<Sketch svg={frame} class="frame" delay={200} amt={0.03} />
			<figcaption class="fig">Photo placeholder<br />add a portrait, 4:5</figcaption>
		</figure>
		<div class="notes">
			<p class="fig" data-reveal="wipe">{about.fig}</p>
			<h2 class="h2" id="about-title" data-reveal style="--d: 80ms">{about.title}</h2>
			<p class="body" data-reveal style="--d: 160ms">{about.body}</p>
			<blockquote data-reveal style="--d: 220ms">“{about.quote}”</blockquote>
			<dl class="facts" data-reveal style="--d: 280ms">
				{#each about.education as [k, v]}
					<div class="wide">
						<dt class="eyebrow">{k}</dt>
						<dd>{v}</dd>
					</div>
				{/each}
				{#each about.skills as [k, v]}
					<div>
						<dt class="eyebrow">{k}</dt>
						<dd>{v}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</section>

<style>
	.about {
		padding: 112px 0;
	}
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
		background: rgba(255, 255, 255, 0.7);
		display: grid;
		place-items: end center;
		padding-bottom: 36px;
	}
	.portrait :global(.frame) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.portrait figcaption {
		text-align: center;
		position: relative;
	}
	.notes {
		display: grid;
		gap: 20px;
		max-width: 680px;
	}
	.body {
		font-size: 19px;
		color: var(--ink-muted);
	}
	blockquote {
		margin: 0;
		padding-left: 20px;
		border-left: 1.5px solid var(--sepia-soft);
		font-family: var(--hand);
		font-style: italic;
		font-size: 24px;
		line-height: 1.35;
		color: var(--ink);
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
		font-size: 15px;
	}
	@media (max-width: 820px) {
		.about {
			padding: 64px 0;
		}
		.grid {
			grid-template-columns: 1fr;
		}
		.portrait {
			width: 200px;
		}
		.body {
			font-size: 17px;
		}
		blockquote {
			font-size: 21px;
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
</style>
