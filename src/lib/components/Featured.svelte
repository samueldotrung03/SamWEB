<script>
	import { base } from '$app/paths';
	import { projects, sections } from '$lib/content.js';
	import ProjectList from './ProjectList.svelte';
	import GlassButton from '$lib/components/GlassButton.svelte';

	// The home page shows the newest four; the rest wait on the all-projects page.
	const featured = projects.slice(0, 4);
</script>

<section class="featured" id="projects" aria-labelledby="featured-title">
	<div class="wrap">
		<header class="head" data-reveal>
			<h2 class="h2" id="featured-title"><a href="{base}/projects/">{sections.work.page} <span aria-hidden="true">→</span></a></h2>
			<p class="fig">{sections.work.title}</p>
		</header>
		<ProjectList items={featured} />
		<p class="all" data-reveal>
			<GlassButton href="{base}/projects/">{sections.work.all} <span aria-hidden="true">→</span></GlassButton>
		</p>
	</div>
</section>

<style>
	.featured {
		padding: 96px 0 112px;
	}
	.head {
		display: grid;
		gap: 10px;
		margin-bottom: 28px;
	}
	h2 {
		margin: 0;
	}
	h2 a {
		display: inline-flex;
		gap: 0.3em;
		align-items: center;
		min-height: 44px;
		color: inherit;
		text-decoration: none;
	}
	h2 a:hover {
		color: var(--lapis);
	}
	.all {
		display: flex;
		justify-content: center;
		margin: 36px 0 0;
	}
</style>
