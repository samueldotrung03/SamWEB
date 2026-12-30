<script>
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import { projects } from '$lib/content.js';
	import { shots } from '$lib/shots.js';
	import PhoneShot from '$lib/components/PhoneShot.svelte';
	import { photos } from '$lib/photos.js';
	import { initMotion } from '$lib/motion.js';
	import { initSwipe } from '$lib/swipe.js';
	import { initZoom } from '$lib/zoom.js';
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

	let swipe = null;
	let stopMotion = null;
	let stopZoom = null;
	onMount(() => {
		swipe = initSwipe();
		stopZoom = initZoom();
		return () => {
			stopMotion?.();
			stopZoom?.();
			swipe?.destroy();
		};
	});
	// Next project and Back keep this page, so an enlarged picture must not stay over the new one.
	beforeNavigate(() => {
		const zoomed = document.querySelector('[data-zoom-dialog]');
		if (zoomed?.open) zoomed.close();
	});
	// Runs on arrival, and again when Next project moves to another project: that keeps this
	// page but draws new sections, so the motion code starts over and watches them too.
	// Also put the swipe back at rest.
	afterNavigate(() => {
		swipe?.reset();
		initBackTarget();
		stopMotion?.();
		stopMotion = initMotion();
	});

	const staticScript = `<script>document.addEventListener('DOMContentLoaded', ${initMotion.toString()});document.addEventListener('DOMContentLoaded', ${initSwipe.toString()});document.addEventListener('DOMContentLoaded', ${initBackTarget.toString()});document.addEventListener('DOMContentLoaded', ${initZoom.toString()});<\/script>`;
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
		{#if p.page.glance}
			<dl class="glance">
				{#each p.page.glance as [name, text]}
					<div><dt>{name}</dt><dd>{text}</dd></div>
				{/each}
			</dl>
		{/if}
		<dl class="meta">
			<div><dt class="eyebrow">Type</dt><dd>{p.type}</dd></div>
			<div><dt class="eyebrow">Team</dt><dd>{#each p.team as [name, href], n}{#if n}{n === p.team.length - 1 ? ' and ' : ', '}{/if}{#if href}<a {href} target="_blank" rel="noopener noreferrer">{name}<span class="sr-only"> (opens in a new tab)</span></a>{:else}{name}{/if}{/each}</dd></div>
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
		{#if p.plateNote}<p class="plate-note">{p.plateNote}</p>{/if}
	</div>

	<div class="wrap body">
		<section class="row" data-reveal>
			<h2 class="fig" id="overview">Overview</h2>
			<p class="text">{p.page.what}</p>
		</section>

		<!-- Pages with product calls or details (BearRok, BearPlans; Dec 29 plan 7.1) put My role straight after Overview,
		     then the calls and the experience details. Other pages keep My role near the end, as before. -->
		{#if (p.page.calls || p.page.details) && p.page.role}
			<section class="row" data-reveal>
				<h2 class="fig" id="role">My role</h2>
				<p class="text">{p.page.role}</p>
			</section>
		{/if}

		{#each [['calls', 'Product calls I made'], ['details', 'Experience and edge cases I asked for']] as [key, heading]}
			{#if p.page[key]}
				<section class="row" data-reveal>
					<h2 class="fig balance" id={key}>{heading}</h2>
					<ul class="text prose calls" role="list">
						{#each p.page[key] as [title, text]}<li><strong>{title}</strong> {text}</li>{/each}
					</ul>
				</section>
			{/if}
		{/each}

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
			<h2 class="fig" id="how">{p.page.howTitle ?? 'How it works'}</h2>
			<ol class="steps">
				{#each p.page.how as [name, text, who], n}
					<li data-reveal style="--d: {n * 70}ms"><span class="step">{name}{#if who}<span class="who" class:code={/code/i.test(who)}>{who}</span>{/if}</span><span>{text}</span></li>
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

		{#if p.page.broke}
			<section class="row" data-reveal>
				<h2 class="fig" id="broke">What broke</h2>
				<ul class="cases">
					{#each p.page.broke as t}
						<li>
							<h3>{t.title}</h3>
							<dl>
								<div><dt>Found</dt><dd>{t.found}</dd></div>
								<div><dt>Fix</dt><dd>{t.fix}</dd></div>
								<div><dt>Test</dt><dd>{t.test}</dd></div>
							</dl>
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
						{@const s = shots[k]}
						<li data-reveal="scale" style="--d: {n * 80}ms">
							<figure>
								<a class="shot" href={s.src} data-zoom><span class="sr-only">Enlarge: </span><picture class:adapts={s.dark}><PhoneShot phone={s.phone} dark={s.phoneDark} />{#if s.dark}<source media="(prefers-color-scheme: dark)" srcset={s.dark} />{/if}<img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" /></picture></a>
								<figcaption>{s.caption}</figcaption>
							</figure>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if p.page.tradeoffs}
			<section class="row" data-reveal>
				<h2 class="fig" id="tradeoffs">Trade-offs</h2>
				<ul class="cases">
					{#each p.page.tradeoffs as t}
						<li>
							<h3>{t.title}</h3>
							<dl>
								<div><dt>Chosen</dt><dd class="strong">{t.chosen}</dd></div>
								<div><dt>Rejected</dt><dd>{t.rejected}</dd></div>
								<div><dt>Why</dt><dd>{t.why}</dd></div>
								<div><dt>Cost</dt><dd>{t.cost}</dd></div>
							</dl>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		<section class="row" data-reveal>
			<h2 class="fig" id="decisions">{p.page.tradeoffs ? 'Also decided' : 'Design decisions'}</h2>
			<div class="text prose">
				{#each p.page.decisions as para}<p>{para}</p>{/each}
			</div>
		</section>

		{#if p.page.numbers}
			<section class="row" data-reveal>
				<h2 class="fig">By the numbers</h2>
				<div>
				<dl class="numbers">
					{#each p.page.numbers as [n, l], k}
						<div data-reveal style="--d: {k * 60}ms"><dt>{n}</dt><dd>{l}</dd></div>
					{/each}
				</dl>
				{#if p.page.measured}<p class="measured">{p.page.measured}</p>{/if}
				</div>
			</section>
		{/if}

		{#if p.page.limits}
			<section class="row" data-reveal>
				<h2 class="fig" id="limits">Limits</h2>
				<ul class="limits">
					{#each p.page.limits as l}<li>{l}</li>{/each}
				</ul>
			</section>
		{/if}

		<!-- These two are Samuel's to write; a page shows them once he has. -->
		{#if p.page.why}
			<section class="row" data-reveal>
				<h2 class="fig">Why it matters to me</h2>
				<p class="text">{p.page.why}</p>
			</section>
		{/if}

		{#if p.page.role && !p.page.calls && !p.page.details}
			<section class="row" data-reveal>
				<h2 class="fig">My role</h2>
				<p class="text">{p.page.role}</p>
			</section>
		{/if}

		{#if p.page.agents}
			<section class="row" data-reveal>
				<h2 class="fig">AI agents in the work</h2>
				<p class="text">{p.page.agents}</p>
			</section>
		{/if}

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

		{#if p.page.concept}
			<section class="gallery-wrap" aria-labelledby="concept-title">
				<h2 class="fig" id="concept-title" data-reveal>More screens</h2>
				<ul class="gallery even">
					{#each p.page.concept as k, n}
						{@const s = shots[k]}
						<li data-reveal="scale" style="--d: {n * 80}ms">
							<figure>
								<a class="shot" href={s.src} data-zoom><span class="sr-only">Enlarge: </span><picture class:adapts={s.dark}><PhoneShot phone={s.phone} dark={s.phoneDark} />{#if s.dark}<source media="(prefers-color-scheme: dark)" srcset={s.dark} />{/if}<img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" /></picture></a>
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
<dialog class="zoom" data-zoom-dialog aria-label="Enlarged picture">
	<button class="zoom-close" type="button" data-zoom-close aria-label="Close the picture">
		<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3l8 8M11 3l-8 8" /></svg>
	</button>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (it scrolls sideways on phones, so the keyboard must reach it) -->
	<div class="zoom-view" data-zoom-view role="group" aria-label="Picture" tabindex="0"></div>
</dialog>
<Close />
</div>

<style>
	.project {
		overflow-wrap: break-word;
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
		gap: 0.3em;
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
	.fig.balance {
		text-wrap: balance;
	}
	.calls {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.calls strong {
		font-weight: 600;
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
		grid-template-columns: minmax(0, 1fr);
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
	.numbers {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20px 32px;
		margin: 0;
		max-width: 40em;
	}
	.numbers div {
		display: grid;
		align-content: start;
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
	/* The hard part, the key decision and the proof, for a reader with thirty seconds. */
	.glance {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 20px 32px;
		margin: 20px 0 0;
		padding: 24px 28px;
		border: 1px solid var(--border);
		border-radius: var(--r-card);
		background: var(--surface);
	}
	.glance div {
		display: grid;
		gap: 6px;
		align-content: start;
	}
	.glance dt {
		font-family: var(--hand);
		font-style: italic;
		font-size: 1.125rem;
		color: var(--sepia);
	}
	.glance dd {
		margin: 0;
		font-size: 1.0625rem;
		line-height: 1.5;
	}
	/* Trade-offs and failures: a title, then short labeled lines. */
	.cases {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 32px;
		max-width: 44em;
	}
	.cases li {
		border-top: 1px solid var(--border);
		padding-top: 16px;
	}
	.cases h3 {
		margin: 0 0 10px;
		font-size: 1.1875rem;
		line-height: 1.35;
		font-weight: 600;
	}
	.cases dl {
		margin: 0;
		display: grid;
		gap: 8px;
	}
	.cases dl div {
		display: grid;
		grid-template-columns: 96px minmax(0, 1fr);
		gap: 16px;
		font-size: 1.0625rem;
		line-height: 1.55;
	}
	.cases dt {
		color: var(--ink-muted);
	}
	.cases dd {
		margin: 0;
	}
	.cases .strong {
		font-weight: 500;
	}
	.limits {
		margin: 0;
		padding: 0 0 0 1.1em;
		display: grid;
		gap: 10px;
		max-width: 44em;
		font-size: 1.0625rem;
		line-height: 1.55;
	}
	.limits li::marker {
		color: var(--sepia);
	}
	.measured {
		margin: 20px 0 0;
		font-size: 0.9375rem;
		color: var(--ink-muted);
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
		grid-template-columns: 144px minmax(0, 1fr);
		gap: 16px;
		padding: 14px 0;
		border-top: 1px solid var(--border);
		font-size: 1.0625rem;
		line-height: 1.55;
	}
	.step {
		font-weight: 600;
	}
	/* Who does the step. Lapis marks the places where plain code decides. */
	.who {
		display: block;
		margin-top: 2px;
		font-size: 0.875rem;
		font-weight: 400;
		color: var(--ink-muted);
	}
	.who.code {
		color: var(--lapis);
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
	a.shot {
		display: block;
		cursor: zoom-in;
	}
	a.shot:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 3px;
	}
	.plate-note {
		margin: 12px 0 0;
		font-size: 0.875rem;
		color: var(--ink-muted);
	}
	.zoom {
		width: min(94vw, 1440px);
		max-width: none;
		max-height: 92dvh;
		margin: auto;
		padding: 0;
		border: 1px solid var(--border);
		border-radius: 16px;
		overflow: hidden;
		background: var(--surface);
	}
	:global(html.zoom-open) {
		overflow: hidden;
	}
	.zoom::backdrop {
		background: rgba(29, 27, 24, 0.5);
	}
	.zoom-view {
		overflow: auto;
		max-height: 92dvh;
	}
	.zoom-view:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: -2px;
	}
	.zoom-view :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}
	.zoom-close {
		position: absolute;
		top: 8px;
		right: 8px;
		z-index: 1;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 1px solid var(--border);
		border-radius: 50%;
		background: var(--surface);
		color: var(--ink);
		cursor: pointer;
	}
	.zoom-close:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 2px;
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
		grid-template-columns: minmax(0, 1fr);
		overflow-wrap: anywhere;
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
		gap: 0.3em;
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
			grid-template-columns: minmax(0, 1fr);
			gap: 10px;
		}
		.text {
			font-size: 1.0625rem;
		}
		.steps li {
			grid-template-columns: minmax(0, 1fr);
			gap: 2px;
			font-size: 1rem;
		}
		.gallery {
			grid-template-columns: minmax(0, 1fr);
		}
		/* Wider than a phone, so the words in the picture can be read. */
		.zoom-view :global(img) {
			width: max(100%, 900px);
			max-width: none;
		}
		.glance {
			grid-template-columns: minmax(0, 1fr);
			padding: 20px;
		}
		.cases dl div {
			grid-template-columns: 76px minmax(0, 1fr);
			gap: 12px;
			font-size: 1rem;
		}
		.next {
			padding: 22px 20px;
		}
		/* Wraps when the text is large, so the page never scrolls sideways. */
		.pager {
			display: flex;
			flex-wrap: wrap;
			justify-content: space-between;
			gap: 4px 16px;
		}
	}
</style>
