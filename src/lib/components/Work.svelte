<script>
	import { base } from '$app/paths';
	import { projects, person, sections } from '$lib/content.js';
	import Plate from './Plate.svelte';
</script>

<section class="work" id="work" aria-labelledby="work-title">
	<div class="wrap">
		<header class="head" data-reveal>
			<p class="fig">{sections.work.fig}</p>
			<h2 class="h2" id="work-title">{sections.work.title}</h2>
		</header>


		<ul class="cards">
			{#each projects as p, i}
				<li class="cell" class:wide={p.wide} data-reveal="scale" style="--d: {i * 90}ms">
					<article class="card" aria-labelledby="card-{p.slug}">
						<Plate project={p} />
						<p class="eyebrow">{p.eyebrow}</p>
						{#if p.badge}<p class="badge"><span class="star" aria-hidden="true">✦</span>{p.badge}</p>{/if}
						<h3 id="card-{p.slug}"><a class="stretch" href="{base}/projects/{p.slug}/">{p.title}</a></h3>
						<p class="question">{p.question}</p>
						<p class="body">{p.summary}</p>
						{#if p.stats}
							<dl class="stats">
								{#each p.stats as [n, l]}
									<div><dt class="sr-only">{l}</dt><dd><span class="n" data-count={n}>{n}</span><span class="l">{l}</span></dd></div>
								{/each}
							</dl>
						{/if}
						<ul class="tags" aria-label="Tools">
							{#each p.tags as t}<li>{t}</li>{/each}
						</ul>
						<p class="links">
							<span class="more" aria-hidden="true">Read the story <span class="arrow">→</span></span>
							{#if p.link}
								<a class="side" href={p.link}>GitHub</a>
							{:else}
								<span class="private">{p.note}</span>
							{/if}
						</p>
					</article>
				</li>
			{/each}
		</ul>

		<a class="more all" data-reveal href={person.github}>More on GitHub <span aria-hidden="true">→</span></a>
	</div>
</section>

<style>
	.work {
		padding: 112px 0;
	}
	.head {
		display: grid;
		gap: 12px;
		max-width: 760px;
		margin-bottom: 40px;
	}
	.cards {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 24px;
	}
	.cell {
		display: flex;
	}
	.card {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 16px 16px 24px;
		border: 1px solid var(--border);
		border-radius: var(--r-card);
		background: rgb(255 255 255 / 0.86);
		transition:
			transform 0.45s var(--ease-out),
			box-shadow 0.45s var(--ease-soft),
			border-color 0.3s var(--ease-soft);
	}
	.card > :not(:global(.plate)) {
		margin-inline: 10px;
	}
	.card :global(.plate) {
		margin-bottom: 8px;
	}
	h3 {
		font-size: 26px;
		font-weight: 600;
		letter-spacing: -0.02em;
	}
	/* The whole card opens the project's page; the GitHub link sits above it. */
	.stretch {
		color: inherit;
		text-decoration: none;
	}
	.stretch::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
	}
	.stretch:focus-visible {
		outline: none;
	}
	.card:has(.stretch:focus-visible) {
		outline: 2px solid var(--lapis);
		outline-offset: 3px;
	}
	.body {
		color: var(--ink-muted);
		font-size: 16px;
		flex: 1;
	}
	.stats {
		display: flex;
		gap: 28px;
		margin: 2px 0;
	}
	.stats dd {
		margin: 0;
		display: grid;
	}
	.n {
		font-size: 28px;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}
	.l {
		font-size: 12px;
		color: var(--ink-muted);
	}
	.tags {
		list-style: none;
		padding: 0;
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
	.links {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		margin-top: 6px;
	}
	.more {
		font-weight: 500;
		font-size: 15px;
		color: var(--lapis);
		width: fit-content;
	}
	.arrow {
		display: inline-block;
		transition: transform 0.35s var(--ease-out);
	}
	.side {
		position: relative;
		z-index: 1;
		font-size: 14px;
		font-weight: 500;
	}
	.private {
		font-size: 14px;
		color: var(--ink-muted);
	}
	.all {
		display: inline-block;
		margin-top: 32px;
	}
	/* A finalist's mark: a quiet lapis seal, not a control, so no glass. */
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		width: fit-content;
		font-size: 13px;
		font-weight: 600;
		color: var(--lapis-deep);
		background: var(--lapis-tint);
		border: 1px solid var(--lapis-wash);
		border-radius: 999px;
		padding: 4px 12px 4px 10px;
		margin-top: -4px;
	}
	.star {
		font-size: 11px;
		color: var(--lapis);
	}
	/* The newest project spans the row on wide screens: drawing left, story right. */
	@media (min-width: 861px) {
		.cell.wide {
			grid-column: 1 / -1;
		}
		.wide .card {
			display: grid;
			grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
			column-gap: 28px;
			row-gap: 12px;
			align-content: start;
			padding: 16px 24px 16px 16px;
		}
		.wide .card :global(.plate) {
			grid-column: 1;
			grid-row: 1 / span 9;
			align-self: start;
			margin-bottom: 0;
		}
		.wide .card > :not(:global(.plate)) {
			grid-column: 2;
			margin-inline: 0;
		}
		.wide .eyebrow {
			margin-top: 10px;
		}
	}
	/* Cards lift a little under the pointer, the way a sheet comes off the desk. */
	@media (hover: hover) {
		.card:hover {
			transform: translateY(-6px);
			border-color: #d6ccba;
			box-shadow: 0 24px 48px -28px rgba(61, 45, 28, 0.4);
		}
		.card:hover :global(.plate img) {
			transform: scale(1.03);
		}
		.card:hover .arrow {
			transform: translateX(4px);
		}
	}
	@media (max-width: 860px) {
		.cards {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 640px) {
		.work {
			padding: 64px 0;
		}
		h3 {
			font-size: 24px;
		}
	}
</style>
