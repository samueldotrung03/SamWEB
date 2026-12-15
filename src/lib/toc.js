// My story's side list follows the reader: the part on screen is underlined in lapis.
// Wide screens only (the side list is a sticky column there); phones keep the chip row.
// Self-contained (no imports, no outside variables): the single-file preview
// ships it as plain text via initToc.toString().
export function initToc() {
	var list = document.querySelector('.toc');
	if (!list || list.dataset.ready === 'on') return;
	list.dataset.ready = 'on';
	var links = Array.prototype.slice.call(list.querySelectorAll('a[href^="#"]'));
	var parts = links.map(function (a) {
		return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
	});
	var wide = window.matchMedia('(min-width: 901px)');
	var frame = 0;
	var current = -1;
	function mark(i) {
		if (i === current) return;
		current = i;
		links.forEach(function (a, k) {
			if (k === i) a.setAttribute('aria-current', 'location');
			else a.removeAttribute('aria-current');
		});
	}
	function update() {
		frame = 0;
		if (!wide.matches) return mark(-1);
		// The part whose top has passed a line a third of the way down the screen is the one being read.
		var line = window.innerHeight * 0.34;
		var at = 0;
		for (var k = 0; k < parts.length; k++) {
			if (parts[k] && parts[k].getBoundingClientRect().top <= line) at = k;
		}
		// At the very bottom, the last part is the one in view even if it is short.
		if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) at = parts.length - 1;
		mark(at);
	}
	function queue() {
		if (!frame) frame = requestAnimationFrame(update);
	}
	window.addEventListener('scroll', queue, { passive: true });
	window.addEventListener('resize', queue);
	if (wide.addEventListener) wide.addEventListener('change', queue);
	update();
	return function () {
		window.removeEventListener('scroll', queue);
		window.removeEventListener('resize', queue);
		if (wide.removeEventListener) wide.removeEventListener('change', queue);
		if (frame) cancelAnimationFrame(frame);
		list.dataset.ready = '';
	};
}
