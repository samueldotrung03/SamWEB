// The mirror note: Leonardo wrote his notes backwards. Each press blurs the
// current words, melts their letters together and lets the next words settle
// out of the blur, with a slight twist.
// Self-contained (no imports, no outside variables): the single-file preview
// ships it as plain text via initMirror.toString().
export function initMirror() {
	var btn = document.querySelector('.mirror-btn');
	var stage = document.querySelector('.morph-stage');
	if (!btn || !stage || btn.dataset.ready === 'on') return;
	btn.dataset.ready = 'on';
	var words = [
		{ text: 'saper vedere', mirrored: true, label: 'Read the mirror note' },
		{ text: 'saper vedere', mirrored: false, label: 'Translate it' },
		{ text: 'knowing how to see', mirrored: false, label: 'Mirror it again' }
	];
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var at = 0;
	var busy = false;
	var a = stage.querySelector('.w');

	function base(w, f) {
		// A mirrored word stands at 180deg; a readable one at 0.
		return w.mirrored ? 180 : 0;
	}

	btn.addEventListener('click', function () {
		if (busy) return;
		var from = words[at];
		at = (at + 1) % words.length;
		var to = words[at];
		btn.textContent = to.label;
		btn.setAttribute('aria-pressed', String(at !== 0));
		stage.setAttribute('data-word', String(at));

		var b = document.createElement('span');
		b.className = 'w';
		b.textContent = to.text;
		stage.appendChild(b);
		busy = true;

		var dur = reduce ? 320 : 1300;
		var start = null;
		if (!reduce) stage.classList.add('melting');

		function frame(t) {
			if (start === null) start = t;
			var p = Math.min(1, (t - start) / dur);
			// ease in-out, so the melt gathers, peaks and resolves
			var f = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
			if (reduce) {
				a.style.opacity = String(1 - f);
				b.style.opacity = String(f);
			} else {
				var fa = Math.max(1 - f, 0.0001);
				var fb = Math.max(f, 0.0001);
				a.style.filter = 'blur(' + Math.min(2.4 / fa - 2.4, 9).toFixed(2) + 'px)';
				a.style.opacity = String(Math.pow(fa, 0.4));
				b.style.filter = 'blur(' + Math.min(2.4 / fb - 2.4, 9).toFixed(2) + 'px)';
				b.style.opacity = String(Math.pow(fb, 0.4));
				// the twist: the old words turn away as the new ones turn in
				a.style.transform =
					'perspective(500px) rotateY(' + (base(from) + 70 * f).toFixed(1) + 'deg) rotate(' + (-6 * f).toFixed(2) + 'deg)';
				b.style.transform =
					'perspective(500px) rotateY(' +
					(base(to) - 70 * (1 - f)).toFixed(1) +
					'deg) rotate(' +
					(6 * (1 - f)).toFixed(2) +
					'deg) scale(' +
					(0.94 + 0.06 * f).toFixed(3) +
					')';
			}
			if (p < 1) return requestAnimationFrame(frame);
			stage.removeChild(a);
			b.style.filter = '';
			b.style.opacity = '';
			b.style.transform = 'perspective(500px) rotateY(' + base(to) + 'deg)';
			a = b;
			stage.classList.remove('melting');
			busy = false;
		}
		requestAnimationFrame(frame);
	});
}
