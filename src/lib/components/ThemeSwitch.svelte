<script>
	import { onMount } from 'svelte';
	import { themeSwitch as t } from '$lib/content.js';
	// The Dark Version slider, under the photo on the first page (Dec 29, his ask: "the user have
	// to swipe from the left to the right" for the night view, like sliding to unlock an old
	// iPhone; drawn here in the site's own glass style, no visible "Dark Version" text).
	// By day the knob rests on the left: drag it to the right end and let go, and the page is
	// painted into the night version with a Van Gogh brush from the photo's corner (`from`;
	// src/lib/paint.js). By night it rests on the right and goes back the other way. Letting go
	// early springs it back and changes nothing. A plain click only nudges the knob; a key press
	// (Space or Enter, or an arrow toward the other end) changes the look, so keyboard and screen
	// reader users never have to drag. With no choice made the site follows the device.
	let { from = '' } = $props();
	// Where the knob rests, the words in the track and the look all come from CSS, so they are
	// right before any script runs. The drag lives in src/lib/slide.js and presses in src/app.html,
	// so both also work in the plain-HTML preview; this script only keeps aria-checked true after
	// a page change.
	let dark = $state(false);
	onMount(() => {
		const sync = () => (dark = !!window.__theme?.isDark());
		sync();
		window.addEventListener('themechange', sync);
		return () => window.removeEventListener('themechange', sync);
	});
</script>

<button
	type="button"
	class="theme"
	role="switch"
	aria-checked={dark}
	aria-label={t.label}
	data-theme-switch
	data-slide
	data-paint-from={from || undefined}
>
	<span class="words" aria-hidden="true">
		<span class="to-night"><span class="shine">{t.toNight}</span></span>
		<span class="to-day"><span class="shine">{t.toDay}</span></span>
	</span>
	<span class="run" aria-hidden="true">
		<span class="knob" data-knob>
			<svg viewBox="0 0 24 24" width="22" height="22" focusable="false"><path d="M5 12h12.5M12.5 6.5 18 12l-5.5 5.5" /></svg>
		</span>
	</span>
</button>

<style>
	/* A long, sunken track with a raised knob. --p is where the knob is, 0 at the left end and 1
	   at the right; the drag (src/lib/slide.js) sets it while a finger or the mouse slides it. */
	.theme {
		--p: 0;
		--knob-w: 64px;
		--gap: 4px;
		--track: linear-gradient(180deg, rgba(29, 27, 24, 0.11), rgba(29, 27, 24, 0.045));
		--track-shadow: inset 0 2px 5px rgba(29, 27, 24, 0.2), inset 0 0 0 1px rgba(29, 27, 24, 0.06),
			0 1px 0 rgba(255, 255, 255, 0.85);
		--words: var(--ink-muted);
		--words-lit: var(--lapis);
		--knob-face: linear-gradient(180deg, #ffffff 0%, #f1f4fa 47%, #e2e8f3 53%, #f5f7fb 100%);
		--knob-shadow: 0 1px 1px rgba(29, 27, 24, 0.22), 0 5px 12px rgba(29, 27, 24, 0.2),
			inset 0 1px 0 #ffffff, inset 0 -1px 0 rgba(29, 27, 24, 0.08);
		--arrow: var(--lapis);
		--dir: 1;
		position: relative;
		display: grid;
		width: 100%;
		min-height: 52px;
		margin: 0;
		padding: 0;
		border: 0;
		border-radius: 18px;
		background: var(--track);
		box-shadow: var(--track-shadow);
		/* Up and down still scroll the page; sideways belongs to the knob. */
		touch-action: pan-y;
		-webkit-user-select: none;
		user-select: none;
		-webkit-touch-callout: none;
		cursor: grab;
		-webkit-tap-highlight-color: transparent;
	}
	/* Without the site's script the slider can't do anything, so it isn't shown. */
	:global(html:not(.js)) .theme {
		display: none;
	}
	.theme:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 3px;
	}
	/* The knob's path: as wide as the distance it travels, so --p as a share of its own width
	   moves the knob from end to end, in every browser and before any script runs. */
	.run {
		position: absolute;
		top: var(--gap);
		bottom: var(--gap);
		left: var(--gap);
		width: calc(100% - var(--knob-w) - 2 * var(--gap));
		transform: translateX(calc(var(--p) * 100%));
		transition: transform 0.38s var(--ease-out);
		pointer-events: none;
	}
	.knob {
		position: absolute;
		top: 0;
		left: 0;
		width: var(--knob-w);
		height: 100%;
		pointer-events: auto;
		border-radius: 14px;
		display: grid;
		place-items: center;
		background: var(--knob-face);
		box-shadow: var(--knob-shadow);
		color: var(--arrow);
		cursor: grab;
		touch-action: pan-y;
	}
	.knob svg {
		display: block;
		pointer-events: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
		transform: scaleX(var(--dir));
	}
	/* While held, the knob follows the finger exactly. */
	.theme:global(.dragging) > .run {
		transition: none;
	}
	.theme:global(.dragging) .knob {
		cursor: grabbing;
	}
	/* A plain click: the knob leans toward the way to slide, then settles. */
	.theme:global(.nudge) .knob {
		animation: nudge 0.7s var(--ease-out);
	}
	@keyframes nudge {
		30% {
			translate: calc(var(--dir) * 26px) 0;
		}
		60% {
			translate: 0 0;
		}
		78% {
			translate: calc(var(--dir) * 10px) 0;
		}
	}
	/* The words sit in the free part of the track and fade as the knob slides over them. */
	/* The words set the slider's height, so with large text they wrap and the track grows. */
	.words {
		position: relative;
		display: grid;
		pointer-events: none;
		font: 500 1rem/1.3 var(--sans);
		letter-spacing: 0.01em;
		text-align: center;
	}
	.words > span {
		grid-area: 1 / 1;
		place-items: center;
		min-height: 52px;
		box-sizing: border-box;
		padding-top: 6px;
		padding-bottom: 6px;
	}
	.shine {
		display: inline-block;
		padding: 1px 0 3px;
	}
	.to-night {
		display: grid;
		padding-left: calc(var(--knob-w) + 2 * var(--gap) + 4px);
		padding-right: 12px;
		opacity: calc(1 - var(--p) * 2.2);
	}
	.to-day {
		display: none;
		padding-left: 12px;
		padding-right: calc(var(--knob-w) + 2 * var(--gap) + 4px);
		opacity: calc(1 - (1 - var(--p)) * 2.2);
	}
	/* A soft band of light runs across the words in the direction to slide. It only runs while the
	   slider is on screen (slide.js adds .live), and rests during the brush and with Reduce Motion. */
	.shine {
		color: var(--words);
		background: linear-gradient(
				90deg,
				var(--words) 0%,
				var(--words) 40%,
				var(--words-lit) 50%,
				var(--words) 60%,
				var(--words) 100%
			)
			0 0 / 300% 100%;
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
		animation: shine 2.8s linear infinite paused;
	}
	@keyframes shine {
		from {
			background-position: 100% 0;
		}
		to {
			background-position: 0 0;
		}
	}
	.theme:global(.live) .shine {
		animation-play-state: running;
	}
	:global(html.painting) .theme .shine {
		animation-play-state: paused;
	}
	.theme:hover .knob {
		filter: brightness(1.03);
	}

	/* Night: the knob rests on the right and points back to the left; the track is smoky glass. */
	@media (prefers-color-scheme: dark) {
		.theme {
			--p: 1;
			--dir: -1;
			--track: linear-gradient(180deg, rgba(0, 0, 0, 0.32), rgba(255, 255, 255, 0.04));
			--track-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55), inset 0 0 0 1px rgba(255, 255, 255, 0.07),
				0 1px 0 rgba(255, 255, 255, 0.06);
			--words-lit: #ffffff;
			--knob-face: linear-gradient(180deg, #4a5670 0%, #36405a 47%, #2b3449 53%, #3a4560 100%);
			--knob-shadow: 0 1px 1px rgba(0, 0, 0, 0.5), 0 6px 14px rgba(0, 0, 0, 0.45),
				inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 rgba(0, 0, 0, 0.3);
			--arrow: #cfdcf6;
		}
		.to-night {
			display: none;
		}
		.to-day {
			display: grid;
		}
		.shine {
			animation-direction: reverse;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.run {
			transition: none;
		}
		.shine {
			animation: none;
			background: none;
			-webkit-text-fill-color: currentColor;
		}
		.theme:global(.nudge) .knob {
			animation: none;
		}
	}
	@media (forced-colors: active) {
		.theme {
			border: 1px solid ButtonText;
		}
		.knob {
			background: ButtonText;
			color: ButtonFace;
		}
		.shine {
			background: none;
			-webkit-text-fill-color: currentColor;
		}
	}
</style>
