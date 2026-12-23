<script>
	import { base } from '$app/paths';
	import { opener } from '$lib/content.js';
	import GlassButton from '$lib/components/GlassButton.svelte';
	// Figma AI pictures (scripts/scene): the river, and the fish, each keyed out.
	import plate1 from '$lib/assets/scene/plate-1x.webp';
	import plate2 from '$lib/assets/scene/plate-2x.webp';
	import sword1 from '$lib/assets/scene/swordfish-1x.webp';
	import sword2 from '$lib/assets/scene/swordfish-2x.webp';
	import trout1 from '$lib/assets/scene/trout-1x.webp';
	import trout2 from '$lib/assets/scene/trout-2x.webp';
	import salmon1 from '$lib/assets/scene/salmon-1x.webp';
	import salmon2 from '$lib/assets/scene/salmon-2x.webp';
	import bass1 from '$lib/assets/scene/bass-1x.webp';
	import bass2 from '$lib/assets/scene/bass-2x.webp';
	import catfish1 from '$lib/assets/scene/catfish-1x.webp';
	import catfish2 from '$lib/assets/scene/catfish-2x.webp';
	// The same river at night (scripts/scene/night/night.py grades the day photo to moonlight, so
	// the water, the man and his chair stay exactly where they are).
	import plate1n from '$lib/assets/scene/plate-night-1x.webp';
	import plate2n from '$lib/assets/scene/plate-night-2x.webp';
	import sword1n from '$lib/assets/scene/swordfish-1x-night.webp';
	import sword2n from '$lib/assets/scene/swordfish-2x-night.webp';
	import trout1n from '$lib/assets/scene/trout-1x-night.webp';
	import trout2n from '$lib/assets/scene/trout-2x-night.webp';
	import salmon1n from '$lib/assets/scene/salmon-1x-night.webp';
	import salmon2n from '$lib/assets/scene/salmon-2x-night.webp';
	import bass1n from '$lib/assets/scene/bass-1x-night.webp';
	import bass2n from '$lib/assets/scene/bass-2x-night.webp';
	import catfish1n from '$lib/assets/scene/catfish-1x-night.webp';
	import catfish2n from '$lib/assets/scene/catfish-2x-night.webp';
	// The man, cut from the same photo so he can move (src/lib/opener/angler.js). The photo
	// above has had him and his rod painted out; at rest these pieces sit where he stood.
	import manBody from '$lib/assets/scene/man-body.webp';
	import manLegL from '$lib/assets/scene/man-legL.webp';
	import manLegR from '$lib/assets/scene/man-legR.webp';
	import manSeat from '$lib/assets/scene/man-seat.webp';
	import grassFront from '$lib/assets/scene/grass-front.webp';
	import manBodyN from '$lib/assets/scene/man-body-night.webp';
	import manLegLN from '$lib/assets/scene/man-legL-night.webp';
	import manLegRN from '$lib/assets/scene/man-legR-night.webp';
	import manSeatN from '$lib/assets/scene/man-seat-night.webp';
	import grassFrontN from '$lib/assets/scene/grass-front-night.webp';
	// For the live water (src/lib/opener/river.js): red = depth, green = where the water is.
	import maps from '$lib/assets/scene/maps.png';

	// The phase is set by src/lib/opener.js; it starts at loading. (Kept as a value, not plain
	// text, so the styles for the later phases are kept.)
	let phase = 'loading';
	// Every visit catches one of these, picked at random with even odds (src/lib/opener.js).
	// The trout, salmon, bass and catfish live in rivers; the swordfish is the first, ocean catch.
	// Add ?fish=<id> to the address to see one fish.
	// mouth: where the line meets the fish, as parts of its picture; ar: height / width;
	// size: how wide it shows in the sky, next to the swordfish.
	const catches = [
		{ id: 'swordfish', s1: sword1, s2: sword2, n1: sword1n, n2: sword2n, mouth: [0.28, 0.31], ar: 975 / 1344, size: 1 },
		{ id: 'trout', s1: trout1, s2: trout2, n1: trout1n, n2: trout2n, mouth: [0.03, 0.1], ar: 793 / 1342, size: 0.85 },
		{ id: 'salmon', s1: salmon1, s2: salmon2, n1: salmon1n, n2: salmon2n, mouth: [0.04, 0.1], ar: 827 / 1349, size: 0.9 },
		{ id: 'bass', s1: bass1, s2: bass2, n1: bass1n, n2: bass2n, mouth: [0.03, 0.09], ar: 810 / 1346, size: 0.75 },
		{ id: 'catfish', s1: catfish1, s2: catfish2, n1: catfish1n, n2: catfish2n, mouth: [0.1, 0.14], ar: 835 / 1472, size: 0.9 }
	];
	const href = { projects: `${base}/projects/`, story: `${base}/story/`, resume: `${base}/resume/` };
	// The single-file preview inlines every picture as text, so it keeps one copy of each river
	// photo: no 2x photos, and the day photo only in the img itself (opener.js reads it there).
	const P = __STATIC_PREVIEW__;
</script>

<div class="opener" data-opener data-phase={phase} role="region" aria-label={opener.label}>
	<!-- The camera: the picture and everything that happens in it move together. -->
	<div class="op-cam" aria-hidden="true">
		<div
			class="op-world"
			data-plate1={P ? undefined : plate1}
			data-plate2={P ? undefined : plate2}
			data-plate1n={plate1n}
			data-plate2n={P ? undefined : plate2n}
			data-maps={maps}
		>
			<!-- Day or night follows the light or dark setting; the browser picks the photo. -->
			<picture>
				<source
					media="(prefers-color-scheme: dark)"
					srcset={P ? plate1n : `${plate1n} 1600w, ${plate2n} 2880w`}
					sizes={P ? undefined : '(max-aspect-ratio: 16/9) calc(100vh * 1.78), 100vw'}
				/>
				<img
					class="op-plate"
					src={plate1}
					srcset={P ? undefined : `${plate1} 1600w, ${plate2} 2880w`}
					sizes={P ? undefined : '(max-aspect-ratio: 16/9) calc(100vh * 1.78), 100vw'}
					alt=""
					decoding="async"
					fetchpriority="high"
				/>
			</picture>
			<div class="op-mist"><i></i><i></i><i></i></div>
			<svg class="op-lines" viewBox="0 0 1536 864" preserveAspectRatio="none">
				<clipPath id="op-above"><rect x="-30" y="-60" width="60" height="60" /></clipPath>
				<radialGradient id="op-shade"><stop offset="0" stop-color="#1c2412" stop-opacity="0.55" /><stop offset="1" stop-color="#1c2412" stop-opacity="0" /></radialGradient>
				<!-- The man: two legs, the seat, then the body with the drawn rod in his hand. -->
				<g class="op-man">
					<ellipse class="op-shadow" cx="1176" cy="767" rx="62" ry="7" fill="url(#op-shade)" opacity="0.32" />
					<image class="op-legL" href={manLegL} data-day-href={manLegL} data-night-href={manLegLN} x="1106.6" y="498.0" width="91.6" height="273.3" preserveAspectRatio="none" />
					<image class="op-legR" href={manLegR} data-day-href={manLegR} data-night-href={manLegRN} x="1184.9" y="498.0" width="61.7" height="268.5" preserveAspectRatio="none" />
					<!-- The seat of his waders, over the tops of both legs, so his back stays whole. -->
					<image class="op-seat" href={manSeat} data-day-href={manSeat} data-night-href={manSeatN} x="1140.7" y="498.0" width="94.8" height="109.1" preserveAspectRatio="none" />
					<g class="op-upper">
						<path class="op-rod" d="M1094.2 447.0 Q909.3 326.5 707.2 237.9" />
						<path class="op-rod-low" d="M1094.2 447.0 Q1001.7 386.8 905.0 334.5" />
						<path class="op-cork" d="M1097.6 449.2 L1072.4 432.8" />
						<image href={manBody} data-day-href={manBody} data-night-href={manBodyN} x="1092.3" y="321.0" width="151.1" height="186.5" preserveAspectRatio="none" />
					</g>
				</g>
				<!-- Grass in front of his boots; it stays when he moves. -->
				<image class="op-grass" href={grassFront} data-day-href={grassFront} data-night-href={grassFrontN} x="1120" y="728" width="130" height="56" preserveAspectRatio="none" />
				<!-- The float, drawn here so it can rock, dip and leave with the line. -->
				<g class="op-float" transform="translate(505.5 664)">
					<g class="op-float-refl" transform="scale(1 -0.75)" opacity="0.32">
						<path d="M-4.6 -7 C-4.6 -12.5 -2.3 -14.5 0 -14.5 C2.3 -14.5 4.6 -12.5 4.6 -7 Z" fill="#c73a2c" />
						<rect x="-4.6" y="-7" width="9.2" height="4.2" fill="#e8e2d6" />
					</g>
					<g clip-path="url(#op-above)">
						<g class="op-float-body">
							<line x1="0" y1="-19" x2="0" y2="-14" stroke="#2e241c" stroke-width="1" />
							<path d="M-4.6 -7 C-4.6 -12.5 -2.3 -14.5 0 -14.5 C2.3 -14.5 4.6 -12.5 4.6 -7 Z" fill="#d23a2b" />
							<path d="M-2.6 -11.6 C-2 -13.2 -0.6 -13.8 0.6 -13.8" stroke="rgba(255,255,255,0.7)" stroke-width="1" fill="none" />
							<rect x="-4.6" y="-7" width="9.2" height="4.2" fill="#f3efe6" />
							<path d="M-4.6 -2.8 L4.6 -2.8 C4.6 0.6 2.3 2.4 0 2.4 C-2.3 2.4 -4.6 0.6 -4.6 -2.8 Z" fill="#b52e22" />
						</g>
					</g>
				</g>
				<path class="op-line" d="" />
			</svg>
			<div class="op-bobber">
				<i class="ring"></i><i class="ring"></i><i class="ring"></i>
				<b class="bang">!</b><b class="bang">!</b>
				<span class="op-drops"></span>
			</div>
			<div class="op-fish" data-catches={JSON.stringify(catches)}>
				<img sizes="40vw" alt="" decoding="async" />
			</div>
		</div>
	</div>

	<p class="op-welcome">{opener.welcome}</p>

	<div class="op-reel glass" data-reel>
		<p class="op-bite">{opener.bite}</p>
		<p class="op-how"><span class="keys">{opener.reelKeys}</span><span class="touch">{opener.reelTouch}</span></p>
		<div class="op-bar" role="progressbar" aria-label={opener.effort} aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
			<span></span>
		</div>
		<GlassButton material="tinted" class="op-reel-btn" data-reel-btn>{opener.reel}</GlassButton>
	</div>

	<div class="op-caught" data-caught>
		<p class="op-line-text">{#each opener.caught.split(/(?<=\.)\s+/) as part, i}{i ? ' ' : ''}<span>{part}</span>{/each}</p>
		<GlassButton material="tinted" class="op-next" data-next>{opener.next} <span aria-hidden="true">→</span></GlassButton>
	</div>

	<p class="sr-only" aria-live="polite" data-say></p>

	<nav class="op-clues" aria-label={opener.cluesLabel}>
		<span class="op-clues-label">{opener.cluesLabel}</span>
		{#each opener.clues as c, n}
			{#if c.id === 'about'}
				<GlassButton class="op-pin" data-clue="about" style="--n: {n}">{c.label}</GlassButton>
			{:else}
				<GlassButton class="op-pin" data-clue={c.id} style="--n: {n}" href={href[c.id]}>{c.label}</GlassButton>
			{/if}
		{/each}
	</nav>

	<GlassButton class="op-skip" aria-label={opener.skipLabel}>{opener.skip}</GlassButton>
	<p class="op-fig" aria-hidden="true" data-day={opener.fig} data-night={opener.figNight}>{opener.fig}</p>

	<!-- When the light or dark setting changes, the scene changes with it; this says so. -->
	<div
		class="op-switch glass"
		data-switch
		data-to-night={opener.toNight}
		data-to-day={opener.toDay}
		data-night-on={opener.nightOn}
		data-day-on={opener.dayOn}
		hidden
	>
		<span class="op-spin" aria-hidden="true"></span>
		<span class="op-switch-text" role="status" data-switch-text></span>
		<span class="op-switch-bar" aria-hidden="true"><i data-switch-bar></i></span>
	</div>

	<!-- A light loading screen while the pictures arrive. -->
	<div class="op-load" data-load>
		<p class="op-load-text">{opener.loading}<span data-load-pct></span></p>
		<div class="op-load-bar"><span data-load-bar></span></div>
	</div>
</div>

<style>
	.opener {
		/* One edge distance for the Skip button and the buttons along the bottom. */
		--op-edge: clamp(16px, 3vw, 32px);
		position: fixed;
		inset: 0;
		z-index: 100;
		display: none;
		overflow: hidden;
		background: #e9eadf;
		transition: opacity 1.1s cubic-bezier(0.4, 0, 0.2, 1);
		-webkit-tap-highlight-color: transparent;
		user-select: none;
		-webkit-user-select: none;
		touch-action: manipulation;
	}
	:global(html.js) .opener {
		display: block;
	}
	:global(html.pond-seen) .opener,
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

	/* The camera is placed and panned by src/lib/opener.js (left, top, width, height). */
	.op-cam {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		transition: transform 1.6s cubic-bezier(0.45, 0, 0.2, 1);
		will-change: transform;
	}
	.op-world {
		position: absolute;
		inset: 0;
		transform-origin: 70% 55%;
	}
	.op-plate {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
		opacity: 0;
		transition: opacity 1.2s var(--ease-soft);
	}
	.opener:not([data-phase='loading']) .op-plate {
		opacity: 1;
	}
	/* A slow push in while the visitor takes in the view; it stops when the fish bites. */
	@media (prefers-reduced-motion: no-preference) {
		.opener[data-phase='view'] .op-world,
		.opener[data-phase='bite'] .op-world,
		.opener[data-phase='reel'] .op-world,
		.opener[data-phase='caught'] .op-world {
			animation: push 9s cubic-bezier(0.3, 0, 0.3, 1) forwards;
		}
		.opener[data-phase='bite'] .op-world,
		.opener[data-phase='reel'] .op-world,
		.opener[data-phase='caught'] .op-world {
			animation-play-state: paused;
		}
	}
	@keyframes push {
		to {
			transform: scale(1.045);
		}
	}
	/* Morning mist drifting over the water. */
	.op-mist {
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		height: 22%;
		pointer-events: none;
		mix-blend-mode: screen;
	}
	.op-mist i {
		position: absolute;
		top: 0;
		height: 100%;
		width: 60%;
		border-radius: 50%;
		background: radial-gradient(closest-side, rgba(255, 255, 255, 0.32), rgba(255, 255, 255, 0));
		filter: blur(6px);
		opacity: 0.7;
	}
	.op-mist i:nth-child(1) {
		left: -10%;
		top: 10%;
	}
	.op-mist i:nth-child(2) {
		left: 30%;
		top: 30%;
		width: 45%;
	}
	.op-mist i:nth-child(3) {
		left: 55%;
		top: 0;
		width: 50%;
	}
	@media (prefers-reduced-motion: no-preference) {
		.op-mist i {
			animation: drift 14s ease-in-out infinite alternate;
		}
		.op-mist i:nth-child(2) {
			animation-duration: 18s;
			animation-delay: -6s;
		}
		.op-mist i:nth-child(3) {
			animation-duration: 22s;
			animation-delay: -11s;
		}
		.opener[data-phase='reel'] .op-mist i {
			animation-play-state: paused;
		}
	}
	@keyframes drift {
		to {
			transform: translateX(14%);
		}
	}
	/* Phones and tablets: white mist mixed as "screen" looks the same as plain white mist, and its
	   gradient is already soft. Without the mix and the blur, the phone no longer has to copy and
	   blend the whole river again on every frame. */
	@media (max-width: 700px), (pointer: coarse) {
		.op-mist {
			mix-blend-mode: normal;
		}
		.op-mist i {
			filter: none;
		}
	}
	/* The scene holds still while the visitor reels: the light dims at the edges. */
	.op-cam::after {
		content: '';
		position: absolute;
		inset: -2px;
		pointer-events: none;
		background: radial-gradient(ellipse at 45% 60%, rgba(0, 0, 0, 0) 45%, rgba(20, 24, 20, 0.42));
		opacity: 0;
		transition: opacity 0.6s var(--ease-soft);
	}
	.opener[data-phase='reel'] .op-cam::after {
		opacity: 1;
	}

	/* The bobber's spot in the picture (507, 660 of 1536 x 864). */
	.op-bobber {
		position: absolute;
		left: 33.01%;
		top: 76.39%;
		width: 0;
		height: 0;
	}
	.ring {
		position: absolute;
		left: -40px;
		top: -11px;
		width: 80px;
		height: 22px;
		border-radius: 50%;
		border: 2px solid rgba(255, 255, 255, 0.75);
		opacity: 0;
	}
	.opener:is([data-phase='bite'], [data-phase='reel']) .ring {
		animation: ring 1.6s ease-out infinite;
	}
	.ring:nth-child(2) {
		animation-delay: 0.5s !important;
	}
	.ring:nth-child(3) {
		animation-delay: 1s !important;
	}
	@keyframes ring {
		0% {
			transform: scale(0.3);
			opacity: 0.9;
		}
		100% {
			transform: scale(2.4);
			opacity: 0;
		}
	}
	.bang {
		position: absolute;
		bottom: 26px;
		font: 800 clamp(40px, 5vw, 72px) / 1 var(--sans);
		color: #fff;
		text-shadow:
			0 2px 0 #c2412d,
			0 6px 18px rgba(0, 0, 0, 0.35);
		opacity: 0;
		transform: translateY(12px) scale(0.4) rotate(-8deg);
		transition:
			opacity 0.18s,
			transform 0.35s cubic-bezier(0.2, 1.6, 0.4, 1);
	}
	.bang:nth-of-type(1) {
		left: -34px;
	}
	.bang:nth-of-type(2) {
		left: 6px;
		bottom: 44px;
		transform: translateY(12px) scale(0.4) rotate(10deg);
		transition-delay: 0.22s;
	}
	.opener:is([data-phase='bite'], [data-phase='reel']) .bang {
		opacity: 1;
		transform: none;
	}
	.opener:is([data-phase='bite'], [data-phase='reel']) .bang:nth-of-type(1) {
		transform: rotate(-8deg);
	}
	.opener:is([data-phase='bite'], [data-phase='reel']) .bang:nth-of-type(2) {
		transform: rotate(10deg);
	}
	.opener[data-phase='reel'] .bang {
		animation: jiggle 0.5s ease-in-out infinite alternate;
	}
	@keyframes jiggle {
		to {
			translate: 0 -5px;
		}
	}
	.op-drops :global(i) {
		position: absolute;
		left: 0;
		top: 0;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.9);
		box-shadow: 0 0 4px rgba(255, 255, 255, 0.8);
	}

	/* The line from the rod tip to the fish, drawn once the fish leaves the water. */
	.op-lines {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		pointer-events: none;
	}
	/* The rod, drawn so it can bend: a thin dark blank, thicker toward the cork handle. */
	.op-rod,
	.op-rod-low,
	.op-cork {
		fill: none;
		stroke-linecap: round;
	}
	.op-rod {
		stroke: #1f2533;
		stroke-width: 1.5;
	}
	.op-rod-low {
		stroke: #1b2232;
		stroke-width: 2.7;
	}
	.op-cork {
		stroke: #8f6037;
		stroke-width: 3.8;
	}
	.op-line {
		fill: none;
		stroke: rgba(244, 241, 232, 0.72);
		stroke-width: 1.1;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
	}
	.op-float {
		transition: opacity 0.25s;
	}
	.op-float:global(.is-gone) {
		opacity: 0;
	}
	/* The live water draws over the photo once its first frame is ready. */
	.op-world :global(.op-gl) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
		opacity: 0;
		transition: opacity 0.8s var(--ease-soft);
	}
	.op-world :global(.op-gl.is-on) {
		opacity: 1;
	}
	/* With live water, its own rings take the place of the drawn ones. */
	.opener:global(.has-gl) .ring {
		display: none;
	}

	.op-fish {
		position: absolute;
		left: 0;
		top: 0;
		width: 26%;
		opacity: 0;
		transform-origin: 28% 31%;
		pointer-events: none;
		filter: drop-shadow(0 18px 24px rgba(10, 20, 40, 0.28));
	}
	.op-fish img {
		display: block;
		width: 100%;
		height: auto;
	}
	@media (prefers-reduced-motion: no-preference) {
		.opener[data-phase='caught'] .op-fish:global(.is-up) img {
			animation: hover 2.6s ease-in-out infinite alternate;
		}
	}
	/* Phones and tablets: the shadow belongs to the picture, so it is drawn once and moves with
	   the fish instead of being blurred again on every frame. */
	@media (max-width: 700px), (pointer: coarse) {
		.op-fish,
		.opener:global(.is-night) .op-fish {
			filter: none;
			will-change: transform;
		}
		.op-fish img {
			filter: drop-shadow(0 18px 24px rgba(10, 20, 40, 0.28));
		}
		.opener:global(.is-night) .op-fish img {
			filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.45));
		}
	}
	@keyframes hover {
		from {
			transform: translateY(-4px) rotate(-1deg);
		}
		to {
			transform: translateY(5px) rotate(1.2deg);
		}
	}

	/* The greeting, high in the quiet sky while the visitor takes in the view. */
	.op-welcome {
		position: absolute;
		left: 50%;
		top: clamp(48px, 11vh, 112px);
		transform: translate(-50%, 10px);
		width: min(92vw, 760px);
		margin: 0;
		text-align: center;
		font: 400 italic clamp(28px, 4.2vw, 54px) / 1.12 var(--hand);
		color: #2f3a33;
		text-shadow: 0 1px 18px rgba(255, 255, 255, 0.6);
		opacity: 0;
		pointer-events: none;
		transition:
			opacity 1s var(--ease-soft),
			transform 1s var(--ease-out);
	}
	.opener[data-phase='view'] .op-welcome {
		opacity: 1;
		transform: translate(-50%, 0);
	}

	/* The reel: a frosted card with the ask and the effort bar. */
	.op-reel {
		position: absolute;
		left: 50%;
		top: clamp(48px, 12vh, 120px);
		width: min(88vw, 420px);
		padding: 18px 22px 18px;
		border-radius: 22px;
		text-align: center;
		transform: translate(-50%, -8px) scale(0.98);
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.35s var(--ease-soft),
			transform 0.45s var(--ease-out),
			visibility 0s 0.35s;
	}
	.opener[data-phase='reel'] .op-reel {
		opacity: 1;
		visibility: visible;
		transform: translate(-50%, 0);
		transition-delay: 0s;
	}
	.op-bite {
		margin: 0;
		font: 650 clamp(20px, 2.2vw, 24px) / 1.2 var(--sans);
		color: var(--ink);
	}
	.op-how {
		margin: 6px 0 0;
		font: 500 0.9375rem/1.4 var(--sans);
		color: #4a4f4a;
	}
	.op-how .touch {
		display: none;
	}
	@media (pointer: coarse) {
		.op-how .keys {
			display: none;
		}
		.op-how .touch {
			display: inline;
		}
	}
	.op-bar {
		height: 10px;
		margin: 14px 2px 2px;
		border-radius: 999px;
		background: rgba(31, 79, 184, 0.14);
		overflow: hidden;
		opacity: 0;
		transform: scaleY(0.4);
		transition:
			opacity 0.3s,
			transform 0.3s var(--ease-out);
	}
	.op-reel:global(.is-pulling) .op-bar {
		opacity: 1;
		transform: none;
	}
	.op-bar span {
		display: block;
		height: 100%;
		width: 100%;
		border-radius: inherit;
		background: linear-gradient(90deg, #5d86df, var(--lapis));
		transform-origin: 0 50%;
		transform: scaleX(var(--effort, 0));
	}
	.op-reel :global(.op-reel-btn) {
		margin-top: 12px;
	}
	/* The card's blur lives on a layer behind its contents, so the Reel button (glass too) can
	   still see the river through the card instead of only the card's own tint. */
	.op-reel {
		isolation: isolate;
	}
	.op-reel:global(.glass) {
		-webkit-backdrop-filter: none;
		backdrop-filter: none;
	}
	.op-reel::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		border-radius: inherit;
		pointer-events: none;
	}
	@supports ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
		.op-reel::before {
			-webkit-backdrop-filter: blur(24px) saturate(1.4);
			backdrop-filter: blur(24px) saturate(1.4);
		}
		:global(.no-blur) .op-reel::before {
			-webkit-backdrop-filter: none;
			backdrop-filter: none;
		}
	}
	@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active) {
		.op-reel::before {
			-webkit-backdrop-filter: none;
			backdrop-filter: none;
		}
	}

	/* "You caught me": under the fish, then the first page. */
	.op-caught {
		position: absolute;
		left: 50%;
		top: 62%;
		width: min(92vw, 880px);
		text-align: center;
		transform: translate(-50%, 10px);
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.8s var(--ease-soft),
			transform 0.8s var(--ease-out),
			visibility 0s 0.8s;
	}
	.op-caught:global(.is-on) {
		opacity: 1;
		visibility: visible;
		transform: translate(-50%, 0);
		transition-delay: 0s;
	}
	.op-caught :global(.op-next) {
		min-height: 48px;
		padding: 0 24px;
		font-size: 1rem;
	}
	.op-line-text {
		margin: 0 0 16px;
		font: 400 italic clamp(28px, 3.8vw, 48px) / 1.15 var(--hand);
		color: #fff;
		text-shadow:
			0 2px 22px rgba(10, 20, 30, 0.55),
			0 1px 2px rgba(10, 20, 30, 0.5);
	}

	/* Clue buttons along the bottom, for anyone who wants to go straight in. */
	.op-clues {
		position: absolute;
		left: max(var(--op-edge), calc(env(safe-area-inset-left) + 12px));
		bottom: max(var(--op-edge), calc(env(safe-area-inset-bottom) + 12px));
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		max-width: calc(100% - 140px);
		opacity: 0;
		/* Hidden from Tab too while the loading screen covers them. */
		visibility: hidden;
		transition:
			opacity 0.8s var(--ease-soft),
			visibility 0s 0.8s;
	}
	.opener:not([data-phase='loading']) .op-clues {
		opacity: 1;
		visibility: visible;
		transition-delay: 0s;
	}
	/* Dark ink with a soft light halo reads on the bright sky and water. */
	.op-clues-label {
		font: italic 0.9375rem/1 var(--hand);
		color: var(--ink);
		text-shadow: 0 0 10px rgba(255, 255, 255, 0.85), 0 0 3px rgba(255, 255, 255, 0.9);
		margin-right: 4px;
	}
	/* The clue buttons and Skip are the site's see-through GlassButton, so the river and the
	   fish tint them as they move behind. */
	.op-clues :global(.op-pin) {
		padding: 0 16px;
	}
	.opener :global(.op-skip) {
		position: absolute;
		right: max(var(--op-edge), calc(env(safe-area-inset-right) + 12px));
		bottom: max(var(--op-edge), calc(env(safe-area-inset-bottom) + 12px));
		padding: 0 18px;
		z-index: 3;
	}
	.op-fig {
		position: absolute;
		left: max(var(--op-edge), calc(env(safe-area-inset-left) + 12px));
		top: max(clamp(16px, 3vw, 28px), calc(env(safe-area-inset-top) + 8px));
		margin: 0;
		font: italic 0.9375rem/1.2 var(--hand);
		color: var(--ink);
		text-shadow: 0 0 10px rgba(255, 255, 255, 0.85), 0 0 3px rgba(255, 255, 255, 0.9);
		opacity: 0;
		transition: opacity 0.8s var(--ease-soft);
	}
	.opener:not([data-phase='loading']) .op-fig {
		opacity: 0.92;
	}

	/* The loading screen. */
	.op-load {
		position: absolute;
		inset: 0;
		z-index: 2;
		display: grid;
		place-content: center;
		justify-items: center;
		gap: 14px;
		background: var(--canvas, #fbf8f1);
		transition:
			opacity 0.7s var(--ease-soft),
			visibility 0s 0.7s;
	}
	.opener:not([data-phase='loading']) .op-load {
		opacity: 0;
		visibility: hidden;
	}
	.op-load-text {
		margin: 0;
		font: 400 italic 1.375rem/1.2 var(--hand);
		color: #6b5236;
	}
	.op-load-text span {
		font: 500 0.875rem/1 var(--sans);
		font-style: normal;
		/* 6.9:1 on the cream page (the old grey was 3.6:1, below the 4.5:1 small text needs) */
		color: #6b5236;
		margin-left: 10px;
		font-variant-numeric: tabular-nums;
	}
	.op-load-bar {
		width: min(60vw, 220px);
		height: 3px;
		border-radius: 3px;
		background: rgba(31, 79, 184, 0.14);
		overflow: hidden;
	}
	.op-load-bar span {
		display: block;
		height: 100%;
		background: var(--lapis);
		transform-origin: 0 50%;
		transform: scaleX(0.04);
		transition: transform 0.3s var(--ease-out);
	}

	@media (max-width: 600px) {
		.op-fig,
		.op-clues-label {
			display: none;
		}
		/* On phones the buttons line up with the page's own side margins. */
		.opener {
			--op-edge: var(--gutter);
		}
		.opener :global(.op-skip) {
			top: max(16px, calc(env(safe-area-inset-top) + 8px));
			bottom: auto;
		}
		.op-clues {
			right: max(var(--op-edge), calc(env(safe-area-inset-right) + 12px));
			max-width: none;
			display: grid;
			grid-template-columns: 1fr 1fr;
		}
		.op-clues :global(.op-pin) {
			font-size: 0.875rem;
		}
		.op-reel {
			top: 74px;
		}
		.op-caught {
			top: 50%;
		}
		.op-line-text span {
			display: block;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.opener,
		.op-cam,
		.op-plate,
		.op-welcome,
		.op-caught,
		.op-load {
			transition-duration: 0.01s;
		}
	}
	/* ---- Night: the same river under the moon (the light or dark setting decides). ---- */
	.opener:global(.is-night) {
		--ink: #f1ede4;
		--ink-muted: #c9c3b8;
		--canvas: #0c111c;
		--glass-bg: rgba(20, 25, 36, 0.58);
		--glass-border: rgba(255, 255, 255, 0.16);
		--glass-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 18px 48px -12px rgba(0, 0, 0, 0.6);
		background: #0c111c;
		color-scheme: dark;
	}
	.opener:global(.is-night) :global(.glass) {
		background: var(--glass-bg);
		border-color: var(--glass-border);
	}
	@media (prefers-reduced-transparency: reduce) {
		.opener:global(.is-night) :global(.glass) {
			background: rgba(20, 25, 36, 0.97);
		}
	}
	:global(.no-blur) .opener:global(.is-night) :global(.glass) {
		background: rgba(20, 25, 36, 0.97);
	}
	.opener:global(.is-night) .op-welcome {
		color: #eef1f8;
		text-shadow:
			0 1px 18px rgba(4, 8, 20, 0.75),
			0 0 3px rgba(4, 8, 20, 0.6);
	}
	.opener:global(.is-night) .op-clues-label,
	.opener:global(.is-night) .op-fig {
		text-shadow:
			0 0 10px rgba(4, 8, 20, 0.9),
			0 0 3px rgba(4, 8, 20, 0.9);
	}
	.opener:global(.is-night) .op-how {
		color: #c9c3b8;
	}
	.opener:global(.is-night) .op-bar {
		background: rgba(152, 182, 255, 0.2);
	}
	.opener:global(.is-night) .op-bar span {
		background: linear-gradient(90deg, #6f95ec, #98b6ff);
	}
	.opener:global(.is-night) .op-line {
		stroke: rgba(214, 226, 250, 0.6);
	}
	.opener:global(.is-night) .op-cork {
		stroke: #5e4632;
	}
	.opener:global(.is-night) .op-float {
		filter: brightness(0.72) saturate(0.8);
	}
	.opener:global(.is-night) .ring {
		border-color: rgba(205, 220, 255, 0.55);
	}
	.opener:global(.is-night) .op-drops :global(i) {
		background: rgba(220, 230, 255, 0.75);
		box-shadow: 0 0 4px rgba(200, 215, 255, 0.6);
	}
	.opener:global(.is-night) .op-mist i {
		background: radial-gradient(closest-side, rgba(176, 196, 236, 0.16), rgba(176, 196, 236, 0));
	}
	.opener:global(.is-night) .op-cam::after {
		background: radial-gradient(ellipse at 45% 60%, rgba(0, 0, 0, 0) 45%, rgba(2, 5, 14, 0.55));
	}
	.opener:global(.is-night) .op-fish {
		filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.45));
	}
	.opener:global(.is-night) .op-load {
		background: #0c111c;
	}
	.opener:global(.is-night) .op-load-text {
		color: #d8c2a2;
	}
	.opener:global(.is-night) .op-load-text span {
		color: #aaa397;
	}
	.opener:global(.is-night) .op-load-bar {
		background: rgba(152, 182, 255, 0.2);
	}
	.opener:global(.is-night) .op-load-bar span {
		background: #98b6ff;
	}
	/* Words and buttons ease into their new colors while the picture changes. */
	.op-welcome,
	.op-fig,
	.op-clues-label,
	.op-how,
	.op-bite {
		transition-property: opacity, transform, color, text-shadow;
	}
	/* The copy of the old photo that fades away over the new one. */
	.op-world :global(.op-plate-old) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
		pointer-events: none;
	}

	/* The note while the scene changes: what is happening, and how far along. */
	.op-switch {
		position: absolute;
		left: 50%;
		top: max(var(--op-edge), calc(env(safe-area-inset-top) + 12px));
		z-index: 3;
		display: flex;
		align-items: center;
		gap: 10px;
		min-height: 44px;
		padding: 0 18px 0 14px;
		border-radius: 999px;
		font: 500 0.9375rem/1.2 var(--sans);
		color: var(--ink);
		transform: translate(-50%, -6px);
		opacity: 0;
		transition:
			opacity 0.3s var(--ease-soft),
			transform 0.3s var(--ease-out);
		pointer-events: none;
	}
	.op-switch[hidden] {
		display: none;
	}
	.op-switch:global(.is-on) {
		opacity: 1;
		transform: translate(-50%, 0);
	}
	.op-spin {
		flex: none;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		border: 2px solid currentColor;
		border-right-color: transparent;
		opacity: 0.8;
	}
	/* Done: the spinner turns into a check mark. */
	.op-switch:global(.is-done) .op-spin {
		width: 7px;
		height: 12px;
		margin: 0 4px 3px 5px;
		border-radius: 0;
		border-width: 0 2px 2px 0;
		border-color: currentColor;
		transform: rotate(45deg);
		animation: none;
	}
	.op-switch-bar {
		flex: none;
		position: relative;
		width: 56px;
		height: 4px;
		border-radius: 2px;
		overflow: hidden;
		background: rgba(127, 127, 127, 0.28);
	}
	.op-switch-bar i {
		position: absolute;
		inset: 0;
		background: var(--lapis);
		transform-origin: left;
		transform: scaleX(0.05);
		transition: transform 0.25s var(--ease-out);
	}
	.opener:global(.is-night) .op-switch-bar i {
		background: #98b6ff;
	}
	@media (prefers-reduced-motion: no-preference) {
		.op-spin {
			animation: op-spin 0.8s linear infinite;
		}
	}
	@keyframes op-spin {
		to {
			transform: rotate(360deg);
		}
	}
	/* Phones: under the Skip button, so the two never meet. */
	@media (max-width: 600px) {
		.op-switch {
			top: calc(max(16px, calc(env(safe-area-inset-top) + 8px)) + 54px);
			font-size: 0.875rem;
			white-space: nowrap;
			max-width: calc(100vw - 2 * var(--op-edge));
		}
		.op-switch-bar {
			width: 40px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.op-switch {
			transition: none;
			transform: translate(-50%, 0);
		}
	}
</style>
