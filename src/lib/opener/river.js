// The live water for the opening scene (a man fishing by a misty river).
//
// The place itself stays the Figma photo. This draws the photo again in WebGL and moves only
// its water: two layers of small waves that scroll at different speeds and get smaller toward
// the far shore, soft sun glints on the bright reflections, rings that spread from the float,
// and spray when the swordfish breaks the water. A depth map lets the picture shift a few
// pixels with the pointer. Everything stays inside the water mask, so the trees, the man and
// the sky are the photo as it was.
//
// Plain three.js, loaded lazily (window.__loadRiver in +page.svelte, or inlined in the preview).
//
// startRiver(host, opts) puts a canvas in `host` (the scene's world box, the picture's aspect).
//   opts.plate   the photo's URL (the painted line and float already removed)
//   opts.maps    the maps' URL: red = depth (1 = near), green = water
//   opts.phone   a lighter scene for small screens: only the water is drawn (the sharp photo shows
//                everywhere else), only the part of the river on screen is drawn, and the waves
//                need a third of the sums
//   opts.night   start with the night look (moonlit glints and spray)
//   opts.onReady called once the first frame is on screen
//   opts.onFail  called if the pictures can't load or WebGL stops working
//   opts.onSlow  called if the device can't draw the water smoothly (the photo stays)
// It returns { ripple(x, y, strength), splash(x, y), tilt(x, y), look(x0, x1), setPlate(url, night,
// ms), dispose() }; x and y are pixels of the 1536 x 864 picture. look() says which part of the
// picture, from left to right, is on screen.
import * as THREE from 'three';

const PW = 1536;
const PH = 864;
const RINGS = 16;
const DROPS = 220;
const WATER_TOP = 0.53; // just above the highest water in the maps, as a part of the height
const HORIZON = 0.545; // where the water meets the far shore, as a part of the height

const VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uPlate;
uniform sampler2D uPlateB; // the other look (day or night), faded in by uMix
uniform float uMix;
uniform float uNight; // 0 by day, 1 at night: the glints turn to soft moonlight
uniform sampler2D uMaps;
uniform float uTime;
uniform vec2 uPar;
uniform vec4 uRing[${RINGS}]; // x, y (parts of the picture, y from the top), start time, strength
uniform int uRings; // how many rings are alive (they come first in the list)
uniform float uAspect; // width / height of the picture
uniform float uFade;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
// small waves: two layers, each a little fbm, scrolling different ways
float waves(vec2 p, float t) {
	float h = 0.0;
	h += 0.55 * noise(p * vec2(1.0, 2.6) + vec2(t * 0.18, t * 0.05));
	h += 0.30 * noise(p * vec2(2.1, 5.2) + vec2(-t * 0.26, t * 0.11));
	h += 0.15 * noise(p * vec2(4.3, 9.8) + vec2(t * 0.41, -t * 0.07));
	return h;
}

#ifdef PHONE
// The same waves with their slope worked out in one go (x = height, yz = slope), instead of
// drawing the waves three times to measure it.
vec3 noised(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	vec2 du = 6.0 * f * (1.0 - f);
	float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
	float k = a - b - c + d;
	return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * (vec2(b - a, c - a) + k * u.yx));
}
vec2 slope(vec2 p, float t) {
	vec2 s1 = vec2(1.0, 2.6), s2 = vec2(2.1, 5.2), s3 = vec2(4.3, 9.8);
	return 0.55 * s1 * noised(p * s1 + vec2(t * 0.18, t * 0.05)).yz
		+ 0.30 * s2 * noised(p * s2 + vec2(-t * 0.26, t * 0.11)).yz
		+ 0.15 * s3 * noised(p * s3 + vec2(t * 0.41, -t * 0.07)).yz;
}
#endif

void main() {
	vec2 uv = vec2(vUv.x, 1.0 - vUv.y); // y from the top, like the picture
#ifdef PHONE
	// No pointer to follow, so the picture never shifts: outside the water there is nothing to draw.
	vec2 q = uv;
	vec4 m = texture2D(uMaps, vec2(q.x, 1.0 - q.y));
	if (m.g <= 0.002) {
		gl_FragColor = vec4(0.0);
		return;
	}
#else
	vec4 m0 = texture2D(uMaps, vec2(uv.x, 1.0 - uv.y));
	// the picture moves a few pixels with the pointer: near things more than far ones
	vec2 q = uv - uPar * (m0.r - 0.35);
	vec4 m = texture2D(uMaps, vec2(q.x, 1.0 - q.y));
#endif
	float water = m.g;
	vec2 disp = vec2(0.0);
	float glint = 0.0;
	if (water > 0.002) {
		// The water is a flat plane seen from the bank: rows near the far shore are far away.
		float py = max(q.y - HORIZON_Y, 0.003);
		vec2 wp = vec2((q.x - 0.5) * uAspect / py, 1.0 / py) * 0.075;
#ifdef PHONE
		vec2 n = slope(wp, uTime);
#else
		float e = 0.04;
		float h0 = waves(wp, uTime);
		vec2 n = vec2(waves(wp + vec2(e, 0.0), uTime) - h0, waves(wp + vec2(0.0, e), uTime) - h0) / e;
#endif
		float near = smoothstep(0.0, 0.25, py);
		disp = n * 0.0022 * (0.35 + near);
		// rings from the float and the splash
		for (int i = 0; i < ${RINGS}; i++) {
			if (i >= uRings) break;
			vec4 r = uRing[i];
			float age = uTime - r.z;
			if (r.w <= 0.0 || age < 0.0 || age > 4.0) continue;
			vec2 d = (q - r.xy) * vec2(uAspect, 3.4); // squashed: rings on a plane seen at a low angle
			float dist = length(d);
			float front = age * 0.075;
			float k = dist - front;
			float wave = sin(k * 190.0) * exp(-k * k * 2600.0) * exp(-age * 0.9) * r.w;
			wave *= smoothstep(0.0, 0.004, dist);
			disp += normalize(d + 1e-5) * wave * 0.0042 * vec2(1.0, 0.45);
			glint += max(wave, 0.0) * 0.35;
		}
		disp *= water;
		// glints: where a wave tilts toward the sun (upper left), on the bright reflections;
		// at night the moon sits in the same corner, so the glints stay and only soften
		vec3 nn = normalize(vec3(-n * 1.6, 1.0));
		float s = max(dot(nn, normalize(vec3(-0.45, -0.75, 0.5))), 0.0);
		glint += pow(s, 28.0) * 0.9 * near;
	}
	vec2 sq = q + disp;
	vec3 col = texture2D(uPlate, vec2(sq.x, 1.0 - sq.y)).rgb;
	if (uMix > 0.0) col = mix(col, texture2D(uPlateB, vec2(sq.x, 1.0 - sq.y)).rgb, uMix);
	float lum = dot(col, vec3(0.299, 0.587, 0.114));
	// by day: warm sun glints on the bright reflections; at night: fewer, silver, on the
	// moonlit water (the night picture is darker, so the glints look for less light)
	float lit = mix(smoothstep(0.35, 0.85, lum), smoothstep(0.18, 0.5, lum), uNight);
	col += mix(vec3(1.0, 0.97, 0.9), vec3(0.78, 0.85, 1.0), uNight) * glint * water * lit * mix(0.55, 0.32, uNight);
#ifdef PHONE
	// the water's edge melts into the photo underneath (the colours are premultiplied)
	float a = smoothstep(0.0, 0.12, water) * uFade;
	gl_FragColor = vec4(col * a, a);
#else
	gl_FragColor = vec4(col, uFade);
#endif
}
`.replace('HORIZON_Y', HORIZON.toFixed(3));

const DROP_VERT = /* glsl */ `
attribute float aSize;
attribute float aAlpha;
varying float vAlpha;
uniform float uScale;
void main() {
	vAlpha = aAlpha;
	// x, y are pixels of the picture (y from the top)
	gl_Position = vec4(position.x / ${PW}.0 * 2.0 - 1.0, 1.0 - position.y / ${PH}.0 * 2.0, 0.0, 1.0);
	gl_PointSize = aSize * uScale;
}
`;
const DROP_FRAG = /* glsl */ `
precision mediump float;
varying float vAlpha;
uniform float uNight;
void main() {
	vec2 p = gl_PointCoord - 0.5;
	float r = length(p);
	float a = smoothstep(0.5, 0.15, r) * vAlpha;
	// a bright rim and a soft middle, like a drop with light behind it
	vec3 c = mix(vec3(0.86, 0.9, 0.93), vec3(1.0), smoothstep(0.1, 0.4, r));
	// at night the spray catches only the moon: dimmer and bluer
	c *= mix(vec3(1.0), vec3(0.62, 0.7, 0.86), uNight);
	gl_FragColor = vec4(c, a * mix(1.0, 0.8, uNight));
}
`;

function loadTex(url) {
	return new Promise((res, rej) => {
		new THREE.TextureLoader().load(url, res, undefined, rej);
	});
}

export function startRiver(host, opts = {}) {
	let gl;
	const canvas = document.createElement('canvas');
	canvas.className = 'op-gl';
	canvas.setAttribute('aria-hidden', 'true');
	try {
		gl = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
	} catch (e) {
		opts.onFail && opts.onFail(e);
		return null;
	}
	gl.setClearColor(0x000000, 0);
	gl.outputColorSpace = THREE.LinearSRGBColorSpace;
	const maxRatio = opts.phone ? 1.5 : 1.75;
	let ratio = Math.min(window.devicePixelRatio || 1, maxRatio);

	const scene = new THREE.Scene();
	const cam = new THREE.Camera();
	const rings = [];
	for (let i = 0; i < RINGS; i++) rings.push(new THREE.Vector4(0, 0, 0, 0));
	const uni = {
		uPlate: { value: null },
		uPlateB: { value: null },
		uMix: { value: 0 },
		uNight: { value: opts.night ? 1 : 0 },
		uMaps: { value: null },
		uTime: { value: 0 },
		uPar: { value: new THREE.Vector2() },
		uRing: { value: rings },
		uRings: { value: 0 },
		uAspect: { value: PW / PH },
		uFade: { value: 1 }
	};
	const quad = new THREE.Mesh(
		new THREE.PlaneGeometry(2, 2),
		new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni, defines: opts.phone ? { PHONE: 1 } : {}, depthTest: false, depthWrite: false })
	);
	scene.add(quad);

	// spray and drops: one point each, moved here in plain JS
	const pos = new Float32Array(DROPS * 3);
	const size = new Float32Array(DROPS);
	const alpha = new Float32Array(DROPS);
	const vel = new Float32Array(DROPS * 2);
	const life = new Float32Array(DROPS);
	const geo = new THREE.BufferGeometry();
	geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
	geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
	geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
	const dropUni = { uScale: { value: 1 }, uNight: uni.uNight };
	const drops = new THREE.Points(
		geo,
		new THREE.ShaderMaterial({
			vertexShader: DROP_VERT,
			fragmentShader: DROP_FRAG,
			uniforms: dropUni,
			transparent: true,
			depthTest: false,
			depthWrite: false
		})
	);
	drops.frustumCulled = false;
	scene.add(drops);
	let dropsLive = 0;

	let w = 0;
	let h = 0;
	function size2() {
		const r = host.getBoundingClientRect();
		// the box can be scaled by the camera's push-in; draw at its layout size
		const nw = host.offsetWidth || r.width;
		const nh = host.offsetHeight || r.height;
		if (nw === w && nh === h) return;
		w = nw;
		h = nh;
		// keep to a pixel budget, so a big screen doesn't slow it down
		const budget = opts.phone ? 2.4e6 : 3.6e6;
		const r2 = Math.min(ratio, Math.sqrt(budget / Math.max(1, w * h)));
		gl.setPixelRatio(r2);
		gl.setSize(w, h, false);
		dropUni.uScale.value = (w / PW) * r2;
	}

	// On a phone the picture is about four times as wide as the screen. Draw only the part on
	// screen, and only from the far shore down; while the spray is in the air, all the way up.
	let seen0 = 0;
	let seen1 = 1;
	function clip() {
		if (!opts.phone) return;
		const x0 = Math.floor(seen0 * w);
		const x1 = Math.ceil(seen1 * w);
		const top = dropsLive > 0 ? 0 : WATER_TOP;
		gl.setScissorTest(true);
		gl.setScissor(x0, 0, Math.max(1, x1 - x0), Math.ceil(h * (1 - top)));
	}

	// The living rings, first in the list, so the shader can stop after the last one.
	function countRings() {
		let n = 0;
		for (let i = 0; i < RINGS; i++) {
			const r = rings[i];
			if (r.w <= 0) continue;
			if (t - r.z > 4) {
				r.w = 0;
				continue;
			}
			if (i !== n) {
				rings[n].copy(r);
				r.w = 0;
			}
			n++;
		}
		uni.uRings.value = n;
		ringAt = n % RINGS;
	}

	let ringAt = 0;
	let prevT = 0;
	let t = 0;
	let running = false;
	let dead = false;
	let first = true;
	let frames = 0;
	let watch = 0;
	let checks = 0;
	let parX = 0;
	let parY = 0;
	let tx = 0;
	let ty = 0;

	function ripple(x, y, s) {
		const r = rings[ringAt];
		ringAt = (ringAt + 1) % RINGS;
		r.set(x / PW, y / PH, t, s == null ? 1 : s);
	}
	function splash(x, y) {
		ripple(x, y, 2.2);
		ripple(x, y, 1.4);
		setTimeout(() => ripple(x, y, 1.6), 260);
		setTimeout(() => ripple(x, y, 0.9), 620);
		for (let i = 0; i < DROPS; i++) {
			const sheet = i < DROPS * 0.55; // a sheet of fine spray, then bigger drops
			const a = -Math.PI / 2 + (Math.random() - 0.5) * (sheet ? 1.5 : 2.3);
			const v = (sheet ? 160 : 90) + Math.random() * (sheet ? 300 : 190);
			pos[i * 3] = x + (Math.random() - 0.5) * 22;
			pos[i * 3 + 1] = y - Math.random() * 6;
			vel[i * 2] = Math.cos(a) * v * 0.75;
			vel[i * 2 + 1] = Math.sin(a) * v;
			size[i] = sheet ? 2.2 + Math.random() * 3 : 3.6 + Math.random() * 5.4;
			life[i] = 1.0 + Math.random() * 1.0;
			alpha[i] = 0.95;
		}
		dropsLive = 2.2;
	}
	function stepDrops(dt) {
		if (dropsLive <= 0) return;
		dropsLive -= dt;
		for (let i = 0; i < DROPS; i++) {
			if (life[i] <= 0) {
				alpha[i] = 0;
				continue;
			}
			life[i] -= dt;
			vel[i * 2 + 1] += 520 * dt; // gravity, in picture pixels
			vel[i * 2] *= 1 - dt * 0.6;
			pos[i * 3] += vel[i * 2] * dt;
			pos[i * 3 + 1] += vel[i * 2 + 1] * dt;
			alpha[i] = Math.max(0, Math.min(0.95, life[i] * 1.6));
		}
		geo.attributes.position.needsUpdate = true;
		geo.attributes.aAlpha.needsUpdate = true;
		geo.attributes.aSize.needsUpdate = true;
	}

	function frame() {
		if (dead) return;
		const now = performance.now();
		const real = prevT ? (now - prevT) / 1000 : 1 / 60;
		const dt = Math.min(0.05, real);
		prevT = now;
		t += dt;
		uni.uTime.value = t;
		// the pointer's pull, eased
		parX += (tx - parX) * Math.min(1, dt * 3);
		parY += (ty - parY) * Math.min(1, dt * 3);
		uni.uPar.value.set(parX, parY);
		stepDrops(dt);
		countRings();
		size2();
		clip();
		gl.render(scene, cam);
		if (first) {
			first = false;
			canvas.classList.add('is-on');
			opts.onReady && opts.onReady();
		}
		// A slow device: count frames for a second and a half. Below about 20 a second, draw
		// fewer pixels; still below about 16 after that, give up the live water (opts.onSlow)
		// and keep the photo, so the reel still answers every press at once.
		frames++;
		watch += Math.min(0.5, real);
		if (watch > 1.5) {
			const rate = frames / watch;
			frames = 0;
			watch = 0;
			checks++;
			// phones are asked for more: under about 45 a second is already a stutter in the hand
			if (opts.phone && rate < 45 && ratio > 1.15) ratio = 1.15, (w = 0);
			else if (rate < 20 && ratio > 1) ratio = 1, (w = 0);
			else if (rate < 16 && checks <= 3 && !window.__riverKeep) opts.onSlow && opts.onSlow();
		}
	}
	function play(on) {
		if (dead || on === running) return;
		running = on;
		if (on) prevT = 0;
		gl.setAnimationLoop(on ? frame : null);
	}
	function onVis() {
		play(!document.hidden);
	}
	canvas.addEventListener('webglcontextlost', (e) => {
		e.preventDefault();
		dispose();
		opts.onFail && opts.onFail(new Error('context lost'));
	});

	function dispose() {
		if (dead) return;
		dead = true;
		gl.setAnimationLoop(null);
		document.removeEventListener('visibilitychange', onVis);
		quad.geometry.dispose();
		quad.material.dispose();
		geo.dispose();
		drops.material.dispose();
		uni.uPlate.value && uni.uPlate.value.dispose();
		uni.uPlateB.value && uni.uPlateB.value.dispose();
		uni.uMaps.value && uni.uMaps.value.dispose();
		gl.dispose();
		canvas.remove();
	}

	function prep(tex) {
		tex.minFilter = THREE.LinearFilter;
		tex.generateMipmaps = false;
		tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
		return tex;
	}
	// Change the look (day or night): load the other picture, then fade to it over `ms`.
	// Resolves when the new picture is fully on screen; rejects if it can't load.
	let fading = null;
	function setPlate(url, night, ms) {
		return loadTex(url).then((tex) => {
			if (dead) return;
			prep(tex);
			if (fading) fading();
			uni.uPlateB.value = tex;
			const n0 = uni.uNight.value;
			const n1 = night ? 1 : 0;
			return new Promise((res) => {
				const t0 = performance.now();
				let stop = false;
				function end() {
					const old = uni.uPlate.value;
					uni.uPlate.value = tex;
					uni.uPlateB.value = null;
					uni.uMix.value = 0;
					uni.uNight.value = n1;
					if (old && old !== tex) old.dispose();
					fading = null;
					res();
				}
				fading = () => {
					stop = true;
					end();
				};
				function step() {
					if (stop || dead) return;
					const k = ms > 0 ? Math.min(1, (performance.now() - t0) / ms) : 1;
					const e = k * k * (3 - 2 * k);
					uni.uMix.value = e;
					uni.uNight.value = n0 + (n1 - n0) * e;
					// a hidden tab draws nothing: finish there and then
					if (k < 1 && !document.hidden && running) requestAnimationFrame(step);
					else end();
				}
				step();
			});
		});
	}

	Promise.all([loadTex(opts.plate), loadTex(opts.maps)])
		.then(([plate, maps]) => {
			if (dead) return;
			prep(plate);
			maps.minFilter = THREE.LinearFilter;
			maps.generateMipmaps = false;
			maps.wrapS = maps.wrapT = THREE.ClampToEdgeWrapping;
			uni.uPlate.value = plate;
			uni.uMaps.value = maps;
			// the photo is drawn as is: its colours are passed straight through
			gl.toneMapping = THREE.NoToneMapping;
			// just above the photo (which may sit inside a <picture>)
			let plate0 = host.querySelector('.op-plate');
			while (plate0 && plate0.parentNode !== host) plate0 = plate0.parentNode;
			if (plate0 && plate0.nextSibling) host.insertBefore(canvas, plate0.nextSibling);
			else host.appendChild(canvas);
			document.addEventListener('visibilitychange', onVis);
			play(!document.hidden);
		})
		.catch((e) => {
			dispose();
			opts.onFail && opts.onFail(e);
		});

	return {
		ripple,
		splash,
		// x, y from -1 to 1: where the pointer is on the screen
		tilt(x, y) {
			tx = x * 0.0035;
			ty = y * 0.0022;
		},
		look(x0, x1) {
			seen0 = Math.max(0, Math.min(1, x0 / PW));
			seen1 = Math.max(0, Math.min(1, x1 / PW));
		},
		setPlate,
		dispose
	};
}
