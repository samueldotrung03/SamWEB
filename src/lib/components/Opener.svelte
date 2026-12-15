<script>
	import { base } from '$app/paths';
	import { opener } from '$lib/content.js';
	// Two Figma AI pictures (scripts/scene): the river and the swordfish, keyed out.
	import plate1 from '$lib/assets/scene/plate-1x.webp';
	import plate2 from '$lib/assets/scene/plate-2x.webp';
	import fish1 from '$lib/assets/scene/swordfish-1x.webp';
	import fish2 from '$lib/assets/scene/swordfish-2x.webp';
	// The man, cut from the same photo so he can move (src/lib/opener/angler.js). The photo
	// above has had him and his rod painted out; at rest these pieces sit where he stood.
	import manBody from '$lib/assets/scene/man-body.webp';
	import manLegL from '$lib/assets/scene/man-legL.webp';
	import manLegR from '$lib/assets/scene/man-legR.webp';
	// For the live water (src/lib/opener/river.js): red = depth, green = where the water is.
	import maps from '$lib/assets/scene/maps.png';

	// The phase is set by src/lib/opener.js; it starts at loading. (Kept as a value, not plain
	// text, so the styles for the later phases are kept.)
	let phase = 'loading';
	const href = { projects: `${base}/projects/`, story: `${base}/story/`, resume: `${base}/resume/` };
</script>

<div class="opener" data-opener data-phase={phase} role="region" aria-label={opener.label}>
	<!-- The camera: the picture and everything that happens in it move together. -->
	<div class="op-cam" aria-hidden="true">
		<div class="op-world" data-plate1={plate1} data-plate2={plate2} data-maps={maps}>
			<img
				class="op-plate"
				src={plate1}
				srcset="{plate1} 1600w, {plate2} 2880w"
				sizes="(max-aspect-ratio: 16/9) calc(100vh * 1.78), 100vw"
				alt=""
				decoding="async"
				fetchpriority="high"
			/>
			<div class="op-mist"><i></i><i></i><i></i></div>
			<svg class="op-lines" viewBox="0 0 1536 864" preserveAspectRatio="none">
				<clipPath id="op-above"><rect x="-30" y="-60" width="60" height="60" /></clipPath>
				<radialGradient id="op-shade"><stop offset="0" stop-color="#1c2412" stop-opacity="0.55" /><stop offset="1" stop-color="#1c2412" stop-opacity="0" /></radialGradient>
				<!-- The man: two legs, then the body with the drawn rod in his hand. -->
				<g class="op-man">
					<ellipse class="op-shadow" cx="1176" cy="757" rx="40" ry="6" fill="url(#op-shade)" opacity="0.32" />
					<image class="op-legL" href={manLegL} x="1126.0" y="548.0" width="57.0" height="216.0" preserveAspectRatio="none" />
					<image class="op-legR" href={manLegR} x="1173.0" y="548.0" width="53.0" height="205.0" preserveAspectRatio="none" />
					<g class="op-upper">
						<path class="op-rod" d="M1093.3 480.6 Q910.1 343.5 706.9 238.2" />
						<path class="op-rod-low" d="M1093.3 480.6 Q1001.7 412.1 905.1 351.5" />
						<path class="op-cork" d="M1096.5 483.0 L1072.5 465.0" />
						<image href={manBody} x="1069.0" y="323.0" width="174.0" height="251.0" preserveAspectRatio="none" />
					</g>
				</g>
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
			<div class="op-fish">
				<img src={fish1} srcset="{fish1} 700w, {fish2} 1300w" sizes="40vw" alt="" decoding="async" />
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
		<button type="button" class="op-reel-btn" data-reel-btn>{opener.reel}</button>
	</div>

	<div class="op-caught" data-caught>
		<p class="op-line-text">{#each opener.caught.split(/(?<=\.)\s+/) as part, i}{i ? ' ' : ''}<span>{part}</span>{/each}</p>
		<button type="button" class="btn btn-primary op-next" data-next>{opener.next} <span aria-hidden="true">→</span></button>
	</div>

	<p class="sr-only" aria-live="polite" data-say></p>

	<nav class="op-clues" aria-label={opener.cluesLabel}>
		<span class="op-clues-label">{opener.cluesLabel}</span>
		{#each opener.clues as c, n}
			{#if c.id === 'about'}
				<button type="button" class="op-pin glass" data-clue="about" style="--n: {n}">{c.label}</button>
			{:else}
				<a class="op-pin glass" data-clue={c.id} style="--n: {n}" href={href[c.id]}>{c.label}</a
				>
			{/if}
		{/each}
	</nav>

	<button type="button" class="op-skip glass" aria-label={opener.skipLabel}>{opener.skip}</button>
	<p class="op-fig" aria-hidden="true">{opener.fig}</p>

	<!-- A light loading screen while the pictures arrive. -->
	<div class="op-load" data-load>
		<p class="op-load-text">{opener.loading}<span data-load-pct></span></p>
		<div class="op-load-bar"><span data-load-bar></span></div>
	</div>
</div>

<style>
	.opener {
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
		font: 500 15px/1.4 var(--sans);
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
	.op-reel-btn {
		margin-top: 12px;
		min-height: 44px;
		padding: 0 22px;
		border-radius: 999px;
		border: 0;
		background: var(--lapis);
		color: #fff;
		font: 600 15px/1 var(--sans);
		cursor: pointer;
	}
	.op-reel-btn:active {
		transform: scale(0.96);
	}
	.op-reel-btn:focus-visible,
	.op-next:focus-visible,
	.op-pin:focus-visible,
	.op-skip:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 3px;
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
	.op-next {
		min-height: 48px;
		padding: 0 24px;
		font-size: 16px;
		border: 0;
		cursor: pointer;
		box-shadow: 0 12px 30px -12px rgba(10, 30, 80, 0.6);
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
		left: clamp(16px, 3vw, 32px);
		bottom: clamp(16px, 3vw, 32px);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		max-width: calc(100% - 140px);
		opacity: 0;
		transition: opacity 0.8s var(--ease-soft);
	}
	.opener:not([data-phase='loading']) .op-clues {
		opacity: 1;
	}
	.op-clues-label {
		font: italic 15px/1 var(--hand);
		color: #fff;
		text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
		margin-right: 4px;
	}
	.op-pin {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		padding: 0 16px;
		border-radius: 999px;
		font: 500 15px/1 var(--sans);
		color: var(--ink);
		text-decoration: none;
		white-space: nowrap;
		cursor: pointer;
	}
	.op-pin:hover {
		text-decoration: none;
		box-shadow: 0 10px 26px -12px rgba(31, 79, 184, 0.55);
	}
	.op-skip {
		position: absolute;
		right: clamp(16px, 3vw, 32px);
		bottom: clamp(16px, 3vw, 32px);
		min-height: 40px;
		padding: 0 18px;
		border-radius: 999px;
		font: 500 15px/1 var(--sans);
		color: var(--ink);
		cursor: pointer;
		z-index: 3;
	}
	.op-fig {
		position: absolute;
		left: clamp(16px, 3vw, 32px);
		top: clamp(16px, 3vw, 28px);
		margin: 0;
		font: italic 15px/1.2 var(--hand);
		color: #fff;
		text-shadow: 0 1px 8px rgba(0, 0, 0, 0.45);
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
		font: 400 italic 22px/1.2 var(--hand);
		color: #6b5236;
	}
	.op-load-text span {
		font: 500 14px/1 var(--sans);
		font-style: normal;
		color: #8a8278;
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

	@media (pointer: coarse) {
		.op-pin,
		.op-skip {
			min-height: 44px;
		}
	}
	@media (max-width: 600px) {
		.op-fig,
		.op-clues-label {
			display: none;
		}
		.op-skip {
			top: 14px;
			bottom: auto;
			right: 14px;
		}
		.op-clues {
			left: 14px;
			right: 14px;
			bottom: 16px;
			max-width: none;
			display: grid;
			grid-template-columns: 1fr 1fr;
		}
		.op-pin {
			justify-content: center;
			font-size: 14px;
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
</style>
