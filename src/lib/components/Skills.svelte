<script>
	import { base } from '$app/paths';
	import { skills, sections } from '$lib/content.js';

	const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];
	// Hash links stay on this page; project links go through base so the preview can rewrite them.
	const href = (h) => (h.startsWith('#') ? h : `${base}/${h}`);
</script>

<section class="skills" id="skills" aria-labelledby="skills-title">
	<div class="wrap">
		<header class="head" data-reveal>
			<p class="fig">{sections.skills.fig}</p>
			<h2 class="h2" id="skills-title">{sections.skills.title}</h2>
		</header>

		<ol class="list">
			{#each skills as k, i}
				<li class="skill surface" id="skill-{k.id}" data-reveal style="--d: {i * 70}ms">
					<span class="num" aria-hidden="true">{numerals[i]}</span>
					<div class="what">
						<h3>{k.name}</h3>
						<p class="line">{k.line}</p>
					</div>
					<div class="proof">
						<ul class="tools" aria-label="Tools for {k.name}">
							{#each k.tools as t}<li>{t}</li>{/each}
						</ul>
						<p class="seen eyebrow">Where to see it</p>
						<ul class="links">
							{#each k.proof as [label, to]}
								<li>
									{#if to}
										<a href={href(to)}>{label} <span aria-hidden="true">→</span></a>
									{:else}
										<span>{label}</span>
									{/if}
								</li>
							{/each}
						</ul>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.skills {
		padding: 112px 0;
	}
	.head {
		display: grid;
		gap: 12px;
		max-width: 760px;
		margin-bottom: 40px;
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 14px;
	}
	.skill {
		display: grid;
		grid-template-columns: 56px minmax(0, 1.1fr) minmax(0, 1fr);
		gap: 8px 32px;
		padding: 28px 32px;
		scroll-margin-top: 110px;
		transition:
			border-color var(--dur-control) var(--ease-soft),
			box-shadow var(--dur-screen) var(--ease-out);
	}
	.skill:target,
	.skill:hover {
		border-color: rgba(31, 79, 184, 0.28);
		box-shadow: 0 18px 44px -30px rgba(31, 79, 184, 0.45);
	}
	.num {
		font-family: var(--hand);
		font-style: italic;
		color: var(--sepia);
		font-size: 26px;
		line-height: 1.1;
	}
	h3 {
		margin: 0 0 6px;
		font-size: 21px;
		line-height: 1.25;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.line {
		color: var(--ink-muted);
		font-size: 16px;
	}
	.proof {
		display: grid;
		gap: 10px;
		align-content: start;
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.tools li {
		padding: 4px 10px;
		border-radius: var(--r-control);
		background: var(--lapis-tint);
		color: var(--lapis-deep);
		font-size: 13px;
		font-weight: 500;
	}
	.seen {
		margin-top: 6px;
	}
	.links {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 2px;
		font-size: 15px;
	}
	.links a,
	.links span {
		display: inline-block;
		padding: 6px 0;
		line-height: 1.4;
	}
	.links span {
		color: var(--ink-muted);
	}
	/* A full finger's height on touch screens. */
	@media (pointer: coarse) {
		.links a {
			padding: 11px 0;
		}
	}

	@media (max-width: 860px) {
		.skills {
			padding: 80px 0;
		}
		.skill {
			grid-template-columns: 40px minmax(0, 1fr);
			padding: 22px 20px;
			gap: 14px 12px;
		}
		.proof {
			grid-column: 2;
		}
		.num {
			font-size: 22px;
		}
	}
</style>
