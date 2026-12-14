// The opening scene's controls: the lotus button, Skip, the hint, and the hand-over to the first page.
// The 3D pond itself is loaded through window.__loadPond (set by +page.svelte on the real
// site, and by the inlined pond script in the single-file preview).
// Self-contained (no imports, no outside variables): the preview ships it via toString().
export function initOpener() {
	var root = document.querySelector('[data-opener]');
	if (!root || root.dataset.ready === 'on') return;
	root.dataset.ready = 'on';
	var html = document.documentElement;
	// A visit that comes back to a section (/#work) skips the scene, here as well as on a full load.
	if (html.classList.contains('pond-seen') || window.__pondOpened || location.hash.length > 1) {
		// Hide it rather than remove it: Svelte still owns this element, and pulling it out
		// of the page leaves the whole home page behind when you open a project.
		root.hidden = true;
		html.classList.remove('pond-open', 'pond-hold');
		return;
	}
	// While the scene is up, the page underneath must not move: no wheel, trackpad, touch or
	// keyboard scrolling reaches it. The scrollbar's width is kept as padding, so the page
	// doesn't jump sideways when the scrollbar comes back.
	var gutter = window.innerWidth - html.clientWidth;
	html.classList.add('pond-open', 'pond-hold');
	if (gutter > 0) html.style.paddingRight = gutter + 'px';
	function toTop() {
		if (window.scrollY || window.scrollX) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
	}
	toTop();
	var scrollKeys = { ' ': 1, Spacebar: 1, PageUp: 1, PageDown: 1, ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1, Home: 1, End: 1 };
	function stopScroll(e) {
		e.preventDefault();
	}
	function stopKeys(e) {
		if (!scrollKeys[e.key]) return;
		// Space still presses the focused button (Skip, or the lotus).
		var t = e.target;
		if ((e.key === ' ' || e.key === 'Spacebar') && t && t.closest && t.closest('button, a, input, textarea, select')) return;
		e.preventDefault();
	}
	window.addEventListener('wheel', stopScroll, { passive: false });
	window.addEventListener('touchmove', stopScroll, { passive: false });
	window.addEventListener('scroll', toTop);
	document.addEventListener('keydown', stopKeys);
	function unlock() {
		window.removeEventListener('wheel', stopScroll);
		window.removeEventListener('touchmove', stopScroll);
		window.removeEventListener('scroll', toTop);
		document.removeEventListener('keydown', stopKeys);
		html.style.paddingRight = '';
		toTop();
	}

	var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var coarse = window.matchMedia('(pointer: coarse)').matches;
	var stage = root.querySelector('.op-stage');
	var lotus = root.querySelector('.op-lotus');
	var hint = root.querySelector('.op-hint');
	var skip = root.querySelector('.op-skip');
	var poster = root.querySelector('.op-poster');
	var glowEl = root.querySelector('.op-glow');
	var letters = root.querySelectorAll('.op-welcome .l');
	var pond = null;
	var opening = false;
	var live = false;

	// Everything behind the scene waits until the scene is gone.
	var behind = Array.prototype.filter.call(root.parentElement.children, function (el) {
		return el !== root && !el.inert;
	});
	behind.forEach(function (el) {
		el.inert = true;
	});

	function place(r) {
		var size = Math.max(88, r.r * 2.1);
		lotus.style.left = r.x + 'px';
		lotus.style.top = r.y + 'px';
		lotus.style.width = size + 'px';
		lotus.style.height = size * 0.8 + 'px';
		hint.style.left = r.x + 'px';
		hint.style.top = r.y + size * 0.4 + 14 + 'px';
		if (glowEl) {
			glowEl.style.left = r.x + 'px';
			glowEl.style.top = r.y + 'px';
			glowEl.style.width = r.r * 3.4 + 'px';
			glowEl.style.height = r.r * 2.6 + 'px';
		}
	}
	// Where the lotus sits in the still picture. The stills are the scene's own first frame at
	// the photo's size (pond.js PLATES, drawn 1.05x larger): wide for landscape screens, tall
	// for portrait ones (the same 4:5 switch as the <picture> in Opener.svelte).
	function placeFromPoster() {
		if (live) return;
		var w = stage.clientWidth;
		var h = stage.clientHeight;
		var P = w / h < 0.8 ? { w: 864, h: 1536, x: 419.4, y: 971.7, r: 86 } : { w: 1536, h: 864, x: 759.6, y: 553.8, r: 77.7 };
		var s = Math.max(w / P.w, h / P.h);
		var ox = (w - P.w * s) / 2;
		var oy = (h - P.h * s) / 2;
		place({ x: ox + P.x * s, y: oy + P.y * s, r: P.r * s });
	}
	placeFromPoster();
	window.addEventListener('resize', placeFromPoster);
	// The greeting settles in over the still picture, before the live scene takes over.
	setTimeout(function () {
		root.classList.add('is-welcome');
	}, reduced ? 0 : 450);

	// Aim each letter at the heart of the lotus; the letters nearest the middle leave first.
	function aimLetters() {
		var t = lotus.getBoundingClientRect();
		var cx = t.left + t.width / 2;
		var cy = t.top + t.height / 2;
		var mid = (letters.length - 1) / 2;
		Array.prototype.forEach.call(letters, function (el, i) {
			var r = el.getBoundingClientRect();
			el.style.setProperty('--dx', Math.round(cx - (r.left + r.width / 2)) + 'px');
			el.style.setProperty('--dy', Math.round(cy - (r.top + r.height / 2)) + 'px');
			el.style.setProperty('--o', String(Math.round(Math.abs(i - mid))));
		});
	}

	function finish() {
		if (pond) pond.dispose();
		pond = null;
		window.removeEventListener('resize', placeFromPoster);
		document.removeEventListener('keydown', onKey);
		behind.forEach(function (el) {
			el.inert = false;
		});
		html.classList.remove('pond-open', 'pond-hold');
		unlock();
		window.__pondOpened = true;
		// Hide it rather than remove it: Svelte still owns this element, and pulling it out
		// of the page leaves the whole home page behind when you open a project.
		root.hidden = true;
		var h1 = document.getElementById('promise');
		if (h1) {
			h1.setAttribute('tabindex', '-1');
			h1.focus({ preventScroll: true });
		}
	}
	function open() {
		if (opening) return;
		opening = true;
		aimLetters();
		root.classList.add('is-opening');
		if (window.__pondSound) window.__pondSound.firstGesture();
		if (pond && !reduced) {
			pond.open();
			setTimeout(function () {
				html.classList.remove('pond-hold');
				root.classList.add('is-fading');
			}, 800);
			setTimeout(finish, 2450);
		} else {
			// The still picture: the lotus brightens, then the scene fades softly into the first page.
			setTimeout(function () {
				html.classList.remove('pond-hold');
				root.classList.add('is-fading');
			}, reduced ? 120 : 420);
			setTimeout(finish, reduced ? 800 : 1700);
		}
	}
	function doSkip() {
		if (opening) return;
		opening = true;
		html.classList.remove('pond-hold');
		root.classList.add('is-fading', 'is-skip');
		setTimeout(finish, 500);
	}
	function onKey(e) {
		if (e.key === 'Escape') doSkip();
	}
	lotus.addEventListener('click', open);
	skip.addEventListener('click', doSkip);
	document.addEventListener('keydown', onKey);
	stage.addEventListener('pointerdown', function () {
		if (window.__pondSound) window.__pondSound.firstGesture();
	});
	['pointerenter', 'focus'].forEach(function (ev) {
		lotus.addEventListener(ev, function () {
			if (pond) pond.setHover(true);
		});
	});
	['pointerleave', 'blur'].forEach(function (ev) {
		lotus.addEventListener(ev, function () {
			if (pond) pond.setHover(false);
		});
	});

	function still(delay) {
		root.classList.add('is-still');
		setTimeout(function () {
			root.classList.add('is-glow');
		}, delay);
	}
	if (reduced) {
		still(0);
		return;
	}
	var gl = false;
	try {
		var c = document.createElement('canvas');
		gl = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
	} catch (e) {
		gl = false;
	}
	if (!gl || !window.__loadPond) {
		still(1600);
		return;
	}
	// The still picture comes first: the live scene's code and photos wait until it has
	// arrived, so on a slow connection they don't compete with the first thing you see.
	function goLive() {
		window
			.__loadPond()
			.then(function (startPond) {
				if (opening) return;
				pond = startPond(stage, {
					// tablets (iPad) get the full scene; only small screens get the light one
					phone: window.innerWidth < 760 || (coarse && Math.min(screen.width, screen.height) < 600),
					onFrame: function (r) {
						live = true;
						place(r);
					},
					onReady: function () {
						root.classList.add('is-live');
						setTimeout(function () {
							if (poster) poster.setAttribute('hidden', '');
						}, 1400);
					},
					onGlow: function () {
						root.classList.add('is-glow');
					},
					onFail: function () {
						live = false;
						if (poster) poster.removeAttribute('hidden');
						root.classList.remove('is-live');
						placeFromPoster();
						still(0);
					}
				});
			})
			.catch(function () {
				still(1600);
			});
	}
	if (poster && !poster.complete) {
		poster.addEventListener('load', goLive, { once: true });
		poster.addEventListener('error', goLive, { once: true });
	} else {
		goLive();
	}
}

// The Adagio: silent at first; it fades in when the visitor turns it on, or on the first
// click in the scene. The button only appears once the recording file is found.
export function initSound() {
	var dock = document.querySelector('[data-sound]');
	if (!dock || dock.dataset.ready === 'on') return;
	dock.dataset.ready = 'on';
	var btn = dock.querySelector('button');
	var audio = dock.querySelector('audio');
	var src = audio.getAttribute('data-src');
	var on = false;
	var touched = false;
	var timer = 0;
	function fade(to, ms, done) {
		clearInterval(timer);
		var from = audio.volume;
		var t0 = Date.now();
		timer = setInterval(function () {
			var k = Math.min((Date.now() - t0) / ms, 1);
			audio.volume = from + (to - from) * k;
			if (k >= 1) {
				clearInterval(timer);
				if (done) done();
			}
		}, 40);
	}
	function set(next) {
		on = next;
		btn.setAttribute('aria-pressed', String(on));
		if (on) {
			if (!audio.getAttribute('src')) audio.setAttribute('src', src);
			audio.volume = 0;
			var p = audio.play();
			if (p && p.catch) p.catch(function () {
				on = false;
				btn.setAttribute('aria-pressed', 'false');
			});
			fade(0.55, 2500);
		} else {
			fade(0, 900, function () {
				audio.pause();
			});
		}
	}
	btn.addEventListener('click', function () {
		touched = true;
		set(!on);
	});
	window.__pondSound = {
		firstGesture: function () {
			if (touched || dock.hidden) return;
			touched = true;
			set(true);
		}
	};
}
