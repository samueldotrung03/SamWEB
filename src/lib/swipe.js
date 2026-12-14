// Swiping back from a project page to the home page, like going back in an iPhone app.
// - A two-finger sideways swipe on a trackpad (wheel events with deltaX), anywhere on the page.
// - A one-finger swipe that starts at the left edge of a touch screen.
// The page follows the fingers. Let go past about a third of the width, or with a quick
// flick, and it goes back; otherwise it springs into place. Only project pages call this,
// so the home page never swipes.
// Self-contained (no imports, no outside variables): the preview ships it via toString().
export function initSwipe() {
	var view = document.querySelector('[data-swipe-view]');
	var back = document.querySelector('[data-back]');
	if (!view || !back || view.dataset.swipe === 'on') return null;
	view.dataset.swipe = 'on';
	var html = document.documentElement;
	html.classList.add('swipe-page');

	// What shows under the page while it moves: a dimmed canvas and where you're going.
	var under = document.createElement('div');
	under.className = 'swipe-under';
	under.setAttribute('aria-hidden', 'true');
	under.innerHTML = '<span>← My projects</span>';
	document.body.insertBefore(under, document.body.firstChild);

	var x = 0;
	var state = 'idle'; // idle, track, ignore, done
	var idle = 0;
	var samples = [];
	var touch = null;

	function width() {
		return window.innerWidth || 1;
	}
	function paint() {
		var p = Math.min(1, x / (width() * 0.3));
		view.style.transform = x > 0 ? 'translate3d(' + x + 'px,0,0)' : '';
		under.style.setProperty('--swipe-p', p.toFixed(3));
	}
	function begin() {
		view.classList.remove('swipe-snap');
		html.classList.add('is-swiping');
	}
	function velocity() {
		// px per ms over the last ~100ms, positive toward "back"
		if (!samples.length) return 0;
		var now = samples[samples.length - 1].t;
		var recent = samples.filter(function (s) {
			return now - s.t < 100;
		});
		if (recent.length < 2) return 0;
		var a = recent[0];
		var b = recent[recent.length - 1];
		return (b.x - a.x) / Math.max(1, b.t - a.t);
	}
	function note() {
		samples.push({ t: performance.now(), x: x });
		if (samples.length > 12) samples.shift();
	}
	function snapBack() {
		state = 'idle';
		samples = [];
		if (x === 0) {
			html.classList.remove('is-swiping');
			return;
		}
		view.classList.add('swipe-snap');
		x = 0;
		paint();
		setTimeout(function () {
			view.classList.remove('swipe-snap');
			if (x === 0) html.classList.remove('is-swiping');
		}, 340);
	}
	function commit() {
		state = 'done';
		clearTimeout(idle);
		samples = [];
		// With page transitions, the rest of the slide happens in the transition, which starts
		// from where the fingers left the page. Without them, finish the slide here first.
		if (document.startViewTransition) {
			html.classList.add('vt-swipe');
			goBack();
		} else {
			view.classList.add('swipe-snap');
			x = width();
			paint();
			setTimeout(goBack, 300);
		}
	}
	function goBack() {
		window.__swipeBack = true;
		back.click();
	}
	function settle() {
		if (state !== 'track') {
			state = 'idle';
			return;
		}
		var v = velocity();
		if (x > width() * 0.3 || (v > 0.45 && x > 40)) commit();
		else snapBack();
	}
	// Only claim a sideways swipe that nothing on the page could scroll sideways itself.
	function scrollsSideways(el, dx) {
		while (el && el !== document.body && el.nodeType === 1) {
			var cs = getComputedStyle(el);
			if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1) {
				if (dx < 0 ? el.scrollLeft > 0 : el.scrollLeft + el.clientWidth < el.scrollWidth - 1) return true;
			}
			el = el.parentNode;
		}
		return false;
	}
	function busy() {
		return html.classList.contains('lightbox-open') || document.querySelector('dialog[open]');
	}

	function onWheel(e) {
		if (e.ctrlKey || state === 'done') return; // ctrlKey: a trackpad pinch
		var dx = e.deltaX;
		var dy = e.deltaY;
		if (e.deltaMode === 1) {
			dx *= 16;
			dy *= 16;
		}
		if (state === 'idle') {
			if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
			// Fingers moving right scroll left (negative deltaX): that is "back".
			if (Math.abs(dx) > Math.abs(dy) * 1.3 && dx < 0 && !busy() && !scrollsSideways(e.target, dx)) {
				state = 'track';
				x = 0;
				samples = [];
				begin();
			} else {
				state = 'ignore';
			}
		}
		clearTimeout(idle);
		idle = setTimeout(settle, state === 'track' ? 140 : 220);
		if (state !== 'track') return;
		e.preventDefault();
		x = Math.max(0, Math.min(width(), x - dx));
		note();
		paint();
		if (x > width() * 0.55) commit();
	}

	function onTouchStart(e) {
		if (state === 'done' || e.touches.length !== 1 || busy()) return;
		var t = e.touches[0];
		if (t.clientX > 28) {
			touch = null;
			return;
		}
		touch = { x0: t.clientX, y0: t.clientY, decided: false };
	}
	function onTouchMove(e) {
		if (!touch || state === 'done') return;
		var t = e.touches[0];
		var dx = t.clientX - touch.x0;
		var dy = t.clientY - touch.y0;
		if (!touch.decided) {
			if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
			touch.decided = true;
			if (dx > 0 && Math.abs(dx) > Math.abs(dy) * 1.2) {
				state = 'track';
				samples = [];
				begin();
			} else {
				touch = null;
				return;
			}
		}
		e.preventDefault();
		x = Math.max(0, Math.min(width(), dx));
		note();
		paint();
	}
	function onTouchEnd() {
		if (!touch) return;
		touch = null;
		if (state === 'track') settle();
	}
	function onTouchCancel() {
		if (!touch) return;
		touch = null;
		if (state === 'track') snapBack();
	}

	window.addEventListener('wheel', onWheel, { passive: false });
	window.addEventListener('touchstart', onTouchStart, { passive: true });
	window.addEventListener('touchmove', onTouchMove, { passive: false });
	window.addEventListener('touchend', onTouchEnd);
	window.addEventListener('touchcancel', onTouchCancel);

	// The back link always leads to the all-projects page. When you came from there, it
	// steps back through history instead, so the list is just as you left it (same group,
	// same scroll). From anywhere else it opens the list, with the group you last picked.
	function onBack(e) {
		if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		var list = /\/projects\/(index\.html)?$/;
		var d = window.__projDepth;
		var from = window.__projFrom;
		if (d == null || from == null) {
			d = null;
			try {
				var r = document.referrer ? new URL(document.referrer) : null;
				if (r && r.origin === location.origin && list.test(r.pathname) && history.length > 1) d = 1;
			} catch (err) {
				d = null;
			}
		} else if (!list.test(from)) d = 0;
		if (d > 0) {
			e.preventDefault();
			history.go(-d);
		}
	}
	back.addEventListener('click', onBack);

	function reset() {
		clearTimeout(idle);
		state = 'idle';
		touch = null;
		x = 0;
		samples = [];
		view.classList.remove('swipe-snap');
		paint();
		html.classList.remove('is-swiping', 'vt-swipe');
		window.__swipeBack = false;
	}
	function destroy() {
		window.removeEventListener('wheel', onWheel);
		window.removeEventListener('touchstart', onTouchStart);
		window.removeEventListener('touchmove', onTouchMove);
		window.removeEventListener('touchend', onTouchEnd);
		window.removeEventListener('touchcancel', onTouchCancel);
		back.removeEventListener('click', onBack);
		under.remove();
		html.classList.remove('swipe-page', 'is-swiping');
		delete view.dataset.swipe;
	}
	return { reset: reset, destroy: destroy };
}
