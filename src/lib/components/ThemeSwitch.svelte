<script>
	import { onMount } from 'svelte';
	import { themeSwitch as t } from '$lib/content.js';
	// The "Dark Version" switch in the top bar. On shows the night version of the whole site,
	// Off the day version; with no press the site follows the device, as before.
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

<button type="button" class="theme" role="switch" aria-checked={dark} data-theme-switch>
	<span class="label">{t.label}</span>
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
	/* Narrower screens: the word On or Off goes under the label, so the switch fits beside the
	   name and Email me. */
	@media (max-width: 1080px) {
		.theme {
			display: inline-grid;
			grid-template-columns: auto auto;
			column-gap: 8px;
			row-gap: 1px;
			font-size: 0.8125rem;
			text-align: left;
		}
		.label {
			grid-area: 1 / 1;
			align-self: end;
		}
		.state {
			grid-area: 2 / 1;
			align-self: start;
			font-size: 0.75rem;
		}
		.track {
			grid-area: 1 / 2 / 3 / 3;
			align-self: center;
		}
	}
	/* Phones: a little smaller, so the name, the switch and Email me share the first row. */
	@media (max-width: 430px) {
		.theme {
			column-gap: 6px;
			padding: 0 2px;
			font-size: 0.78125rem;
		}
		.state {
			font-size: 0.6875rem;
		}
		.track {
			--knob-x: 12px;
			width: 32px;
			height: 20px;
			border-radius: 10px;
		}
		.knob {
			width: 13px;
			height: 13px;
		}
	}
</style>
