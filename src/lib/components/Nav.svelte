<script>
	import { base } from '$app/paths';
	import { person, navLinks } from '$lib/content.js';
	import GlassButton from '$lib/components/GlassButton.svelte';
	import ThemeSwitch from '$lib/components/ThemeSwitch.svelte';
	// The same bar on every page. On the home page About scrolls to its section; elsewhere it
	// leads back to it. `here` marks the page you are on.
	let { home = '', here = '', sub = false } = $props();
	const href = (s) => (s.href.startsWith('#') ? `${home}${s.href}` : `${base}/${s.href}`);
</script>

<header class="nav-wrap" data-nav>
	<nav class="nav glass" aria-label="Main">
		<a class="name" href="{home}#top">{person.name}</a>
		<ul>
			{#each navLinks as s}
				<li>
					<a
						href={href(s)}
						aria-current={here === s.id ? (sub ? 'true' : 'page') : undefined}
						target={s.external ? '_blank' : undefined}
						rel={s.external ? 'noopener noreferrer' : undefined}
						>{s.label}{#if s.external}<span class="ext" aria-hidden="true"> ↗</span><span class="sr-only"> (opens in a new tab)</span>{/if}</a
					>
				</li>
			{/each}
		</ul>
		<ThemeSwitch />
		<GlassButton class="mail" href="mailto:{person.email}">Email me</GlassButton>
		<span class="nav-progress" aria-hidden="true"></span>
	</nav>
</header>

<style>
	.nav-wrap {
		position: sticky;
		top: max(16px, env(safe-area-inset-top));
		z-index: 20;
		padding: 0 var(--gutter);
		max-width: calc(var(--max) + 2 * var(--gutter));
		margin: 0 auto;
	}
	.nav {
		position: relative;
		isolation: isolate;
		transition:
			box-shadow 0.4s var(--ease-soft),
			background-color 0.4s var(--ease-soft),
			padding 0.4s var(--ease-out);
		display: flex;
		align-items: center;
		gap: 24px;
		padding: 6px 6px 6px 22px;
		border-radius: var(--r-control);
	}
	/* The bar's blur lives on a layer behind its contents, not on the bar itself. A blur on the
	   bar would make it the backdrop for Email me, so the button could only see the bar's own
	   tint; this way the button sees the page through the bar, as Liquid Glass does. */
	.nav.glass {
		-webkit-backdrop-filter: none;
		backdrop-filter: none;
	}
	.nav::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		border-radius: inherit;
		pointer-events: none;
	}
	@supports ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
		.nav::before {
			-webkit-backdrop-filter: blur(24px) saturate(1.4);
			backdrop-filter: blur(24px) saturate(1.4);
		}
		:global(.no-blur) .nav::before {
			-webkit-backdrop-filter: none;
			backdrop-filter: none;
		}
	}
	@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active) {
		.nav::before {
			-webkit-backdrop-filter: none;
			backdrop-filter: none;
		}
	}
	/* Email me sits on the bar's glass, so it borrows that glass rather than adding a second
	   milky layer: almost no fill of its own, only its rim, halo and colour lift. */
	.nav :global(.glass-btn--clear) {
		--gb-fill: rgba(255, 255, 255, 0.08);
		--gb-backdrop: saturate(1.6) brightness(1.04);
	}
	@media (prefers-color-scheme: dark) {
		.nav :global(.glass-btn--clear) {
			--gb-fill: rgba(16, 18, 26, 0.12);
			--gb-backdrop: saturate(1.5);
		}
	}
	/* The solid fallbacks still win here. */
	:global(.no-blur) .nav :global(.glass-btn--clear) {
		--gb-fill: rgba(255, 255, 255, 0.94);
		--gb-backdrop: none;
	}
	@media (prefers-color-scheme: dark) {
		:global(.no-blur) .nav :global(.glass-btn--clear) {
			--gb-fill: rgba(30, 34, 44, 0.94);
		}
	}
	@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
		.nav :global(.glass-btn--clear),
		:global(.no-blur) .nav :global(.glass-btn--clear) {
			--gb-fill: var(--surface);
			--gb-backdrop: none;
		}
	}
	.name {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
		font-size: 0.9375rem;
		color: var(--ink);
		margin-right: auto;
	}
	ul {
		display: flex;
		gap: 24px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	/* Each link is a full 44px target (Apple's minimum), with the text centered in it. */
	ul a {
		position: relative;
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--ink-muted);
		font-size: 0.9375rem;
		transition: color 0.25s var(--ease-soft);
	}
	/* Underline grows from the left on hover, and stays under the section in view. */
	ul a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 6px;
		height: 1.5px;
		border-radius: 1px;
		background: var(--lapis);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.45s var(--ease-out);
	}
	ul a:hover,
	ul a:global([aria-current]) {
		color: var(--ink);
		text-decoration: none;
	}
	ul a:hover::after,
	ul a:global([aria-current])::after {
		transform: scaleX(1);
	}
	.nav-wrap:global(.scrolled) .nav {
		box-shadow:
			0 1px 2px rgba(29, 27, 24, 0.08),
			0 16px 40px -14px rgba(61, 45, 28, 0.3);
	}
	.nav-progress {
		position: absolute;
		left: 22px;
		right: 22px;
		bottom: 0;
		height: 2px;
		border-radius: 2px;
		background: linear-gradient(90deg, var(--sepia), var(--lapis));
		opacity: 0.55;
		transform: scaleX(0);
		transform-origin: left;
		pointer-events: none;
	}
	.ext {
		font-size: 0.85em;
	}
	/* Phones and small tablets: the section links get their own row under the name. The bar
	   becomes a rounded box with the same inset on every side, so the name, the first link, the
	   last link and Email me all line up with its edges. (From 900px down, since the Dark
	   Version switch shares the first row.) */
	@media (max-width: 900px) {
		/* 8px around Email me, and a corner radius of its own radius plus 8, so the button
		   and the box share one center for their corners. Text sits 16px in on both sides. */
		.nav {
			flex-wrap: wrap;
			row-gap: 0;
			column-gap: 12px;
			padding: 8px 8px 2px;
			border-radius: 30px;
		}
		.name {
			padding-left: 8px;
		}
		ul {
			order: 3;
			flex: 1 0 100%;
			justify-content: space-between;
			gap: 12px;
			overflow-x: auto;
			scrollbar-width: none;
			padding: 0 8px;
		}
		ul::-webkit-scrollbar {
			display: none;
		}
		ul a {
			font-size: 0.875rem;
			white-space: nowrap;
		}
		ul a::after {
			bottom: 8px;
		}
		.nav-progress {
			left: 30px;
			right: 30px;
		}
	}
	/* Small tablets: the links sit together from the left instead of spreading out. */
	@media (min-width: 641px) and (max-width: 900px) {
		ul {
			justify-content: flex-start;
			gap: 28px;
		}
	}
	@media (max-width: 430px) {
		.nav {
			column-gap: 8px;
		}
		.nav :global(.glass-btn) {
			padding: 0 14px;
		}
	}
	@media (max-width: 400px) {
		.nav {
			column-gap: 6px;
		}
		.name {
			padding-left: 4px;
		}
		.nav :global(.glass-btn) {
			padding: 0 12px;
		}
		.nav :global(.theme) {
			padding: 0;
		}
	}
	/* The narrowest phones: the switch gets its own row under the links. */
	@media (max-width: 370px) {
		.nav :global(.theme) {
			order: 4;
			margin: 0 0 4px 4px;
		}
	}
	@media (max-width: 360px) {
		.name {
			padding-left: 4px;
		}
		ul {
			gap: 4px;
			padding: 0 4px;
		}
		ul a {
			font-size: 0.8125rem;
		}
	}
</style>
