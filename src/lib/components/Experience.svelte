<script>
	import { experience, certificates, sections } from '$lib/content.js';
</script>

<section class="exp" id="experience" aria-labelledby="exp-title">
	<div class="wrap grid">
		<header data-reveal>
			<p class="fig">{sections.experience.fig}</p>
			<h2 class="h2" id="exp-title">{sections.experience.title}</h2>
		</header>
		<ol class="list">
			{#each experience as e, i}
				<li data-reveal style="--d: {i * 70}ms">
					<p class="when">{e.when}</p>
					<div>
						<h3>{e.title}</h3>
						<p class="org">{e.org}</p>
						{#if e.body}<p class="body">{e.body}</p>{/if}
					</div>
				</li>
			{/each}
			<li data-reveal style="--d: 350ms">
				<p class="when">Certificates</p>
				<p class="org">{certificates}</p>
			</li>
		</ol>
	</div>
</section>

<style>
	.exp {
		padding: 112px 0;
	}
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
		gap: clamp(40px, 6vw, 88px);
	}
	header {
		display: grid;
		gap: 14px;
		align-content: start;
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.list li {
		display: grid;
		grid-template-columns: 130px minmax(0, 1fr);
		gap: 24px;
		padding: 22px 0;
		border-top: 1px solid var(--border);
	}
	.when {
		font-family: var(--hand);
		font-style: italic;
		color: var(--sepia);
		font-size: 18px;
	}
	h3 {
		font-size: 19px;
		font-weight: 600;
	}
	.org {
		color: var(--ink-muted);
		font-size: 15px;
	}
	.body {
		font-size: 15px;
		margin-top: 6px;
	}
	@media (max-width: 820px) {
		.exp {
			padding: 64px 0;
		}
		.grid {
			grid-template-columns: 1fr;
			gap: 24px;
		}
		.list li {
			grid-template-columns: 1fr;
			gap: 4px;
			padding: 16px 0;
		}
	}
</style>
