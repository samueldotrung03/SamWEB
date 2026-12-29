<script>
	import { onMount } from 'svelte';
	import { themeSwitch as t } from '$lib/content.js';
	// The Dark Version switch, under the photo on the first page (Dec 28, his ask: no visible
	// "Dark Version" text, only On or Off and the switch; screen readers still hear the name).
	// On shows the night version of the whole site, Off the day version; with no press the site
	// follows the device. A press paints the page into the other look with a Van Gogh brush that
	// starts at the corner of the photo (`from`; src/lib/paint.js).
	let { from = '' } = $props();
	// The look itself (and the On or Off on the switch) comes from CSS, so the page shows the
	// right state before this script runs. Presses are handled by window.__theme (src/app.html),
	// which saves the choice for every page; this script only keeps aria-checked true after a
	// page change.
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
	data-paint-from={from || undefined}
>
	<span class="state" aria-hidden="true"><span class="off">{t.off}</span><span class="on">{t.on}</span></span>
	<span class="track" aria-hidden="true"><span class="knob"></span></span>
</button>

<style>
	.theme {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		padding: 0 4px;
		margin: 0;
		border: 0;
		border-radius: 12px;
		background: none;
		color: var(--ink);
		font: 500 0.9375rem/1.2 var(--sans);
		white-space: nowrap;
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
	}
	/* Without the site's script the switch can't do anything, so it isn't shown. */
	:global(html:not(.js)) .theme {
		display: none;
	}
	.theme:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 2px;
	}
	/* On and Off share one place, so the switch keeps its width when the word changes. */
	.state {
		display: inline-grid;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink-muted);
	}
	.state > span {
		grid-area: 1 / 1;
	}
	.on {
		visibility: hidden;
	}
	.track {
		--knob-x: 16px;
		position: relative;
		flex: none;
		width: 38px;
		height: 22px;
		border-radius: 11px;
		box-sizing: border-box;
		border: 1.5px solid var(--ink-muted);
		background: transparent;
		transition:
			background-color 0.25s var(--ease-soft),
			border-color 0.25s var(--ease-soft);
	}
	.knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 15px;
		height: 15px;
		border-radius: 50%;
		background: var(--ink-muted);
		transition:
			transform 0.3s var(--ease-out),
			background-color 0.25s var(--ease-soft);
	}
	.theme:hover .track {
		border-color: var(--ink);
	}
	.theme:hover .knob {
		background: var(--ink);
	}
	/* On: the night version is showing (chosen here or by the device). Filled night-lapis track
	   (about 9:1 on the bar), the knob on the right and the word On, so it never rests on colour alone. */
	@media (prefers-color-scheme: dark) {
		.on {
			visibility: visible;
		}
		.off {
			visibility: hidden;
		}
		.track,
		.theme:hover .track {
			border-color: var(--lapis);
			background: var(--lapis);
		}
		.knob,
		.theme:hover .knob {
			background: var(--canvas);
			transform: translateX(var(--knob-x));
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.track,
		.knob {
			transition: none;
		}
	}
	@media (forced-colors: active) {
		.track {
			border-color: ButtonText;
		}
		.knob {
			background: ButtonText;
		}
	}
</style>
