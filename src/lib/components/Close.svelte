<script>
	import { person } from '$lib/content.js';
	import Sketch from './Sketch.svelte';
	import echo from '$lib/assets/study-small.svg?raw';
</script>

<section class="close" aria-labelledby="close-title">
	<div class="wrap inner">
		<div class="echo-wrap"><Sketch svg={echo} class="echo" amt={0.1} /></div>
		<p class="fig" data-reveal="wipe">Fig. 5 · Coda</p>
		<h2 id="close-title" data-reveal style="--d: 80ms">Let's talk about how people learn and decide.</h2>
		<p class="body" data-reveal style="--d: 160ms">
			I'm looking for research and internship work in behavioral data, learning science and human-centered AI tools.
		</p>
		<div class="actions" data-reveal style="--d: 240ms">
			<a class="btn btn-primary" href="mailto:{person.email}">Email me</a>
			<a class="btn btn-secondary" href={person.linkedin}>LinkedIn</a>
			<a class="btn btn-secondary" href={person.github}>GitHub</a>
		</div>
	</div>
	<footer class="wrap foot">
		<p>© 2026 Samuel Do</p>
		<p class="fig">Designed in Figma, built with SvelteKit</p>
	</footer>
</section>

<style>
	.close {
		padding: 120px 0 40px;
		border-top: 1px solid var(--border);
	}
	.inner {
		display: grid;
		justify-items: center;
		text-align: center;
		gap: 20px;
	}
	.echo-wrap {
		width: 180px;
		aspect-ratio: 1;
		margin-bottom: 8px;
	}
	h2 {
		font-size: clamp(32px, 4.4vw, 48px);
		line-height: 1.08;
		font-weight: 600;
		letter-spacing: -0.03em;
		max-width: 16em;
	}
	.body {
		color: var(--ink-muted);
		font-size: 19px;
		max-width: 34em;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 10px;
		margin-top: 4px;
	}
	.foot {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		flex-wrap: wrap;
		margin-top: 96px;
		padding-top: 22px;
		border-top: 1px solid var(--border);
		font-size: 13px;
		color: var(--ink-muted);
	}
	.foot .fig {
		font-size: 16px;
	}
	@media (max-width: 640px) {
		.close {
			padding: 72px 0 32px;
		}
		.echo-wrap {
			width: 140px;
		}
		.body {
			font-size: 17px;
		}
		.foot {
			margin-top: 64px;
			justify-content: center;
			text-align: center;
		}
	}
</style>
