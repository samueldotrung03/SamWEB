// The man on the bank, as a puppet: a Figma AI picture of a fisherman in chest waders
// (scripts/newman), cut into pieces.
//
// The photo under him has had him and his rod painted out, so he can move. He is three
// pieces (body with arms and reel, left leg, right leg) and a rod drawn here, so it can bend.
// At rest the pieces sit exactly where he was in the photo, so a still frame looks the same.
//
// createAngler(svg) finds the pieces in the scene's SVG and returns:
//   update(dt, t, s)  s = { tension 0..1, effort 0..1, reeling: bool }; moves him one frame
//   startle()         the bite: he jumps, then runs up and down the bank in a panic
//   act()             one press of Space or one tap: heave the rod, brace, or stumble back
//   win()             the catch: one big heave and a stumble back
//   tip()             where the rod tip is now, in pixels of the 1536 x 864 picture
// Everything is in picture pixels; transforms are SVG attributes, so the browser scales them.

export function createAngler(svg) {
	// Kept inside the function: the single-file preview copies it into the page as text.
	const H = [1094.2, 447.0]; // the hand on the rod
	const ROD_L = 439.9; // hand to tip
	const ROD_A = -146.9; // the rod's angle at the hand, in degrees (y down)
	const DROOP = -4.7; // how far the tip hangs below that line at rest
	const FEET = [1176, 767]; // where he stands
	const WAIST = [1190, 498];
	const MIN_X = -115; // how far he can go toward the water, and back toward the trees
	const MAX_X = 60;

	function spring(x) {
		return { x, v: 0, to: x };
	}
	function stepSpring(s, dt, k, c) {
		s.v += (k * (s.to - s.x) - c * s.v) * dt;
		s.x += s.v * dt;
	}
	const rad = (d) => (d * Math.PI) / 180;
	function rot(p, c, deg) {
		const a = rad(deg);
		const dx = p[0] - c[0];
		const dy = p[1] - c[1];
		return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
	}

	const man = svg.querySelector('.op-man');
	if (!man) return null;
	const upper = man.querySelector('.op-upper');
	const legL = man.querySelector('.op-legL');
	const legR = man.querySelector('.op-legR');
	const rod = man.querySelector('.op-rod');
	const rodLow = man.querySelector('.op-rod-low');
	const cork = man.querySelector('.op-cork');
	const shadow = man.querySelector('.op-shadow');

	// springs: the body follows these, so every move eases in and settles
	const x = spring(0); // along the bank
	const y = spring(0); // off the ground (a jump)
	const lean = spring(0); // whole body, about the feet
	const twist = spring(0); // upper body, about the waist
	const bob = spring(0); // upper body up and down
	const rodA = spring(0); // the rod raised (+) or lowered (-)
	const droop = spring(0); // extra bend at the tip
	const spread = spring(0); // feet apart

	let mode = 'idle';
	let runPh = 0;
	let target = -90;
	let targets = [-95, 35, -60, 50, -105, 20];
	let ti = 0;
	let acts = 0;
	let lastAct = -10;
	let stepUntil = 0; // quick small steps after a stumble
	let now = 0;
	let tipNow = [707.2, 237.9];

	function rodPath(a, d) {
		// a quadratic curve from the hand: it leaves along angle a and its tip hangs d below
		const u = [Math.cos(rad(a)), Math.sin(rad(a))];
		const tip = [H[0] + ROD_L * Math.cos(rad(a + d)), H[1] + ROD_L * Math.sin(rad(a + d))];
		const k = ROD_L / 2 / Math.cos(rad(d));
		const c = [H[0] + u[0] * k, H[1] + u[1] * k];
		// the thicker lower half, cut at the middle of the curve
		const m1 = [(H[0] + c[0]) / 2, (H[1] + c[1]) / 2];
		const m2 = [(c[0] + tip[0]) / 2, (c[1] + tip[1]) / 2];
		const mid = [(m1[0] + m2[0]) / 2, (m1[1] + m2[1]) / 2];
		const f = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
		rod.setAttribute('d', 'M' + f(H) + ' Q' + f(c) + ' ' + f(tip));
		rodLow.setAttribute('d', 'M' + f(H) + ' Q' + f(m1) + ' ' + f(mid));
		cork.setAttribute('d', 'M' + f([H[0] - u[0] * 4, H[1] - u[1] * 4]) + ' L' + f([H[0] + u[0] * 26, H[1] + u[1] * 26]));
		return tip;
	}

	function place() {
		const bankY = -x.x * 0.12; // the bank runs down toward the water
		man.setAttribute(
			'transform',
			'translate(' + x.x.toFixed(2) + ' ' + (y.x + bankY).toFixed(2) + ') rotate(' + lean.x.toFixed(2) + ' ' + FEET[0] + ' ' + FEET[1] + ')'
		);
		upper.setAttribute(
			'transform',
			'rotate(' + twist.x.toFixed(2) + ' ' + WAIST[0] + ' ' + WAIST[1] + ') translate(0 ' + bob.x.toFixed(2) + ')'
		);
		// running: one boot comes up while the other is down
		const s = Math.sin(runPh);
		const run = mode === 'panic' || now < stepUntil ? 1 : 0;
		const liftL = run * Math.max(0, s) * 13;
		const liftR = run * Math.max(0, -s) * 13;
		const sp = spread.x;
		legL.setAttribute('transform', 'translate(' + (-sp * 6).toFixed(2) + ' ' + (-liftL).toFixed(2) + ') rotate(' + (-sp * 4).toFixed(2) + ' 1162 506)');
		legR.setAttribute('transform', 'translate(' + (sp * 6).toFixed(2) + ' ' + (-liftR).toFixed(2) + ') rotate(' + (sp * 4).toFixed(2) + ' 1213 506)');
		const up = Math.max(0, -y.x);
		shadow.setAttribute('opacity', (0.32 - Math.min(0.2, up / 80)).toFixed(3));
		// the shadow stays on the ground while he is in the air
		const sc = (1 - Math.min(0.3, up / 120)).toFixed(3);
		shadow.setAttribute(
			'transform',
			'translate(' + FEET[0] + ' ' + (FEET[1] - y.x) + ') scale(' + sc + ' 1) translate(' + -FEET[0] + ' ' + -FEET[1] + ')'
		);

		const local = rodPath(ROD_A + rodA.x, DROOP + droop.x);
		// the tip in the picture: upper body, then the whole body
		let p = [local[0], local[1] + bob.x];
		p = rot(p, WAIST, twist.x);
		p = rot(p, FEET, lean.x);
		tipNow = [p[0] + x.x, p[1] + y.x + bankY];
	}

	function update(dt, t, st) {
		now = t;
		const tension = st.tension || 0;
		const effort = st.effort || 0;
		if (mode === 'idle') {
			// breathing, and the rod moving a little in his hands
			bob.to = Math.sin(t * 1.6) * 0.6;
			twist.to = Math.sin(t * 0.5) * 0.5;
			rodA.to = Math.sin(t * 0.8) * 0.9;
			droop.to = -tension * 10;
			lean.to = 0;
		} else if (mode === 'panic') {
			// up and down the bank, not sure where to stand
			const dir = Math.sign(target - x.to) || 1;
			x.to += dir * 290 * dt;
			if ((dir > 0 && x.to >= target) || (dir < 0 && x.to <= target)) {
				x.to = target;
				ti = (ti + 1) % targets.length;
				target = targets[ti];
			}
			runPh += dt * 15;
			bob.to = -Math.abs(Math.sin(runPh)) * 5;
			lean.to = dir * 6 + Math.sin(t * 7.3) * 2;
			twist.to = Math.sin(t * 21) * 2.6 + Math.sin(t * 13.7) * 1.8;
			rodA.to = Math.sin(t * 8.5) * 9 + 4;
			droop.to = -6 - Math.sin(t * 11) * 3;
			spread.to = 0;
		} else if (mode === 'reel') {
			// planted, and the fish keeps pulling him toward the water between presses
			const rest = t - lastAct;
			x.to = Math.max(MIN_X, x.to - (0.3 + (1 - effort)) * 14 * dt);
			lean.to = -2.5 - (1 - effort) * 3 + Math.sin(t * 9) * 0.6;
			twist.to += (0 - twist.to) * Math.min(1, dt * 3);
			rodA.to += (2 - rodA.to) * Math.min(1, dt * 2.5);
			droop.to = -tension * 12 - Math.sin(t * 10) * 1.2;
			bob.to += (0 - bob.to) * Math.min(1, dt * 4);
			spread.to += (0.35 - spread.to) * Math.min(1, dt * 2);
			if (now < stepUntil) runPh += dt * 22;
			// left alone too long with the fish winning: he scrambles again
			if (rest > 1.8 && effort < 0.2 && acts > 0) {
				mode = 'panic';
				target = x.to > -40 ? MIN_X + 10 : 30;
			}
		} else if (mode === 'win') {
			droop.to += (-2 - droop.to) * Math.min(1, dt * 2);
			lean.to += (0 - lean.to) * Math.min(1, dt * 2);
			twist.to += (0 - twist.to) * Math.min(1, dt * 2);
			bob.to = Math.sin(t * 1.6) * 0.6;
			spread.to += (0.2 - spread.to) * Math.min(1, dt * 2);
			if (now < stepUntil) runPh += dt * 18;
		}
		x.to = Math.min(MAX_X, Math.max(MIN_X, x.to));

		stepSpring(x, dt, 90, 15);
		stepSpring(y, dt, 220, 16);
		stepSpring(lean, dt, 120, 14);
		stepSpring(twist, dt, 160, 13);
		stepSpring(bob, dt, 200, 16);
		stepSpring(rodA, dt, 140, 11);
		stepSpring(droop, dt, 120, 9);
		stepSpring(spread, dt, 120, 16);
		place();
	}

	function startle() {
		mode = 'panic';
		y.v = -230; // a jump
		rodA.v = -160;
		twist.v = 90;
		ti = 0;
		target = targets[0];
	}

	function act() {
		lastAct = now;
		if (mode === 'panic' || mode === 'idle') {
			// the first press plants him where he is
			mode = 'reel';
			x.to = x.x;
		}
		const k = acts++ % 3;
		if (k === 0) {
			// heave: the rod comes up hard and bends, the body twists back
			rodA.v += 200;
			droop.v -= 140;
			twist.v += 70;
			bob.v -= 40;
		} else if (k === 1) {
			// brace: he drops his weight and sets his feet
			spread.v += 9;
			bob.v += 70;
			lean.v += 30;
			rodA.v += 90;
		} else {
			// stumble back a step, away from the water
			x.to = Math.min(MAX_X, x.to + 18);
			stepUntil = now + 0.32;
			lean.v += 60;
			twist.v -= 50;
			rodA.v += 120;
		}
	}

	function win() {
		mode = 'win';
		rodA.to = 24;
		rodA.v += 260;
		droop.v -= 200;
		x.to = Math.min(MAX_X, x.x + 46);
		stepUntil = now + 0.55;
		lean.v += 90;
		twist.v -= 60;
		y.v = -120;
	}

	place();
	return {
		update,
		startle,
		act,
		win,
		tip: () => tipNow
	};
}
