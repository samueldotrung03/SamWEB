// The opening scene: a man fishing by a misty river (a Figma AI picture). After a light
// loading screen the visitor takes in the view, a fish bites ("!" "!"), and the scene holds
// still until they reel it in with Space or taps. The effort bar fills with each press and
// slowly drains. At the top a swordfish rises into the sky, says its line, and the first
// page (About) follows. Skip, Escape and the clue buttons leave at any step. With Reduce
// Motion on, the catch is shown still, with a button to go on.
// The water is live when WebGL can run it (src/lib/opener/river.js, through window.__loadRiver):
// small waves, rings from the float, glints and the splash. The fishing line is a chain of
// points that sags at rest, pulls tight as the visitor reels, and follows the fish up.
// Self-contained (no imports, no outside variables): the preview ships it via toString().
export function initOpener() {
	var root = document.querySelector('[data-opener]');
	if (!root || root.dataset.ready === 'on') return;
	root.dataset.ready = 'on';
	var html = document.documentElement;
	var seen = false;
	try {
		seen = sessionStorage.getItem('scene-seen') === '1';
	} catch (e) {}
	// Seen once in this visit, or coming back to a section (/#about): no scene.
	if (seen || html.classList.contains('pond-seen') || window.__pondOpened || location.hash.length > 1) {
		// Hide it rather than remove it: Svelte still owns this element.
		root.hidden = true;
		html.classList.remove('pond-open', 'pond-hold');
		return;
	}
	// While the scene is up, the page underneath must not move. The scrollbar's width is kept
	// as padding, so the page doesn't jump sideways when the scrollbar comes back.
	var gutter = window.innerWidth - html.clientWidth;
	html.classList.add('pond-open', 'pond-hold');
	if (gutter > 0) html.style.paddingRight = gutter + 'px';
	function toTop() {
		if (window.scrollY || window.scrollX) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
	}
	toTop();
	var scrollKeys = { ' ': 1, Spacebar: 1, PageUp: 1, PageDown: 1, ArrowUp: 1, ArrowDown: 1, Home: 1, End: 1 };
	// After the catch, a tap on the scene or a scroll or swipe down takes the visitor on.
	var goOn = false;
	var swipeY = null;
	function stopScroll(e) {
		e.preventDefault();
		if (!goOn) return;
		if (e.type === 'wheel' && e.deltaY > 12) leave(900, 'intro-title');
		if (e.type === 'touchmove' && e.touches[0] && swipeY !== null && swipeY - e.touches[0].clientY > 40)
			leave(900, 'intro-title');
	}
	function onTouchStart(e) {
		swipeY = e.touches[0] ? e.touches[0].clientY : null;
	}
	window.addEventListener('touchstart', onTouchStart, { passive: true });
	function stopKeys(e) {
		if (!scrollKeys[e.key]) return;
		var t = e.target;
		if ((e.key === ' ' || e.key === 'Spacebar') && t && t.closest && t.closest('button, a')) return;
		e.preventDefault();
	}
	window.addEventListener('wheel', stopScroll, { passive: false });
	window.addEventListener('touchmove', stopScroll, { passive: false });
	window.addEventListener('scroll', toTop);
	document.addEventListener('keydown', stopKeys);

	var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var cam = root.querySelector('.op-cam');
	var world = root.querySelector('.op-world');
	var plate = root.querySelector('.op-plate');
	var fish = root.querySelector('.op-fish');
	var fishImg = fish.querySelector('img');
	var line = root.querySelector('.op-line');
	var floatEl = root.querySelector('.op-float');
	var floatBody = root.querySelector('.op-float-body');
	var drops = root.querySelector('.op-drops');
	var reel = root.querySelector('[data-reel]');
	var reelBtn = root.querySelector('[data-reel-btn]');
	var bar = reel.querySelector('.op-bar');
	var caught = root.querySelector('[data-caught]');
	var next = root.querySelector('[data-next]');
	var say = root.querySelector('[data-say]');
	var skip = root.querySelector('.op-skip');
	var pct = root.querySelector('[data-load-pct]');
	var loadBar = root.querySelector('[data-load-bar]');
	var done = false;
	var timers = [];
	function later(fn, ms) {
		timers.push(setTimeout(fn, ms));
	}

	// Points in the picture (pixels of the 1536 x 864 original).
	var PW = 1536;
	var PH = 864;
	var BOBBER = [507, 660];
	var TIP = [709, 241];
	var MOUTH = [0.28, 0.31]; // where the line meets the fish, as parts of its picture
	var FISH_AR = 975 / 1344;
	var FISH_W = 1;
	// Each visit catches one of the river's fish, picked at random with even odds. The list,
	// with each picture's mouth and shape, comes from Opener.svelte. ?fish=<id> picks one.
	var catches = [];
	try {
		catches = JSON.parse(fish.getAttribute('data-catches') || '[]');
	} catch (e) {}
	var want = /[?&]fish=([a-z-]+)/.exec(location.search);
	var pick = null;
	for (var c = 0; want && c < catches.length; c++) if (catches[c].id === want[1]) pick = catches[c];
	if (!pick && catches.length) pick = catches[Math.floor(Math.random() * catches.length)];
	if (pick) {
		MOUTH = pick.mouth;
		FISH_AR = pick.ar;
		FISH_W = pick.size;
		fish.setAttribute('data-fish', pick.id);
		fish.style.transformOrigin = MOUTH[0] * 100 + '% ' + MOUTH[1] * 100 + '%';
	}
	// ---- Day or night: the scene follows the light or dark setting, and changes with it. ----
	// The photo is picked by the browser (a <picture> in Opener.svelte); the man, the grass,
	// the fish and the words are set here.
	var darkMq = window.matchMedia('(prefers-color-scheme: dark)');
	var night = darkMq.matches;
	var lit = root.querySelectorAll('[data-night-href]');
	var fig = root.querySelector('.op-fig');
	function fishSrc(n, two) {
		return pick ? (n ? (two ? pick.n2 : pick.n1) : two ? pick.s2 : pick.s1) : '';
	}
	function setLook(n) {
		night = n;
		root.classList.toggle('is-night', n);
		Array.prototype.forEach.call(lit, function (el) {
			el.setAttribute('href', el.getAttribute(n ? 'data-night-href' : 'data-day-href'));
		});
		if (pick) {
			fishImg.srcset = fishSrc(n) + ' 700w, ' + fishSrc(n, true) + ' 1300w';
			fishImg.src = fishSrc(n);
		}
		if (fig) fig.textContent = fig.getAttribute(n ? 'data-night' : 'data-day');
	}
	setLook(night);
	var FLOAT = [505.5, 664]; // where the float meets the water
	var river = null;
	// The man on the bank: he panics at the bite and answers every press (opener/angler.js).
	var angler = window.__createAngler ? window.__createAngler(root.querySelector('.op-lines')) : null;
	function rodTip() {
		if (!angler) return;
		var tp = angler.tip();
		TIP[0] = tp[0];
		TIP[1] = tp[1];
	}
	rodTip();

	function phase(p) {
		root.setAttribute('data-phase', p);
	}

	// Everything behind the scene waits until the scene is gone.
	var behind = Array.prototype.filter.call(root.parentElement.children, function (el) {
		return el !== root && !el.inert;
	});
	behind.forEach(function (el) {
		el.inert = true;
	});

	// The camera covers the screen with the picture. On a narrow screen it can only show a
	// slice, so it looks at the man first and turns to the bobber when the fish bites.
	var view = { s: 1, x: 0, y: 0, w: PW, h: PH, focus: 1060 };
	function frame() {
		var w = window.innerWidth;
		var h = window.innerHeight;
		var s = Math.max(w / PW, h / PH);
		view.s = s;
		view.w = PW * s;
		view.h = PH * s;
		view.y = (h - view.h) / 2;
		view.x = Math.min(0, Math.max(w - view.w, w / 2 - view.focus * s));
		cam.style.width = view.w + 'px';
		cam.style.height = view.h + 'px';
		cam.style.transform = 'translate(' + view.x + 'px,' + view.y + 'px)';
		seeRiver();
	}
	// Tell the water which part of the picture is on screen, so a phone draws only that. While
	// the camera glides (1.6 s) it covers everything between where it was and where it is going.
	var seenNow = null;
	var seenTimer = 0;
	function seeRiver() {
		var r = shown();
		var a = Math.min(r.x0, seenNow ? seenNow[0] : r.x0);
		var b = Math.max(r.x1, seenNow ? seenNow[1] : r.x1);
		seenNow = [a, b];
		if (river) river.look(a - 16, b + 16);
		clearTimeout(seenTimer);
		seenTimer = setTimeout(function () {
			seenNow = [r.x0, r.x1];
			if (river) river.look(r.x0 - 16, r.x1 + 16);
		}, 1800);
	}
	function narrow() {
		return window.innerWidth / view.s < 1000;
	}
	function look(x) {
		view.focus = x;
		frame();
	}
	frame();
	// A turned phone or a resized window: jump straight to the new view instead of gliding
	// there for 1.6 s, so the picture never shows the wrong part while the size changes.
	function onResize() {
		if (done) return;
		cam.style.transition = 'none';
		frame();
		void cam.offsetWidth;
		requestAnimationFrame(function () {
			cam.style.transition = '';
		});
	}
	window.addEventListener('resize', onResize);

	// The part of the picture the camera shows, in picture pixels.
	function shown() {
		var w = window.innerWidth;
		var h = window.innerHeight;
		return { x0: -view.x / view.s, x1: (w - view.x) / view.s, y0: -view.y / view.s, y1: (h - view.y) / view.s };
	}

	// Where the swordfish stops: high in the sky, in the middle of what is on screen.
	function fishSpot() {
		var r = shown();
		var vis = r.x1 - r.x0;
		var fw = Math.min(PW * 0.27, vis * 0.76) * FISH_W;
		var fh = fw * FISH_AR;
		var cx = (r.x0 + r.x1) / 2;
		var top = r.y0 + (r.y1 - r.y0) * 0.1;
		return { w: fw, h: fh, x: cx - fw / 2, y: top };
	}
	var fishW = 0;
	function putFish(x, y, w, rot, alpha) {
		// The box keeps its full size and only its scale changes (about the mouth), so the rise is
		// a move the graphics chip can do alone, with no new layout or repaint on every frame.
		var full = fishSpot().w;
		if (full !== fishW) {
			fishW = full;
			fish.style.width = (full / PW) * 100 + '%';
		}
		var bx = x + (w - full) * MOUTH[0];
		var by = y + (w - full) * FISH_AR * MOUTH[1];
		fish.style.transform =
			'translate(' + (bx / PW) * view.w + 'px,' + (by / PH) * view.h + 'px) rotate(' + rot + 'deg) scale(' + w / full + ')';
		fish.style.opacity = alpha;
		// The line now runs from the rod tip to the fish's mouth.
		hook.x = x + w * MOUTH[0];
		hook.y = y + w * FISH_AR * MOUTH[1];
		hook.fish = true;
	}

	// ---- The fishing line: a chain of points under gravity, tied to the rod tip and the hook. ----
	var NP = 26;
	var px = [];
	var py = [];
	var ox = [];
	var oy = [];
	var hook = { x: FLOAT[0], y: FLOAT[1] - 18, fish: false };
	var tension = 0; // 0 slack, 1 tight
	var bob = { x: 0, y: 0 };
	for (var i = 0; i < NP; i++) {
		var k0 = i / (NP - 1);
		px[i] = ox[i] = TIP[0] + (hook.x - TIP[0]) * k0;
		py[i] = oy[i] = TIP[1] + (hook.y - TIP[1]) * k0 + Math.sin(k0 * Math.PI) * 30;
	}
	function lineStep(dt, wind) {
		var ex = hook.fish ? hook.x : hook.x + bob.x;
		var ey = hook.fish ? hook.y : hook.y + bob.y;
		var dx = ex - TIP[0];
		var dy = ey - TIP[1];
		var span = Math.sqrt(dx * dx + dy * dy);
		// a little longer than the straight distance, so it sags; reeling takes the slack out
		var seg = (span * (1.022 - 0.019 * tension)) / (NP - 1);
		var g = 900 * dt * dt;
		for (var i = 1; i < NP - 1; i++) {
			var vx = (px[i] - ox[i]) * 0.97;
			var vy = (py[i] - oy[i]) * 0.97;
			ox[i] = px[i];
			oy[i] = py[i];
			px[i] += vx + wind * dt * dt * Math.sin((i / NP) * Math.PI);
			py[i] += vy + g;
		}
		px[0] = TIP[0];
		py[0] = TIP[1];
		px[NP - 1] = ex;
		py[NP - 1] = ey;
		for (var it = 0; it < 16; it++) {
			for (var j = 0; j < NP - 1; j++) {
				var ax = px[j + 1] - px[j];
				var ay = py[j + 1] - py[j];
				var L = Math.sqrt(ax * ax + ay * ay) || 1e-4;
				var d = ((L - seg) / L) * 0.5;
				if (j > 0) {
					px[j] += ax * d;
					py[j] += ay * d;
				}
				if (j + 1 < NP - 1) {
					px[j + 1] -= ax * d;
					py[j + 1] -= ay * d;
				}
			}
		}
	}
	function drawLine() {
		var d = 'M' + px[0].toFixed(1) + ' ' + py[0].toFixed(1);
		for (var i = 1; i < NP - 1; i++) {
			var mx = (px[i] + px[i + 1]) / 2;
			var my = (py[i] + py[i + 1]) / 2;
			d += ' Q' + px[i].toFixed(1) + ' ' + py[i].toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1);
		}
		d += ' L' + px[NP - 1].toFixed(1) + ' ' + py[NP - 1].toFixed(1);
		line.setAttribute('d', d);
	}
	function settleLine() {
		for (var i = 0; i < 240; i++) lineStep(1 / 60, 0);
		drawLine();
	}

	// ---- The float: it rocks on the water, dips under when the fish bites, and tugs as it is reeled. ----
	var nextRing = 0;
	var tug = 0;
	function floatStep(t, dt) {
		var p = root.getAttribute('data-phase');
		var y = Math.sin(t * 1.7) * 0.7 + Math.sin(t * 2.9) * 0.3;
		var x = 0;
		if (p === 'bite' || p === 'reel') {
			// pulled under, bobbing as the fish fights
			var under = p === 'bite' ? 7 : 4 + Math.sin(t * 9) * 1.6;
			y += under + Math.sin(t * 13) * 1.2;
			x = -Math.min(1, tension) * 7 + tug;
		}
		tug *= Math.max(0, 1 - dt * 6);
		bob.x += (x - bob.x) * Math.min(1, dt * 10);
		bob.y += (y - bob.y) * Math.min(1, dt * 10);
		floatBody.setAttribute('transform', 'translate(' + bob.x.toFixed(2) + ' ' + bob.y.toFixed(2) + ')');
		// rings from the float now and then: gently while it rests, quickly while the fish fights
		if (river && t > nextRing && !hook.fish) {
			var fight = p === 'bite' || p === 'reel';
			river.ripple(FLOAT[0] + bob.x, FLOAT[1], fight ? 0.75 : 0.22);
			nextRing = t + (fight ? 0.55 + Math.random() * 0.3 : 2.4 + Math.random() * 1.6);
		}
	}

	// One loop moves the line and the float until the scene is gone.
	var liveRaf = 0;
	function live() {
		var prev = performance.now();
		var t = 0;
		function step(now) {
			if (done) return;
			var dt = Math.min(0.05, (now - prev) / 1000);
			prev = now;
			t += dt;
			floatStep(t, dt);
			if (angler) {
				angler.update(dt, t, { tension: tension, effort: effort || 0 });
				rodTip();
			}
			var wind = Math.sin(t * 0.7) * 120 + Math.sin(t * 1.9) * 60;
			lineStep(dt / 2, wind);
			lineStep(dt / 2, wind);
			drawLine();
			liveRaf = requestAnimationFrame(step);
		}
		liveRaf = requestAnimationFrame(step);
	}
	settleLine();

	// A splash of drops where the fish leaves the water.
	function splash() {
		if (reduced) return;
		if (river) return river.splash(FLOAT[0], FLOAT[1]);
		for (var i = 0; i < 16; i++) {
			var d = document.createElement('i');
			drops.appendChild(d);
			var a = (-Math.PI / 2) + (Math.random() - 0.5) * 2.2;
			var v = 70 + Math.random() * 140;
			var dx = Math.cos(a) * v;
			var dy = Math.sin(a) * v;
			var size = 3 + Math.random() * 6;
			d.style.width = d.style.height = size + 'px';
			d.animate(
				[
					{ transform: 'translate(0,0)', opacity: 1 },
					{ transform: 'translate(' + dx * 0.6 + 'px,' + dy + 'px)', opacity: 0.9, offset: 0.45 },
					{ transform: 'translate(' + dx + 'px,' + (dy + 160) + 'px)', opacity: 0 }
				],
				{ duration: 900 + Math.random() * 500, easing: 'cubic-bezier(0.2,0.6,0.4,1)', fill: 'forwards' }
			);
		}
	}

	// ---- 1. Load: the two pictures, and the fonts for the words. ----
	var progress = 0;
	var shownPct = 0;
	function setPct(v) {
		progress = Math.max(progress, v);
	}
	var tick = setInterval(function () {
		shownPct += (progress - shownPct) * 0.25;
		if (progress - shownPct < 0.5) shownPct = progress;
		pct.textContent = Math.round(shownPct) + '%';
		loadBar.style.transform = 'scaleX(' + Math.max(0.04, shownPct / 100) + ')';
	}, 60);
	function ready(img) {
		return new Promise(function (res) {
			if (img.complete && img.naturalWidth) return res();
			img.addEventListener('load', res, { once: true });
			img.addEventListener('error', res, { once: true });
		}).then(function () {
			return img.decode ? img.decode().catch(function () {}) : null;
		});
	}
	// The live water: only with motion on and WebGL working. It is one more part of the load,
	// but never holds the scene up for long.
	function canGL() {
		try {
			var c = document.createElement('canvas');
			return !!(c.getContext('webgl2') || c.getContext('webgl'));
		} catch (e) {
			return false;
		}
	}
	var water = null;
	// The larger photo for the water on big, sharp screens.
	var big = window.innerHeight * (PW / PH) * Math.min(window.devicePixelRatio || 1, 1.75) > 1900;
	function plateFor(n) {
		// The single-file preview keeps only one copy of each photo: fall back to what is there.
		return (
			world.getAttribute('data-plate' + (big ? '2' : '1') + (n ? 'n' : '')) ||
			world.getAttribute('data-plate1' + (n ? 'n' : '')) ||
			(n ? null : plate.getAttribute('src'))
		);
	}
	if (!reduced && window.__loadRiver && canGL()) {
		water = new Promise(function (res) {
			var small = window.innerWidth < 700 || window.matchMedia('(pointer: coarse)').matches;
			window
				.__loadRiver()
				.then(function (startRiver) {
					if (done) return res();
					river = startRiver(world, {
						plate: plateFor(night),
						night: night,
						maps: world.getAttribute('data-maps'),
						phone: small,
						onReady: function () {
							root.classList.add('has-gl');
							res();
						},
						onFail: function () {
							river = null;
							root.classList.remove('has-gl');
							res();
						},
						// Too slow to keep up: fade back to the still photo and let the reel stay quick.
						onSlow: function () {
							var r = river;
							river = null;
							root.classList.remove('has-gl');
							var c = world.querySelector('.op-gl');
							if (c) c.classList.remove('is-on');
							setTimeout(function () {
								if (r) r.dispose();
							}, 900);
						}
					});
					if (!river) res();
					else seeRiver();
				})
				.catch(function () {
					res();
				});
			setTimeout(res, 5000);
		});
	}
	// The live water (three.js) is not part of the wait: the scene starts once the photo, the
	// fish and the fonts are in, and gives the water at most 1.2 s more. If it isn't ready by
	// then it fades in over the photo when it is.
	var parts = [ready(plate), ready(fishImg), document.fonts && document.fonts.ready ? document.fonts.ready : null];
	var count = 0;
	parts.forEach(function (p) {
		Promise.resolve(p).then(function () {
			count++;
			setPct((count / parts.length) * 100);
		});
	});
	// The picture is the largest part: let the bar creep while it arrives.
	var creep = setInterval(function () {
		if (progress < 70) setPct(progress + 4);
	}, 120);
	var t0 = Date.now();
	var started = false;
	function start() {
		if (started || done) return;
		started = true;
		clearInterval(creep);
		setPct(100);
		// Keep the loading screen up long enough to read, and no longer.
		later(
			function () {
				clearInterval(tick);
				if (done) return;
				reduced ? still() : viewScene();
			},
			Math.max(0, 650 - (Date.now() - t0))
		);
	}
	Promise.all(parts.map(function (p) { return Promise.resolve(p); })).then(function () {
		if (!water) return start();
		Promise.race([water, new Promise(function (res) { later(res, 1200); })]).then(start);
	});
	// Never leave the visitor waiting on a slow network: go on after 8 seconds.
	later(start, 8000);

	// ---- The setting changes while the scene is open: change with it, and say so. ----
	// A small note at the top shows what is happening and how far along it is; the new
	// pictures load first, then the scene fades from one look to the other.
	var sw = root.querySelector('[data-switch]');
	var swText = root.querySelector('[data-switch-text]');
	var swBar = root.querySelector('[data-switch-bar]');
	var swTurn = 0;
	var swHide = 0;
	function note(text, part, isDone) {
		clearTimeout(swHide);
		sw.hidden = false;
		sw.classList.toggle('is-done', !!isDone);
		swText.textContent = text;
		swBar.style.transform = 'scaleX(' + Math.max(0.05, part) + ')';
		requestAnimationFrame(function () {
			sw.classList.add('is-on');
		});
	}
	function noteAway(ms) {
		swHide = setTimeout(function () {
			sw.classList.remove('is-on');
			swHide = setTimeout(function () {
				sw.hidden = true;
			}, 320);
		}, ms);
	}
	function loadOne(url) {
		return new Promise(function (res) {
			if (!url) return res();
			var im = new Image();
			im.onload = im.onerror = function () {
				(im.decode ? im.decode().catch(function () {}) : Promise.resolve()).then(res);
			};
			im.src = url;
		});
	}
	function switchLook(n) {
		if (done || n === night) return;
		var turn = ++swTurn;
		// Still loading: the loading screen covers the change, so just swap.
		if (!started) {
			setLook(n);
			// the water may still be loading its first photo: give it the new one once it's up
			Promise.resolve(water).then(function () {
				if (river && !done) river.setPlate(plateFor(night), night, 0).catch(function () {});
			});
			return;
		}
		// Hold the old photo on top until the new pictures are ready, then fade it away.
		var pic = plate.parentNode;
		var old = world.querySelector('.op-plate-old');
		if (!old) {
			old = document.createElement('img');
			old.className = 'op-plate-old';
			old.alt = '';
			old.src = plate.currentSrc || plate.src;
			pic.parentNode.insertBefore(old, pic.nextSibling);
		}
		old.style.transition = 'none';
		old.style.opacity = '1';
		var words = sw.getAttribute(n ? 'data-to-night' : 'data-to-day');
		var urls = [plateFor(n), fishSrc(n)];
		Array.prototype.forEach.call(lit, function (el) {
			urls.push(el.getAttribute(n ? 'data-night-href' : 'data-day-href'));
		});
		// the photo the page itself shows, at the size the browser picked
		var still = plate.currentSrc || plate.src;
		var two = ['data-plate2', 'data-plate2n'].some(function (a) {
			return new URL(world.getAttribute(a), location.href).href === still;
		});
		urls.push(world.getAttribute('data-plate' + (two ? '2' : '1') + (n ? 'n' : '')) || plateFor(n));
		urls = urls.filter(function (u, i) {
			return u && urls.indexOf(u) === i;
		});
		var got = 0;
		note(words + ' 0%', 0);
		Promise.all(
			urls.map(function (u) {
				return loadOne(u).then(function () {
					got++;
					if (turn === swTurn) note(words + ' ' + Math.round((got / urls.length) * 100) + '%', got / urls.length);
				});
			})
		).then(function () {
			if (turn !== swTurn || done) return;
			var ms = reduced ? 0 : 900;
			if (river) river.setPlate(plateFor(n), n, ms).catch(function () {});
			// the man, the fish and the words change halfway through the fade
			setTimeout(function () {
				if (turn === swTurn) setLook(n);
			}, ms / 2);
			requestAnimationFrame(function () {
				old.style.transition = ms ? 'opacity ' + ms + 'ms cubic-bezier(0.4, 0, 0.2, 1)' : 'none';
				old.style.opacity = '0';
			});
			setTimeout(function () {
				if (turn !== swTurn) return;
				if (old.parentNode) old.parentNode.removeChild(old);
				var on = sw.getAttribute(n ? 'data-night-on' : 'data-day-on');
				note(on, 1, true);
				say.textContent = on;
				noteAway(1400);
			}, ms + 60);
		});
	}
	function onScheme(e) {
		switchLook(e.matches);
	}
	if (darkMq.addEventListener) darkMq.addEventListener('change', onScheme);
	else if (darkMq.addListener) darkMq.addListener(onScheme);

	// The picture shifts a few pixels with a mouse, near things more than far ones.
	function onPoint(e) {
		if (!river || e.pointerType !== 'mouse') return;
		river.tilt((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
	}
	window.addEventListener('pointermove', onPoint);

	// ---- 2. The view: about two seconds to take it in. ----
	function viewScene() {
		phase('view');
		live();
		later(bite, 2600);
	}

	// ---- 3. The bite: "!" "!", the camera turns to the bobber, and the scene holds still. ----
	function bite() {
		if (done) return;
		look(560);
		phase('bite');
		if (angler) angler.startle();
		later(function () {
			if (done) return;
			phase('reel');
			// On a narrow screen the bobber and the man don't fit together: watch the man reel.
			if (narrow()) look(1090);
			say.textContent = reel.querySelector('.op-bite').innerText + ' ' + reel.querySelector('.op-how').innerText;
			reelBtn.focus({ preventScroll: true });
			drain();
		}, 900);
	}

	// ---- 4. The reel: each press adds effort, and it drains while the visitor rests. ----
	var effort = 0;
	var pulling = false;
	var last = 0;
	var raf = 0;
	function show() {
		bar.firstElementChild.style.setProperty('--effort', effort.toFixed(3));
		bar.setAttribute('aria-valuenow', String(Math.round(effort * 100)));
	}
	function drain() {
		var prev = performance.now();
		function step(now) {
			if (done || root.getAttribute('data-phase') !== 'reel') return;
			var dt = Math.min(0.1, (now - prev) / 1000);
			prev = now;
			if (pulling) {
				// It drains faster the closer it gets to the top, so the last stretch takes effort.
				effort = Math.max(0, effort - dt * (0.1 + effort * 0.18));
				show();
				tension = Math.min(1, 0.35 + effort * 0.75);
			}
			raf = requestAnimationFrame(step);
		}
		raf = requestAnimationFrame(step);
	}
	function pull(step) {
		if (done || root.getAttribute('data-phase') !== 'reel') return;
		var now = performance.now();
		if (now - last < 45) return; // one press is one press
		last = now;
		if (!pulling) {
			pulling = true;
			reel.classList.add('is-pulling');
		}
		effort = Math.min(1, effort + (step || 0.085));
		if (angler) angler.act();
		show();
		tension = Math.min(1, 0.35 + effort * 0.75);
		tug = -3;
		if (river) river.ripple(FLOAT[0] + bob.x, FLOAT[1], 0.6 + effort * 1.1);
		if (!reduced) {
			world.animate(
				[{ translate: '0 0' }, { translate: (Math.random() < 0.5 ? -3 : 3) + 'px 2px' }, { translate: '0 0' }],
				{ duration: 140, easing: 'ease-out' }
			);
		}
		if (effort >= 1) land();
	}
	function onSpace(e) {
		if (e.key !== ' ' && e.key !== 'Spacebar') return;
		if (done || root.getAttribute('data-phase') !== 'reel') return;
		var t = e.target;
		// Space on Skip or a clue button means that button, not the reel.
		var hit = t && t.closest && t.closest('a, button');
		if (hit && hit !== reelBtn) return;
		e.preventDefault();
		lastInput = performance.now();
		if (e.repeat) return;
		pull();
	}
	document.addEventListener('keydown', onSpace);
	// Taps anywhere on the scene count, except on the buttons that lead away.
	root.addEventListener('pointerdown', function (e) {
		if (e.button) return;
		var t = e.target;
		// The press can land on the label inside the reel button; that still counts.
		var hit = t.closest && t.closest('a, button');
		if (hit && hit !== reelBtn) return;
		lastInput = performance.now();
		pull();
	});
	// Space and taps were already counted above. Any other press of the button (Enter,
	// VoiceOver, Switch Control, Voice Control) counts as a bigger pull, so three land the fish.
	var lastInput = 0;
	reelBtn.addEventListener('click', function (e) {
		e.preventDefault();
		if (performance.now() - lastInput > 400) pull(0.34);
	});

	// ---- 5. The catch: the swordfish leaves the water and stops in the sky. ----
	function land() {
		phase('caught');
		if (angler) angler.win();
		if (narrow()) look(560);
		cancelAnimationFrame(raf);
		say.textContent = '';
		var to = fishSpot();
		var fromW = to.w * 0.12;
		var from = { x: FLOAT[0] - fromW * MOUTH[0], y: FLOAT[1] - fromW * FISH_AR * MOUTH[1], w: fromW };
		splash();
		tension = 1;
		floatEl.classList.add('is-gone');
		// the camera leans in a little as the fish rises
		if (!reduced && cam.animate) {
			cam.style.transformOrigin = (-view.x + window.innerWidth / 2) + 'px ' + (-view.y + window.innerHeight * 0.2) + 'px';
			cam.animate([{ scale: '1' }, { scale: '1.03' }], { duration: 1700, easing: 'cubic-bezier(0.3,0,0.2,1)', fill: 'forwards' });
		}
		var t1 = performance.now();
		var D = 1500;
		function ease(k) {
			// Fast out of the water, a small rise past the spot, and back.
			return k < 0.75 ? 1.08 * (1 - Math.pow(1 - k / 0.75, 3)) : 1.08 - 0.08 * Math.sin(((k - 0.75) / 0.25) * Math.PI / 2);
		}
		function step(now) {
			if (done) return;
			var k = Math.min(1, (now - t1) / D);
			var e = ease(k);
			var w = from.w + (to.w - from.w) * Math.min(1, e);
			var x = from.x + (to.x - from.x) * Math.min(1, e);
			var y = from.y + (to.y - from.y) * e;
			putFish(x, y, w, (1 - Math.min(1, e)) * -18, Math.min(1, k * 4));
			if (k < 1) requestAnimationFrame(step);
			else arrived();
		}
		requestAnimationFrame(step);
	}
	function arrived() {
		fish.classList.add('is-up');
		var to = fishSpot();
		putFish(to.x, to.y, to.w, 0, 1);
		placeWords(to);
		caught.classList.add('is-on');
		say.textContent = caught.querySelector('.op-line-text').textContent;
		later(function () {
			next.focus({ preventScroll: true });
		}, 300);
		// No timer: the visitor goes on when they are ready (button, tap, scroll or a key).
		goOn = true;
	}
	// The line sits just under the fish.
	function placeWords(to) {
		var y = view.y + ((to.y + to.h) / PH) * view.h + 8;
		caught.style.top = Math.min(y, window.innerHeight - caught.offsetHeight - 92) + 'px';
	}
	function onResizeCaught() {
		if (done || root.getAttribute('data-phase') !== 'caught' || !fish.classList.contains('is-up')) return;
		var to = fishSpot();
		putFish(to.x, to.y, to.w, 0, 1);
		placeWords(to);
	}
	window.addEventListener('resize', onResizeCaught);

	// ---- Reduce Motion: the catch, still, with a button to go on. ----
	function still() {
		look(560);
		phase('caught');
		fish.classList.add('is-up');
		var to = fishSpot();
		putFish(to.x, to.y, to.w, 0, 1);
		floatEl.classList.add('is-gone');
		tension = 1;
		settleLine();
		placeWords(to);
		caught.classList.add('is-on');
		say.textContent = caught.querySelector('.op-line-text').textContent;
		later(function () {
			next.focus({ preventScroll: true });
		}, 80);
		goOn = true;
	}

	function release() {
		window.removeEventListener('wheel', stopScroll);
		window.removeEventListener('touchmove', stopScroll);
		window.removeEventListener('scroll', toTop);
		document.removeEventListener('keydown', stopKeys);
		document.removeEventListener('keydown', onKey);
		timers.forEach(clearTimeout);
		clearTimeout(seenTimer);
		clearInterval(tick);
		clearInterval(creep);
		cancelAnimationFrame(raf);
		cancelAnimationFrame(liveRaf);
		window.removeEventListener('pointermove', onPoint);
		html.style.paddingRight = '';
		behind.forEach(function (el) {
			el.inert = false;
		});
		html.classList.remove('pond-open', 'pond-hold');
		window.__pondOpened = true;
		try {
			sessionStorage.setItem('scene-seen', '1');
		} catch (e) {}
	}
	function finish(focusId) {
		root.hidden = true;
		if (river) river.dispose();
		river = null;
		toTop();
		var el = focusId && document.getElementById(focusId);
		if (el) {
			el.setAttribute('tabindex', '-1');
			el.focus({ preventScroll: true });
		}
	}
	// Fade the scene away and land on the first page.
	function leave(ms, focusId, quick) {
		if (done) return;
		done = true;
		release();
		root.classList.add('is-fading');
		if (quick) root.classList.add('is-skip');
		setTimeout(function () {
			finish(focusId);
		}, reduced ? 50 : ms);
	}
	function onKey(e) {
		if (e.key === 'Escape') leave(500, 'intro-title', true);
	}
	document.addEventListener('keydown', onKey);
	skip.addEventListener('click', function () {
		leave(500, 'intro-title', true);
	});
	next.addEventListener('click', function () {
		leave(900, 'intro-title');
	});
	root.addEventListener('click', function (e) {
		if (!goOn || done) return;
		if (e.target.closest && e.target.closest('a, button, input, label')) return;
		leave(900, 'intro-title');
	});
	Array.prototype.forEach.call(root.querySelectorAll('[data-clue]'), function (go) {
		var id = go.getAttribute('data-clue');
		go.addEventListener('click', function (e) {
			if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
			if (id === 'about') return leave(900, 'intro-title');
			// My projects, My story and My resume open their own pages: the scene steps aside at once.
			if (done) return;
			done = true;
			release();
			finish(null);
		});
	});

	// The home page calls this when it is left (any way: a link, Back, a swipe), so the scene's
	// scroll locks, loops and listeners never stay behind on the next page.
	return function destroy() {
		if (!done) {
			done = true;
			release();
		}
		if (river) river.dispose();
		river = null;
		window.removeEventListener('touchstart', onTouchStart);
		window.removeEventListener('resize', onResize);
		window.removeEventListener('resize', onResizeCaught);
		document.removeEventListener('keydown', onSpace);
		if (darkMq.removeEventListener) darkMq.removeEventListener('change', onScheme);
		else if (darkMq.removeListener) darkMq.removeListener(onScheme);
	};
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
