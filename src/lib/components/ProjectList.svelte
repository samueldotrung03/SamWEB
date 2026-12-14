<script>
	import { base } from '$app/paths';
	import Plate from './Plate.svelte';
	// One row per project, like Eric's list: its picture, a label and month, the name and one sentence.
	// Clicking the name (or anywhere on the row) opens the project's page.
	let { items, filters = false } = $props();
</script>

<ol class="plist" data-plist>
	{#each items as p, i}
		<li class="row" data-filters={p.filters.join(' ')} data-reveal style="--d: {Math.min(i, 4) * 70}ms">
			<article aria-labelledby="row-{p.slug}">
				<div class="thumb"><Plate project={p} /></div>
				<div class="words">
					<p class="meta">
						<span class="kind">{p.kind}</span>
						<span class="dot" aria-hidden="true">·</span>
						<time>{p.date}</time>
						{#if p.badge}<span class="badge"><span aria-hidden="true">✦</span> {p.badge}</span>{/if}
					</p>
					<h3 id="row-{p.slug}"><a class="stretch" href="{base}/projects/{p.slug}/">{p.title}</a></h3>
					<p class="line">{p.line}</p>
				</div>
				<span class="go" aria-hidden="true">→</span>
			</article>
		</li>
	{/each}
</ol>
{#if filters}
	<p class="empty" data-plist-empty hidden>No projects in this group yet.</p>
{/if}

<style>
	.plist {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--border);
	}
	.row {
		border-bottom: 1px solid var(--border);
	}
	.row[hidden] {
		display: none;
	}
	article {
		position: relative;
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr) auto;
		gap: 28px;
		align-items: center;
		padding: 22px 12px;
		border-radius: 18px;
		transition: background-color 0.3s var(--ease-soft);
	}
	article:hover {
		background: rgb(255 255 255 / 0.7);
	}
	.thumb {
		border-radius: 14px;
		overflow: hidden;
	}
	.thumb :global(.plate) {
		margin: 0;
		border-radius: 14px;
	}
	.words {
		display: grid;
		gap: 6px;
	}
	.meta {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 8px;
		font-size: 14px;
		color: var(--ink-muted);
	}
	.kind {
		color: var(--sepia);
		font-weight: 500;
	}
	.badge {
		margin-left: 4px;
		padding: 3px 10px;
		border-radius: var(--r-control);
		background: var(--lapis-tint);
		color: var(--lapis);
		font-size: 13px;
		font-weight: 500;
	}
	h3 {
		margin: 0;
		font-size: clamp(22px, 1vw + 16px, 28px);
		font-weight: 600;
		letter-spacing: -0.02em;
	}
	.stretch {
		color: var(--ink);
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
	article:has(.stretch:focus-visible) {
		outline: 2px solid var(--lapis);
		outline-offset: 2px;
	}
	.line {
		margin: 0;
		color: var(--ink-muted);
		font-size: 17px;
		line-height: 1.5;
		max-width: 62ch;
	}
	.go {
		font-size: 22px;
		color: var(--sepia);
		transition: transform 0.35s var(--ease-out), color 0.3s var(--ease-soft);
	}
	article:hover .go {
		transform: translateX(6px);
		color: var(--lapis);
	}
	.empty {
		padding: 32px 0;
		color: var(--ink-muted);
	}
	@media (max-width: 760px) {
		article {
			grid-template-columns: 1fr;
			gap: 14px;
			padding: 20px 4px;
		}
		.go {
			display: none;
		}
	}
</style>
