<script>
	import { base } from '$app/paths';
	import { design, sections } from '$lib/content.js';
	import { shots } from '$lib/shots.js';

	const planDay = shots.atelierPlan;
	const planNight = shots.atelierPlanNight;
	const app = `${base}/bearplans-atelier/index.html`;
</script>

<section class="design" id="design" aria-labelledby="design-title">
	<div class="wrap">
		<header class="head" data-reveal>
			<p class="fig">{sections.design.fig}</p>
			<h2 class="h2" id="design-title">{sections.design.title}</h2>
			<p class="lede">
				{design.lede}
				{design.hig.before}<a class="hig" href={design.hig.href} target="_blank" rel="noopener">{design.hig.word}<span class="sr-only"> (opens in a new tab)</span></a>{design.hig.after}
			</p>
		</header>

		<div class="grid">
			<!-- The Day and Night switch sits on top and works with no script: two radio buttons,
			     and the window follows the checked one. lib/atelier.js loads the live prototype. -->
			<figure class="main" data-reveal="scale">
				<div class="look" role="radiogroup" aria-label={design.main.lookLabel}>
					<input class="sr-only" type="radio" name="atelier-look" id="look-day" checked />
					<input class="sr-only" type="radio" name="atelier-look" id="look-night" />
				</div>
				<div class="top">
					<div class="seg glass" role="presentation">
						<label for="look-day">{design.main.day}</label>
						<label for="look-night">{design.main.night}</label>
						<span class="lens" aria-hidden="true"></span>
					</div>
					<a class="open" href={app} target="_blank" rel="noopener" data-atelier-open>
						<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" /></svg>
						{design.main.open}
					</a>
				</div>
				<div class="win" data-atelier data-src={app}>
					<div class="win-bar" aria-hidden="true">
						<span class="dot"></span><span class="dot"></span><span class="dot"></span>
						<span class="win-title">{design.main.bar}</span>
					</div>
					<div class="win-body">
						<img class="day" src={planDay.src} alt={design.main.dayAlt} width={planDay.w} height={planDay.h} loading="lazy" />
						<img class="night" src={planNight.src} alt={design.main.nightAlt} width={planNight.w} height={planNight.h} loading="lazy" />
					</div>
				</div>
				<figcaption>
					<span class="fig">{design.main.caption}</span>
					<span class="hint">{design.main.hint}</span>
				</figcaption>
			</figure>
		</div>

		<!-- "Open it larger": the same prototype in a centered window over the page (lib/atelier.js).
		     Escape, the X button or a click outside closes it. Without script the link opens a new tab. -->
		<dialog class="app-dialog" data-atelier-dialog aria-label={design.main.dialog}>
			<div class="dlg">
				<div class="dlg-bar">
					<span class="dot" aria-hidden="true"></span><span class="dot" aria-hidden="true"></span><span class="dot" aria-hidden="true"></span>
					<span class="dlg-title">{design.main.bar}</span>
					<button class="dlg-close" type="button" data-atelier-close aria-label={design.main.close}>
						<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3l8 8M11 3l-8 8" /></svg>
					</button>
				</div>
				<div class="dlg-body" data-atelier-dialog-body></div>
			</div>
		</dialog>

		<a class="more" data-reveal href="{base}/projects/bearplans/">{design.link} <span aria-hidden="true">→</span></a>
	</div>
</section>

<style>
	.design {
		padding: 112px 0;
	}
	/* The heading and the prototype sit in the middle of the page. */
	.head {
		display: grid;
		justify-items: center;
		gap: 12px;
		max-width: 760px;
		margin: 0 auto 40px;
		text-align: center;
	}
	.lede {
		color: var(--ink-muted);
		font-size: 1.125rem;
		max-width: 640px;
	}
	/* HIG links to Apple's guidelines: lapis, underlined, so it reads as a link. */
	.hig {
		color: var(--lapis);
		text-decoration: underline;
		text-underline-offset: 3px;
		font-weight: 500;
	}
	.hig:hover {
		text-decoration-thickness: 2px;
	}
	.grid {
		display: grid;
		justify-items: center;
	}
	figure {
		margin: 0;
	}
	.shot {
		border-radius: 16px;
		overflow: hidden;
		border: 1px solid var(--border);
		background: var(--surface);
		box-shadow: 0 30px 70px -40px rgba(61, 45, 28, 0.45);
	}
	.shot img {
		width: 100%;
		height: auto;
	}
	figcaption {
		margin-top: 12px;
		font-size: 1rem;
	}
	.main {
		width: 100%;
		max-width: 880px;
		display: grid;
		gap: 14px;
	}
	.main figcaption {
		margin-top: 0;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 4px 16px;
	}
	.hint {
		font-family: var(--hand);
		font-style: italic;
		color: var(--sepia);
		font-size: 1rem;
	}
	.win:not(.is-live) ~ figcaption .hint {
		visibility: hidden;
	}
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		flex-wrap: wrap;
	}
	.open {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 44px;
		font-size: 0.9375rem;
		font-weight: 500;
	}

	.open svg {
		flex: none;
	}

	/* The larger window: about 70% of the screen, centered, over a soft dimmed page. */
	.app-dialog {
		width: min(70vw, 1280px);
		height: min(70vh, 860px);
		min-width: min(640px, 94vw);
		min-height: min(440px, 88vh);
		max-width: none;
		max-height: none;
		margin: auto;
		padding: 0;
		border: 0;
		border-radius: 16px;
		background: transparent;
		overflow: visible;
		color: var(--ink);
	}
	.app-dialog::backdrop {
		background: rgba(29, 27, 24, 0.34);
		-webkit-backdrop-filter: blur(8px) saturate(1.1);
		backdrop-filter: blur(8px) saturate(1.1);
	}
	.dlg {
		display: grid;
		grid-template-rows: auto 1fr;
		width: 100%;
		height: 100%;
		border-radius: 16px;
		overflow: hidden;
		border: 1px solid var(--border);
		background: var(--surface);
		box-shadow: 0 40px 120px -40px rgba(29, 27, 24, 0.6);
	}
	.dlg-bar {
		display: flex;
		align-items: center;
		gap: 6px;
		height: 56px;
		padding: 0 6px 0 16px;
		border-bottom: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.85);
	}
	.dlg-title {
		flex: 1;
		text-align: center;
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--ink-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.dlg-close {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 1px solid transparent;
		border-radius: var(--r-control);
		background: transparent;
		color: var(--ink);
		cursor: pointer;
		transition: background-color var(--dur-control) var(--ease-soft);
	}
	.dlg-close:hover {
		background: rgba(29, 27, 24, 0.06);
	}
	.dlg-close:focus-visible {
		outline: 2px solid var(--lapis);
		outline-offset: 2px;
	}
	.dlg-body {
		position: relative;
		min-height: 0;
	}
	.dlg-body :global(iframe) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
		background: var(--surface);
	}
	/* Opening and closing: a gentle rise and fade (only the fade with Reduce Motion). */
	.app-dialog[open] {
		animation: dlg-in 0.34s var(--ease-out);
	}
	.app-dialog[open]::backdrop {
		animation: dlg-fade 0.34s var(--ease-soft);
	}
	.app-dialog:global(.is-closing) {
		animation: dlg-out 0.22s var(--ease-soft) forwards;
	}
	.app-dialog:global(.is-closing)::backdrop {
		animation: dlg-fade 0.22s var(--ease-soft) reverse forwards;
	}
	@keyframes dlg-in {
		from {
			opacity: 0;
			transform: translateY(14px) scale(0.97);
		}
	}
	@keyframes dlg-out {
		to {
			opacity: 0;
			transform: translateY(8px) scale(0.98);
		}
	}
	@keyframes dlg-fade {
		from {
			opacity: 0;
		}
	}
	@media (max-width: 760px) {
		/* Phones: nearly full screen, so the app stays usable. */
		.app-dialog {
			width: calc(100vw - 16px - env(safe-area-inset-left) - env(safe-area-inset-right));
			height: calc(100dvh - 24px - env(safe-area-inset-top) - env(safe-area-inset-bottom));
			min-width: 0;
			min-height: 0;
		}
		.dlg,
		.app-dialog {
			border-radius: 14px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.app-dialog[open],
		.app-dialog:global(.is-closing) {
			animation-name: dlg-fade;
		}
		.app-dialog:global(.is-closing) {
			animation-direction: reverse;
		}
	}
	:global(html.atelier-open) {
		overflow: hidden;
	}

	/* The small window: a plain title bar over the app. */
	.win {
		border-radius: 14px;
		overflow: hidden;
		border: 1px solid var(--border);
		background: var(--surface);
		box-shadow: 0 30px 70px -40px rgba(61, 45, 28, 0.45);
	}
	.win-bar {
		display: flex;
		align-items: center;
		gap: 6px;
		height: 30px;
		padding: 0 12px;
		border-bottom: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.7);
	}
	.dot {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: rgba(139, 107, 74, 0.28);
	}
	.win-title {
		flex: 1;
		text-align: center;
		margin-right: 39px;
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--ink-muted);
	}
	.win-body {
		position: relative;
		display: grid;
		aspect-ratio: 960 / 600;
		overflow: hidden;
	}
	.win-body img {
		grid-area: 1 / 1;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top left;
		transition: opacity var(--dur-screen) var(--ease-out);
	}
	.win-body .night {
		opacity: 0;
	}
	.main:has(#look-night:checked) .win .night {
		opacity: 1;
	}
	.main:has(#look-night:checked) .win .day {
		opacity: 0;
	}
	.win-body :global(.win-app) {
		position: absolute;
		top: 0;
		left: 0;
		border: 0;
		transform-origin: 0 0;
		opacity: 0;
		transition: opacity 0.5s var(--ease-out);
	}
	.win:global(.is-live) .win-body :global(.win-app) {
		opacity: 1;
	}

	.seg {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1fr;
		padding: 4px;
		border-radius: var(--r-control);
	}
	.seg label {
		position: relative;
		z-index: 1;
		display: grid;
		place-items: center;
		min-width: 88px;
		min-height: 44px;
		padding: 0 16px;
		font-size: 0.9375rem;
		font-weight: 500;
		color: var(--ink-muted);
		cursor: pointer;
		border-radius: var(--r-control);
		transition: color var(--dur-control) var(--ease-soft);
	}
	/* The lens slides to the chosen side. */
	.lens {
		position: absolute;
		top: 4px;
		bottom: 4px;
		left: 4px;
		width: calc(50% - 4px);
		border-radius: var(--r-control);
		background: linear-gradient(rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.82));
		border: 1px solid rgba(255, 255, 255, 0.95);
		box-shadow: 0 1px 2px rgba(29, 27, 24, 0.08), 0 6px 16px -8px rgba(61, 45, 28, 0.35);
		transition: transform var(--dur-screen) var(--ease-out);
	}
	.main:has(#look-day:checked) .top .seg label[for='look-day'],
	.main:has(#look-night:checked) .top .seg label[for='look-night'] {
		color: var(--ink);
	}
	.main:has(#look-night:checked) .top .seg .lens {
		transform: translateX(100%);
	}
	.main:has(#look-day:focus-visible) .top .seg label[for='look-day'],
	.main:has(#look-night:focus-visible) .top .seg label[for='look-night'] {
		outline: 2px solid var(--lapis);
		outline-offset: 3px;
	}

	.more {
		display: flex;
		justify-content: center;
		width: fit-content;
		align-items: center;
		gap: 6px;
		min-height: 44px;
		margin: 24px auto 0;
		font-weight: 500;
	}

	@media (max-width: 860px) {
		.design {
			padding: 80px 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.lens,
		.win-body img {
			transition: none;
		}
	}
	@media (prefers-color-scheme: dark) {
		/* The open prototype sits above the page, so it takes the brighter elevated color. */
		.app-dialog::backdrop {
			background: rgba(5, 7, 12, 0.55);
		}
		.dlg {
			background: var(--elevated);
			border-color: rgba(255, 255, 255, 0.1);
			box-shadow: 0 40px 120px -40px rgba(0, 0, 0, 0.8);
		}
		.dlg-bar {
			background: rgba(36, 42, 53, 0.94);
		}
		.dlg-close:hover {
			background: rgba(255, 255, 255, 0.08);
		}
		.win-bar {
			background: rgba(30, 34, 44, 0.8);
		}
		.dot {
			background: rgba(201, 167, 127, 0.35);
		}
		.lens {
			background: linear-gradient(rgba(70, 78, 96, 0.95), rgba(52, 58, 72, 0.9));
			border-color: rgba(255, 255, 255, 0.14);
			box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 6px 16px -8px rgba(0, 0, 0, 0.6);
		}
	}
</style>
