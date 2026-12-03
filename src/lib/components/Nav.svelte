<script>
	import { person } from '$lib/content.js';
</script>

<header class="nav-wrap">
	<nav class="nav glass" aria-label="Main">
		<a class="name" href="#top">{person.name}</a>
		<ul>
			<li><a href="#about">About</a></li>
			<li><a href="#work">Work</a></li>
			<li><a href="#experience">Experience</a></li>
		</ul>
		<a class="btn btn-secondary mail" href="mailto:{person.email}">Email me</a>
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
	@media (max-width: 640px) {
		ul {
			display: none;
		}
	}
</style>
