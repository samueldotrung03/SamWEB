<script>
	import { base } from '$app/paths';
	import Plate from './Plate.svelte';
	// One row per project, like Eric's list: its picture, "Label: Name", the month and one sentence on what it does.
	// Clicking the name (or anywhere on the row) opens the project's page.
	let { items, filters = false, level = 3 } = $props();
</script>

<ol class="plist" data-plist>
	{#each items as p, i}
		<li class="row" data-filters={p.filters.join(' ')} data-reveal style="--d: {Math.min(i, 4) * 70}ms">
			<article aria-labelledby="row-{p.slug}">
				<div class="thumb"><Plate project={p} /></div>
				<div class="words">
					<svelte:element this={'h' + level} class="row-title" id="row-{p.slug}"><a class="stretch" href="{base}/projects/{p.slug}/"><span class="kind">{p.prefix}:</span> {p.title}</a></svelte:element>
					<p class="meta"><time>{p.date}</time></p>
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
		font-size: 0.875rem;
		color: var(--ink-muted);
	}
	.kind {
		color: var(--sepia);
		font-weight: 500;
	}
	.row-title {
		margin: 0;
		font-size: clamp(1.375rem, 1vw + 1rem, 1.75rem);
		line-height: 1.15;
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
		font-size: 1.0625rem;
		line-height: 1.5;
		max-width: 62ch;
	}
	.go {
		font-size: 1.375rem;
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
	@media (prefers-color-scheme: dark) {
		article:hover {
			background: rgb(255 255 255 / 0.05);
		}
	}
</style>
