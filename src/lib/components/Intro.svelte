<script>
	import { base } from '$app/paths';
	import { intro, skillGroups } from '$lib/content.js';
	import Sketch from './Sketch.svelte';
	import frame from '$lib/assets/study-frame.svg?raw';
	import portrait from '$lib/assets/portrait-scene.webp'; // portrait.webp is the original cut-out, kept to switch back
	// Behind him: Berkeley's Campanile painted in Van Gogh's brushwork (Dec 20, his ask), with a moonlit copy for night.
	import sceneDay from '$lib/assets/portrait-bg-day.webp';
	import sceneNight from '$lib/assets/portrait-bg-night.webp';
	import SceneGlow from './SceneGlow.svelte';
	import GlassButton from '$lib/components/GlassButton.svelte';
	import ThemeSwitch from '$lib/components/ThemeSwitch.svelte';
	// The first page, laid out like Eric's About (Dec 14, Samuel's ask): portrait, one headline,
	// his skills in labeled groups, and a button into his story.
</script>

<section class="intro" id="about" aria-labelledby="intro-title">
	<div class="wrap">
		<p class="label" data-reveal>{intro.heading}</p>
		<div class="grid">
			<div class="side">
				<figure class="portrait" data-reveal="scale">
					<picture class="scene">
						<source media="(prefers-color-scheme: dark)" srcset={sceneNight} />
						<img src={sceneDay} alt="" width="820" height="1024" decoding="async" />
					</picture>
					<SceneGlow />
					<Sketch svg={frame} class="frame" delay={200} amt={0.03} />
					<img class="photo" src={portrait} alt="Samuel Do, smiling, in a navy blazer and light blue shirt" width="750" height="788" />
					<figcaption class="note">{intro.note}</figcaption>
				</figure>
				<!-- The Dark Version slider: the brush starts at the photo's bottom left corner. -->
				<div class="look"><ThemeSwitch from=".intro .portrait" /></div>
			</div>
			<div class="text">
				<h1 id="intro-title" class="headline" data-reveal style="--d: 80ms">{intro.headline}</h1>
				<div class="skills" data-reveal style="--d: 160ms">
					<h2 class="skills-title" id="skills">{intro.skillsTitle}</h2>
					<dl>
						{#each skillGroups as [k, v]}
							<div>
								<dt>{k}</dt>
								<dd>{v}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</div>
		</div>
		<p class="cta" data-reveal style="--d: 220ms">
			<GlassButton size="lg" class="story-btn" href="{base}/story/">{intro.story} <span aria-hidden="true">→</span></GlassButton>
		</p>
	</div>
</section>

<style>
	.intro {
		padding: 120px 0 104px;
		scroll-margin-top: 72px;
	}
	.label {
		margin: 0 0 40px;
		font-size: clamp(2rem, 2.4vw + 1.125rem, 3rem);
		line-height: 1.15;
		font-weight: 500;
		letter-spacing: -0.02em;
	}
	.grid {
		display: grid;
		grid-template-columns: minmax(220px, 400px) minmax(0, 1fr);
		gap: clamp(32px, 5vw, 72px);
		align-items: start;
	}
	.side {
		display: grid;
		justify-items: center;
	}
	.portrait {
		position: relative;
		width: 100%;
		margin: 0;
		aspect-ratio: 4 / 5;
		border-radius: var(--r-card);
		background: radial-gradient(ellipse 70% 60% at 50% 42%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.45) 70%, transparent);
		display: grid;
		place-items: end center;
	}
	.photo {
		position: relative;
		width: 92%;
		height: auto;
		filter: drop-shadow(0 18px 30px rgba(61, 45, 28, 0.18));
	}
	.scene {
		position: absolute;
		inset: 0;
		overflow: hidden;
		border-radius: inherit;
	}
	.scene img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.portrait :global(.frame) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.look {
		width: 100%;
		margin-top: 52px;
	}
	.note {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -34px;
		text-align: center;
		font: italic 1.0625rem/1.3 var(--hand);
		color: var(--sepia);
	}
	.text {
		display: grid;
		gap: 40px;
	}
	.headline {
		margin: 0;
		font-size: clamp(1.75rem, 1.9vw + 1rem, 2.875rem);
		line-height: 1.18;
		font-weight: 500;
		letter-spacing: -0.022em;
		text-wrap: pretty;
	}
	.skills-title {
		margin: 0 0 18px;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--ink);
		font: 500 0.875rem/1 var(--sans);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		scroll-margin-top: 96px;
	}
	dl {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 22px 40px;
	}
	dt {
		font-size: 0.9375rem;
		color: var(--ink-muted);
		margin-bottom: 4px;
	}
	dd {
		margin: 0;
		font-size: 1.125rem;
		line-height: 1.45;
		color: var(--ink);
	}
	.cta {
		margin: 64px 0 0;
		display: flex;
		justify-content: center;
	}
	.cta :global(.story-btn) {
		padding: 0 30px;
		letter-spacing: 0.04em;
	}
	@media (max-width: 860px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.portrait {
			max-width: 340px;
			width: 100%;
			margin: 0 auto;
		}
		.look {
			width: 100%;
			max-width: 340px;
			margin: 48px 0 28px;
		}
	}
	@media (max-width: 560px) {
		.intro {
			padding: 104px 0 80px;
		}
		dl {
			grid-template-columns: 1fr;
			gap: 16px;
		}
		dd {
			font-size: 1.0625rem;
		}
		.label {
			margin-bottom: 24px;
		}
	}
	@media (prefers-color-scheme: dark) {
		.portrait {
			background: radial-gradient(ellipse 70% 60% at 50% 42%, rgba(160, 180, 230, 0.16), rgba(160, 180, 230, 0.06) 70%, transparent);
		}
		.photo {
			filter: drop-shadow(0 18px 30px rgba(0, 0, 0, 0.45));
		}
	}
</style>
