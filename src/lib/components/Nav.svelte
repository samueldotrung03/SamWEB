<script>
	import { person, navLinks } from '$lib/content.js';
	// On a project page, links lead back to the home page's sections.
	// On the home page (lead), the bar waits above the first page and is built from its buttons.
	let { home = '', lead = false } = $props();
</script>

<header class="nav-wrap" class:lead-mode={lead} data-nav>
	<nav class="nav glass" aria-label="Main">
		<a class="name" href="{home}#top">{person.name}</a>
		<ul>
			{#each navLinks as s}
				<li><a href="{home}#{s.id}" data-lead-target={s.id}>{s.label}</a></li>
			{/each}
		</ul>
		<a class="btn btn-secondary mail" href="mailto:{person.email}" data-lead-target="mail">Email me</a>
		<span class="nav-progress" aria-hidden="true"></span>
	</nav>
</header>

<style>
	.nav-wrap {
		position: sticky;
		top: 16px;
		z-index: 20;
		padding: 0 var(--gutter);
		max-width: calc(var(--max) + 2 * var(--gutter));
		margin: 0 auto;
	}
	.nav {
		position: relative;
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
	.name {
		font-weight: 600;
		font-size: 15px;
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
	ul a {
		position: relative;
		color: var(--ink-muted);
		font-size: 15px;
		transition: color 0.25s var(--ease-soft);
	}
	/* Underline grows from the left on hover, and stays under the section in view. */
	ul a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -6px;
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
	.mail {
		min-height: 40px;
	}
	/* Home page: the bar floats over the calm first page, hidden until the buttons rise into it. */
	.nav-wrap.lead-mode {
		position: fixed;
		top: 16px;
		left: 0;
		right: 0;
		transition:
			opacity 0.45s var(--ease-soft),
			visibility 0s linear 0s;
	}
	:global(html.js:not(.lead-docked)) .nav-wrap.lead-mode {
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.35s var(--ease-soft),
			visibility 0s linear 0.35s;
	}
	/* While the buttons fly, the bar's own links wait for them. */
	:global(html.lead-flying) .nav-wrap.lead-mode ul a,
	:global(html.lead-flying) .nav-wrap.lead-mode .mail {
		opacity: 0;
		transition: none;
	}
	/* Phones: the section links get their own row under the name. */
	@media (max-width: 640px) {
		.nav {
			flex-wrap: wrap;
			row-gap: 2px;
			column-gap: 12px;
			padding: 6px 6px 4px 18px;
		}
		ul {
			order: 3;
			flex: 1 0 100%;
			justify-content: space-between;
			gap: 12px;
			overflow-x: auto;
			scrollbar-width: none;
			padding: 4px 12px 8px 0;
		}
		ul::-webkit-scrollbar {
			display: none;
		}
		ul a {
			font-size: 14px;
			white-space: nowrap;
		}
		ul a::after {
			bottom: -4px;
		}
		.nav-progress {
			left: 18px;
		}
	}
	@media (max-width: 360px) {
		ul {
			gap: 8px;
			padding-right: 6px;
		}
		ul a {
			font-size: 13px;
		}
	}
</style>
