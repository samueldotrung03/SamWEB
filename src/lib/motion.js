// One small motion engine for the whole page.
// It must stay self-contained (no imports, no outside variables): the single-file
// preview ships it as plain text via initMotion.toString().
// The site swaps pages without reloading, so each page starts its own run and stops the
// last one. (It used to run once per visit: every page opened after the first kept its
// sections invisible, because nothing was watching them scroll into view.)
// Returns a function that stops this run.
export function initMotion() {
	var root = document.documentElement;
	if (window.__motionStop) window.__motionStop();
	var undo = [];
	function stop() {
		undo.forEach(function (f) {
			f();
		});
		undo = [];
		if (window.__motionStop === stop) window.__motionStop = null;
	}
	window.__motionStop = stop;
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

	// Nav: firmer glass once the page moves, plus a thin reading-progress line.
	var navWrap = document.querySelector('.nav-wrap');
	var bar = document.querySelector('.nav-progress');
	var ticking = false;
	var breathers = [];
	// Expand and narrow: 1 when an element sits mid-screen, easing to 0 as it enters or leaves.
	function breathe() {
		var vh = window.innerHeight;
		for (var i = 0; i < breathers.length; i++) {
			var el = breathers[i];
			var r = el.getBoundingClientRect();
			if (r.bottom < -200 || r.top > vh + 200) continue;
			var d = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
			var near = 1 - Math.min(1, Math.abs(d));
			// ease, so the middle of the screen feels settled
			near = 1 - Math.pow(1 - near, 2);
			el.style.setProperty('--near', near.toFixed(3));
		}
	}
	function onScroll() {
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(function () {
			var y = window.scrollY;
			var max = document.documentElement.scrollHeight - window.innerHeight;
			if (navWrap) navWrap.classList.toggle('scrolled', y > 24);
			// The soft top edge shows once the page has moved; the bottom one hides at the very end.
			root.classList.toggle('scroll-y', y > 8);
			root.classList.toggle('at-end', max > 0 && y >= max - 2);
			// The Scroll down hint stays until About comes up the screen, and returns on the way back.
			var about = document.getElementById('about');
			root.classList.toggle('at-about', !!about && about.getBoundingClientRect().top < window.innerHeight * 0.7);
			if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
			breathe();
			ticking = false;
		});
	}
	window.addEventListener('scroll', onScroll, { passive: true });
	undo.push(function () {
		window.removeEventListener('scroll', onScroll);
	});
	onScroll();

	if (!('IntersectionObserver' in window)) return stop;

	// Nav: mark the section in view, so the underline slides to it.
	var links = Array.prototype.slice.call(document.querySelectorAll('.nav ul a[href^="#"]'));
	var spy = new IntersectionObserver(
		function (entries) {
			entries.forEach(function (e) {
				var mine = '#' + e.target.id;
				if (!e.isIntersecting) {
					// Leaving the section clears its mark, so nothing is marked between sections.
					links.forEach(function (a) {
						if (a.getAttribute('href') === mine) a.removeAttribute('aria-current');
					});
					return;
				}
				links.forEach(function (a) {
					if (a.getAttribute('href') === mine) a.setAttribute('aria-current', 'location');
					else a.removeAttribute('aria-current');
				});
			});
		},
		{ rootMargin: '-45% 0px -50% 0px' }
	);
	undo.push(function () {
		spy.disconnect();
	});
	links.forEach(function (a) {
		var s = document.getElementById(a.getAttribute('href').slice(1));
		if (s) spy.observe(s);
	});

	if (reduce) return stop;

	// Count a number up from zero the first time it scrolls into view.
	function countUp(el) {
		// Only plain whole numbers count up; "24/24" or "$500,000" stay as written.
		var raw = el.getAttribute('data-count');
		if (!/^\d+$/.test(raw)) return;
		var end = parseFloat(raw);
		var start = null;
		function step(t) {
			if (start === null) start = t;
			var p = Math.min(1, (t - start) / 900);
			var eased = 1 - Math.pow(1 - p, 3);
			el.textContent = String(Math.round(end * eased));
			if (p < 1) requestAnimationFrame(step);
		}
		el.textContent = '0';
		requestAnimationFrame(step);
	}

	// Reveal on scroll: things settle in as they enter, once.
	root.classList.add('motion');
	var io = new IntersectionObserver(
		function (entries) {
			entries.forEach(function (e) {
				if (!e.isIntersecting) return;
				io.unobserve(e.target);
				// Already shown when the page arrived: leave its numbers as they are.
				if (e.target.classList.contains('in')) return;
				e.target.classList.add('in');
				if (e.target.hasAttribute('data-count')) countUp(e.target);
				e.target.querySelectorAll('[data-count]').forEach(countUp);
				io.unobserve(e.target);
			});
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
	);
	undo.push(function () {
		io.disconnect();
	});
	document.querySelectorAll('[data-reveal]').forEach(function (el) {
		io.observe(el);
	});
	// Keyboard focus never lands on something still hidden: show it at once.
	function onFocus(e) {
		var r = e.target.closest && e.target.closest('[data-reveal]:not(.in)');
		if (!r) return;
		r.classList.add('in');
		io.unobserve(r);
		if (r.hasAttribute('data-count')) countUp(r);
		r.querySelectorAll('[data-count]').forEach(countUp);
	}
	document.addEventListener('focusin', onFocus);
	undo.push(function () {
		document.removeEventListener('focusin', onFocus);
	});
	// Phones and tablets keep them at one size (app.css), so there is nothing to work out there.
	var small = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches;
	breathers = small ? [] : Array.prototype.slice.call(document.querySelectorAll('[data-breathe]'));
	window.addEventListener('resize', onScroll, { passive: true });
	undo.push(function () {
		window.removeEventListener('resize', onScroll);
	});
	onScroll();

	// A gentle tilt that follows the pointer, on screens with a mouse only.
	if (!finePointer) return stop;
	document.querySelectorAll('[data-tilt]').forEach(function (el) {
		var frame = 0;
		el.addEventListener('pointermove', function (ev) {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(function () {
				var r = el.getBoundingClientRect();
				var x = (ev.clientX - r.left) / r.width - 0.5;
				var y = (ev.clientY - r.top) / r.height - 0.5;
				el.style.setProperty('--rx', (-y * 4).toFixed(2) + 'deg');
				el.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg');
			});
		});
		el.addEventListener('pointerleave', function () {
			cancelAnimationFrame(frame);
			el.style.setProperty('--rx', '0deg');
			el.style.setProperty('--ry', '0deg');
		});
	});
	return stop;
}
