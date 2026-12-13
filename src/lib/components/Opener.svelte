<script>
	import { opener } from '$lib/content.js';
	// The still picture shown first (and kept when 3D or motion is off), and the two photographs
	// with their depth maps that the live scene is built from (see src/lib/pond/pond.js).
	import posterDesk from '$lib/assets/pond/poster-desk.webp';
	import posterPhone from '$lib/assets/pond/poster-phone.webp';
	import posterDeskHi from '$lib/assets/pond/poster-desk-2x.webp';
	import posterPhoneHi from '$lib/assets/pond/poster-phone-2x.webp';
	import plateDesk from '$lib/assets/pond/plate-desk.webp';
	import platePhone from '$lib/assets/pond/plate-phone.webp';
	// 2x copies for tablets and large retina screens (upscaled, see README)
	import plateDeskHi from '$lib/assets/pond/plate-desk-2x.webp';
	import platePhoneHi from '$lib/assets/pond/plate-phone-2x.webp';
	import depthDesk from '$lib/assets/pond/depth-desk.png';
	import depthPhone from '$lib/assets/pond/depth-phone.png';

	// The greeting, split into words and letters so each letter can drift into the lotus.
	let n = 0;
	const words = opener.welcome.split(' ').map((w) => [...w].map((ch) => ({ ch, i: n++ })));
</script>

<div class="opener" data-opener role="region" aria-label={opener.label}>
	<div class="op-stage" data-plate-desk={plateDesk} data-plate-phone={platePhone} data-plate-desk-hi={plateDeskHi} data-plate-phone-hi={platePhoneHi} data-depth-desk={depthDesk} data-depth-phone={depthPhone}>
		<picture>
			<source media="(max-aspect-ratio: 4/5)" srcset="{posterPhone} 864w, {posterPhoneHi} 1728w" sizes="100vw" />
			<img class="op-poster" src={posterDesk} srcset="{posterDesk} 1536w, {posterDeskHi} 3072w" sizes="100vw" alt="" decoding="async" fetchpriority="high" />
		</picture>
		<span class="op-glow" aria-hidden="true"></span>
	</div>

	<p class="op-welcome">
		<span class="sr-only">{opener.welcome}</span>
		<span aria-hidden="true">{#each words as w, wi}<span class="w">{#each w as l}<span class="l" style="--i: {l.i}">{l.ch}</span>{/each}</span>{#if wi < words.length - 1}{' '}{/if}{/each}</span>
	</p>

	<button type="button" class="op-lotus" aria-label={opener.lotusLabel}></button>
	<p class="op-hint" aria-hidden="true"><span class="fine">{opener.hint}</span><span class="coarse">{opener.hintTouch}</span></p>
	<button type="button" class="op-skip glass" aria-label={opener.skipLabel}>{opener.skip}</button>
	<p class="op-fig" aria-hidden="true">{opener.fig}</p>
</div>

<style>
	.opener {
		position: fixed;
		inset: 0;
		z-index: 100;
		display: none;
		background: #c9cfb6;
		transition: opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1);
	}
	:global(html.js) .opener {
		display: block;
	}
	:global(html.js) .opener:global([hidden]) {
		display: none;
	}
	.opener:global(.is-fading) {
		opacity: 0;
		pointer-events: none;
	}
	.opener:global(.is-skip) {
		transition-duration: 0.45s;
	}
	.op-stage {
		position: absolute;
		inset: 0;
		overflow: hidden;
		touch-action: none;
	}
	.op-poster {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
		object-fit: cover;
		object-position: 50% 50%;
	}
	.op-stage :global(.op-canvas) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
		opacity: 0;
		transition: opacity 1.2s var(--ease-soft);
	}
	.opener:global(.is-live) .op-stage :global(.op-canvas) {
		opacity: 1;
	}
	/* In the still picture the lotus glows softly once the page is ready (opener.js places it). */
	.op-glow {
		position: absolute;
		left: 50%;
		top: 62%;
		width: 240px;
		height: 180px;
		transform: translate(-50%, -50%);
		border-radius: 50%;
		background: radial-gradient(closest-side, rgba(255, 232, 176, 0.75), rgba(255, 226, 160, 0.28) 55%, rgba(255, 226, 160, 0));
		mix-blend-mode: screen;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity 1.4s var(--ease-soft),
			transform 0.9s var(--ease-out);
	}
	.opener:global(.is-glow.is-still) .op-glow {
		opacity: 1;
		animation: op-pulse 2.8s ease-in-out infinite;
	}
	.opener:global(.is-opening.is-still) .op-glow {
		opacity: 1;
		animation: none;
		transform: translate(-50%, -50%) scale(1.8);
	}
	@keyframes op-pulse {
		50% {
			opacity: 0.62;
		}
	}

	/* The lotus is the one main action: an invisible button laid over the flower. */
	.op-lotus {
		position: absolute;
		left: 50%;
		top: 62%;
		width: 120px;
		height: 96px;
		transform: translate(-50%, -50%);
		border: 0;
		border-radius: 50%;
		background: transparent;
		cursor: pointer;
		z-index: 2;
	}
	.op-lotus:focus-visible {
		outline: 3px solid #fff;
		box-shadow: 0 0 0 6px var(--lapis);
	}
	.op-hint {
		position: absolute;
		left: 50%;
		top: 70%;
		transform: translate(-50%, 6px);
		margin: 0;
		padding: 8px 14px;
		border-radius: var(--r-control);
		background: rgba(255, 255, 255, 0.72);
		border: 1px solid var(--glass-border);
		box-shadow: var(--glass-shadow);
		-webkit-backdrop-filter: blur(14px) saturate(1.4);
		backdrop-filter: blur(14px) saturate(1.4);
		font: 500 14px/1 var(--sans);
		color: var(--ink);
		white-space: nowrap;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity 0.6s var(--ease-out),
			transform 0.6s var(--ease-out);
		z-index: 2;
	}
	.opener:global(.is-glow) .op-hint {
		opacity: 1;
		transform: translate(-50%, 0);
	}
	.opener:global(.is-opening) .op-hint {
		opacity: 0;
	}
	.op-skip {
		position: absolute;
		top: max(16px, env(safe-area-inset-top));
		right: max(16px, env(safe-area-inset-right));
		z-index: 3;
		min-height: 40px;
		padding: 0 18px;
		border-radius: var(--r-control);
		font: 500 14px/1 var(--sans);
		color: var(--ink);
		cursor: pointer;
	}
	.op-skip:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 2px;
	}
	.op-fig {
		position: absolute;
		left: max(20px, env(safe-area-inset-left));
		bottom: max(16px, env(safe-area-inset-bottom));
		margin: 0;
		font-family: var(--hand);
		font-style: italic;
		font-size: 17px;
		color: #f8eedb;
		text-shadow: 0 1px 8px rgba(38, 30, 14, 0.6);
		z-index: 2;
	}
	/* The greeting: it settles in letter by letter over the pond. When the lotus opens, each
	   letter warms to gold and drifts down into the flower, so the words go with its light
	   into the first page. */
	.op-welcome {
		position: absolute;
		left: 50%;
		top: 44%;
		transform: translate(-50%, -50%);
		width: min(88vw, 980px);
		margin: 0;
		text-align: center;
		text-wrap: balance;
		font: 600 clamp(32px, 4.6vw, 66px) / 1.08 var(--sans);
		letter-spacing: -0.025em;
		color: #fffaf0;
		text-shadow:
			0 2px 30px rgba(24, 28, 12, 0.55),
			0 1px 4px rgba(24, 28, 12, 0.45);
		pointer-events: none;
		z-index: 2;
	}
	/* A soft shade behind the words, so they read over the bright mist. */
	.op-welcome::before {
		content: '';
		position: absolute;
		inset: -40% -12%;
		z-index: -1;
		border-radius: 50%;
		background: radial-gradient(closest-side, rgba(28, 34, 16, 0.3), rgba(28, 34, 16, 0.12) 55%, rgba(28, 34, 16, 0));
		opacity: 0;
		transition: opacity 1.4s var(--ease-soft) 0.2s;
	}
	.opener:global(.is-welcome) .op-welcome::before {
		opacity: 1;
	}
	.opener:global(.is-opening) .op-welcome::before {
		opacity: 0;
		transition-duration: 0.7s;
		transition-delay: 0s;
	}
	.op-welcome .w {
		display: inline-block;
		white-space: nowrap;
	}
	.op-welcome .l {
		display: inline-block;
		opacity: 0;
		transform: translateY(16px);
		filter: blur(8px);
		transition:
			opacity 1s var(--ease-out) calc(var(--i) * 32ms + 250ms),
			transform 1.2s var(--ease-out) calc(var(--i) * 32ms + 250ms),
			filter 1s var(--ease-out) calc(var(--i) * 32ms + 250ms);
	}
	.opener:global(.is-welcome) .op-welcome .l {
		opacity: 1;
		transform: none;
		filter: none;
	}
	.opener:global(.is-opening) .op-welcome .l {
		opacity: 0;
		color: #ffe9b4;
		text-shadow: 0 0 22px rgba(255, 222, 150, 0.95);
		transform: translate(var(--dx, 0), var(--dy, 120px)) scale(0.12);
		filter: blur(1.5px);
		transition:
			transform 0.95s cubic-bezier(0.55, 0, 0.3, 1) calc(var(--o, 0) * 16ms),
			opacity 0.45s ease-in calc(var(--o, 0) * 16ms + 560ms),
			filter 0.95s ease-in calc(var(--o, 0) * 16ms),
			color 0.35s ease-out,
			text-shadow 0.35s ease-out;
	}
	.op-hint .coarse {
		display: none;
	}
	@media (pointer: coarse) {
		.op-hint .fine {
			display: none;
		}
		.op-hint .coarse {
			display: inline;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.opener {
			transition-duration: 0.6s;
		}
		.opener:global(.is-glow.is-still) .op-glow {
			animation: none;
		}
		.op-hint {
			transition: none;
		}
		/* No drifting: the greeting simply fades in, and fades with the scene. */
		.op-welcome .l,
		.opener:global(.is-welcome) .op-welcome .l,
		.opener:global(.is-opening) .op-welcome .l {
			transform: none;
			filter: none;
			transition: opacity 0.6s ease;
		}
	}
</style>
