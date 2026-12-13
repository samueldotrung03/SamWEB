<script>
	// How Nemo's agents connect, drawn as a vector diagram from the team repo's
	// README topology (hub and spokes, shared board, supervisors, checks).
	// Two layouts: a wide one, and a tall one for phones so the words stay readable.
	const depts = [
		['Market', 'Intel'],
		['Engineering', '& Design'],
		['Launch &', 'Logistics'],
		['Fleet Ops', ''],
		['Treasury (CFO)', 'Fable 5.2'],
		['Business', 'Development'],
		['Exploration', '& Research']
	];
	const flow = ['Batch of actions', 'Nenya online check', 'Safety code', 'Live game'];
	const flowSub = ['from the agents', 'team rules', 'reserve and caps', 'Space Race'];

	// Wide layout: 880 x 520
	const W = 880;
	const dw = 114, dg = 8, dx0 = (W - (7 * dw + 6 * dg)) / 2;
	const fw = 176, fg = 40, fx0 = (W - (4 * fw + 3 * fg)) / 2;

	// Phone layout: 360 x 900
	const P = 360;
	const pw = 156, pg = 12, px0 = (P - (2 * pw + pg)) / 2;
	const pdy = (k) => 150 + Math.floor(k / 2) * 66;
	const pdx = (k) => (k === 6 ? (P - pw) / 2 : px0 + (k % 2) * (pw + pg));
</script>

<figure class="swarm-fig">
	<div class="frame">
		<!-- Wide -->
		<svg class="wide" viewBox="0 0 {W} 520" role="img" aria-labelledby="swarm-title-w">
			<title id="swarm-title-w">Diagram of Nemo’s agent swarm. The CEO agent sits at the top and sends budgets and decisions to seven department agents, which send it proposals. All of them share one board of memos, lessons and decisions. Supervisor agents start for each orbit and flight and report back. Every batch of actions passes the Nenya online check and then the safety code before it reaches the live game.</title>
			<defs>
				<marker id="ah-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
					<path d="M0 0L10 5L0 10z" class="ah" />
				</marker>
			</defs>
			<g class="construct">
				<line x1="40" y1="94" x2={W - 40} y2="94" />
				<circle cx={W / 2} cy="66" r="58" />
			</g>
			<!-- CEO -->
			<rect class="hub" x={W / 2 - 150} y="34" width="300" height="64" rx="16" />
			<text class="t-hub" x={W / 2} y="62" text-anchor="middle">CEO agent</text>
			<text class="t-hub-s" x={W / 2} y="83" text-anchor="middle">Frontier model · budgets and decisions</text>
			<!-- arrows between CEO and departments -->
			<line class="arr" x1={W / 2 - 60} y1="166" x2={W / 2 - 60} y2="104" marker-end="url(#ah-w)" />
			<line class="arr" x1={W / 2 + 60} y1="104" x2={W / 2 + 60} y2="166" marker-end="url(#ah-w)" />
			<text class="t-note" x={W / 2 - 70} y="140" text-anchor="end">proposals</text>
			<text class="t-note" x={W / 2 + 70} y="140">budgets</text>
			<!-- departments -->
			{#each depts as [a, b], k}
				{@const x = dx0 + k * (dw + dg)}
				<rect class="node" class:cfo={k === 4} x={x} y="172" width={dw} height="62" rx="12" />
				<text class="t-node" x={x + dw / 2} y={b ? 199 : 208} text-anchor="middle">{a}</text>
				{#if b}<text class="t-node-s" class:cfo-t={k === 4} x={x + dw / 2} y="218" text-anchor="middle">{b}</text>{/if}
				<line class="tie" x1={x + dw / 2} y1="234" x2={x + dw / 2} y2="262" />
			{/each}
			<text class="t-cap" x={dx0} y="160">Seven department agents</text>
			<!-- shared board -->
			<rect class="board" x={dx0} y="262" width={7 * dw + 6 * dg} height="40" rx="10" />
			<text class="t-board" x={W / 2} y="287" text-anchor="middle">Shared board: memos, lessons and every past decision</text>
			<!-- supervisors -->
			<line class="arr" x1={W / 2} y1="350" x2={W / 2} y2="308" marker-end="url(#ah-w)" />
			<text class="t-note" x={W / 2 + 10} y="334">reports</text>
			{#each [0, 1, 2, 3, 4] as s}
				<circle class="sup" class:fading={s === 4} cx={W / 2 - 96 + s * 48} cy="372" r="14" />
			{/each}
			<text class="t-node-s" x={W / 2} y="408" text-anchor="middle">Orbit and flight supervisors start and retire with each job</text>
			<!-- check flow -->
			{#each flow as f, k}
				{@const x = fx0 + k * (fw + fg)}
				<rect class="node" class:gate={k === 1 || k === 2} class:game={k === 3} x={x} y="442" width={fw} height="56" rx="12" />
				<text class="t-node" x={x + fw / 2} y="466" text-anchor="middle">{f}</text>
				<text class="t-node-s" x={x + fw / 2} y="485" text-anchor="middle">{flowSub[k]}</text>
				{#if k < 3}<line class="arr" x1={x + fw + 4} y1="470" x2={x + fw + fg - 4} y2="470" marker-end="url(#ah-w)" />{/if}
			{/each}
		</svg>

		<!-- Phone -->
		<svg class="tall" viewBox="0 0 {P} 900" role="img" aria-labelledby="swarm-title-p">
			<title id="swarm-title-p">Diagram of Nemo’s agent swarm. The CEO agent sits at the top and sends budgets and decisions to seven department agents, which send it proposals. All of them share one board of memos, lessons and decisions. Supervisor agents start for each orbit and flight and report back. Every batch of actions passes the Nenya online check and then the safety code before it reaches the live game.</title>
			<defs>
				<marker id="ah-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
					<path d="M0 0L10 5L0 10z" class="ah" />
				</marker>
			</defs>
			<rect class="hub" x="30" y="16" width="300" height="64" rx="16" />
			<text class="t-hub" x={P / 2} y="44" text-anchor="middle">CEO agent</text>
			<text class="t-hub-s" x={P / 2} y="65" text-anchor="middle">Frontier model · budgets and decisions</text>
			<line class="arr" x1="130" y1="140" x2="130" y2="86" marker-end="url(#ah-p)" />
			<line class="arr" x1="230" y1="86" x2="230" y2="140" marker-end="url(#ah-p)" />
			<text class="t-note" x="122" y="118" text-anchor="end">proposals</text>
			<text class="t-note" x="238" y="118">budgets</text>
			{#each depts as [a, b], k}
				{@const x = pdx(k)}
				{@const y = pdy(k)}
				<rect class="node" class:cfo={k === 4} x={x} y={y} width={pw} height="56" rx="12" />
				<text class="t-node" x={x + pw / 2} y={b ? y + 24 : y + 33} text-anchor="middle">{a}</text>
				{#if b}<text class="t-node-s" class:cfo-t={k === 4} x={x + pw / 2} y={y + 43} text-anchor="middle">{b}</text>{/if}
			{/each}
			<rect class="board" x={px0} y="424" width={2 * pw + pg} height="56" rx="10" />
			<text class="t-board" x={P / 2} y="448" text-anchor="middle">Shared board: memos, lessons</text>
			<text class="t-board" x={P / 2} y="467" text-anchor="middle">and every past decision</text>
			<line class="arr" x1={P / 2} y1="526" x2={P / 2} y2="486" marker-end="url(#ah-p)" />
			<text class="t-note" x={P / 2 + 10} y="510">reports</text>
			{#each [0, 1, 2, 3, 4] as s}
				<circle class="sup" class:fading={s === 4} cx={P / 2 - 88 + s * 44} cy="546" r="13" />
			{/each}
			<text class="t-node-s" x={P / 2} y="582" text-anchor="middle">Orbit and flight supervisors start</text>
			<text class="t-node-s" x={P / 2} y="600" text-anchor="middle">and retire with each job</text>
			{#each flow as f, k}
				{@const y = 624 + k * 70}
				<rect class="node" class:gate={k === 1 || k === 2} class:game={k === 3} x="60" y={y} width="240" height="50" rx="12" />
				<text class="t-node" x={P / 2} y={y + 22} text-anchor="middle">{f}</text>
				<text class="t-node-s" x={P / 2} y={y + 40} text-anchor="middle">{flowSub[k]}</text>
				{#if k < 3}<line class="arr" x1={P / 2} y1={y + 52} x2={P / 2} y2={y + 68} marker-end="url(#ah-p)" />{/if}
			{/each}
		</svg>
	</div>
	<figcaption>A diagram, not a screenshot: how Nemo’s agents connect, drawn from the team’s repo</figcaption>
</figure>

<style>
	.swarm-fig {
		margin: 0;
		display: grid;
		gap: 10px;
	}
	.frame {
		border: 1px solid var(--border);
		border-radius: 16px;
		background: var(--surface);
		padding: clamp(12px, 2.5vw, 24px);
	}
	svg {
		width: 100%;
		height: auto;
		display: block;
		font-family: var(--sans);
	}
	.tall {
		display: none;
	}
	@media (max-width: 560px) {
		.wide {
			display: none;
		}
		.tall {
			display: block;
		}
	}
	.construct line,
	.construct circle {
		fill: none;
		stroke: var(--sepia-soft);
		stroke-width: 0.75;
		stroke-dasharray: 2 5;
	}
	.hub {
		fill: var(--lapis);
	}
	.t-hub {
		fill: var(--on-lapis);
		font-size: 18px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.t-hub-s {
		fill: var(--on-lapis);
		opacity: 0.86;
		font-size: 13px;
	}
	.node {
		fill: var(--canvas);
		stroke: var(--border);
		stroke-width: 1.2;
	}
	.node.cfo {
		stroke: var(--lapis);
	}
	.node.gate {
		fill: var(--lapis-tint);
		stroke: var(--lapis-wash);
	}
	.node.game {
		fill: none;
		stroke: var(--sepia);
		stroke-dasharray: 4 4;
	}
	.t-node {
		fill: var(--ink);
		font-size: 14px;
		font-weight: 600;
	}
	.t-node-s {
		fill: var(--ink-muted);
		font-size: 12.5px;
	}
	.cfo-t {
		fill: var(--lapis);
		font-weight: 500;
	}
	.t-note,
	.t-cap {
		fill: var(--sepia);
		font-family: var(--hand);
		font-style: italic;
		font-size: 15px;
	}
	.board {
		fill: var(--lapis-tint);
		stroke: var(--lapis-wash);
	}
	.t-board {
		fill: var(--lapis-deep);
		font-size: 14px;
		font-weight: 500;
	}
	.arr {
		stroke: var(--lapis);
		stroke-width: 1.5;
	}
	.ah {
		fill: var(--lapis);
	}
	.tie {
		stroke: var(--lapis-wash);
		stroke-width: 1.5;
	}
	.sup {
		fill: var(--surface);
		stroke: var(--sepia);
		stroke-width: 1.2;
	}
	.sup.fading {
		stroke-dasharray: 3 3;
		opacity: 0.6;
	}
	figcaption {
		font-size: 14px;
		color: var(--ink-muted);
	}
</style>
