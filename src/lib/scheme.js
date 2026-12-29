// When the look changes while a page is open (the device's light or dark setting, or the
// "Dark Version" switch under the photo on the first page), the colors change
// at once, but the pictures drawn for the other look (a <picture> with a dark source) take a
// moment to arrive. A small note at the bottom says what is happening and how far along it is,
// then turns into a check mark. The opening scene has its own note (src/lib/opener.js).
// Kept free of imports and outside names: the single-file preview inlines it with toString().
export function initSchemeNote() {
	var box = document.querySelector('[data-scheme-note]');
	if (!box) return;
	var text = box.querySelector('[data-scheme-text]');
	var bar = box.querySelector('[data-scheme-bar]');
	var turn = 0;
	var hide = 0;
	function show(words, part, isDone) {
		clearTimeout(hide);
		box.hidden = false;
		box.classList.toggle('is-done', !!isDone);
		text.textContent = words;
		bar.style.transform = 'scaleX(' + Math.max(0.05, part) + ')';
		requestAnimationFrame(function () {
			box.classList.add('is-on');
		});
	}
	function away(ms) {
		hide = setTimeout(function () {
			box.classList.remove('is-on');
			hide = setTimeout(function () {
				box.hidden = true;
			}, 320);
		}, ms);
	}
	// The pictures on screen (or close to it) that change with the setting.
	function changing() {
		var h = window.innerHeight;
		return Array.prototype.filter.call(document.querySelectorAll('picture'), function (p) {
			if (!p.querySelector('source[data-scheme-media], source[media*="prefers-color-scheme"]')) return false;
			var img = p.querySelector('img');
			if (!img || img.loading === 'lazy' && !img.complete) return false;
			var r = img.getBoundingClientRect();
			return r.width > 0 && r.bottom > -h && r.top < 2 * h;
		}).map(function (p) {
			return p.querySelector('img');
		});
	}
	function onChange(e) {
		// A press on the "Dark Version" slider: the slider itself already shows which way it went.
		if (e.detail && e.detail.source === 'switch') return;
		// The opening scene is up: it says so itself.
		var op = document.querySelector('[data-opener]');
		if (op && !op.hidden && getComputedStyle(op).display !== 'none') return;
		var dark = !!(e.detail && e.detail.dark);
		var my = ++turn;
		var words = box.getAttribute(dark ? 'data-to-dark' : 'data-to-light');
		var imgs = changing();
		var got = 0;
		var t0 = Date.now();
		show(words, 0);
		function finish() {
			if (my !== turn) return;
			// long enough to read, never more than a moment
			setTimeout(function () {
				if (my !== turn) return;
				show(box.getAttribute(dark ? 'data-dark-on' : 'data-light-on'), 1, true);
				away(1300);
			}, Math.max(0, 600 - (Date.now() - t0)));
		}
		if (!imgs.length) {
			show(words, 1);
			return finish();
		}
		var left = imgs.length;
		function one() {
			got++;
			if (my === turn) show(words, got / imgs.length);
			if (--left === 0) finish();
		}
		// Each picture swaps when its new file has loaded; wait for those, at most four seconds.
		imgs.forEach(function (img) {
			var was = img.currentSrc;
			var fired = false;
			function hit() {
				if (fired) return;
				fired = true;
				img.removeEventListener('load', hit);
				img.removeEventListener('error', hit);
				one();
			}
			img.addEventListener('load', hit);
			img.addEventListener('error', hit);
			// a picture with nothing new to load (or already cached) settles on its own
			setTimeout(function () {
				if (img.complete && img.currentSrc !== was) hit();
			}, 120);
			setTimeout(hit, 4000);
		});
	}
	// src/app.html sends 'themechange' for both the device setting and the switch.
	window.addEventListener('themechange', onChange);
	return function () {
		window.removeEventListener('themechange', onChange);
	};
}
