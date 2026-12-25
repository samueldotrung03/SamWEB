// "Enlarge" on the product screens: a click opens the same picture in a large window over the page.
// The X button, Escape or a click outside closes it, and focus goes back to the picture.
// Phones show it wider than the screen, so its text can be read by sliding sideways.
// Without script the link opens the picture itself.
// Self-contained (no imports, no outside variables): the single-file preview ships it as
// plain text via initZoom.toString().
export function initZoom() {
	var dlg = document.querySelector('[data-zoom-dialog]');
	if (!dlg || typeof dlg.showModal !== 'function' || dlg.dataset.ready === 'on') return;
	dlg.dataset.ready = 'on';
	var view = dlg.querySelector('[data-zoom-view]');
	var from = null;
	var root = document.documentElement;
	// The day or night picture that is on the page now, at the brightness the page gives it. Phones get their sharp copy.
	function show(big) {
		var img = from.querySelector('img');
		big.src = img.currentSrc || img.src;
		big.style.filter = getComputedStyle(img).filter;
	}
	// A light or dark change: the page loads its other picture first, then the window follows.
	// Load events do not bubble, so this one listens on the way down.
	function look(e) {
		var big = view.querySelector('img');
		if (big && from && from.contains(e.target)) show(big);
	}
	function open(e) {
		var link = e.target instanceof Element && e.target.closest('a[data-zoom]');
		if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
		e.preventDefault();
		from = link;
		var img = link.querySelector('img');
		var big = document.createElement('img');
		show(big);
		big.alt = img.alt;
		big.width = img.width;
		big.height = img.height;
		view.replaceChildren(big);
		root.classList.add('zoom-open');
		dlg.showModal();
		view.scrollTo(0, 0);
	}
	function outside(e) {
		if (e.target === dlg) dlg.close();
	}
	function shut() {
		dlg.close();
	}
	function closed() {
		root.classList.remove('zoom-open');
		view.replaceChildren();
		if (from) from.focus({ preventScroll: true });
		from = null;
	}
	var x = dlg.querySelector('[data-zoom-close]');
	// Capture: ahead of SvelteKit's own link handling, which would open the picture as a page.
	document.addEventListener('click', open, true);
	dlg.addEventListener('click', outside);
	dlg.addEventListener('close', closed);
	x.addEventListener('click', shut);
	document.addEventListener('load', look, true);
	return function () {
		document.removeEventListener('click', open, true);
		dlg.removeEventListener('click', outside);
		dlg.removeEventListener('close', closed);
		x.removeEventListener('click', shut);
		document.removeEventListener('load', look, true);
		root.classList.remove('zoom-open');
		delete dlg.dataset.ready;
	};
}
