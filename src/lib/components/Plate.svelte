<script>
	// The picture at the top of a project card, and the hero of its page.
	// Shares a view-transition name so the card grows into the page.
	import { shots, posterPhone } from '$lib/shots.js';
	import PhoneShot from './PhoneShot.svelte';
	import AuditArt from './AuditArt.svelte';
	import poster from '$lib/assets/nemo-poster.svg';

	let { project, big = false } = $props();
	// A product screen by its key in shots.js; Nemo's poster and the audit's drawing are their own.
	const shot = $derived(shots[project.plate]);
</script>

<div class="plate {project.plate}" class:big style="view-transition-name: plate-{project.slug}">
	{#if shot}
		<picture class:adapts={shot.dark}>
			<PhoneShot phone={shot.phone} dark={shot.phoneDark} />
			{#if shot.dark}<source media="(prefers-color-scheme: dark)" srcset={shot.dark} />{/if}
			<img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading={big ? 'eager' : 'lazy'} />
		</picture>
	{:else if project.plate === 'poster'}
		<!-- Nemo's hackathon poster, redrawn as a vector with the project name under the event lines. -->
		<picture>
		<PhoneShot phone={posterPhone} />
		<img
			class="adapts"
			src={poster}
			alt="Poster for the Durable Intelligence hackathon by Anthropic and Microsoft, Systems of Intelligence, San Francisco, Saturday, December 12, 2026, with the name Nemo above a glowing network globe"
			width="1600"
			height="900"
			loading={big ? 'eager' : 'lazy'}
		/>
		</picture>
	{:else}
		<div class="audit"><AuditArt /></div>
	{/if}
</div>

<style>
	.plate {
		position: relative;
		aspect-ratio: 16 / 9;
		border-radius: 16px;
		overflow: hidden;
		background: var(--canvas);
		border: 1px solid var(--border);
		display: grid;
		place-items: center;
	}
	.plate img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top center;
		transition: transform 0.7s var(--ease-out);
	}
	.audit {
		width: 100%;
		height: 100%;
		background: linear-gradient(160deg, var(--canvas) 40%, var(--lapis-tint));
	}
	.poster {
		background: #030304;
	}
	.big {
		border-radius: 24px;
	}
	.plate picture {
		display: contents;
	}
</style>
