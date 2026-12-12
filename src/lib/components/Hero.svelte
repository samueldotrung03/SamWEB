<script>
	import { hero, navLinks, person } from '$lib/content.js';
	// The calm first page: one line, and under it the section links as glass buttons.
	// On a click, or once the page scrolls, the buttons glide up and become the top bar
	// (src/lib/lead.js). Scrolling back to the top brings them down again.
</script>

<section class="hero" id="top" aria-labelledby="promise">
	<div class="calm">
		<h1 id="promise">{hero.line}</h1>
		<nav class="lead" aria-label="Sections" data-lead>
			<ul>
				{#each navLinks as s}
					<li><a class="pill glass" href="#{s.id}" data-lead-to={s.id}>{s.label}</a></li>
				{/each}
				<li><a class="pill btn btn-secondary" href="mailto:{person.email}" data-lead-to="mail">Email me</a></li>
			</ul>
		</nav>
	</div>
	<a class="scroll-hint" href="#about" data-scroll-hint>
		<span>{hero.scroll}</span>
		<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
	</a>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100vh;
		min-height: 100svh;
		display: grid;
		place-items: center;
		padding: 96px var(--gutter) 120px;
		text-align: center;
	}
	.calm {
		display: grid;
		justify-items: center;
		gap: 22px;
		max-width: 980px;
	}
	/* The line rises as the lotus opens, then the buttons follow. */
	.calm > :global(*),
	.scroll-hint {
		animation: rise 1s var(--ease-out) backwards;
	}
	:global(html.pond-hold) .calm > :global(*),
	:global(html.pond-hold) .scroll-hint {
		animation: none;
		opacity: 0;
	}
	h1 {
		animation-delay: 0.1s;
	}
	.lead {
		animation-delay: 0.3s;
	}
	.scroll-hint {
		animation-delay: 0.6s;
	}
	h1 {
		font-size: clamp(40px, 5.4vw + 18px, 92px);
		line-height: 1.02;
		font-weight: 600;
		letter-spacing: -0.035em;
		text-wrap: balance;
		max-width: 12em;
	}
	h1:focus {
		outline: none;
	}
	h1:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 8px;
		border-radius: 6px;
	}
	.lead {
		margin-top: 18px;
	}
	.lead ul {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 10px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.pill {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 44px;
		padding: 0 20px;
		border-radius: var(--r-control);
		font: 500 15px/1 var(--sans);
		color: var(--ink);
		text-decoration: none;
		transition:
			opacity 0.45s var(--ease-soft),
			transform 0.35s var(--ease-press),
			box-shadow 0.3s var(--ease-soft),
			color 0.25s var(--ease-soft);
	}
	.pill.glass:hover {
		color: var(--lapis);
		box-shadow:
			0 1px 2px rgba(29, 27, 24, 0.06),
			0 10px 24px -12px rgba(61, 45, 28, 0.35);
	}
	.pill:active {
		transform: scale(0.96);
		transition-duration: 0.08s;
	}
	@media (pointer: coarse) {
		.pill {
			min-height: 48px;
		}
	}
	.scroll-hint {
		position: absolute;
		left: 50%;
		bottom: 28px;
		translate: -50% 0;
		display: inline-flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		padding: 8px 12px;
		font-size: 13px;
		color: var(--ink-muted);
		text-decoration: none;
		transition: opacity 0.6s var(--ease-soft);
	}
	.scroll-hint svg {
		animation: nudge 2.4s var(--ease-soft) infinite;
	}
	.scroll-hint:hover {
		color: var(--ink);
	}
	/* Gone once About comes up the screen; back when the visitor returns to the first page. */
	:global(html.at-about) .scroll-hint {
		opacity: 0;
		pointer-events: none;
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
	@keyframes nudge {
		0%,
		100% {
			transform: none;
		}
		50% {
			transform: translateY(3px);
		}
	}
	@media (max-width: 640px) {
		.hero {
			padding: 88px 16px 112px;
		}
		.calm {
			gap: 16px;
		}
		.lead ul {
			gap: 8px;
		}
		.pill {
			padding: 0 16px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.scroll-hint svg {
			animation: none;
		}
	}
</style>
