<script>
	import { base } from '$app/paths';
	import { opener } from '$lib/content.js';
	// The recording goes in static/audio/ (see README: it must be public domain or openly licensed).
	const src = `${base}/audio/bach-bwv974-adagio.mp3`;
	// Checked at build time, so the button only exists once the file is really there.
	const hasFile = Object.keys(import.meta.glob('/static/audio/bach-bwv974-adagio.mp3')).length > 0;
</script>

<div class="sound" data-sound hidden={!hasFile}>
	<button type="button" class="glass" aria-pressed="false" aria-label={opener.soundLabel}>
		<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
			<path d="M3 8h3l4-3v10l-4-3H3z" fill="currentColor" />
			<path class="wave" d="M13 7.5c1 .8 1.5 1.6 1.5 2.5s-.5 1.7-1.5 2.5M15.2 5.5c1.6 1.3 2.4 2.8 2.4 4.5s-.8 3.2-2.4 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
		</svg>
		<span>{opener.sound}</span>
	</button>
	<audio data-src={src} loop preload="none"></audio>
</div>

<style>
	.sound {
		position: fixed;
		right: max(16px, env(safe-area-inset-right));
		bottom: max(16px, env(safe-area-inset-bottom));
		z-index: 101;
	}
	.sound[hidden] {
		display: none;
	}
	button {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 40px;
		padding: 0 16px;
		border-radius: var(--r-control);
		font: 500 0.875rem/1 var(--sans);
		color: var(--ink);
		cursor: pointer;
	}
	button[aria-pressed='false'] .wave {
		opacity: 0.25;
	}
	button:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 2px;
	}
</style>
