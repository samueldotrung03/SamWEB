<script>
	// Night only: light that runs along the painted swirls and the Campanile, behind his photo. What glows is the
	// painting's own brushwork in its sun-yellow (portrait-glow.webp), shown through a soft moving band along each
	// traced path, with a thin bright line at its heart. With Reduce Motion on, the paths rest as a still, faint glow.
	import { glowSky, glowTower } from '$lib/glow.js';
	import glowImg from '$lib/assets/portrait-glow.webp';
	const paths = [...glowSky.map((d, i) => ({ d, delay: i * 2.1, dur: 11 + (i % 3), len: 34 })), { d: glowTower, delay: 1, dur: 12, len: 28 }];
	// One portrait per page, so fixed ids are safe (and match between the prerendered page and the browser).
	const uid = 'pg';
	// The moving light redraws a blurred mask every frame, so it rests while the portrait is off screen.
	let svg = $state();
	let away = $state(false);
	$effect(() => {
		if (!svg || !('IntersectionObserver' in window)) return;
		const io = new IntersectionObserver(([e]) => (away = !e.isIntersecting));
		io.observe(svg);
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

<style>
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
	@media (prefers-reduced-motion: reduce) {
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
