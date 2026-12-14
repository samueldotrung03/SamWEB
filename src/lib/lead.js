// The first page's glass buttons and the top bar are one set of links.
// On the calm first page the bar waits out of sight; when someone clicks a button, or scrolls
// the buttons up to where the bar sits, each button glides into its place in the bar.
// Scrolling back to the top sends them down again. With Reduce Motion the two simply cross-fade.
//
// How the glide stays smooth (Dec 12):
// - Each button is flown as two light copies: its glass "skin" and its word. Both move with
//   transforms on a soft spring, so a glide can turn around halfway without a jolt.
// - Both ends are measured again on every frame, so the copies land exactly where the real
//   links are even while the page keeps scrolling.
// - At the end the real links appear underneath and the copies fade out on top, so there is
//   no hard swap (the old flicker came from swapping a copy whose text did not match).
// Self-contained (no imports, no outside variables): the single-file preview ships it
// as plain text via initLead.toString().
export function initLead() {
	var html = document.documentElement;
	var wrap = document.querySelector('.nav-wrap.lead-mode');
	var lead = document.querySelector('[data-lead]');
	if (!wrap || !lead || lead.dataset.ready === 'on') return;
	lead.dataset.ready = 'on';
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var bar = wrap.querySelector('.nav');
	var row = lead.querySelector('ul');
	var pills = Array.prototype.slice.call(lead.querySelectorAll('[data-lead-to]'));
	var docked = false;
	var flight = null;
	var raf = 0;
	var lastT = 0;
	var lockUntil = 0;
	var born = Date.now();
	// Spring strength: higher is quicker. Going up settles in about 0.6s, coming down in about 0.75s.
	var UP = 9.6;
	var DOWN = 7.8;
	var STAGGER = 26;

	function targetFor(p) {
		return wrap.querySelector('[data-lead-target="' + p.getAttribute('data-lead-to') + '"]');
	}
	// The bar is hidden by opacity only, so both places can be measured at any time.
	function limit() {
		return bar.getBoundingClientRect().bottom;
	}
	function textBox(el) {
		var r = document.createRange();
		r.selectNodeContents(el);
		var b = r.getBoundingClientRect();
		return b.width ? b : el.getBoundingClientRect();
	}
	function rgb(s) {
		var m = String(s).match(/[\d.]+/g) || [0, 0, 0, 1];
		return [+m[0], +m[1], +m[2], m[3] == null ? 1 : +m[3]];
	}
	function mix(a, b, t) {
		return a + (b - a) * t;
	}
	function mixColor(a, b, t) {
		return (
			'rgba(' +
			Math.round(mix(a[0], b[0], t)) +
			',' +
			Math.round(mix(a[1], b[1], t)) +
			',' +
			Math.round(mix(a[2], b[2], t)) +
			',' +
			mix(a[3], b[3], t).toFixed(3) +
			')'
		);
	}

	// from: 0 starts at the button, 1 starts in the bar.
	function makeItem(p, from) {
		var t = targetFor(p);
		if (!t) return null;
		var pr = p.getBoundingClientRect();
		var tr = t.getBoundingClientRect();
		if (!tr.width || !pr.width) return null;
		var pcs = getComputedStyle(p);
		var tcs = getComputedStyle(t);
		var ptb = textBox(p);
		var ttb = textBox(t);

		var skin = p.cloneNode(false);
		skin.removeAttribute('href');
		skin.removeAttribute('data-lead-to');
		skin.setAttribute('aria-hidden', 'true');
		skin.classList.add('lead-clone', 'lead-skin');

		var word = document.createElement('span');
		word.className = 'lead-clone lead-word';
		word.setAttribute('aria-hidden', 'true');
		word.textContent = p.textContent.replace(/\s+/g, ' ').trim();
		word.style.fontFamily = pcs.fontFamily;
		word.style.fontSize = pcs.fontSize;
		word.style.letterSpacing = pcs.letterSpacing;

		document.body.appendChild(skin);
		document.body.appendChild(word);
		return {
			p: p,
			t: t,
			mail: p.getAttribute('data-lead-to') === 'mail',
			skin: skin,
			word: word,
			// Where the word's middle sits inside each box, measured once.
			pText: { x: ptb.left + ptb.width / 2 - pr.left, y: ptb.top + ptb.height / 2 - pr.top },
			tText: { x: ttb.left + ttb.width / 2 - tr.left, y: ttb.top + ttb.height / 2 - tr.top },
			ratio: (parseFloat(tcs.fontSize) || 15) / (parseFloat(pcs.fontSize) || 15),
			wFrom: parseFloat(pcs.fontWeight) || 500,
			wTo: parseFloat(tcs.fontWeight) || 400,
			cFrom: rgb(pcs.color),
			cTo: rgb(tcs.color),
			x: from,
			v: 0,
			goal: from,
			next: null,
			at: 0
		};
	}

	// Draw every copy where its spring says, between the live button and the live bar link.
	function draw() {
		var items = flight.items;
		var boxes = [];
		var vh = window.innerHeight;
		var i;
		for (i = 0; i < items.length; i++) {
			boxes.push([items[i].p.getBoundingClientRect(), items[i].t.getBoundingClientRect()]);
		}
		for (i = 0; i < items.length; i++) {
			var it = items[i];
			var a = boxes[i][0];
			var b = boxes[i][1];
			var k = Math.max(0, Math.min(1, it.x));
			// The button's end follows the page, but never above the bar or below the screen,
			// so a fast scroll (or a click that scrolls far) can't fling the copies off screen.
			// Each copy is placed by its middle, not its top edge, so the taller Email me button
			// stays in line with the others while they fly.
			var bc = b.top + b.height / 2;
			var ac = Math.min(Math.max(a.top + a.height / 2, bc), vh - a.height / 2);
			var sh = mix(a.height, b.height, k);
			var sy = mix(ac, bc, k) - sh / 2;
			it.skin.style.width = mix(a.width, b.width, k) + 'px';
			it.skin.style.height = sh + 'px';
			it.skin.style.transform =
				'translate3d(' + mix(a.left, b.left, k) + 'px,' + sy + 'px,0)';
			if (!it.mail) {
				// The glass melts away in the middle of the glide; the word carries on alone.
				var f = Math.max(0, Math.min(1, (k - 0.04) / 0.36));
				it.skin.style.opacity = String(1 - f * f * (3 - 2 * f));
			}
			var cx = mix(a.left + it.pText.x, b.left + it.tText.x, k);
			var cy = mix(ac - a.height / 2 + it.pText.y, b.top + it.tText.y, k);
			it.word.style.transform =
				'translate3d(' + cx + 'px,' + cy + 'px,0) scale(' + mix(1, it.ratio, k).toFixed(4) + ') translate(-50%,-50%)';
			it.word.style.color = mixColor(it.cFrom, it.cTo, k);
			it.word.style.fontWeight = String(Math.round(mix(it.wFrom, it.wTo, k) / 100) * 100);
		}
	}

	function tick(now) {
		raf = 0;
		if (!flight || flight.leaving) return;
		var dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000 || 0.016));
		lastT = now;
		var still = true;
		var wall = Date.now();
		flight.items.forEach(function (it) {
			if (it.next !== null && wall >= it.at) {
				it.goal = it.next;
				it.next = null;
			}
			var W = it.goal === 1 ? UP : DOWN;
			// Critically damped spring, in small steps so a slow frame can't overshoot.
			var left = dt;
			while (left > 0) {
				var h = Math.min(left, 1 / 240);
				it.v += (W * W * (it.goal - it.x) - 2 * W * it.v) * h;
				it.x += it.v * h;
				left -= h;
			}
			if (Math.abs(it.goal - it.x) < 0.0015 && Math.abs(it.v) < 0.02) {
				it.x = it.goal;
				it.v = 0;
			}
			if (it.next !== null || it.x !== it.goal) still = false;
		});
		draw();
		var home = docked ? 1 : 0;
		if (still && flight.items.every(function (it) { return it.goal === home; })) {
			settle();
			return;
		}
		raf = requestAnimationFrame(tick);
	}

	// The real links appear under the copies in the same frame, then the copies fade out.
	function settle() {
		var f = flight;
		f.leaving = true;
		html.classList.add('lead-swap');
		html.classList.remove('lead-flying');
		requestAnimationFrame(function () {
			requestAnimationFrame(function () {
				html.classList.remove('lead-swap');
			});
		});
		f.items.forEach(function (it) {
			it.skin.classList.add('is-leaving');
			it.word.classList.add('is-leaving');
		});
		f.timer = setTimeout(function () {
			if (flight === f) clear();
		}, 260);
	}

	function clear() {
		if (raf) cancelAnimationFrame(raf);
		raf = 0;
		if (!flight) return;
		clearTimeout(flight.timer);
		flight.items.forEach(function (it) {
			it.skin.remove();
			it.word.remove();
		});
		flight = null;
		html.classList.remove('lead-flying');
	}

	function start(next) {
		var now = Date.now();
		if (flight) {
			// Already gliding (or fading out): turn the same copies around.
			clearTimeout(flight.timer);
			flight.leaving = false;
			flight.items.forEach(function (it) {
				it.skin.classList.remove('is-leaving');
				it.word.classList.remove('is-leaving');
			});
		} else {
			var rr = row.getBoundingClientRect();
			// Only fly when the buttons are near the screen; otherwise just switch.
			if (rr.bottom < -40 || rr.top > window.innerHeight + 40) return false;
			var items = [];
			pills.forEach(function (p) {
				var it = makeItem(p, next ? 0 : 1);
				if (it) items.push(it);
			});
			if (!items.length) return false;
			flight = { items: items, leaving: false, timer: 0 };
		}
		var n = flight.items.length;
		flight.items.forEach(function (it, i) {
			// Going up the first button leads; coming down the last one does.
			it.next = next ? 1 : 0;
			it.at = now + (next ? i : n - 1 - i) * STAGGER;
		});
		html.classList.add('lead-flying');
		draw();
		if (!raf) {
			lastT = performance.now();
			raf = requestAnimationFrame(tick);
		}
		return true;
	}

	// Coming back down from far away (the Home key, a click on the name, a fast swipe), the
	// headline sits between the bar and the buttons' row. Flying through it scattered the words
	// over the big line (Dec 12), so in that case the bar fades away and the buttons rise
	// softly into their row instead.
	var head = lead.parentElement && lead.parentElement.querySelector('h1');
	var settleTimer = 0;
	function headlineInTheWay() {
		if (!head || flight) return false;
		// A slow scroll undocks while most of the headline is still above the bar, and the
		// short flight is fine. Only settle when the headline's middle is already in view.
		// A fast jump upward (Page Up, a hard swipe) keeps scrolling after the switch, so the
		// row runs away down the screen and the copies would chase it through the headline.
		var h = head.getBoundingClientRect();
		return h.top + h.height / 2 > limit() || speedUp > 1.5;
	}
	function rise() {
		clearTimeout(settleTimer);
		html.classList.remove('lead-settle');
		void row.offsetWidth;
		html.classList.add('lead-settle');
		settleTimer = setTimeout(function () {
			html.classList.remove('lead-settle');
		}, 900);
	}

	function go(next, instant) {
		if (next === docked) return;
		docked = next;
		var animate = !instant && !reduce && Date.now() - born > 700;
		if (animate && !next && headlineInTheWay()) {
			clear();
			html.classList.toggle('lead-docked', next);
			rise();
			return;
		}
		if (next) {
			clearTimeout(settleTimer);
			html.classList.remove('lead-settle');
		}
		// Measure while both places are laid out, then switch the state and fly.
		if (!animate || !start(next)) clear();
		html.classList.toggle('lead-docked', next);
	}

	function evaluate() {
		if (Date.now() < lockUntil) return;
		var top = row.getBoundingClientRect().top;
		var lim = limit();
		if (!docked && top < lim) go(true);
		else if (docked && top > lim + 48) go(false);
	}

	// How fast the page is moving up, in px per ms, smoothed over a few events.
	var speedUp = 0;
	var lastY = window.scrollY;
	var lastT = performance.now();
	var ticking = false;
	function onScroll() {
		var now = performance.now();
		var dt = Math.max(now - lastT, 1);
		var v = dt > 120 ? 0 : (lastY - window.scrollY) / dt;
		speedUp = speedUp * 0.5 + v * 0.5;
		lastY = window.scrollY;
		lastT = now;
		if (window.scrollY > 8) html.classList.add('has-scrolled');
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(function () {
			ticking = false;
			evaluate();
		});
	}

	pills.forEach(function (p) {
		p.addEventListener('click', function () {
			var id = p.getAttribute('data-lead-to');
			if (id === 'mail') return;
			// The page is about to scroll there: keep the bar up while it does.
			lockUntil = Date.now() + 1600;
			go(true);
			var sec = document.getElementById(id);
			if (sec) {
				if (!sec.hasAttribute('tabindex')) sec.setAttribute('tabindex', '-1');
				setTimeout(function () {
					sec.focus({ preventScroll: true });
				}, 60);
			}
			setTimeout(evaluate, 1650);
		});
	});

	docked = row.getBoundingClientRect().top < limit();
	html.classList.toggle('lead-docked', docked);
	if (window.scrollY > 8) html.classList.add('has-scrolled');
	function onResize() {
		clear();
		evaluate();
	}
	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onResize);
	// Leaving the home page: stop listening, so a later visit doesn't leave an old copy
	// of this script steering the bar from a page that is gone.
	return function () {
		window.removeEventListener('scroll', onScroll);
		window.removeEventListener('resize', onResize);
	};
}
