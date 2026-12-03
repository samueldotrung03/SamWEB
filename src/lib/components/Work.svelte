<script>
	import { featured, projects, person } from '$lib/content.js';
	import GlassNote from './GlassNote.svelte';
	import roadmap from '$lib/assets/bearrok-roadmap.webp';

	let shown = $state(true);
</script>

<section class="work" id="work" aria-labelledby="work-title">
	<div class="wrap">
		<header class="head" data-reveal>
			<p class="fig">Fig. 3 · Work</p>
			<h2 class="h2" id="work-title">Things I've built, and the question behind each.</h2>
		</header>

		<article class="featured" data-reveal="scale" data-breathe style="--amt: 0.03" aria-labelledby="featured-title">
			<div class="story">
				<p class="eyebrow">{featured.eyebrow}</p>
				<h3 id="featured-title">{featured.title}</h3>
				<p class="question">{featured.question}</p>
				<p class="body">{featured.body}</p>
				<dl class="stats">
					{#each featured.stats as [n, l]}
						<div><dt class="sr-only">{l}</dt><dd><span class="n" data-count={n}>{n}</span><span class="l">{l}</span></dd></div>
					{/each}
				</dl>
				<ul class="tags" aria-label="Tools">
					{#each featured.tags as t}<li>{t}</li>{/each}
				</ul>
				<a class="more" href={featured.link}>View on GitHub <span aria-hidden="true">→</span></a>
			</div>

			<figure class="stage" data-tilt>
				<div class="shot">
					<img
						src={roadmap}
						alt="BearRok's Roadmap page for a demo student aiming at a software engineering internship, summer 2027, with 36 options in 6 directions"
						width="1440"
						height="816"
						loading="lazy"
					/>
				</div>
				<div id="featured-note" class="decision" class:closed={!shown}>
					<div class="fold">
					<GlassNote {...featured.proof} />
					</div>
				</div>
				<button
					type="button"
					class="btn btn-secondary reveal"
					aria-expanded={shown}
					aria-controls="featured-note"
					onclick={() => (shown = !shown)}
				>
					{shown ? 'Hide the note' : 'Show the note'}
				</button>
			</figure>
		</article>

		<ul class="cards">
			{#each projects as p, i}
				<li class="cell" data-reveal style="--d: {i * 90}ms">
					<div class="card">
					<p class="eyebrow">{p.eyebrow}</p>
					<h3>{p.title}</h3>
					<p class="question">{p.question}</p>
					<p class="body">{p.body}</p>
					<ul class="tags" aria-label="Tools">
						{#each p.tags as t}<li>{t}</li>{/each}
					</ul>
					{#if p.link}
						<a class="more" href={p.link}>{p.linkLabel} <span aria-hidden="true">→</span></a>
					{:else}
						<p class="private">{p.note}</p>
					{/if}
					</div>
				</li>
			{/each}
		</ul>

		<a class="more all" data-reveal href={person.github}>More on GitHub <span aria-hidden="true">→</span></a>
	</div>
</section>

<style>
	.work {
		background: var(--surface);
		padding: 112px 0;
	}
	.head {
		display: grid;
		gap: 12px;
		max-width: 760px;
		margin-bottom: 40px;
	}
	h3 {
		font-size: 22px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.body {
		color: var(--ink-muted);
		font-size: 16px;
	}
	.more {
		font-weight: 500;
		font-size: 15px;
		width: fit-content;
	}

	.featured {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: 48px;
		align-items: center;
		background: var(--canvas);
		border: 1px solid var(--border);
		border-radius: 32px;
		padding: 56px 0 56px 56px;
		overflow: hidden;
	}
	.story {
		display: grid;
		gap: 14px;
	}
	.story h3 {
		font-size: 36px;
		letter-spacing: -0.02em;
	}
	.stats {
		display: flex;
		gap: 28px;
		margin: 6px 0 2px;
	}
	.stats dd {
		margin: 0;
		display: grid;
	}
	.n {
		font-size: 32px;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}
	.l {
		font-size: 12px;
		color: var(--ink-muted);
	}

	.stage {
		position: relative;
		margin: 0;
		padding: 0 0 28px 64px;
	}
	.shot {
		transform: perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transform-origin: left center;
		transition: transform 0.7s var(--ease-out);
		border-radius: 18px 0 0 18px;
		overflow: hidden;
		border: 1px solid var(--border);
		border-right: 0;
		box-shadow: 0 30px 70px -30px rgba(61, 45, 28, 0.35);
		background: #f7f6f2;
	}
	.shot img {
		width: 100%;
		height: auto;
	}
	/* The note frosts in and out: it blurs, lifts and fades, and keeps its place in the page. */
	.decision {
		transition:
			opacity 0.45s var(--ease-soft),
			transform 0.6s var(--ease-out),
			filter 0.5s var(--ease-soft),
			visibility 0s linear 0s;
	}
	.decision.closed {
		opacity: 0;
		transform: translateY(14px) scale(0.94);
		filter: blur(8px);
		visibility: hidden;
		pointer-events: none;
		transition:
			opacity 0.35s var(--ease-soft),
			transform 0.45s var(--ease-soft),
			filter 0.35s var(--ease-soft),
			visibility 0s linear 0.45s;
	}
	.decision {
		/* the screenshot behind is busy, so this note needs more frost to stay readable */
		--glass-bg: rgba(255, 255, 255, 0.86);
		position: absolute;
		left: 0;
		bottom: 64px;
	}
	.reveal {
		position: absolute;
		right: 24px;
		bottom: 0;
	}

	.cards {
		list-style: none;
		margin: 24px 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 24px;
	}
	.cell {
		display: flex;
	}
	.card {
		flex: 1;
		transition:
			transform 0.45s var(--ease-out),
			box-shadow 0.45s var(--ease-soft),
			border-color 0.3s var(--ease-soft);
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 26px;
		border: 1px solid var(--border);
		border-radius: var(--r-card);
		background: var(--surface);
	}
	.card .body {
		flex: 1;
	}
	/* Cards lift a little under the pointer, the way a sheet comes off the desk. */
	@media (hover: hover) {
		.card:hover {
			transform: translateY(-6px);
			border-color: #d6ccba;
			box-shadow: 0 24px 48px -28px rgba(61, 45, 28, 0.4);
		}
	}
	.tags {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.tags li {
		font-size: 12px;
		font-weight: 500;
		color: var(--lapis-deep);
		background: var(--lapis-tint);
		border-radius: var(--r-control);
		padding: 4px 10px;
	}
	.private {
		font-size: 15px;
		color: var(--ink-muted);
	}
	.all {
		display: inline-block;
		margin-top: 32px;
	}

	@media (max-width: 1000px) {
		.featured {
			grid-template-columns: 1fr;
			padding: 32px 0 32px 28px;
		}
		.story {
			padding-right: 28px;
		}
		.cards {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 640px) {
		.work {
			padding: 64px 0;
		}
		.stage {
			padding: 0;
			display: grid;
			gap: 14px;
		}
		/* In the page flow on phones, so the note also folds its height away. */
		.decision {
			position: relative;
			bottom: auto;
			width: auto;
			margin-right: 20px;
			display: grid;
			grid-template-rows: 1fr;
			transition:
				grid-template-rows 0.55s var(--ease-out),
				margin 0.55s var(--ease-out),
				opacity 0.45s var(--ease-soft),
				transform 0.6s var(--ease-out),
				filter 0.5s var(--ease-soft),
				visibility 0s linear 0s;
		}
		.fold {
			min-height: 0;
			overflow: hidden;
		}
		.decision.closed {
			grid-template-rows: 0fr;
			margin-bottom: -14px;
			transition:
				grid-template-rows 0.5s var(--ease-soft),
				margin 0.5s var(--ease-soft),
				opacity 0.3s var(--ease-soft),
				transform 0.4s var(--ease-soft),
				filter 0.3s var(--ease-soft),
				visibility 0s linear 0.5s;
		}
		.reveal {
			position: static;
			justify-self: start;
		}
		.featured {
			padding: 28px 0 28px 20px;
			border-radius: 24px;
		}
		.story {
			padding-right: 20px;
		}
		.story h3 {
			font-size: 30px;
		}
	}
</style>
