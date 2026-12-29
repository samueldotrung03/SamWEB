// The Dark Version switch's brush (Dec 29, his ask: "a paint brush from Van Gogh" that starts at
// his photo and spreads over the whole page, realistic and smooth on phones).
//
// A press lays oil paint over the page, stroke by stroke, starting at the photo's bottom left
// corner and winding outward the way the swirls in the painting behind the photo do: deep blues
// with touches of yellow on the way to night, creams and pale blues on the way to day. Once the
// page is covered, the look changes underneath and the paint is wiped away with the same brush,
// so the page in its new look shows through. Everything is drawn on one canvas at the screen's
// own sharpness (up to 2 pixels per point), from a set of strokes painted once per look and then
// only placed and turned, so each frame costs a dozen or so picture copies.
//
// window.__paint(button) is called by the switch's click handler in src/app.html, which falls
// back to the plain change when this hasn't loaded. Reduce Motion, or no canvas, also gets the
// plain change; a tap, a scroll or a key during the brush finishes it at once.
// Kept free of imports and outside names: the single-file preview inlines it with toString().
export function initPaint() {
	var w = window;
	if (w.__paint) return;
	var d = document.documentElement;
	var LOOKS = {
		// paint runs from dark to light; the lit side of a stroke takes the lighter end
		dark: {
			ground: '#12151c',
			paint: [
				'#0a1230',
				'#0f1b42',
				'#152858',
				'#1b336b',
				'#223f80',
				'#2a4c94',
				'#3459a6',
				'#4469b4',
				'#5b80c3',
				'#7698cf'
			],
			accent: ['#e6bf45', '#f2d672', '#cf9c2e', '#2f6f86', '#c8daf3'],
			gold: ['#6e5012', '#8f6a1c', '#b38a2a', '#d4a93a', '#e8c452', '#f3d97c', '#f8e8ad'],
			lit: 'rgba(220, 232, 255, 0.6)',
			shade: 'rgba(3, 6, 18, 0.55)'
		},
		light: {
			ground: '#fbf8f1',
			paint: [
				'#d8c7a0',
				'#e3d3b0',
				'#ebdfc2',
				'#f1e8d3',
				'#f6f0e2',
				'#faf6ec',
				'#fffcf5',
				'#e4ecf6',
				'#d6e4f4',
				'#c7daf0'
			],
			accent: ['#e7c35a', '#d4a943', '#9dc0e6', '#f3d78a', '#b9cfa0'],
			gold: ['#b38b2c', '#c9a03e', '#ddb653', '#ebc96f', '#f2d78e', '#f7e5b2', '#fbf1d6'],
			lit: 'rgba(255, 255, 255, 0.85)',
			shade: 'rgba(150, 122, 80, 0.16)'
		}
	};
	var stamps = {};
	var unit = 0;
	var dpr = 1;
	var running = null;
	var KINDS = 24;

	// A small, repeatable random sequence, so the same strokes come out each time.
	function rng(seed) {
		var s = seed >>> 0;
		return function () {
			s = (s * 1664525 + 1013904223) >>> 0;
			return s / 4294967296;
		};
	}
	function size() {
		var vw = w.innerWidth;
		var vh = w.innerHeight || d.clientHeight;
		return {
			vw: vw,
			vh: vh,
			u: Math.max(34, Math.min(104, Math.min(vw, vh) / 8.5)),
			// 2 points per pixel at most: sharp on every screen we tried; 3 on phones cost twice the time a frame
			dpr: Math.min(2, w.devicePixelRatio || 1)
		};
	}

	// One brush stroke, painted on its own small canvas: a curved band that lands thick and lifts
	// thin, made of a body of paint, dozens of bristle lines in nearby colors, a lit ridge on the
	// upper edge, a shadow on the lower one, and dry bristles that run on past its end.
	function stroke(look, len, wid, bend, R, gold) {
		var L = LOOKS[look];
		var pad = wid * 0.6;
		var sag = bend * len * 0.5;
		var W = len + pad * 2;
		var H = wid + Math.abs(sag) + pad * 2;
		var c = document.createElement('canvas');
		c.width = Math.ceil(W * dpr);
		c.height = Math.ceil(H * dpr);
		var g = c.getContext('2d');
		g.scale(dpr, dpr);
		g.lineCap = 'round';
		var oy = pad + wid / 2 + (sag > 0 ? 0 : -sag);
		var N = 28;
		function at(s, off) {
			var y = oy + sag * 4 * s * (1 - s);
			// tangent of the bend, for the offset across the stroke
			var dy = sag * 4 * (1 - 2 * s);
			var nl = Math.hypot(len, dy);
			var nx = -dy / nl;
			var ny = len / nl;
			var wd = width(s);
			return [pad + s * len + nx * off * wd, y + ny * off * wd];
		}
		function width(s) {
			// the brush lands round and full, then thins as it lifts
			var head = s < 0.16 ? 0.3 + 0.7 * Math.sqrt(s / 0.16) : 1;
			var tail = s > 0.45 ? 1 - 0.4 * Math.pow((s - 0.45) / 0.55, 1.4) : 1;
			return wid * head * tail;
		}
		// a few strokes are yellow, like the stars and lamps in the painting; the rest lean to the
		// deeper end of the blues (or the creams by day)
		var pal = gold ? L.gold : L.paint;
		var n = pal.length;
		var mid = gold ? 2 + Math.floor(R() * 3) : 1 + Math.floor(R() * (n - 4));
		// a bristle's colour: lighter toward the lit upper edge, darker below, with some spread
		function tone(off) {
			var i = Math.round(mid - off * 3.4 + (R() - 0.5) * 4.2);
			return pal[Math.max(0, Math.min(n - 1, i))];
		}
		var second = R() < 0.3 ? L.accent[Math.floor(R() * L.accent.length)] : tone(0);
		// body: a band whose edges waver gently
		var ph1 = R() * 6;
		var ph2 = R() * 6;
		var bodyEnd = 0.8 + R() * 0.08;
		g.beginPath();
		var k;
		for (k = 0; k <= N; k++) {
			var p = at((k / N) * bodyEnd, -0.48 + Math.sin(k * 0.5 + ph1) * 0.02);
			k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]);
		}
		for (k = N; k >= 0; k--) {
			var q = at((k / N) * bodyEnd, 0.48 + Math.sin(k * 0.45 + ph2) * 0.02);
			g.lineTo(q[0], q[1]);
		}
		g.closePath();
		// the paint underneath is a little darker, so the gaps between bristles read as grooves
		g.fillStyle = pal[Math.max(0, mid - 2)];
		g.fill();
		// bristles: close-packed lines along the stroke, so the paint reads as streaks, in the base
		// and its neighbours; a band of them may carry a second colour; some break up near the end
		var B = Math.max(20, Math.round(wid / 0.85));
		var band0 = R() < 0.55 ? Math.floor(R() * B * 0.7) : -1;
		var band1 = band0 + Math.floor(B * (0.12 + R() * 0.22));
		for (var b = 0; b < B; b++) {
			var off = b / (B - 1) - 0.5 + (R() - 0.5) * 0.015;
			var col = b >= band0 && b <= band1 ? second : tone(off);
			if (R() < 0.04) col = L.accent[Math.floor(R() * L.accent.length)];
			var s0 = R() * 0.08;
			var s1 = 0.72 + R() * 0.34;
			g.strokeStyle = col;
			g.globalAlpha = 0.7 + R() * 0.3;
			g.lineWidth = (0.55 + R() * 0.9) * (wid / 34);
			g.beginPath();
			var on = false;
			for (k = 0; k <= N; k++) {
				var s = s0 + ((s1 - s0) * k) / N;
				// dry brush: near the end the bristle skips
				if (s > 0.7 && R() < 0.16) {
					on = false;
					continue;
				}
				var r = at(Math.min(s, 1.04), off * (s > 1 ? 1.1 : 1));
				on ? g.lineTo(r[0], r[1]) : g.moveTo(r[0], r[1]);
				on = true;
			}
			g.stroke();
		}
		// ridge: light catches the upper edge of the thick paint, shadow under the lower one
		function edge(o, color, lw, from, to) {
			g.strokeStyle = color;
			g.lineWidth = lw;
			g.globalAlpha = 1;
			g.beginPath();
			var ph = R() * 6;
			for (var j = 0; j <= N; j++) {
				var s = from + ((to - from) * j) / N;
				var e = at(s, o + Math.sin(j * 0.22 + ph) * 0.02);
				j ? g.lineTo(e[0], e[1]) : g.moveTo(e[0], e[1]);
			}
			g.stroke();
		}
		edge(-0.36, L.lit, Math.max(0.8, wid / 22), 0.04, 0.62 + R() * 0.2);
		edge(-0.18, L.lit, Math.max(0.5, wid / 40), 0.1 + R() * 0.1, 0.45 + R() * 0.2);
		edge(0.42, L.shade, Math.max(0.8, wid / 18), 0.06, 0.85);
		g.globalAlpha = 1;
		return { c: c, w: W, h: H, len: len };
	}
	function build(look) {
		var R = rng(look === 'dark' ? 19 : 23);
		var list = [];
		// 24 strokes of mixed length and width, short dabs to long sweeps; the first 2 are yellow
		for (var i = 0; i < KINDS; i++) {
			var len = unit * (0.6 + R() * 1.4);
			var wid = unit * (0.2 + R() * 0.2);
			var bend = (R() - 0.5) * 0.55;
			list.push(stroke(look, len, wid, bend, R, i < 2));
		}
		return list;
	}
	function ready() {
		var z = size();
		if (z.u !== unit || z.dpr !== dpr) {
			unit = z.u;
			dpr = z.dpr;
			stamps = {};
		}
		if (!stamps.dark) stamps.dark = build('dark');
		if (!stamps.light) stamps.light = build('light');
	}
	// Where each stroke goes: a loose grid over the screen, each stroke turned along a swirling
	// flow around the start point, and laid down in order of distance from it.
	function plan(z, x0, y0, R) {
		var far = Math.max(
			Math.hypot(x0, y0),
			Math.hypot(z.vw - x0, y0),
			Math.hypot(x0, z.vh - y0),
			Math.hypot(z.vw - x0, z.vh - y0)
		);
		var gap = unit * 0.5;
		var list = [];
		for (var y = -unit; y < z.vh + unit; y += gap) {
			for (var x = -unit; x < z.vw + unit; x += gap) {
				var px = x + (R() - 0.5) * gap;
				var py = y + (R() - 0.5) * gap;
				var dx = px - x0;
				var dy = py - y0;
				var dist = Math.hypot(dx, dy);
				var swirl = Math.atan2(dy, dx) + Math.PI / 2 - 0.35;
				var wave =
					Math.sin(px / (unit * 3.1) + Math.cos(py / (unit * 2.3)) * 1.6) * 0.7 +
					Math.sin(py / (unit * 4.7)) * 0.4;
				list.push({
					x: px,
					y: py,
					a: swirl + wave + (R() - 0.5) * 0.3,
					k: Math.floor(R() * KINDS),
					s: 0.85 + R() * 0.35,
					// the last strokes land at 85% of the time, so the far corner is covered in step
					t: Math.min(0.85, Math.max(0, (dist / far + (R() - 0.5) * 0.07) * 0.85))
				});
			}
		}
		list.sort(function (p, q) {
			return p.t - q.t;
		});
		return { list: list, far: far };
	}

	function paint(button) {
		var calm = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var T = w.__theme;
		if (!T || calm) return T && T.toggle();
		if (running) running.finish();
		var toDark = !T.isDark();
		var look = toDark ? 'dark' : 'light';
		ready();
		var z = size();
		var cv = document.createElement('canvas');
		var g = cv.getContext && cv.getContext('2d');
		if (!g) return T.toggle();
		cv.width = Math.ceil(z.vw * dpr);
		cv.height = Math.ceil(z.vh * dpr);
		cv.setAttribute('aria-hidden', 'true');
		cv.style.cssText =
			'position:fixed;left:0;top:0;width:' +
			z.vw +
			'px;height:' +
			z.vh +
			'px;z-index:2147483000;pointer-events:none;contain:strict';
		g.scale(dpr, dpr);
		var from = button.getAttribute('data-paint-from');
		var el = (from && document.querySelector(from)) || button;
		var r = el.getBoundingClientRect();
		var x0 = Math.min(z.vw, Math.max(0, el === button ? r.left + r.width / 2 : r.left));
		var y0 = Math.min(z.vh, Math.max(0, el === button ? r.top + r.height / 2 : r.bottom));
		var P = plan(z, x0, y0, rng(Math.floor(Math.random() * 1e9)));
		var list = P.list;
		var set = stamps[look];
		var ground = LOOKS[look].ground;
		// Shorter than it was (Dec 29 visitor test: the page was gone too long); the first strokes
		// come quickly so a release shows paint at once.
		var LAY = 760;
		var WIPE = 560;
		var FADE = 180;
		var t0 = 0;
		var laid = 0;
		var wiped = 0;
		var groundR = 0;
		var wipeR = 0;
		var restart = false;
		var switched = false;
		var done = false;
		var raf = 0;
		document.body.appendChild(cv);
		// lets other moving parts (the light on the slider's words) rest while the brush runs
		d.classList.add('painting');

		function put(p, scale) {
			var st = set[p.k];
			var sc = p.s * scale;
			g.setTransform(
				dpr * Math.cos(p.a) * sc,
				dpr * Math.sin(p.a) * sc,
				-dpr * Math.sin(p.a) * sc,
				dpr * Math.cos(p.a) * sc,
				p.x * dpr,
				p.y * dpr
			);
			g.drawImage(st.c, -st.w / 2, -st.h / 2, st.w, st.h);
		}
		// Fill only the band between two circles round the start point, so each frame touches
		// just the newly reached pixels rather than the whole disc again.
		function ring(r0, r1) {
			g.setTransform(dpr, 0, 0, dpr, 0, 0);
			g.beginPath();
			g.arc(x0, y0, r1, 0, Math.PI * 2);
			if (r0 > 0) g.arc(x0, y0, r0, 0, Math.PI * 2, true);
			g.fill();
		}
		// Paint already passed gets a solid ground under the strokes, so no gap shows through.
		// Its outer edge fades over under a stroke's length, so no hard circle shows between strokes.
		var fadeW = unit * 0.8;
		var clear = ground.replace(/^#(..)(..)(..)$/, function (m, a, b, c) {
			return 'rgba(' + parseInt(a, 16) + ',' + parseInt(b, 16) + ',' + parseInt(c, 16) + ',0)';
		});
		function underlay(r0, r1) {
			var soft = g.createRadialGradient(x0, y0, Math.max(0, r1 - fadeW), x0, y0, r1);
			soft.addColorStop(0, ground);
			soft.addColorStop(1, clear);
			g.globalCompositeOperation = 'destination-over';
			g.fillStyle = soft;
			ring(Math.max(0, r0 - fadeW), r1);
			g.globalCompositeOperation = 'source-over';
		}
		// At most this many strokes a frame: a slow frame then spreads its catch-up over the next
		// few, rather than drawing a pile at once and making the frame after it slower still.
		var BUDGET = 40;
		function flip() {
			if (switched) return;
			switched = true;
			T.toggle();
		}
		function finish() {
			if (done) return;
			done = true;
			cancelAnimationFrame(raf);
			flip();
			stops.forEach(function (k) {
				w.removeEventListener(k, stop, { capture: true, passive: true });
			});
			if (cv.parentNode) cv.parentNode.removeChild(cv);
			d.classList.remove('painting');
			if (running === me) running = null;
		}
		function frame(now) {
			if (done) return;
			if (!t0) t0 = now;
			if (restart) {
				restart = false;
				t0 = now - LAY;
			}
			var e = now - t0;
			if (e < LAY) {
				var p = 1 - Math.pow(1 - e / LAY, 1.7);
				var n = 0;
				while (laid < list.length && list[laid].t <= p && n++ < BUDGET) put(list[laid++], 1);
				// the ground follows a little behind the strokes actually laid (a slow device lays them
				// later than planned), and reaches the far corner just after them
				var front = laid ? list[laid - 1].t : 0;
				var gr = (front / 0.85) * P.far * 0.9;
				if (gr - groundR > unit * 1.2) {
					underlay(groundR, gr);
					groundR = gr;
				}
			} else if (!switched) {
				// strokes a slow phone hasn't reached yet go on, a few frames more, before the change
				var c = 0;
				while (laid < list.length && c++ < BUDGET) put(list[laid++], 1);
				if (laid < list.length) {
					raf = requestAnimationFrame(frame);
					return;
				}
				g.setTransform(dpr, 0, 0, dpr, 0, 0);
				g.globalCompositeOperation = 'destination-over';
				g.fillStyle = ground;
				g.fillRect(0, 0, z.vw, z.vh);
				g.globalCompositeOperation = 'source-over';
				// covered: change the page underneath, then wipe the paint off from the same corner
				flip();
				// the change itself can make this frame slow; start the wipe's clock on the next one
				restart = true;
			} else if (e < LAY + WIPE) {
				var q = 1 - Math.pow(1 - (e - LAY) / WIPE, 1.5);
				g.globalCompositeOperation = 'destination-out';
				var m = 0;
				// every other stroke lifts the paint in a brush shape; the ring behind clears the rest
				while (wiped < list.length && list[wiped].t <= q && m++ < BUDGET) {
					if (wiped % 2 === 0) put(list[wiped], 1.3);
					wiped++;
				}
				var wr = q * (P.far + unit);
				if (wr > wipeR) {
					ring(wipeR, wr);
					wipeR = wr;
				}
				g.globalCompositeOperation = 'source-over';
			} else if (e < LAY + WIPE + FADE) {
				cv.style.opacity = String(1 - (e - LAY - WIPE) / FADE);
			} else {
				return finish();
			}
			raf = requestAnimationFrame(frame);
		}
		var me = { finish: finish };
		running = me;
		var stops = ['pointerdown', 'wheel', 'touchmove', 'keydown'];
		// A held key repeating, or the trackpad swipe on the slider that started this, isn't a
		// reason to stop the brush.
		function stop(e) {
			if (e.type === 'keydown' && e.repeat) return;
			if (e.type === 'wheel' && e.target && e.target.closest && e.target.closest('[data-slide]'))
				return;
			finish();
		}
		stops.forEach(function (k) {
			w.addEventListener(k, stop, { capture: true, passive: true });
		});
		raf = requestAnimationFrame(frame);
	}

	// Get the strokes and the photo's other picture ready ahead of a press, once the page is calm:
	// the opening scene has closed, the browser is idle and the switch is near the screen.
	function warm(button) {
		var idle =
			w.requestIdleCallback ||
			function (f) {
				return setTimeout(f, 300);
			};
		idle(function () {
			ready();
		});
		var from = button.getAttribute('data-paint-from');
		var el = from && document.querySelector(from);
		if (!el || el.__warm) return;
		el.__warm = true;
		Array.prototype.forEach.call(
			el.querySelectorAll('picture source[srcset], picture img'),
			function (x) {
				var u = (x.getAttribute('srcset') || x.getAttribute('src') || '')
					.split(',')[0]
					.trim()
					.split(' ')[0];
				if (u) new Image().src = u;
			}
		);
	}
	function watch() {
		var bs = document.querySelectorAll('[data-theme-switch]');
		if (!bs.length || !w.IntersectionObserver) return;
		var io = new IntersectionObserver(
			function (es) {
				es.forEach(function (e) {
					if (e.isIntersecting) {
						warm(e.target);
						io.unobserve(e.target);
					}
				});
			},
			{ rootMargin: '300px 0px' }
		);
		Array.prototype.forEach.call(bs, function (b) {
			io.observe(b);
		});
	}
	function opener() {
		return d.classList.contains('pond-open') || d.classList.contains('pond-hold');
	}
	if (opener()) {
		var mo = new MutationObserver(function () {
			if (opener()) return;
			mo.disconnect();
			watch();
		});
		mo.observe(d, { attributes: true, attributeFilter: ['class'] });
	} else watch();
	['pointerover', 'focusin', 'touchstart'].forEach(function (k) {
		d.addEventListener(
			k,
			function (e) {
				var b = e.target && e.target.closest && e.target.closest('[data-theme-switch]');
				if (b) warm(b);
			},
			{ passive: true }
		);
	});
	// the layout calls this after each page change, so the home page's switch is warmed up
	// also when a visit starts on another page
	paint.watch = function () {
		if (!opener()) watch();
	};
	w.__paint = paint;
}
