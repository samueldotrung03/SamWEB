<script>
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { story, skillGroups, experience, intro } from '$lib/content.js';
	import { initMotion } from '$lib/motion.js';
	import { initMirror } from '$lib/mirror.js';
	import { initToc } from '$lib/toc.js';
	import { photos } from '$lib/photos.js';
	import Nav from '$lib/components/Nav.svelte';
	import About from '$lib/components/About.svelte';
	import Close from '$lib/components/Close.svelte';

	let stops = [];
	afterNavigate(() => {
		stops.forEach((f) => typeof f === 'function' && f());
		stops = [initMotion(), initMirror(), initToc()];
	});
	onMount(() => () => stops.forEach((f) => typeof f === 'function' && f()));

	const staticScript = `<script>document.addEventListener('DOMContentLoaded', ${initMotion.toString()});document.addEventListener('DOMContentLoaded', ${initMirror.toString()});document.addEventListener('DOMContentLoaded', ${initToc.toString()});<\/script>`;
</script>

<svelte:head>
	<title>{story.title} · Samuel Do</title>
	<meta name="description" content="Samuel Do's story: from Viet Nam to community college to UC Berkeley, with his skills, highlights and experience." />
	{#if __STATIC_PREVIEW__}{@html staticScript}{/if}
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<Nav home="{base}/" here="story" />
<main id="main" tabindex="-1" class="storyp">
	<div class="wrap">
		<header class="head" data-reveal>
			<a class="back" href="{base}/#about"><span aria-hidden="true">←</span> {story.back}</a>
			<h1 class="h2">{story.title}</h1>
			<p class="lede">{intro.headline}</p>
		</header>

		<div class="layout">
			<aside class="toc" aria-labelledby="toc-title">
				<p class="eyebrow" id="toc-title">On this page</p>
				<ol>
					{#each story.toc as [id, label]}<li><a href="#{id}">{label}</a></li>{/each}
				</ol>
			</aside>

			<div class="col">
				<About id="story" fig="Fig. 1 · My story" bare />

				<section id="skills" class="part" aria-labelledby="skills-title">
					<h2 class="label" id="skills-title" data-reveal>Skills</h2>
					<dl class="groups">
						{#each skillGroups as [k, v], n}
							<div data-reveal style="--d: {n * 50}ms">
								<dt>{k}</dt>
								<dd>{v}</dd>
							</div>
						{/each}
					</dl>
				</section>

				<section id="highlights" class="part" aria-labelledby="hl-title">
					<h2 class="label" id="hl-title" data-reveal>Highlights</h2>
					<ul class="photos">
						{#each story.highlights as k, n}
							{@const ph = photos[k]}
							<li data-reveal="scale" style="--d: {n * 80}ms">
								<figure>
									<div class="shot">
										<picture>
											<source type="image/webp" srcset={ph.webp} sizes="(min-width: 1100px) 465px, (min-width: 601px) 45vw, 92vw" />
											<img src={ph.src} srcset={ph.jpg} sizes="(min-width: 1100px) 465px, (min-width: 601px) 45vw, 92vw" alt={ph.alt} width={ph.w} height={ph.h} loading="lazy" decoding="async" />
										</picture>
									</div>
									<figcaption>{ph.caption}</figcaption>
								</figure>
							</li>
						{/each}
					</ul>
				</section>

				<section id="experience" class="part" aria-labelledby="xp-title">
					<h2 class="label" id="xp-title" data-reveal>Experience</h2>
					<ol class="rows">
						{#each experience as e, n}
							<li data-reveal style="--d: {n * 60}ms">
								<p class="when">{e.when}</p>
								<div>
									<h3>{e.title}</h3>
									<p class="org">{e.org}</p>
									{#if e.body}<p class="body">{e.body}</p>{/if}
								</div>
							</li>
						{/each}
					</ol>
				</section>

				<section id="leadership" class="part" aria-labelledby="ld-title">
					<h2 class="label" id="ld-title" data-reveal>Leadership</h2>
					<ol class="rows">
						{#each story.leadership as e}
							<li data-reveal>
								<p class="when">{e.when}</p>
								<div>
									<h3>{e.title}</h3>
									<p class="org">{e.org}</p>
									{#if e.body}<p class="body">{e.body}</p>{/if}
								</div>
							</li>
						{/each}
					</ol>
				</section>

				<section id="certificates" class="part" aria-labelledby="ct-title">
					<h2 class="label" id="ct-title" data-reveal>Certificates</h2>
					<ol class="rows">
						{#each story.certificates as [year, name, by], n}
							<li data-reveal style="--d: {n * 40}ms">
								<p class="when">{year}</p>
								<p class="what">{name} <span class="org">· {by}</span></p>
							</li>
						{/each}
					</ol>
				</section>

				<nav class="pager" aria-label="Keep exploring">
					<a href="{base}/#about"><span aria-hidden="true">←</span> Back</a>
					<a href="{base}/resume/">{story.resume}</a>
					<a class="next" href="{base}/projects/">Next: {story.next} <span aria-hidden="true">→</span></a>
				</nav>
			</div>
		</div>
	</div>
</main>
<Close />

<style>
	.storyp {
		padding: 72px 0 96px;
	}
	.head {
		display: grid;
		gap: 14px;
		max-width: 780px;
		margin-bottom: 56px;
	}
	.back {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-size: 0.875rem;
		font-weight: 500;
		width: fit-content;
	}
	h1 {
		margin: 0;
	}
	.lede {
		margin: 0;
		font-size: clamp(1.1875rem, 2vw, 1.4375rem);
		line-height: 1.45;
		color: var(--ink-muted);
	}
	.layout {
		display: grid;
		grid-template-columns: 170px minmax(0, 1fr);
		gap: clamp(32px, 5vw, 72px);
		align-items: start;
	}
	.toc {
		position: sticky;
		top: 96px;
		display: grid;
		gap: 12px;
	}
	.toc ol {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0;
		border-left: 1px solid var(--border);
	}
	.toc a {
		display: flex;
		align-items: center;
		min-height: 36px;
		padding: 0 0 0 14px;
		margin-left: -1px;
		border-left: 1px solid transparent;
		color: var(--ink-muted);
		font-size: 0.9375rem;
		text-decoration: none;
	}
	.toc a:hover {
		color: var(--lapis);
		border-left-color: var(--lapis);
	}
	/* The part being read: lapis, underlined, with the side bar lit. Wide screens only (toc.js). */
	.toc a:global([aria-current='location']) {
		color: var(--lapis);
		font-weight: 500;
		border-left-color: var(--lapis);
		text-decoration: underline;
		text-decoration-thickness: 1.5px;
		text-underline-offset: 5px;
	}
	/* Touch screens (an iPad held sideways shows the side list): full 44pt rows. */
	@media (pointer: coarse) {
		.toc a {
			min-height: 44px;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.toc a {
			transition: color 0.25s var(--ease-out), border-color 0.25s var(--ease-out);
		}
	}
	.col {
		display: grid;
		gap: 88px;
		min-width: 0;
	}
	.part {
		display: grid;
		gap: 20px;
		scroll-margin-top: 96px;
	}
	.col :global(#story) {
		scroll-margin-top: 96px;
	}
	.label {
		margin: 0;
		padding-bottom: 10px;
		border-bottom: 1px solid var(--ink);
		font: 600 0.8125rem/1 var(--sans);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}
	.groups {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 22px 40px;
		margin: 0;
	}
	.groups dt {
		font-weight: 600;
		margin-bottom: 4px;
	}
	.groups dd {
		margin: 0;
		color: var(--ink-muted);
	}
	.rows {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.rows li {
		display: grid;
		grid-template-columns: 170px minmax(0, 1fr);
		gap: 24px;
		padding: 18px 0;
		border-bottom: 1px solid var(--border);
	}
	.when {
		margin: 0;
		font-size: 0.875rem;
		color: var(--sepia);
		font-variant-numeric: tabular-nums;
	}
	.what,
	h3,
	.org,
	.body {
		margin: 0;
	}
	h3 {
		font-size: 1.125rem;
		font-weight: 600;
	}
	.org {
		color: var(--ink-muted);
	}
	.body {
		margin-top: 8px;
		max-width: 66ch;
	}
	.photos {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 24px;
	}
	figure {
		margin: 0;
		display: grid;
		gap: 10px;
	}
	.shot {
		border-radius: 16px;
		overflow: hidden;
		border: 1px solid var(--border);
		background: var(--surface);
		box-shadow: 0 24px 60px -36px rgba(61, 45, 28, 0.4);
	}
	.shot picture,
	.shot img {
		display: block;
	}
	.shot img {
		width: 100%;
		height: auto;
	}
	figcaption {
		font-size: 0.875rem;
		color: var(--ink-muted);
	}
	.pager {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 16px;
		align-items: center;
		padding-top: 24px;
		border-top: 1px solid var(--border);
		font-weight: 500;
	}
	.pager a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		width: fit-content;
	}
	.pager .next {
		justify-self: end;
	}
	@media (max-width: 900px) {
		.layout {
			grid-template-columns: 1fr;
		}
		.toc {
			position: static;
		}
		.toc ol {
			display: flex;
			flex-wrap: wrap;
			gap: 8px 4px;
			border-left: 0;
		}
		.toc a {
			min-height: 44px;
			padding: 0 14px;
			margin: 0;
			border: 1px solid var(--border);
			border-radius: 999px;
		}
	}
	@media (max-width: 600px) {
		.groups,
		.photos {
			grid-template-columns: 1fr;
		}
		.rows li {
			grid-template-columns: 1fr;
			gap: 6px;
		}
		.pager {
			grid-template-columns: 1fr;
		}
		.pager .next {
			justify-self: start;
		}
	}
</style>
