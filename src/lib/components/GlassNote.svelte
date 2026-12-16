<script>
	let { eyebrow, value, detail, source, id = undefined, class: cls = '' } = $props();
</script>

<aside class="note glass {cls}" {id}>
	<p class="eyebrow">{eyebrow}</p>
	<p class="value">{value}</p>
	<p class="detail">{detail}</p>
	<p class="source">{source}</p>
</aside>

<style>
	.note {
		width: 300px;
		max-width: 100%;
		padding: 20px 22px 18px;
		border-radius: 20px;
		display: grid;
		gap: 6px;
	}
	.value {
		font-size: 1.625rem;
		line-height: 1.15;
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--ink);
	}
	.detail {
		font-size: 0.9375rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}
	.source {
		margin-top: 6px;
		padding-top: 10px;
		border-top: 1px solid rgba(139, 107, 74, 0.2);
		font-family: var(--hand);
		font-style: italic;
		font-size: 0.9375rem;
		color: var(--sepia);
	}
</style>
