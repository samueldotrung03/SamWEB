<script>
	import { person, sections } from '$lib/content.js';
	import GlassButton from '$lib/components/GlassButton.svelte';
</script>

<section class="close" aria-labelledby="close-title">
	<div class="wrap inner">
		<h2 id="close-title" data-reveal>{sections.close.title}</h2>
		<p class="body" data-reveal style="--d: 160ms">
			I'm looking for research and internship work in behavioral data, learning science and human-centered AI tools.
		</p>
		<div class="actions" data-reveal style="--d: 240ms">
			<GlassButton material="tinted" href="mailto:{person.email}">Email me</GlassButton>
			<GlassButton href={person.linkedin}>LinkedIn</GlassButton>
			<GlassButton href={person.github}>GitHub</GlassButton>
		</div>
	</div>
	<footer class="wrap foot">
		<p>© 2026 Samuel Do</p>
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
	h2 {
		font-size: clamp(2rem, 4.4vw, 3rem);
		line-height: 1.08;
		font-weight: 600;
		letter-spacing: -0.03em;
		max-width: 16em;
	}
	.body {
		color: var(--ink-muted);
		font-size: 1.1875rem;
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
		justify-content: center;
		gap: 16px;
		flex-wrap: wrap;
		margin-top: 96px;
		padding-top: 22px;
		border-top: 1px solid var(--border);
		font-size: 0.8125rem;
		color: var(--ink-muted);
	}
	@media (max-width: 640px) {
		.close {
			padding: 72px 0 32px;
		}
		.body {
			font-size: 1.0625rem;
		}
		.foot {
			margin-top: 64px;
			justify-content: center;
			text-align: center;
		}
	}
</style>
