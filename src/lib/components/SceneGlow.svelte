<script>
	// Night only: light that runs along the painted swirls and the Campanile, behind his photo. What glows is the
	// painting's own brushwork in its sun-yellow (portrait-glow.webp), shown through a soft moving band along each
	// traced path, with a thin bright line at its heart. With Reduce Motion on, the paths rest as a still, faint glow.
	import { glowSky, glowTower } from '$lib/glow.js';
	import glowImg from '$lib/assets/portrait-glow.webp';
	// Phones and tablets show the same light from two ready-made pictures (scripts/glow/bake.mjs): a soft band
	// slides over them while the picture inside slides back, so the graphics chip does all of it. The drawn
	// version below blurs a large mask again on every frame, which a phone can't do smoothly.
	import skyLite from '$lib/assets/phone/glow-sky.webp';
	import towerLite from '$lib/assets/phone/glow-tower.webp';
	const paths = [...glowSky.map((d, i) => ({ d, delay: i * 2.1, dur: 11 + (i % 3), len: 34 })), { d: glowTower, delay: 1, dur: 12, len: 28 }];
	// One portrait per page, so fixed ids are safe (and match between the prerendered page and the browser).
	const uid = 'pg';
	// The moving light redraws a blurred mask every frame, so it rests while the portrait is off screen.
	let svg = $state();
	let lite = $state();
	let away = $state(false);
	$effect(() => {
		if (!svg || !lite || !('IntersectionObserver' in window)) return;
		// Only one of the two is on screen (the other is display: none), so follow whichever is seen.
		const seen = new Map();
		const io = new IntersectionObserver((es) => {
			es.forEach((e) => seen.set(e.target, e.isIntersecting));
			away = ![...seen.values()].some(Boolean);
		});
		io.observe(svg);
		io.observe(lite);
		return () => io.disconnect();
	});
</script>

<svg bind:this={svg} class="glow" class:paused={away} viewBox="0 0 820 1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
	<defs>
		<filter id="gb-{uid}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9" /></filter>
		<filter id="gc-{uid}" x="-20%" y="-20%" width="140%" height="140%">
			<feGaussianBlur stdDeviation="2.5" result="b" />
			<feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
		</filter>
		<mask id="gm-{uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="820" height="1024">
			<g filter="url(#gb-{uid})">
				{#each paths as p}
					<path class="run band" d={p.d} pathLength="100" style="--d: {p.delay}s; --t: {p.dur}s; --len: {p.len}" />
				{/each}
			</g>
		</mask>
	</defs>
	<image href={glowImg} width="820" height="1024" mask="url(#gm-{uid})" />
	<g filter="url(#gc-{uid})">
		{#each paths as p}
			<path class="run core" d={p.d} pathLength="100" style="--d: {p.delay}s; --t: {p.dur}s; --len: {p.len}" />
		{/each}
	</g>
</svg>
<div bind:this={lite} class="lite" class:paused={away} aria-hidden="true">
	<div class="beam from-right"><img src={skyLite} alt="" loading="lazy" decoding="async" /></div>
	<div class="beam from-below"><img src={towerLite} alt="" loading="lazy" decoding="async" /></div>
</div>

<style>
	.lite {
		display: none;
		position: absolute;
		inset: 0;
		overflow: hidden;
		border-radius: inherit;
		pointer-events: none;
	}
	.beam {
		position: absolute;
		inset: 0;
		overflow: hidden;
		animation: 13s linear infinite;
		will-change: transform;
	}
	.beam img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		animation: 13s linear infinite;
		will-change: transform;
	}
	/* The sky's light runs from right to left, the tower's from the ground up, as the drawn paths do. */
	.beam.from-right {
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent);
		mask-image: linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent);
		animation-name: lite-left;
	}
	.beam.from-right img {
		animation-name: lite-right;
	}
	.beam.from-below {
		-webkit-mask-image: linear-gradient(transparent, #000 40%, #000 60%, transparent);
		mask-image: linear-gradient(transparent, #000 40%, #000 60%, transparent);
		animation-name: lite-up;
		animation-delay: -5s;
	}
	.beam.from-below img {
		animation-name: lite-down;
		animation-delay: -5s;
	}
	@keyframes lite-left {
		from { transform: translateX(100%); }
		to { transform: translateX(-100%); }
	}
	@keyframes lite-right {
		from { transform: translateX(-100%); }
		to { transform: translateX(100%); }
	}
	@keyframes lite-up {
		from { transform: translateY(100%); }
		to { transform: translateY(-100%); }
	}
	@keyframes lite-down {
		from { transform: translateY(-100%); }
		to { transform: translateY(100%); }
	}
	.lite.paused .beam,
	.lite.paused .beam img {
		animation-play-state: paused;
	}
	.glow {
		display: none;
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border-radius: inherit;
		pointer-events: none;
	}
	.run {
		fill: none;
		stroke-linecap: round;
		/* one long dash, then a gap longer than the path, so a single light travels end to end */
		stroke-dasharray: var(--len) 200;
		stroke-dashoffset: var(--len);
		opacity: 0;
		animation: run var(--t) linear var(--d) infinite;
	}
	.band {
		stroke: #fff;
		stroke-width: 42;
	}
	.core {
		stroke: #f2d46a;
		stroke-width: 1.6;
		--peak: 0.5;
	}
	.paused .run {
		animation-play-state: paused;
	}
	@keyframes run {
		0% {
			stroke-dashoffset: var(--len);
			opacity: 0;
		}
		10% {
			opacity: var(--peak, 1);
		}
		85% {
			opacity: var(--peak, 1);
		}
		100% {
			stroke-dashoffset: -100;
			opacity: 0;
		}
	}
	@media (prefers-color-scheme: dark) {
		.glow {
			display: block;
		}
	}
	@media (prefers-color-scheme: dark) and (max-width: 700px), (prefers-color-scheme: dark) and (pointer: coarse) {
		.glow {
			display: none;
		}
		.lite {
			display: block;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.beam,
		.beam img {
			animation: none !important;
			-webkit-mask-image: none !important;
			mask-image: none !important;
		}
		.lite {
			opacity: 0.4;
		}
		.run {
			animation: none;
			stroke-dasharray: none;
			stroke-dashoffset: 0;
		}
		.band {
			opacity: 0.4;
		}
		.core {
			opacity: 0;
		}
	}
</style>
