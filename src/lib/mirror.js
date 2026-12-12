// His quote, in mirror writing: Leonardo wrote his notes backwards. Each press breaks
// the words into letters, scatters them, shuffles them across and lets them settle
// into the next form: the quote mirror-written (how the page opens), then as it reads, and back.
// Self-contained (no imports, no outside variables): the single-file preview
// ships it as plain text via initMirror.toString().
export function initMirror() {
	var btn = document.querySelector('.mirror-btn');
	var stage = document.querySelector('.morph-stage');
	if (!btn || !stage || btn.dataset.ready === 'on') return;
	btn.dataset.ready = 'on';
	var text = stage.getAttribute('data-text') || stage.textContent;
	// It starts mirror-written, as Leonardo kept his notes; "Mirror it" turns it to read, and back.
	var label = btn.getAttribute('data-mirror') || 'Mirror it';
	var words = [
		{ text: text, mirrored: true, label: label },
		{ text: text, mirrored: false, label: label }
	];
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var at = 0;
	var busy = false;
	var a = stage.querySelector('.word');

	function rand(lo, hi) {
		return lo + Math.random() * (hi - lo);
	}
	// Letters sit inside one span per word, so a long quote still wraps at its spaces.
	function build(w) {
		var el = document.createElement('span');
		el.className = 'word' + (w.mirrored ? ' mirrored' : '');
		var parts = w.text.split(' ');
		for (var p = 0; p < parts.length; p++) {
			var wd = document.createElement('span');
			wd.className = 'w';
			for (var i = 0; i < parts[p].length; i++) {
				var l = document.createElement('span');
				l.className = 'l';
				l.textContent = parts[p][i];
				wd.appendChild(l);
			}
			el.appendChild(wd);
			if (p < parts.length - 1) el.appendChild(document.createTextNode(' '));
		}
		return el;
	}
	function centre(el) {
		var r = el.getBoundingClientRect();
		return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
	}

	btn.addEventListener('click', function () {
		if (busy) return;
		at = (at + 1) % words.length;
		var to = words[at];
		btn.textContent = to.label;
		btn.setAttribute('aria-pressed', String(to.mirrored));
		stage.setAttribute('data-word', String(at));

		var b = build(to);
		stage.appendChild(b);
		busy = true;

		function done() {
			if (a.parentNode) stage.removeChild(a);
			a = b;
			busy = false;
		}

		if (reduce || !b.animate) {
			b.style.opacity = '0';
			var t0 = null;
			var fade = function (t) {
				if (t0 === null) t0 = t;
				var p = Math.min(1, (t - t0) / 300);
				a.style.opacity = String(1 - p);
				b.style.opacity = String(p);
				if (p < 1) return requestAnimationFrame(fade);
				b.style.opacity = '';
				done();
			};
			requestAnimationFrame(fade);
			return;
		}

		var olds = Array.prototype.slice.call(a.querySelectorAll('.l'));
		var news = Array.prototype.slice.call(b.querySelectorAll('.l'));
		var aFlip = a.classList.contains('mirrored') ? -1 : 1;
		var bFlip = to.mirrored ? -1 : 1;
		var dur = 1500;
		var ease = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

		// 1. The old letters break apart and drift, then fade where they land.
		var scattered = olds.map(function (l) {
			var c = centre(l);
			var s = { x: rand(-30, 30), y: rand(-24, 24), r: rand(-55, 55) };
			l.animate(
				[
					{ transform: 'none', opacity: 1, offset: 0, easing: ease },
					{ transform: 'translate(' + s.x + 'px,' + s.y + 'px) rotate(' + s.r + 'deg)', opacity: 1, offset: 0.34 },
					{ transform: 'translate(' + s.x * 1.15 + 'px,' + s.y * 1.15 + 'px) rotate(' + s.r * 1.3 + 'deg)', opacity: 0, offset: 0.52 },
					{ transform: 'translate(' + s.x * 1.15 + 'px,' + s.y * 1.15 + 'px) rotate(' + s.r * 1.3 + 'deg)', opacity: 0, offset: 1 }
				],
				{ duration: dur, easing: 'linear', fill: 'forwards' }
			);
			// where this letter lands on screen, in page pixels
			return { x: c.x + s.x * aFlip, y: c.y + s.y };
		});

		// 2. Each new letter appears where an old one fell, in shuffled order,
		// 3. wanders across the others and settles into its place.
		var order = scattered.map(function (_, i) {
			return i;
		});
		for (var i = order.length - 1; i > 0; i--) {
			var j = Math.floor(Math.random() * (i + 1));
			var t = order[i];
			order[i] = order[j];
			order[j] = t;
		}
		var last = null;
		news.forEach(function (l, n) {
			var d = centre(l);
			var src = scattered[order[n % order.length]] || d;
			var dx = (src.x - d.x) * bFlip;
			var dy = src.y - d.y;
			var r = rand(-50, 50);
			var mx = dx * 0.35 + rand(-18, 18);
			var my = dy * 0.35 + rand(-16, 16);
			last = l.animate(
				[
					{ transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + r + 'deg)', opacity: 0, offset: 0 },
					{ transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + r + 'deg)', opacity: 0, offset: 0.32 },
					{ transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + r + 'deg)', opacity: 1, offset: 0.5, easing: ease },
					{ transform: 'translate(' + mx + 'px,' + my + 'px) rotate(' + r * 0.4 + 'deg)', opacity: 1, offset: 0.74, easing: ease },
					{ transform: 'none', opacity: 1, offset: 1 }
				],
				{ duration: dur, delay: n * 12, easing: 'linear', fill: 'backwards' }
			);
		});
		if (last) last.onfinish = done;
		else done();
	});
}
