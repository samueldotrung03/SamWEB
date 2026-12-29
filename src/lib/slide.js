// The Dark Version slider's drag (Dec 29, his ask: swipe from left to right for the night view,
// like sliding to unlock an old iPhone). The slider itself is src/lib/components/ThemeSwitch.svelte.
//
// Press anywhere on the track (the knob or the words) and slide: the knob moves as far as the
// finger or the mouse does (the CSS variable --p, 0 at the left end, 1 at the right). Let go past
// 60% of the way, at the far end of the track, or after a flick the right way, and the look
// changes, with the brush when it is there (window.__paint, src/lib/paint.js); let go short of
// that and the knob springs back. On a Mac trackpad a sideways two-finger swipe over the slider
// moves the knob too. A plain click or tap only nudges the knob toward the way to slide. A click
// that no pointer started (a key press, a screen reader) passes on to the press handler in
// src/app.html, which changes the look; arrow keys toward the other end (and Home or End) do too.
// The light sweeping across the words runs only while the slider is on screen.
// Kept free of imports and outside names: the single-file preview inlines it with toString().
export function initSlide() {
	var w = window;
	if (w.__slide) return;
	// How far is far enough: a share of the way, or a quick flick that has gone a little way.
	var ENOUGH = 0.6;
	var FLICK_SPEED = 0.35; // px per ms, toward the other end
	var FLICK_MIN = 0.2;
	var drag = null;
	var wheel = null;
	// set by a press on the slider and cleared just after: its click must not change the look
	var pressed = false;
	var clearSoon = 0;
	var dragged = 0;

	function dark() {
		return !!(w.__theme && w.__theme.isDark());
	}
	function change(b) {
		if (w.__paint) w.__paint(b);
		else if (w.__theme) w.__theme.toggle();
	}
	// How far the knob travels: the track's width less the knob and the gaps at both ends. Measured
	// on the track itself, which never moves (the knob's path moves with the knob).
	function travel(b) {
		var k = b.querySelector('[data-knob]');
		return Math.max(1, b.getBoundingClientRect().width - (k ? k.offsetWidth : 64) - 8);
	}
	// Where the knob is drawn now, 0 to 1, also partway through springing back.
	function shown(b, t) {
		var k = b.querySelector('[data-knob]');
		if (!k) return dark() ? 1 : 0;
		var x = k.getBoundingClientRect().left - b.getBoundingClientRect().left - 4;
		return Math.min(1, Math.max(0, x / t));
	}
	// After a slide the knob stays at the far end until the look has changed under it.
	function hold(b) {
		var off = function () {
			clearTimeout(t);
			w.removeEventListener('themechange', off);
			b.style.removeProperty('--p');
		};
		var t = setTimeout(off, 4000);
		w.addEventListener('themechange', off);
	}
	function settle(b, from, done) {
		b.classList.remove('dragging');
		if (done) {
			b.style.setProperty('--p', from ? '0' : '1');
			hold(b);
			change(b);
		} else b.style.removeProperty('--p');
	}
	function nudge(b) {
		b.classList.remove('nudge');
		void b.offsetWidth;
		b.classList.add('nudge');
		setTimeout(function () {
			b.classList.remove('nudge');
		}, 800);
	}
	// A press's click comes right after its release; a later click (a key) is not the press's.
	function release() {
		if (!pressed) return;
		clearTimeout(clearSoon);
		clearSoon = setTimeout(function () {
			pressed = false;
		}, 80);
	}
	function end(commit, t) {
		var r = drag;
		drag = null;
		if (!r) return;
		if (r.moved) dragged = Date.now();
		// toward the other end is + for a day slider (left to right) and - for night
		var gone = r.from ? 1 - r.p : r.p;
		// pulled from the words all the way to the far end of the track counts too
		var at = (r.lx - r.left) / r.width;
		var pulled = (r.lx - r.x) * (r.from ? -1 : 1) >= 0.3 * r.t;
		var reached = pulled && (r.from ? at <= 0.1 : at >= 0.9);
		// a hand that stopped before letting go isn't flicking
		var still = (t || performance.now()) - r.lt > 90;
		var speed = still ? 0 : r.v * (r.from ? -1 : 1);
		settle(
			r.b,
			r.from,
			commit &&
				r.moved &&
				(gone >= ENOUGH || reached || (gone >= FLICK_MIN && speed >= FLICK_SPEED))
		);
	}
	function move(x, t) {
		var dx = x - drag.x;
		if (!drag.moved) {
			if (Math.abs(dx) < 3) return;
			drag.moved = true;
		}
		// speed over the last few moves, for a flick
		var dt = t - drag.lt;
		if (dt > 0) drag.v = drag.v * 0.4 + ((x - drag.lx) / dt) * 0.6;
		drag.lx = x;
		drag.lt = t;
		// the knob moves as far as the finger has, from wherever it was when pressed
		drag.p = Math.min(1, Math.max(0, drag.p0 + dx / drag.t));
		drag.b.style.setProperty('--p', drag.p.toFixed(4));
	}

	document.addEventListener(
		'pointerdown',
		function (e) {
			var b = e.target && e.target.closest && e.target.closest('[data-slide]');
			if (!b) return;
			pressed = true;
			clearTimeout(clearSoon);
			if (e.button !== 0) return;
			var from = dark() ? 1 : 0;
			var now = e.timeStamp || performance.now();
			// a press during the click's nudge: stop the nudge before measuring where the knob is
			b.classList.remove('nudge');
			var t = travel(b);
			var box = b.getBoundingClientRect();
			// a grab while the knob is still springing back starts from where it is drawn
			var p0 = shown(b, t);
			drag = {
				b: b,
				left: box.left,
				width: box.width,
				id: e.pointerId,
				x: e.clientX,
				from: from,
				p0: p0,
				p: p0,
				t: t,
				moved: false,
				v: 0,
				lx: e.clientX,
				lt: now
			};
			// hold the knob where it is drawn, so a grab mid spring-back doesn't make it jump
			b.classList.add('dragging');
			b.style.setProperty('--p', p0.toFixed(4));
			try {
				b.setPointerCapture(e.pointerId);
			} catch (err) {
				/* the knob still follows while the pointer stays over the page */
			}
		},
		true
	);
	document.addEventListener(
		'pointermove',
		function (e) {
			if (!drag || e.pointerId !== drag.id) return;
			// a mouse whose button came up outside the window
			if (e.pointerType === 'mouse' && !(e.buttons & 1)) return end(true, e.timeStamp);
			move(e.clientX, e.timeStamp || performance.now());
		},
		true
	);
	document.addEventListener(
		'pointerup',
		function (e) {
			if (drag && e.pointerId === drag.id) end(true, e.timeStamp);
			release();
		},
		true
	);
	// The browser took the touch for a scroll: spring back.
	document.addEventListener(
		'pointercancel',
		function (e) {
			if (drag && e.pointerId === drag.id) end(false);
			release();
		},
		true
	);
	// The pointer was lost some other way (the window lost focus): keep how far it got.
	document.addEventListener(
		'lostpointercapture',
		function (e) {
			if (drag && e.pointerId === drag.id) end(true);
		},
		true
	);
	// Runs before the press handler in src/app.html: a click a pointer started never changes the look.
	document.addEventListener(
		'click',
		function (e) {
			var b = e.target && e.target.closest && e.target.closest('[data-slide]');
			if (!b) return;
			var slid = Date.now() - dragged < 600;
			if (pressed || slid) {
				pressed = false;
				e.stopImmediatePropagation();
				e.preventDefault();
				if (!slid) nudge(b);
			}
		},
		true
	);
	document.addEventListener('keydown', function (e) {
		var b = e.target && e.target.closest && e.target.closest('[data-slide]');
		if (!b) return;
		var toNight = e.key === 'ArrowRight' || e.key === 'End';
		var toDay = e.key === 'ArrowLeft' || e.key === 'Home';
		if ((toNight && !dark()) || (toDay && dark())) {
			e.preventDefault();
			change(b);
		}
	});
	// A sideways two-finger swipe on a trackpad over the slider; up and down still scroll the page.
	// Fingers moving right report a negative deltaX with the Mac's usual "natural" scrolling;
	// Safari says when it's set the other way. The look changes once the swipe and its glide have
	// stopped, so the swipe's last wheel events can't cut the brush short. The listener sits on
	// the slider alone, so scrolling anywhere else on the page is never held up.
	function onWheel(e) {
		var b = e.currentTarget;
		if (drag) return;
		if (!wheel && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
		e.preventDefault();
		if (!wheel) {
			wheel = { b: b, from: dark() ? 1 : 0, p: dark() ? 1 : 0, t: travel(b), timer: 0 };
			b.classList.remove('nudge');
			b.classList.add('dragging');
		}
		clearTimeout(wheel.timer);
		var flip = e.webkitDirectionInvertedFromDevice === false ? 1 : -1;
		var px = e.deltaMode === 1 ? e.deltaX * 16 : e.deltaX;
		wheel.p = Math.min(1, Math.max(0, wheel.p + (flip * px) / wheel.t));
		b.style.setProperty('--p', wheel.p.toFixed(4));
		// the swipe has stopped (its glide included) once no wheel event comes for a moment
		wheel.timer = setTimeout(function () {
			var r = wheel;
			wheel = null;
			settle(r.b, r.from, (r.from ? 1 - r.p : r.p) >= ENOUGH);
		}, 160);
	}

	// The light on the words runs only while the slider is on screen.
	var io =
		w.IntersectionObserver &&
		new IntersectionObserver(function (es) {
			es.forEach(function (x) {
				x.target.classList.toggle('live', x.isIntersecting);
			});
		});
	function watch() {
		Array.prototype.forEach.call(document.querySelectorAll('[data-slide]'), function (b) {
			if (b.__seen) return;
			b.__seen = true;
			b.addEventListener('wheel', onWheel, { passive: false });
			if (io) io.observe(b);
			else b.classList.add('live');
		});
	}
	watch();
	w.__slide = { watch: watch };
}
