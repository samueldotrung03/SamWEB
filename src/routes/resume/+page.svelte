<script>
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { person, resume } from '$lib/content.js';
	import { initMotion } from '$lib/motion.js';
	import Nav from '$lib/components/Nav.svelte';
	import Close from '$lib/components/Close.svelte';
	import GlassButton from '$lib/components/GlassButton.svelte';

	let stops = [];
	afterNavigate(() => {
		stops.forEach((f) => typeof f === 'function' && f());
		stops = [initMotion()];
	});
	onMount(() => () => stops.forEach((f) => typeof f === 'function' && f()));

	const staticScript = `<script>document.addEventListener('DOMContentLoaded', ${initMotion.toString()});<\/script>`;
	const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
	// Section order: Education, Experience, Leadership, Projects, Certifications, Skills.
	const blocks = [
		['Experience', resume.experience],
		['Leadership & activities', resume.leadership],
		['Projects', resume.projects]
	];
</script>

<svelte:head>
	<title>{resume.title} · Samuel Do</title>
	<meta name="description" content="Samuel Do's resume: Cognitive Science and Data Science at UC Berkeley, institutional research, and AI projects for students." />
	{#if __STATIC_PREVIEW__}{@html staticScript}{/if}
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<Nav home="{base}/" here="resume" />
<main id="main" tabindex="-1" class="resp">
	<div class="wrap">
		<header class="head" data-reveal>
			<div class="who">
				<h1 class="h2">{person.name}</h1>
				<p class="lede">{resume.lede}</p>
				<ul class="contact" aria-label="Contact">
					<li><a href="mailto:{person.email}">{person.email}</a></li>
					<li><a href={person.linkedin} target="_blank" rel="noopener noreferrer">{short(person.linkedin)}<span class="sr-only"> (opens in a new tab)</span></a></li>
					<li><a href={person.github} target="_blank" rel="noopener noreferrer">{short(person.github)}<span class="sr-only"> (opens in a new tab)</span></a></li>
				</ul>
			</div>
			<GlassButton material="tinted" class="dl" href="{base}/resume.pdf" download={resume.file}>
				<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v8m0 0 3.2-3.2M8 10 4.8 6.8M3 13h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
				{resume.download}
			</GlassButton>
		</header>

		<article class="sheet" aria-label="Resume">
			<section class="part" aria-labelledby="r-edu">
				<h2 class="eyebrow" id="r-edu">Education</h2>
				{#each resume.education as e}
					<div class="item">
						<p class="row"><strong>{e.school}</strong><span class="when">{e.place}</span></p>
						{#each e.lines as [a, b]}<p class="row sub"><span>{a}</span>{#if b}<span class="when">{b}</span>{/if}</p>{/each}
					</div>
				{/each}
			</section>

			{#each blocks as [label, items], k}
				<section class="part" aria-labelledby="r-{k}">
					<h2 class="eyebrow" id="r-{k}">{label}</h2>
					{#each items as it}
						<div class="item">
							<p class="row"><strong>{it.title}</strong>{#if it.when}<span class="when">{it.when}</span>{/if}</p>
							<p class="row sub">
								{#if it.link && it.linkLabel && it.org.endsWith(it.linkLabel)}<span>{it.org.slice(0, -it.linkLabel.length)}<a href={it.link} target="_blank" rel="noopener noreferrer">{it.linkLabel}<span class="sr-only"> (opens in a new tab)</span></a></span>{:else if it.link}<a href={it.link} target="_blank" rel="noopener noreferrer">{it.org}<span class="sr-only"> (opens in a new tab)</span></a>{:else}{it.org}{/if}
							</p>
							<ul class="points">
								{#each it.points as pt}<li>{#each pt.split('**') as t, n}{#if n % 2}<strong>{t}</strong>{:else}{t}{/if}{/each}</li>{/each}
							</ul>
						</div>
					{/each}
				</section>
			{/each}

			<section class="part" aria-labelledby="r-cert">
				<h2 class="eyebrow" id="r-cert">Certifications</h2>
				<ul class="points">
					{#each resume.certifications as c}<li>{c}</li>{/each}
				</ul>
			</section>

			<section class="part" aria-labelledby="r-skills">
				<h2 class="eyebrow" id="r-skills">Skills</h2>
				<dl class="skills">
					{#each resume.skills as [k, v]}<div><dt>{k}</dt><dd>{v}</dd></div>{/each}
				</dl>
			</section>
		</article>

		<nav class="pager" aria-label="Keep exploring">
			<a href="{base}/story/"><span aria-hidden="true">←</span> My story</a>
			<GlassButton href="{base}/resume.pdf" download={resume.file}>{resume.download}</GlassButton>
		</nav>
	</div>
</main>
<Close />

<style>
	.resp {
		padding: 72px 0 96px;
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 24px 40px;
		max-width: 900px;
		margin: 0 auto 40px;
	}
	.who {
		display: grid;
		gap: 10px;
	}
	h1 {
		margin: 0;
	}
	.lede {
		margin: 0;
		color: var(--ink-muted);
		font-size: 1.0625rem;
	}
	.contact {
		list-style: none;
		margin: 4px 0 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 6px 20px;
		font-size: 0.9375rem;
	}
	.contact a,
	.sub a {
		overflow-wrap: anywhere;
		position: relative;
	}
	/* A 44pt tap area around a short text link, without moving the text. */
	.contact a::before,
	.sub a::before {
		content: '';
		position: absolute;
		inset: -12px -6px;
	}
	.sheet {
		max-width: 900px;
		margin: 0 auto;
		padding: clamp(24px, 4vw, 56px);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 20px;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 36px;
	}
	.part {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 18px;
	}
	.part h2 {
		margin: 0;
		padding-bottom: 8px;
		border-bottom: 1px solid var(--border);
		color: var(--lapis);
	}
	.item {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 4px;
	}
	.item + .item {
		margin-top: 10px;
	}
	.row {
		margin: 0;
		display: flex;
		justify-content: space-between;
		gap: 4px 24px;
		flex-wrap: wrap;
		font-size: 1rem;
		line-height: 1.5;
	}
	.row strong {
		font-weight: 600;
	}
	.sub {
		color: var(--ink-muted);
	}
	.when {
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.points {
		margin: 6px 0 0;
		padding-left: 20px;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 6px;
		overflow-wrap: break-word;
		font-size: 0.9688rem;
		line-height: 1.55;
		max-width: 66ch;
	}
	/* Certifications sit straight under the section line. */
	.part > .points {
		margin-top: 0;
	}
	.skills {
		margin: 0;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		overflow-wrap: break-word;
		gap: 8px;
	}
	.skills div {
		display: grid;
		grid-template-columns: 10rem minmax(0, 1fr);
		gap: 16px;
	}
	.skills dt {
		font-weight: 600;
	}
	.skills dd {
		margin: 0;
	}
	.pager {
		max-width: 900px;
		margin: 48px auto 0;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 16px;
		font-weight: 500;
	}
	.pager a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}
	.pager a:first-child {
		width: fit-content;
	}
	@media (max-width: 600px) {
		/* Body-size reading text on phones. */
		.points {
			font-size: 1.0625rem;
		}
		.head {
			align-items: start;
		}
		.head :global(.dl) {
			width: 100%;
			justify-content: center;
		}
		.when {
			white-space: normal;
		}
		.skills div {
			grid-template-columns: minmax(0, 1fr);
			gap: 2px;
		}
		.pager {
			grid-template-columns: 1fr;
		}
	}
	@media print {
		.head :global(.dl),
		.pager {
			display: none;
		}
		.sheet {
			border: 0;
			padding: 0;
		}
	}
</style>
