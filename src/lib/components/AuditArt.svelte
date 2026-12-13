<script>
	// Resume Evidence Audit as a vector concept: the report's layout from the skill's
	// template (references/report-template.md), with rows taken from the worked examples
	// in its scoring rules (references/scoring.md). No invented results.
	const rows = [
		['SQL analysis', 'Skills list: SQL', '1'],
		['SQL analysis', 'A bullet with real SQL work', '2'],
		['Current enrollment', 'Expected degree, labeled', '2']
	];
	const areas = [
		['KW', 'Keywords'],
		['PS', 'Parsing'],
		['JM', 'Job match'],
		['SP', 'Storytelling'],
		['BQ', 'Bullets'],
		['PR', 'Projects'],
		['SK', 'Skills'],
		['ED', 'Education'],
		['RS', 'Recruiter scan']
	];
</script>

<svg class="audit-art" viewBox="0 0 640 360" role="img" aria-label="Concept of the Resume Evidence Audit report: a table that matches what the job asks for to what the resume shows, scored 0, 1 or 2, beside the nine scored areas from keywords to recruiter scan">
	<g class="construct" aria-hidden="true">
		<line x1="24" y1="300" x2="616" y2="300" />
		<circle cx="520" cy="180" r="128" />
	</g>
	<!-- the report sheet -->
	<rect class="sheet" x="36" y="26" width="392" height="308" rx="12" />
	<text class="t-title" x="60" y="62">Evidence report</text>
	<text class="t-sub" x="60" y="82">One resume · one role · one job description</text>
	<text class="t-tag" x="404" y="56" text-anchor="end">Concept</text>
	<text class="t-head" x="60" y="118">JOB ASKS FOR</text>
	<text class="t-head" x="196" y="118">RESUME SHOWS</text>
	<text class="t-head" x="404" y="118" text-anchor="end">SCORE</text>
	{#each rows as [ask, shows, score], k}
		{@const y = 132 + k * 44}
		<line class="rule" x1="60" y1={y} x2="404" y2={y} />
		<text class="t-cell b" x="60" y={y + 27}>{ask}</text>
		<text class="t-cell" x="196" y={y + 27}>{shows}</text>
		<rect class="chip s{score}" x="376" y={y + 10} width="28" height="24" rx="12" />
		<text class="t-chip s{score}" x="390" y={y + 27} text-anchor="middle">{score}</text>
	{/each}
	<line class="rule" x1="60" y1="264" x2="404" y2="264" />
	<text class="t-legend" x="60" y="292">0 absent · 1 present but weak · 2 clear and supported · NA · U</text>
	<text class="t-legend" x="60" y="312">A missing fact is asked about, never guessed</text>
	<!-- the nine scored areas -->
	<text class="t-note" x="452" y="40">nine scored areas</text>
	{#each areas as [code, name], k}
		{@const y = 52 + k * 31}
		<rect class="area" x="452" y={y} width="156" height="25" rx="12.5" />
		<text class="t-code" x="468" y={y + 17}>{code}</text>
		<text class="t-area" x="496" y={y + 17}>{name}</text>
	{/each}
</svg>

<style>
	.audit-art {
		width: 100%;
		height: 100%;
		font-family: var(--sans);
	}
	.construct line,
	.construct circle {
		fill: none;
		stroke: var(--sepia-soft);
		stroke-width: 0.8;
		stroke-dasharray: 2 6;
	}
	.sheet {
		fill: var(--surface);
		stroke: var(--border);
		stroke-width: 1.2;
	}
	.t-title {
		fill: var(--ink);
		font-size: 21px;
		font-weight: 600;
		letter-spacing: -0.02em;
	}
	.t-sub {
		fill: var(--ink-muted);
		font-size: 12px;
	}
	.t-tag {
		fill: var(--sepia);
		font-family: var(--hand);
		font-style: italic;
		font-size: 15px;
	}
	.t-head {
		fill: var(--ink-muted);
		font-size: 9.5px;
		font-weight: 600;
		letter-spacing: 0.08em;
	}
	.rule {
		stroke: var(--border);
		stroke-width: 1;
	}
	.t-cell {
		fill: var(--ink);
		font-size: 12.5px;
	}
	.t-cell.b {
		font-weight: 600;
	}
	.chip.s2 {
		fill: var(--lapis);
	}
	.chip.s1 {
		fill: var(--lapis-tint);
		stroke: var(--lapis-wash);
	}
	.t-chip {
		font-size: 13px;
		font-weight: 600;
	}
	.t-chip.s2 {
		fill: var(--on-lapis);
	}
	.t-chip.s1 {
		fill: var(--lapis);
	}
	.t-legend {
		fill: var(--ink-muted);
		font-size: 11px;
	}
	.t-note {
		fill: var(--sepia);
		font-family: var(--hand);
		font-style: italic;
		font-size: 15px;
	}
	.area {
		fill: var(--canvas);
		stroke: var(--border);
	}
	.t-code {
		fill: var(--lapis);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.04em;
	}
	.t-area {
		fill: var(--ink);
		font-size: 12px;
	}
</style>
