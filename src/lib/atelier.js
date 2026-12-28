// Fig. 3a: BearPlans itself on sample data, in a small window, ready to click (scripts/bearplans-sample builds it).
// It opens on Plan › Today, the same screen as the picture it replaces.
// "Open it larger" opens the same sample in a centered window over the page
// (about 70% of the screen, nearly full on phones); the X button, Escape or a click
// outside closes it, and focus goes back to the link.
// The picture stays until the window is on the screen; then the sample loads
// at a desktop size and is scaled down to fit. Reduce Motion, small screens and
// no script keep the picture. The Day/Night switch above the window picks the look.
// Self-contained (no imports, no outside variables): the single-file preview
// ships it as plain text via initAtelier.toString().
export function initAtelier() {
	var win = document.querySelector('[data-atelier]');
	if (!win || win.dataset.ready === 'on') return;
	win.dataset.ready = 'on';
	var body = win.querySelector('.win-body');
	var night = document.getElementById('look-night');
	var day = document.getElementById('look-day');
	// At night (the device setting or the "Dark Version" switch) the sample opens in its own
	// night look too, and follows when the look changes; its own Day/Night switch still changes it.
	var siteDark = function () {
		return window.__theme ? window.__theme.isDark() : window.matchMedia('(prefers-color-scheme: dark)').matches;
	};
	if (night && day && day.checked && siteDark()) night.checked = true;
	var src = win.getAttribute('data-src');
	var W = 960;
	var H = 600;
	var frame = null;
	var onMessage = null;
	// Messages go only to this site's own pages (the sample is served from the same site).
	var to = location.origin && location.origin !== 'null' ? location.origin : '*';

	function look() {
		return night && night.checked ? 'dark' : 'light';
	}
	function tell() {
		if (frame && frame.contentWindow) frame.contentWindow.postMessage({ bearplansLook: look() }, to);
	}
	function fit() {
		if (!frame) return;
		var s = body.clientWidth / W;
		frame.style.transform = 'scale(' + s + ')';
	}
	function allowed() {
		// Touch tablets under 960px keep the picture: scaled down, the buttons would be too small for a finger.
		var small = window.matchMedia('(pointer: coarse)').matches ? 960 : 700;
		return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth >= small;
	}
	function load() {
		if (frame || !allowed()) return;
		frame = document.createElement('iframe');
		frame.className = 'win-app';
		// Visitors can click around in the small window too. It stays in the normal Tab order,
		// so keyboard users can Tab into the sample and keep pressing Tab to leave it.
		frame.title = 'BearPlans, the app’s own interface with sample data';
		frame.width = String(W);
		frame.height = String(H);
		frame.setAttribute('loading', 'lazy');
		frame.src = src + '?look=' + look() + '#plan';
		frame.addEventListener('load', function () {
			tell();
			win.classList.add('is-live');
		});
		body.appendChild(frame);
		fit();
	}

	// The larger window (a native <dialog>, so focus stays inside while it is open).
	var opener = document.querySelector('[data-atelier-open]');
	var dlg = document.querySelector('[data-atelier-dialog]');
	if (opener && dlg && typeof dlg.showModal === 'function') {
		opener.setAttribute('role', 'button');
		opener.setAttribute('aria-haspopup', 'dialog');
		var dbody = dlg.querySelector('[data-atelier-dialog-body]');
		var big = null;
		var closing = false;
		var reduceNow = function () {
			return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		};
		var tellBig = function () {
			if (big && big.contentWindow) big.contentWindow.postMessage({ bearplansLook: look() }, to);
		};
		var shut = function () {
			if (!dlg.open || closing) return;
			var done = function () {
				if (!closing) return;
				closing = false;
				dlg.classList.remove('is-closing');
				document.documentElement.classList.remove('atelier-open');
				dlg.close();
			};
			if (reduceNow()) {
				closing = true;
				done();
				return;
			}
			closing = true;
			dlg.classList.add('is-closing');
			dlg.addEventListener('animationend', done, { once: true });
			setTimeout(done, 320);
		};
		opener.addEventListener('click', function (e) {
			if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
			e.preventDefault();
			if (!big) {
				big = document.createElement('iframe');
				big.title = dlg.getAttribute('aria-label') || 'BearPlans';
				big.src = src + '?look=' + look() + '#plan';
				big.addEventListener('load', tellBig);
				dbody.appendChild(big);
			} else {
				tellBig();
			}
			closing = false;
			dlg.classList.remove('is-closing');
			document.documentElement.classList.add('atelier-open');
			dlg.showModal();
		});
		dlg.querySelector('[data-atelier-close]').addEventListener('click', shut);
		// A click on the dimmed page around the window lands on the dialog itself.
		dlg.addEventListener('click', function (e) {
			if (e.target === dlg) shut();
		});
		dlg.addEventListener('cancel', function (e) {
			e.preventDefault();
			shut();
		});
		// Escape pressed inside the sample: the framed page asks the window to close.
		onMessage = function (e) {
			if (big && e.source === big.contentWindow && e.data && e.data.bearplansClose) shut();
		};
		window.addEventListener('message', onMessage);
		dlg.addEventListener('close', function () {
			document.documentElement.classList.remove('atelier-open');
			opener.focus({ preventScroll: true });
		});
	}

	function both() {
		tell();
		var f = dlg && dlg.querySelector('iframe');
		if (f && f.contentWindow) f.contentWindow.postMessage({ bearplansLook: look() }, to);
	}
	if (day) day.addEventListener('change', both);
	if (night) night.addEventListener('change', both);
	var onTheme = function (e) {
		if (!night || !day) return;
		var dark = !!(e.detail && e.detail.dark);
		if (night.checked === dark) return;
		(dark ? night : day).checked = true;
		both();
	};
	window.addEventListener('themechange', onTheme);
	window.addEventListener('resize', fit);

	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(
			function (entries) {
				if (entries[0].isIntersecting) {
					io.disconnect();
					load();
				}
			},
			// Only once the window is on screen: the sample is about 1.5 MB.
			{ rootMargin: '0px' }
		);
		io.observe(win);
	} else {
		load();
	}
	// Leaving the home page: stop listening for this page's window.
	return function () {
		window.removeEventListener('resize', fit);
		window.removeEventListener('themechange', onTheme);
		// Leaving with the larger window open (the Back button) must not keep the next page locked.
		document.documentElement.classList.remove('atelier-open');
		if (onMessage) window.removeEventListener('message', onMessage);
		if (io) io.disconnect();
	};
}
