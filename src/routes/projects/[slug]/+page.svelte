<script>
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { projects, person } from '$lib/content.js';
	import { shots } from '$lib/shots.js';
	import { photos } from '$lib/photos.js';
	import { bearrokStack } from '$lib/content.js';
	import { initMotion } from '$lib/motion.js';
	import { initSwipe } from '$lib/swipe.js';
	import { initBackTarget } from '$lib/filters.js';
	import Nav from '$lib/components/Nav.svelte';
	import Plate from '$lib/components/Plate.svelte';
	import Close from '$lib/components/Close.svelte';
	import SwarmDiagram from '$lib/components/SwarmDiagram.svelte';

	let { data } = $props();
	const i = $derived(projects.findIndex((p) => p.slug === data.slug));
	const p = $derived(projects[i]);
	const next = $derived(projects[(i + 1) % projects.length]);
	const prev = $derived(projects[(i - 1 + projects.length) % projects.length]);
	const team = $derived(p.eyebrow.startsWith('Team'));
	// Eric's frame: Type, Team, Duration, Tools, Link. The type is the eyebrow without its date.
	const type = $derived(p.eyebrow.replace(/\s*·\s*([A-Z][a-z]{2} )?\d{4}$/, ''));

	// Captions and alt text for each screen, wherever they are written down.
	const rok = Object.fromEntries(bearrokStack.screens.map((s) => [s.key, s]));
	const screen = (k) => ({
		...shots[k],
		alt: rok[k]?.alt ?? shots[k].alt,
		caption: rok[k] ? `${rok[k].label}. ${rok[k].caption}` : shots[k].caption
	});

	let swipe = null;
	let stopMotion = null;
	onMount(() => {
		swipe = initSwipe();
		return () => {
			stopMotion?.();
			swipe?.destroy();
		};
	});
	// Runs on arrival, and again when Next project moves to another project: that keeps this
	// page but draws new sections, so the motion code starts over and watches them too.
	// Also put the swipe back at rest.
	afterNavigate(() => {
		swipe?.reset();
		initBackTarget();
		stopMotion = initMotion();
	});

	const staticScript = `<script>document.addEventListener('DOMContentLoaded', ${initMotion.toString()});document.addEventListener('DOMContentLoaded', ${initSwipe.toString()});document.addEventListener('DOMContentLoaded', ${initBackTarget.toString()});<\/script>`;
</script>

<svelte:head>
	<title>{p.title} · Samuel Do</title>
	<meta name="description" content="{p.title}: {p.question} {p.summary}" />
	{#if __STATIC_PREVIEW__}{@html staticScript}{/if}
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<div data-swipe-view>
<Nav home="{base}/" here="projects" sub />
<main id="main" tabindex="-1" class="project">
	<header class="wrap intro">
		<a class="back" href="{base}/projects/" data-back data-in={p.filters.join(' ')}><span aria-hidden="true">←</span> My projects</a>
		<p class="fig">Fig. 2.{i + 1} · {p.title}</p>
		<h1>{p.title}</h1>
		{#if p.badge}<p class="badge"><span class="star" aria-hidden="true">✦</span>{p.badge}</p>{/if}
		<p class="lede">{p.line}</p>
		<dl class="meta">
			<div><dt class="eyebrow">Type</dt><dd>{type}</dd></div>
			{#if p.team}<div><dt class="eyebrow">Team</dt><dd>{p.team}</dd></div>{/if}
			<div><dt class="eyebrow">Duration</dt><dd>{p.when}</dd></div>
			<div><dt class="eyebrow">Tools</dt><dd>{p.tags.join(', ')}</dd></div>
			<div>
				<dt class="eyebrow">Link</dt>
				<dd>{#if p.link}<a href={p.link}>View on GitHub</a>{:else}{p.note}{/if}</dd>
			</div>
		</dl>
		{#if p.skills}
			<div class="shows">
				<p class="eyebrow" id="shows-title">Skills it shows</p>
				<ul class="chips" aria-labelledby="shows-title">
					{#each p.skills as name}<li><a href="{base}/story/#skills">{name}</a></li>{/each}
				</ul>
			</div>
		{/if}
	</header>

	<div class="wrap hero-plate">
		<Plate project={p} big />
	</div>

	<div class="wrap body">
		<section class="row" data-reveal>
			<h2 class="fig" id="overview">Overview</h2>
			<p class="text">{p.page.what}</p>
		</section>

		<section class="row" data-reveal>
			<h2 class="fig" id="problem">The problem</h2>
			<div class="problem">
				<p class="text">{p.page.problem.lead}</p>
				<ul class="steps fails">
					{#each p.page.problem.points as [name, text], n}
						<li data-reveal style="--d: {n * 70}ms"><span class="step">{name}</span><span>{text}</span></li>
					{/each}
				</ul>
			</div>
		</section>

		<section class="row" data-reveal>
			<h2 class="fig" id="how">How it works</h2>
			<ol class="steps">
				{#each p.page.how as [name, text], n}
					<li data-reveal style="--d: {n * 70}ms"><span class="step">{name}</span><span>{text}</span></li>
				{/each}
			</ol>
		</section>

		{#if p.page.swarm}
			<section class="row" data-reveal>
				<h2 class="fig">{p.page.swarm.title}</h2>
				<div class="swarm">
					<p class="text">{p.page.swarm.intro}</p>
					{#if p.page.swarm.diagram}<SwarmDiagram />{/if}
					<ul class="steps">
						{#each p.page.swarm.parts as [name, text], n}
							<li data-reveal style="--d: {n * 70}ms"><span class="step">{name}</span><span>{text}</span></li>
						{/each}
					</ul>
				</div>
			</section>
		{/if}




		<section class="row" data-reveal>
			<h2 class="fig" id="decisions">Design decisions</h2>
			<div class="text prose">
				{#each p.page.decisions as para}<p>{para}</p>{/each}
			</div>
		</section>

		{#if p.page.numbers}
			<section class="row" data-reveal>
				<h2 class="fig">By the numbers</h2>
				<dl class="numbers">
					{#each p.page.numbers as [n, l], k}
						<div data-reveal style="--d: {k * 60}ms"><dt>{n}</dt><dd>{l}</dd></div>
					{/each}
				</dl>
			</section>
		{/if}

		<section class="row" data-reveal>
			<h2 class="fig">Why it matters to me</h2>
			{#if p.page.why}
				<p class="text">{p.page.why}</p>
			{:else}
			<p class="text placeholder">
				<span class="ph">For Samuel to write</span>
				In your own words: why you built {p.title}, who it is for and what it means to you.
			</p>
			{/if}
		</section>

		<section class="row" data-reveal>
			<h2 class="fig">My role</h2>
			{#if p.page.role}
				<p class="text" class:placeholder={p.page.roleDraft}>
					{#if p.page.roleDraft}<span class="ph">Draft for Samuel to check</span>{/if}
					{p.page.role}
				</p>
			{:else}
			<p class="text placeholder">
				<span class="ph">For Samuel to write</span>
				{#if team}What you did on the team, and who you built {p.title} with.{:else}What you designed and built yourself, and what you would do next.{/if}
			</p>
			{/if}
		</section>

		{#if p.page.photos}
			<section class="gallery-wrap" aria-labelledby="photos-title">
				<h2 class="fig" id="photos-title" data-reveal>At the hackathon</h2>
				<ul class="gallery even photos">
					{#each p.page.photos as k, n}
						{@const ph = photos[k]}
						<li data-reveal="scale" style="--d: {n * 80}ms">
							<figure>
								<div class="shot">
									<picture>
										<source type="image/webp" srcset={ph.webp} sizes="(min-width: 900px) 600px, 92vw" />
										<img src={ph.src} srcset={ph.jpg} sizes="(min-width: 900px) 600px, 92vw" alt={ph.alt} width={ph.w} height={ph.h} loading="lazy" decoding="async" />
									</picture>
								</div>
								<figcaption>{ph.caption}</figcaption>
							</figure>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if p.page.screens.length}
			<section class="gallery-wrap" aria-labelledby="screens-title">
				<h2 class="fig" id="screens-title" data-reveal>Screens</h2>
				{#if p.page.screensNote}<p class="text concept-note" data-reveal>{p.page.screensNote}</p>{/if}
				<ul class="gallery" class:even={p.page.screens.length % 2 === 0}>
					{#each p.page.screens as k, n}
						{@const s = screen(k)}
						<li data-reveal="scale" style="--d: {n * 80}ms">
							<figure>
								<div class="shot"><picture class:adapts={s.dark}>{#if s.dark}<source media="(prefers-color-scheme: dark)" srcset={s.dark} />{/if}<img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" /></picture></div>
								<figcaption>{s.caption}</figcaption>
							</figure>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if p.page.concept}
			<section class="gallery-wrap" aria-labelledby="concept-title">
				<h2 class="fig" id="concept-title" data-reveal>More screens</h2>
				<p class="text concept-note" data-reveal>More of the new interface, from the same working prototype with sample data.</p>
				<ul class="gallery concept">
					{#each p.page.concept as k, n}
						{@const s = shots[k]}
						<li data-reveal="scale" style="--d: {n * 80}ms">
							<figure>
								<div class="shot"><img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" /></div>
								<figcaption>{s.caption}</figcaption>
							</figure>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		<a class="next" href="{base}/projects/{next.slug}/" data-reveal>
			<span class="eyebrow">Next project</span>
			<span class="next-title">{next.title} <span aria-hidden="true">→</span></span>
			<span class="next-q">{next.question}</span>
		</a>
		<nav class="pager" aria-label="More projects">
			<a href="{base}/projects/{prev.slug}/"><span aria-hidden="true">←</span> {prev.title}</a>
			<a class="all-link" href="{base}/projects/">All projects</a>
			<a href="{base}/projects/{next.slug}/">{next.title} <span aria-hidden="true">→</span></a>
		</nav>
	</div>
</main>
<Close />
</div>

<style>
	.project {
		padding-bottom: 96px;
	}
	.intro {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		padding-top: 56px;
		padding-bottom: 36px;
		animation: rise 0.8s var(--ease-out) backwards;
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
		font-size: clamp(2.75rem, 6vw, 4.75rem);
		line-height: 1;
		font-weight: 600;
		letter-spacing: -0.035em;
	}
	.lede {
		font-size: clamp(1.1875rem, 2vw, 1.5rem);
		color: var(--ink-muted);
		max-width: 32em;
	}
	.meta {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 20px 24px;
		margin: 12px 0 0;
		max-width: 900px;
	}
	.meta {
		grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
		max-width: 1080px;
	}
	.problem {
		display: grid;
		gap: 18px;
	}
	.prose {
		display: grid;
		gap: 14px;
	}
	.prose p {
		margin: 0;
	}
	.meta div {
		border-top: 1px solid var(--border);
		padding-top: 12px;
		display: grid;
		gap: 4px;
		align-content: start;
	}
	.meta dd {
		margin: 0;
		font-size: 0.9375rem;
	}
	.meta dd a {
		position: relative;
	}
	/* A 44pt tap area around a short text link, without moving the text. */
	.meta dd a::before {
		content: '';
		position: absolute;
		inset: -12px -6px;
	}
	.shows {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px 14px;
		margin-top: 20px;
		max-width: 900px;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.chips a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 16px;
		border-radius: var(--r-control);
		background: var(--lapis-tint);
		color: var(--lapis-deep);
		font-size: 0.875rem;
		font-weight: 500;
		transition: background-color var(--dur-control) var(--ease-soft);
	}
	.chips a:hover {
		background: var(--lapis-wash);
		text-decoration: none;
	}
	.hero-plate {
		margin-bottom: 72px;
	}
	.hero-plate :global(.plate) {
		box-shadow: 0 40px 90px -50px rgba(61, 45, 28, 0.45);
	}
	.body {
		display: grid;
		gap: 56px;
	}
	.row {
		display: grid;
		grid-template-columns: minmax(0, 240px) minmax(0, 1fr);
		gap: 24px 48px;
		align-items: start;
	}
	.row > .fig,
	.gallery-wrap > .fig {
		font-size: 1.25rem;
		font-weight: 400;
		margin: 0;
	}
	.text {
		font-size: 1.1875rem;
		line-height: 1.6;
		color: var(--ink);
		max-width: 40em;
	}
	.note {
		color: var(--ink-muted);
		padding-left: 20px;
		border-left: 1.5px solid var(--sepia-soft);
	}
	.numbers {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20px 32px;
		margin: 0;
		max-width: 40em;
	}
	.numbers div {
		display: grid;
		gap: 2px;
		padding-top: 12px;
		border-top: 1px solid var(--border);
	}
	.numbers dt {
		font-size: 1.75rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--lapis);
		line-height: 1.15;
	}
	.numbers dd {
		margin: 0;
		font-size: 0.9375rem;
		color: var(--ink-muted);
	}
	@media (max-width: 640px) {
		.numbers {
			grid-template-columns: 1fr;
			gap: 16px;
		}
	}
	/* The finalist's mark, the same quiet lapis seal as on the card. */
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		width: fit-content;
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--lapis-deep);
		background: var(--lapis-tint);
		border: 1px solid var(--lapis-wash);
		border-radius: 999px;
		padding: 5px 14px 5px 12px;
	}
	.star {
		font-size: 0.75rem;
		color: var(--lapis);
	}
	/* Clearly unfinished: these are his to write. */
	.placeholder {
		color: var(--ink-muted);
		border: 1.5px dashed var(--sepia-soft);
		border-radius: 16px;
		padding: 16px 20px;
		display: grid;
		gap: 4px;
		font-size: 1.0625rem;
	}
	.ph {
		font-family: var(--hand);
		font-style: italic;
		color: var(--sepia);
		font-size: 1rem;
	}
	.steps {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0;
		max-width: 44em;
	}
	.steps li {
		display: grid;
		grid-template-columns: 120px minmax(0, 1fr);
		gap: 16px;
		padding: 14px 0;
		border-top: 1px solid var(--border);
		font-size: 1.0625rem;
		line-height: 1.55;
	}
	.step {
		font-weight: 600;
	}
	/* The problem: each failure reads as its name, then what goes wrong and what guards against it. */
	.fails li {
		grid-template-columns: minmax(0, 1fr);
		gap: 4px;
	}
	.swarm {
		display: grid;
		gap: 18px;
		max-width: 44em;
	}
	.gallery-wrap {
		display: grid;
		gap: 20px;
	}
	.gallery {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 28px 24px;
	}
	.gallery li:first-child {
		grid-column: 1 / -1;
	}
	/* The concept screens are 800 px wide, so they never stretch past that. */
	.gallery.concept {
		max-width: 820px;
	}
	.concept-note {
		max-width: 640px;
	}
	/* An even number of screens sits as a plain two-column grid. */
	.gallery.even li:first-child {
		grid-column: auto;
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
	.shot picture {
		display: block;
	}
	.shot img {
		width: 100%;
		height: auto;
		display: block;
	}
	figcaption {
		font-size: 0.875rem;
		color: var(--ink-muted);
	}
	.next {
		display: grid;
		gap: 6px;
		padding: 28px 32px;
		border: 1px solid var(--border);
		border-radius: var(--r-card);
		background: var(--surface);
		color: var(--ink);
		text-decoration: none;
		transition:
			transform 0.45s var(--ease-out),
			box-shadow 0.45s var(--ease-soft);
	}
	.next-title {
		font-size: 1.75rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--lapis);
	}
	.next-q {
		color: var(--ink-muted);
	}
	@media (hover: hover) {
		.next:hover {
			transform: translateY(-4px);
			box-shadow: 0 24px 48px -28px rgba(61, 45, 28, 0.4);
		}
	}
	.pager {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 16px;
		align-items: center;
		margin-top: 20px;
		font-size: 0.9375rem;
		font-weight: 500;
	}
	.pager a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		width: fit-content;
	}
	.pager a:last-child {
		justify-self: end;
	}
	.all-link {
		color: var(--ink-muted);
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(18px);
		}
	}
	@media (max-width: 820px) {
		.intro {
			padding-top: 32px;
		}
		.meta {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.meta div {
			padding: 10px 0;
		}
		.hero-plate {
			margin-bottom: 48px;
		}
		.body {
			gap: 40px;
		}
		.row {
			grid-template-columns: 1fr;
			gap: 10px;
		}
		.text {
			font-size: 1.0625rem;
		}
		.steps li {
			grid-template-columns: 1fr;
			gap: 2px;
			font-size: 1rem;
		}
		.gallery {
			grid-template-columns: 1fr;
		}
		.next {
			padding: 22px 20px;
		}
	}
</style>
