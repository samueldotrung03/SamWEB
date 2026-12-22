<script>
	// Inlines one of the sepia studies so its lines can move.
	// The heavier strokes (the compass circles and the square) are drawn in like ink,
	// then widen and close a little as the sketch moves through the screen.
	let { svg, class: cls = '', delay = 0, amt = 0.04 } = $props();

	function prepare(src) {
		let major = 0;
		let i = 0;
		return src
			.replace(/<svg /, '<svg focusable="false" ')
			// The sepia lines take their color from the page, so night can lift them (Apple HIG: dark lines vanish on dark).
			.replace(/stroke="#8B6B4A"/gi, 'stroke="currentColor"')
			.replace(/<path ([^>]*?)\/>/g, (whole, attrs) => {
				const w = parseFloat((attrs.match(/stroke-width="([\d.]+)"/) || [])[1] || '0');
				i++;
				if (w >= 1.1) {
					const side = major++ % 2 ? 'b' : 'a';
					return `<path class="major ${side}" pathLength="1" style="--i:${i}" ${attrs}/>`;
				}
				return whole;
			});
	}
	const html = $derived(prepare(svg));
</script>

<div class="sketch {cls}" data-reveal="sketch" data-breathe aria-hidden="true" style="--d: {delay}ms; --amt: {amt}">
	{@html html}
</div>
