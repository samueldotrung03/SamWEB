// The opening scene: a morning bamboo forest, a stone path, and a still pond with one lotus.
//
// Hybrid: the place itself is a photograph (one wide plate for desktop, one tall plate for
// phones) with a depth map. A shader moves its layers against each other with the cursor or
// the phone's tilt, sways the near bamboo in the wind, ripples the water, and lets light and
// mist drift through it. The lotus, its reflection, the bird, the falling leaves and the light
// are live 3D drawn on top and fitted to the photo's light and perspective. A last pass grades
// everything together (warm light, cool shadows), with a little film grain and a soft vignette.
//
// Plain three.js, loaded lazily on the site.
//
// startPond(stage, opts) draws into `stage` and returns { open, dispose, setHover }.
//   The photo and depth files are read from the stage's data attributes
//   (data-plate-desk, data-plate-phone, data-depth-desk, data-depth-phone).
//   opts.phone    lighter scene for small phones (lower pixel ratio, fewer leaves, simpler light)
//   data-plate-desk-hi / data-plate-phone-hi  optional 2x photos, swapped in when the screen needs them
//   opts.onFrame  called every frame with the lotus's place on screen { x, y, r }
//   opts.onReady  called once the first frame is on screen
//   opts.onGlow   called when the bird has reached the lotus and the lotus glows
//   opts.onFail   called if the pictures can't load or WebGL stops working
import * as THREE from 'three';

// ---------- small helpers ----------
function rng(seed) {
	return function () {
		seed |= 0;
		seed = (seed + 0x6d2b79f5) | 0;
		var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t, 0, 1));
const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 2.4);

// ---------- the two photographs ----------
// Pixel places in each plate: the lotus (and its radius), the pond (centre and half sizes),
// and where the sun comes through. opener.js keeps a copy of the lotus places for the still.
export const PLATES = {
	desk: { w: 1536, h: 864, lotus: [760, 548], r: 74, pond: [755, 528, 330, 98], sun: [370, 30] },
	phone: { w: 864, h: 1536, lotus: [420, 962], r: 82, pond: [420, 950, 275, 145], sun: [150, 70] }
};
export const ZOOM = 1.05; // the photo is drawn a little larger than the screen, so its edges never show when it moves
const FOV = 40;
// depth in the maps (1 = near) and distance from the camera are tied by d = A / dist + C
const DA = 1.2857;
const DC = 0.0929;
const distOf = (d) => DA / Math.max(d - DC, 0.05);

const NOISE = /* glsl */ `
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
`;
// Shared by the plate and the leaves: from a pixel on screen to a place in the photo.
const COVER = /* glsl */ `
uniform vec2 uRes;
uniform vec2 uSize;
uniform float uZoom;
uniform vec2 uPar;
uniform float uFocus;
uniform sampler2D uDepth;
uniform float uPixel;
// fragPx is gl_FragCoord.xy (device pixels, origin at the bottom)
vec2 toPlate(vec2 fragPx) {
	vec2 p = vec2(fragPx.x, uRes.y * uPixel - fragPx.y) / uPixel;
	float s = max(uRes.x / uSize.x, uRes.y / uSize.y) * uZoom;
	return (p - uRes * 0.5) / (uSize * s) + 0.5;
}
float depthAt(vec2 q) { return texture2D(uDepth, vec2(q.x, 1.0 - q.y)).r; }
// the place in the photo that shows at q once the layers have moved
vec2 parallax(vec2 q, int steps) {
	vec2 src = q;
	for (int i = 0; i < 6; i++) {
		if (i >= steps) break;
		src = q - uPar * (depthAt(src) - uFocus);
	}
	return src;
}
`;

// ---------- textures drawn in code ----------
function canvasTex(w, h, draw) {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	draw(c.getContext('2d'), w, h);
	return new THREE.CanvasTexture(c);
}
// A long, narrow bamboo leaf: pointed tip, parallel veins, darker edges.
function leafTexture() {
	return canvasTex(64, 384, (g, w, h) => {
		const shape = () => {
			g.beginPath();
			g.moveTo(w * 0.5, h * 0.99);
			g.bezierCurveTo(w * 0.62, h * 0.9, w * 0.96, h * 0.6, w * 0.9, h * 0.34);
			g.bezierCurveTo(w * 0.84, h * 0.16, w * 0.6, h * 0.05, w * 0.5, 0);
			g.bezierCurveTo(w * 0.4, h * 0.08, w * 0.1, h * 0.2, w * 0.08, h * 0.38);
			g.bezierCurveTo(w * 0.06, h * 0.62, w * 0.38, h * 0.9, w * 0.5, h * 0.99);
			g.closePath();
		};
		const grad = g.createLinearGradient(0, h, 0, 0);
		grad.addColorStop(0, '#c9cf8a');
		grad.addColorStop(0.5, '#e6e2a6');
		grad.addColorStop(1, '#d8cf8c');
		shape();
		g.fillStyle = grad;
		g.fill();
		g.save();
		shape();
		g.clip();
		const edge = g.createLinearGradient(0, 0, w, 0);
		edge.addColorStop(0, 'rgba(70,80,30,0.45)');
		edge.addColorStop(0.25, 'rgba(70,80,30,0)');
		edge.addColorStop(0.75, 'rgba(70,80,30,0)');
		edge.addColorStop(1, 'rgba(70,80,30,0.45)');
		g.fillStyle = edge;
		g.fillRect(0, 0, w, h);
		g.strokeStyle = 'rgba(120,120,60,0.22)';
		g.lineWidth = 1;
		for (let k = -3; k <= 3; k++) {
			if (!k) continue;
			g.beginPath();
			g.moveTo(w * 0.5 + k * 4.5, h * 0.97);
			g.quadraticCurveTo(w * 0.5 + k * 6, h * 0.5, w * 0.5 + k * 1.2, h * 0.04);
			g.stroke();
		}
		g.strokeStyle = 'rgba(245,240,200,0.7)';
		g.lineWidth = 1.6;
		g.beginPath();
		g.moveTo(w * 0.5, h * 0.99);
		g.lineTo(w * 0.5, h * 0.03);
		g.stroke();
		g.restore();
	});
}
function softDot(color) {
	return canvasTex(64, 64, (g, w) => {
		const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
		r.addColorStop(0, color);
		r.addColorStop(0.35, color.replace(/[\d.]+\)$/, '0.45)'));
		r.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
		g.fillStyle = r;
		g.fillRect(0, 0, w, w);
	});
}
// A lily pad in the colors of the pads in the photo.
function padTexture() {
	return canvasTex(256, 256, (g, w) => {
		const c = w / 2;
		const R = rng(7);
		const r = g.createRadialGradient(c, c, 4, c, c, c);
		r.addColorStop(0, '#8fa45a');
		r.addColorStop(0.7, '#6f8a45');
		r.addColorStop(0.95, '#5c773a');
		r.addColorStop(1, '#8b8f55');
		g.fillStyle = r;
		g.fillRect(0, 0, w, w);
		for (let i = 0; i < 400; i++) {
			g.fillStyle = `rgba(${R() < 0.5 ? '40,60,20' : '190,205,140'},${0.05 + R() * 0.06})`;
			g.beginPath();
			g.arc(R() * w, R() * w, 2 + R() * 9, 0, 6.29);
			g.fill();
		}
		g.strokeStyle = 'rgba(200,215,150,0.28)';
		g.lineWidth = 1.2;
		for (let i = 0; i < 26; i++) {
			const a = (i / 26) * Math.PI * 2;
			g.beginPath();
			g.moveTo(c, c);
			g.quadraticCurveTo(c + Math.cos(a + 0.12) * c * 0.5, c + Math.sin(a + 0.12) * c * 0.5, c + Math.cos(a) * c, c + Math.sin(a) * c);
			g.stroke();
		}
	});
}

// ---------- the lotus ----------
function petalGeometry(L, W, cup, curl) {
	const g = new THREE.PlaneGeometry(1, 1, 8, 14);
	const pos = g.attributes.position;
	const uv = g.attributes.uv;
	for (let i = 0; i < pos.count; i++) {
		const u = uv.getX(i),
			v = uv.getY(i);
		const w = W * (0.22 * (1 - v) + 0.78 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.78)), 0.85));
		const x = (u - 0.5) * 2 * w;
		const y = v * L;
		const z = (-cup * x * x) / W - curl * v * v * L;
		pos.setXYZ(i, x, y, z);
	}
	g.computeVertexNormals();
	return g;
}
const LOTUS_R = 0.62; // the lotus's radius in its own units (the outer petals' reach)
const PETAL_VS = /* glsl */ `
	uniform float uReflect; uniform float uTime;
	varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vY;
	void main(){
		vUv = uv;
		vec4 w = modelMatrix * vec4(position, 1.0);
		// the reflection wavers with the water
		w.x += uReflect * sin(w.y * 30.0 + uTime * 2.0) * 0.004;
		vW = w.xyz;
		vY = position.y;
		vN = normalize(mat3(modelMatrix) * normal);
		gl_Position = projectionMatrix * viewMatrix * w;
	}`;
const PETAL_FS = /* glsl */ `
	uniform float uGlow; uniform float uAlpha; uniform float uLight; uniform float uReflect; uniform float uTime;
	uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSkyCol;
	varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vY;
	void main(){
		float v = vUv.y;
		// cream at the base, blush toward the tip
		vec3 col = mix(vec3(0.95, 0.96, 0.84), vec3(1.0, 0.95, 0.92), smoothstep(0.0, 0.3, v));
		col = mix(col, vec3(0.99, 0.87, 0.86), smoothstep(0.3, 0.75, v));
		col = mix(col, vec3(0.93, 0.58, 0.68), smoothstep(0.62, 1.0, v) * 0.8);
		// fine veins
		col *= 0.965 + 0.035 * abs(sin((vUv.x - 0.5) * 34.0 + v * 2.0));
		vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
		vec3 view = normalize(cameraPosition - vW);
		float diff = max(dot(n, uSunDir), 0.0);
		// the sun is behind: light comes through the petal
		float through = pow(max(dot(-view, uSunDir), 0.0), 2.0) * 0.55 + max(dot(-n, uSunDir), 0.0) * 0.45;
		float rim = pow(1.0 - abs(dot(n, view)), 3.0);
		// petals deep in the flower and near their base sit in soft shade
		float ao = mix(0.74, 1.0, smoothstep(0.0, 0.55, v));
		vec3 c = col * ao * (uSkyCol * 0.98 + uSunCol * diff * 0.32);
		c += col * vec3(1.0, 0.82, 0.7) * through * 0.42;
		c += vec3(1.0, 0.93, 0.8) * rim * 0.22;
		float edge = smoothstep(0.72, 1.0, abs(vUv.x - 0.5) * 2.0) + smoothstep(0.86, 1.0, v);
		float pulse = 0.78 + 0.22 * sin(uTime * 2.3);
		vec3 gold = vec3(1.0, 0.85, 0.52);
		c += gold * edge * uGlow * pulse * 0.7 + vec3(1.0, 0.93, 0.8) * uGlow * 0.06 * pulse;
		c = mix(c, vec3(1.0, 0.975, 0.92) + gold * edge * 0.45, uLight);
		// in the water: darker, cooler, and fainter the deeper it goes
		c = mix(c, c * vec3(0.6, 0.68, 0.64), uReflect * 0.6);
		float a = uAlpha * mix(1.0, 0.48 * (1.0 - smoothstep(0.05, 0.5, vY)), uReflect);
		gl_FragColor = vec4(c, a);
	}`;

function loadImage(url) {
	return new Promise((res, rej) => {
		if (!url) return rej(new Error('no picture'));
		const img = new Image();
		img.decoding = 'async';
		img.onload = () => res(img);
		img.onerror = rej;
		img.src = url;
	});
}

export function startPond(stage, opts = {}) {
	const phone = !!opts.phone;
	const R = rng(5);
	const canvas = document.createElement('canvas');
	canvas.className = 'op-canvas';
	canvas.setAttribute('aria-hidden', 'true');
	stage.appendChild(canvas);

	// Colors are kept as written (display space) from the photo to the screen.
	THREE.ColorManagement.enabled = false;
	let renderer;
	try {
		renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
	} catch (e) {
		canvas.remove();
		throw e;
	}
	renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
	renderer.autoClear = false;
	// Sharp on retina screens (tablets included) while keeping the pixel count a GPU can carry.
	const prFor = (w, h) => {
		const d = window.devicePixelRatio || 1;
		const budget = phone ? 0.8e6 : 4.6e6;
		return Math.max(1, Math.min(d, phone ? 1.5 : 2, Math.sqrt(budget / Math.max(1, w * h))));
	};
	let pr = prFor(stage.clientWidth || window.innerWidth, stage.clientHeight || window.innerHeight);
	renderer.setPixelRatio(pr);

	const disposables = [];
	const keep = (o) => (disposables.push(o), o);

	// which photo: the tall one for portrait screens
	const variant = () => ((stage.clientWidth || innerWidth) / (stage.clientHeight || innerHeight) < 0.8 ? 'phone' : 'desk');
	let current = variant();
	const ds = stage.dataset;
	const urls = {
		desk: [ds.plateDesk, ds.depthDesk],
		phone: [ds.platePhone, ds.depthPhone]
	};
	// sharper copies of the photos (2x), fetched after the first frame when the screen needs them
	const hiUrls = { desk: ds.plateDeskHi, phone: ds.platePhoneHi };
	const hiLoaded = {};
	function makePlate(img) {
		const plate = keep(new THREE.Texture(img));
		plate.generateMipmaps = true;
		plate.minFilter = THREE.LinearMipmapLinearFilter;
		plate.anisotropy = renderer.capabilities.getMaxAnisotropy();
		plate.needsUpdate = true;
		return plate;
	}
	function needsHi(v) {
		const P = PLATES[v];
		const w = fit.w || window.innerWidth,
			h = fit.h || window.innerHeight;
		const onScreen = Math.max(w / P.w, h / P.h) * ZOOM * pr; // screen pixels per photo pixel
		return !!hiUrls[v] && onScreen > 1.15 && renderer.capabilities.maxTextureSize >= P.w * 2 && P.h * 2 <= renderer.capabilities.maxTextureSize;
	}
	function sharpen(v) {
		if (!needsHi(v)) return;
		if (!hiLoaded[v]) hiLoaded[v] = loadImage(hiUrls[v]).then(makePlate, () => null);
		hiLoaded[v].then((plate) => {
			if (plate && alive && current === v) plateMat.uniforms.uPlate.value = plate;
		});
	}
	const loaded = {};
	function loadVariant(v) {
		if (!loaded[v]) {
			loaded[v] = Promise.all(urls[v].map(loadImage)).then(([plateImg, depthImg]) => {
				const plate = makePlate(plateImg);
				const depth = keep(new THREE.Texture(depthImg));
				depth.minFilter = THREE.LinearFilter;
				depth.generateMipmaps = false;
				depth.needsUpdate = true;
				// read the depth at the lotus, so the lotus stays still while the rest moves
				const c = document.createElement('canvas');
				c.width = depthImg.naturalWidth;
				c.height = depthImg.naturalHeight;
				const g = c.getContext('2d', { willReadFrequently: true });
				g.drawImage(depthImg, 0, 0);
				const P = PLATES[v];
				const lx = Math.round((P.lotus[0] / P.w) * c.width),
					ly = Math.round((P.lotus[1] / P.h) * c.height);
				const px = g.getImageData(lx - 2, ly - 2, 5, 5).data;
				let sum = 0;
				for (let i = 0; i < px.length; i += 4) sum += px[i];
				return { plate, depth, focus: sum / (px.length / 4) / 255 };
			});
		}
		return loaded[v];
	}

	// ---------- shared uniforms ----------
	const U = {
		uTime: { value: 0 },
		uRes: { value: new THREE.Vector2(1, 1) },
		uSize: { value: new THREE.Vector2(1536, 864) },
		uZoom: { value: ZOOM },
		uPar: { value: new THREE.Vector2() },
		uFocus: { value: 0.3 },
		uDepth: { value: null },
		uWind: { value: 0 },
		uGust: { value: new THREE.Vector3(0.5, 0, 0.2) },
		uPixel: { value: pr }
	};

	// ---------- 1. the photograph ----------
	const bgScene = new THREE.Scene();
	const flatCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	const plateMat = keep(
		new THREE.ShaderMaterial({
			depthTest: false,
			depthWrite: false,
			uniforms: {
				...U,
				uPlate: { value: null },
				uPond: { value: new THREE.Vector4(0.5, 0.6, 0.2, 0.1) },
				uLotus: { value: new THREE.Vector2(0.5, 0.6) },
				uSun: { value: new THREE.Vector2(0.2, 0.0) },
				uOpen: { value: 0 },
				uRing: { value: 0 },
				uBlur: { value: phone ? 0.6 : 1.0 },
				uSteps: { value: phone ? 3 : 5 },
				uRich: { value: phone ? 0 : 1 }
			},
			vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
			fragmentShader:
				NOISE +
				COVER +
				/* glsl */ `
			uniform sampler2D uPlate;
			uniform float uTime, uWind, uOpen, uRing, uBlur, uRich;
			uniform int uSteps;
			uniform vec3 uGust;
			uniform vec4 uPond;
			uniform vec2 uLotus, uSun;
			varying vec2 vUv;
			void main() {
				vec2 q = toPlate(gl_FragCoord.xy);
				vec2 src = parallax(q, uSteps);
				float d = depthAt(src);
				float near = smoothstep(0.62, 0.9, d);

				// the near bamboo sways from the ground up; the pointer's gust pushes it harder
				float hgt = pow(clamp(1.0 - src.y, 0.0, 1.0), 1.5);
				float gust = uGust.y * exp(-abs(src.x - uGust.x) / uGust.z);
				float sway = uWind * 0.55 + gust + sin(uTime * 0.9 + src.x * 9.0) * 0.22 + sin(uTime * 1.7 + src.x * 23.0) * 0.08;
				src.x -= near * hgt * sway * 0.0042;
				// the leaves between flutter a little
				float mid = smoothstep(0.32, 0.55, d) * (1.0 - near * 0.6);
				src += mid * (vec2(noise(src * 38.0 + uTime * 0.7), noise(src * 38.0 - uTime * 0.6)) - 0.5) * 0.0011 * (0.7 + abs(uWind) + gust);

				// the pond: slow swell, and rings spreading from the lotus
				vec2 pd = (src - uPond.xy) / uPond.zw;
				float water = 1.0 - smoothstep(0.82, 1.0, length(pd));
				vec2 lp = (src - uLotus) * uSize;
				lp.y *= (uPond.z * uSize.x) / (uPond.w * uSize.y);
				float rr = length(lp) / (uPond.z * uSize.x);
				float wave = sin(rr * 62.0 - uTime * 1.5) * exp(-rr * 2.4) * smoothstep(0.03, 0.12, rr) * (0.6 + uRing);
				vec2 swell = vec2(noise(src * vec2(26.0, 80.0) + uTime * 0.25), noise(src * vec2(26.0, 80.0) - uTime * 0.2)) - 0.5;
				src += water * (normalize(lp + 1e-4) * wave * 0.0011 + swell * vec2(0.0016, 0.0008));

				// the near layer sits a little out of focus, so the lotus is the sharpest thing
				float bias = uBlur * (near * 1.7 + smoothstep(0.2, 0.08, d) * 0.4);
				vec3 col = texture2D(uPlate, vec2(src.x, 1.0 - src.y), bias).rgb;

				// glints where the light touches the water
				float lum = dot(col, vec3(0.299, 0.587, 0.114));
				float gl = pow(noise(src * vec2(180.0, 620.0) + vec2(uTime * 0.25, uTime * 0.08)), 24.0);
				col += vec3(1.0, 0.95, 0.84) * gl * water * smoothstep(0.6, 0.9, lum) * 0.35 * uRich;

				// light through the stalks, from the sun at the upper left
				vec2 sv = (src - uSun) * vec2(uSize.x / uSize.y, 1.0);
				float ang = atan(sv.y, sv.x);
				float rays = smoothstep(0.42, 0.8, fbm(vec2(ang * 11.0, uTime * 0.04)));
				rays *= 0.6 + 0.4 * sin(ang * 37.0 + uTime * 0.3);
				float air = (1.0 - near) * (1.0 - smoothstep(0.5, 0.75, d));
				col += vec3(1.0, 0.87, 0.64) * rays * exp(-length(sv) * 1.5) * air * 0.2;

				// mist drifting in the far forest and just over the water
				float m = fbm(src * vec2(3.0, 7.0) + vec2(uTime * 0.012, uTime * 0.004));
				float haze = smoothstep(0.42, 0.1, d) + water * 0.25;
				col = mix(col, vec3(0.93, 0.93, 0.87), clamp(haze * (m - 0.25) * 0.42, 0.0, 0.35));

				// opening: the light rises
				col = mix(col, col * 1.08 + vec3(0.07, 0.065, 0.05), uOpen);
				gl_FragColor = vec4(col, 1.0);
			}`
		})
	);
	const plateQuad = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), plateMat);
	plateQuad.frustumCulled = false;
	bgScene.add(plateQuad);

	// ---------- 2. live 3D on top ----------
	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 80);
	const focusPoint = new THREE.Vector3(0, 0, -6);
	const sunDir = new THREE.Vector3(-0.5, 0.55, -0.67).normalize(); // behind, upper left: the lotus is back-lit
	const light = {
		uSunDir: { value: sunDir },
		uSunCol: { value: new THREE.Vector3(1.0, 0.9, 0.72) },
		uSkyCol: { value: new THREE.Vector3(0.74, 0.8, 0.72) }
	};

	// the lotus stands on its pad, inside a group tilted to match how the photo sees the pond
	const lotusRoot = new THREE.Group();
	scene.add(lotusRoot);
	const tilt = new THREE.Group();
	lotusRoot.add(tilt);
	const lotus = new THREE.Group();
	tilt.add(lotus);
	const reflection = new THREE.Group();
	reflection.scale.y = -1;
	tilt.add(reflection);

	// shadow on the water around the pad
	const shadowMat = keep(new THREE.MeshBasicMaterial({ map: keep(softDot('rgba(20,28,18,1)')), transparent: true, opacity: 0.38, depthWrite: false }));
	const shadow = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), shadowMat);
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = -0.004;
	shadow.scale.set(1.7, 1.3, 1);
	shadow.renderOrder = 1;
	tilt.add(shadow);
	const padMat = keep(
		new THREE.ShaderMaterial({
			uniforms: { ...light, uMap: { value: keep(padTexture()) }, uAlpha: { value: 1 } },
			vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
			fragmentShader: `uniform sampler2D uMap; uniform vec3 uSkyCol; uniform vec3 uSunCol; uniform float uAlpha; varying vec2 vUv; varying vec3 vW;
				void main(){
					vec3 c = texture2D(uMap, vUv).rgb;
					vec3 v = normalize(cameraPosition - vW);
					float fres = pow(1.0 - abs(v.y), 3.0);
					c = mix(c, vec3(dot(c, vec3(0.33))), 0.3);
					c *= uSkyCol * 0.78 + uSunCol * 0.1;
					// the pad's rim catches the light; the sky shows on its wet surface
					float r = length(vUv - 0.5) * 2.0;
					c *= mix(0.55, 1.0, smoothstep(0.25, 0.8, r));
					c += vec3(0.9, 0.88, 0.7) * smoothstep(0.9, 1.0, r) * 0.18;
					c = mix(c, vec3(0.8, 0.84, 0.8), fres * 0.45 + 0.08);
					gl_FragColor = vec4(c, uAlpha);
				}`,
			transparent: true
		})
	);
	const pad = new THREE.Mesh(keep(new THREE.CircleGeometry(0.5, 48, 0.3, Math.PI * 2 - 0.42)), padMat);
	pad.rotation.x = -Math.PI / 2;
	pad.rotation.z = 0.7;
	pad.renderOrder = 2;
	tilt.add(pad);

	const petalShared = { uGlow: { value: 0 }, uTime: U.uTime };
	const petals = [];
	const mirrors = [];
	const rings = [
		{ n: 6, L: 0.36, W: 0.15, tilt: 0.42, cup: 0.9, curl: 0.18, off: 0.03, ph: 0 },
		{ n: 8, L: 0.46, W: 0.19, tilt: 0.78, cup: 0.8, curl: 0.12, off: 0.06, ph: 0.39 },
		{ n: 10, L: 0.52, W: 0.21, tilt: 1.12, cup: 0.7, curl: 0.02, off: 0.09, ph: 0.12 },
		{ n: 9, L: 0.47, W: 0.2, tilt: 1.38, cup: 0.55, curl: -0.05, off: 0.09, ph: 0.6 }
	];
	function petalMaterial(reflect) {
		return keep(
			new THREE.ShaderMaterial({
				uniforms: { ...light, ...petalShared, uAlpha: { value: 1 }, uLight: { value: 0 }, uReflect: { value: reflect ? 1 : 0 } },
				vertexShader: PETAL_VS,
				fragmentShader: PETAL_FS,
				side: THREE.DoubleSide,
				transparent: true,
				depthWrite: !reflect
			})
		);
	}
	for (const ring of rings) {
		const geo = keep(petalGeometry(ring.L, ring.W, ring.cup, ring.curl));
		for (let k = 0; k < ring.n; k++) {
			const ry = (k / ring.n) * Math.PI * 2 + ring.ph + (R() - 0.5) * 0.12;
			const rx = ring.tilt + (R() - 0.5) * 0.08;
			const make = (parent, reflect) => {
				const mat = petalMaterial(reflect);
				const pivot = new THREE.Group();
				pivot.rotation.y = ry;
				const mesh = new THREE.Mesh(geo, mat);
				mesh.position.z = ring.off;
				mesh.rotation.x = rx;
				mesh.renderOrder = reflect ? 3 : 5;
				pivot.add(mesh);
				parent.add(pivot);
				return { mesh, mat, ring: rings.indexOf(ring) };
			};
			petals.push(make(lotus, false));
			mirrors.push(make(reflection, true));
		}
	}
	// the seed pod and its stamens
	const pod = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.09, 0.065, 0.07, 20)), keep(new THREE.MeshBasicMaterial({ color: '#cdb956' })));
	pod.position.y = 0.06;
	lotus.add(pod);
	const podTop = new THREE.Mesh(keep(new THREE.CircleGeometry(0.088, 20)), keep(new THREE.MeshBasicMaterial({ color: '#e3d27c' })));
	podTop.rotation.x = -Math.PI / 2;
	podTop.position.y = 0.0955;
	lotus.add(podTop);
	const stamens = new THREE.InstancedMesh(keep(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 4)), keep(new THREE.MeshBasicMaterial({ color: '#f1c95b' })), 36);
	{
		const o = new THREE.Object3D();
		for (let k = 0; k < 36; k++) {
			const a = (k / 36) * Math.PI * 2;
			o.position.set(Math.cos(a) * 0.1, 0.06, Math.sin(a) * 0.1);
			o.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
			o.updateMatrix();
			stamens.setMatrixAt(k, o.matrix);
		}
	}
	lotus.add(stamens);
	const dotTex = keep(softDot('rgba(255,255,255,1)'));
	const halo = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: keep(softDot('rgba(255,228,168,1)')), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0 })));
	halo.position.y = 0.25;
	halo.scale.setScalar(2.6);
	halo.renderOrder = 8;
	tilt.add(halo);

	// ---------- dust in the light ----------
	const dust = (() => {
		const n = phone ? 70 : 160;
		const pos = new Float32Array(n * 3);
		for (let i = 0; i < n; i++) pos.set([(R() * 2 - 1) * 3.2, R() * 3.6 - 1.2, -1.8 - R() * 6], i * 3);
		const g = keep(new THREE.BufferGeometry());
		g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
		const m = keep(new THREE.PointsMaterial({ size: 0.022, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: '#fff0cf', opacity: 0.55 }));
		const p = new THREE.Points(g, m);
		p.frustumCulled = false;
		scene.add(p);
		return { p, pos, n, seed: Array.from({ length: n }, () => R() * 6.28) };
	})();

	// ---------- falling bamboo leaves, hidden behind whatever in the photo is nearer ----------
	const fallMax = phone ? 64 : 150;
	const leafMat = keep(
		new THREE.ShaderMaterial({
			uniforms: { ...U, ...light, uMap: { value: keep(leafTexture()) } },
			vertexShader: /* glsl */ `
				varying vec2 vUv; varying float vDist; varying vec3 vN; varying vec3 vC;
				void main(){
					vUv = uv;
					vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
					vDist = -mv.z;
					vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
					#ifdef USE_INSTANCING_COLOR
					vC = instanceColor;
					#else
					vC = vec3(1.0);
					#endif
					gl_Position = projectionMatrix * mv;
				}`,
			fragmentShader:
				COVER +
				/* glsl */ `
				uniform sampler2D uMap;
				uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSkyCol;
				varying vec2 vUv; varying float vDist; varying vec3 vN; varying vec3 vC;
				void main(){
					vec4 t = texture2D(uMap, vUv);
					if (t.a < 0.45) discard;
					float myDepth = ${DA.toFixed(4)} / vDist + ${DC.toFixed(4)};
					vec2 q = toPlate(gl_FragCoord.xy);
					float photo = depthAt(parallax(q, 2));
					if (photo > myDepth + 0.015) discard;
					vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
					float through = max(dot(-n, uSunDir), 0.0);
					vec3 c = t.rgb * vC * (uSkyCol * 0.95 + uSunCol * max(dot(n, uSunDir), 0.0) * 0.25);
					c += t.rgb * vC * vec3(0.95, 0.85, 0.45) * through * 0.5;
					// farther leaves sink into the morning haze
					c = mix(c, vec3(0.9, 0.9, 0.84), smoothstep(4.0, 11.0, vDist) * 0.45);
					gl_FragColor = vec4(c, 1.0);
				}`,
			side: THREE.DoubleSide
		})
	);
	const fallMesh = new THREE.InstancedMesh(keep(new THREE.PlaneGeometry(0.042, 0.24)), leafMat, fallMax);
	fallMesh.frustumCulled = false;
	scene.add(fallMesh);
	const fallen = [];
	const leafColors = ['#d9dc9a', '#c6d07e', '#e3d38c', '#c9b178', '#b5c47a', '#e8dfa4'];
	const tmpO = new THREE.Object3D();
	const tmpC = new THREE.Color();
	for (let i = 0; i < fallMax; i++) {
		fallen.push({ alive: false, p: new THREE.Vector3(), v: new THREE.Vector3(), rot: new THREE.Euler(), spin: new THREE.Vector3(), s: 0, phase: R() * 6.28 });
		fallMesh.setColorAt(i, tmpC.set(leafColors[i % leafColors.length]));
		tmpO.scale.setScalar(0);
		tmpO.updateMatrix();
		fallMesh.setMatrixAt(i, tmpO.matrix);
	}
	const halfH = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
	function dropLeaf(nearX, startY) {
		const f = fallen.find((l) => !l.alive);
		if (!f) return;
		f.alive = true;
		f.s = 0.85 + R() * 0.6;
		const dist = 1.8 + Math.pow(R(), 1.1) * 9;
		const hw = dist * halfH * camera.aspect;
		const x = nearX == null ? (R() * 2 - 1) * hw * 1.2 : nearX * hw + (R() - 0.5) * hw * 0.6;
		const y = startY == null ? dist * halfH * (1.05 + R() * 0.3) : startY * dist * halfH;
		f.p.set(x, y, -dist);
		f.v.set((R() - 0.5) * 0.2, -0.15, 0);
		f.rot.set(R() * 6.28, R() * 6.28, R() * 6.28);
		f.spin.set((R() - 0.5) * 3, (R() - 0.5) * 3, (R() - 0.5) * 3);
	}

	// ---------- sparkles (the bird's arrival, and the opening) ----------
	const SPARK = 200;
	const spark = { pos: new Float32Array(SPARK * 3), col: new Float32Array(SPARK * 3), list: [] };
	{
		const g = keep(new THREE.BufferGeometry());
		g.setAttribute('position', new THREE.BufferAttribute(spark.pos, 3));
		g.setAttribute('color', new THREE.BufferAttribute(spark.col, 3));
		const m = keep(new THREE.PointsMaterial({ size: 0.045, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
		spark.points = new THREE.Points(g, m);
		spark.points.frustumCulled = false;
		spark.points.renderOrder = 9;
		scene.add(spark.points);
		for (let i = 0; i < SPARK; i++) spark.list.push({ life: 0, max: 1, p: new THREE.Vector3(), v: new THREE.Vector3() });
	}
	function burst(at, n, speed, life) {
		let made = 0;
		for (const s of spark.list) {
			if (s.life > 0) continue;
			s.p.copy(at);
			s.v.set(R() - 0.5, R() * 0.8, R() - 0.5).normalize().multiplyScalar(speed * (0.4 + R()));
			s.max = s.life = life * (0.6 + R() * 0.6);
			if (++made >= n) break;
		}
	}

	// ---------- the bird: a small bird made of warm light ----------
	const bird = new THREE.Group();
	const birdMat = keep(new THREE.MeshBasicMaterial({ color: '#f6dc9c', transparent: true, side: THREE.DoubleSide, depthTest: false }));
	{
		const sphere = keep(new THREE.SphereGeometry(1, 12, 8));
		const body = new THREE.Mesh(sphere, birdMat);
		body.scale.set(0.05, 0.045, 0.13);
		bird.add(body);
		const head = new THREE.Mesh(sphere, birdMat);
		head.scale.setScalar(0.04);
		head.position.set(0, 0.025, 0.12);
		bird.add(head);
		const tailShape = new THREE.Shape();
		tailShape.moveTo(0, 0);
		tailShape.lineTo(0.06, -0.14);
		tailShape.lineTo(-0.06, -0.14);
		const tail = new THREE.Mesh(keep(new THREE.ShapeGeometry(tailShape)), birdMat);
		tail.rotation.x = -Math.PI / 2;
		tail.position.z = -0.08;
		bird.add(tail);
		const wingShape = new THREE.Shape();
		wingShape.moveTo(0, 0.05);
		wingShape.quadraticCurveTo(0.2, 0.08, 0.36, 0.0);
		wingShape.quadraticCurveTo(0.2, -0.02, 0.0, -0.06);
		const wingGeo = keep(new THREE.ShapeGeometry(wingShape));
		wingGeo.rotateX(-Math.PI / 2);
		bird.userData.wings = [-1, 1].map((side) => {
			const pivot = new THREE.Group();
			const w = new THREE.Mesh(wingGeo, birdMat);
			w.scale.x = side;
			pivot.add(w);
			pivot.position.set(side * 0.03, 0.01, 0.02);
			bird.add(pivot);
			return { pivot, side };
		});
	}
	const birdHalo = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: dotTex, color: '#ffe2a6', blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0.6 })));
	birdHalo.scale.setScalar(0.9);
	bird.add(birdHalo);
	bird.visible = false;
	bird.renderOrder = 9;
	scene.add(bird);
	let birdScale = 1;

	// ---------- 3. the grade: warm light, cool shadows, grain, vignette ----------
	const rt = keep(new THREE.WebGLRenderTarget(2, 2, { samples: phone ? 0 : 4, depthBuffer: true }));
	const postScene = new THREE.Scene();
	const postMat = keep(
		new THREE.ShaderMaterial({
			depthTest: false,
			depthWrite: false,
			uniforms: { tDiffuse: { value: rt.texture }, uRes: U.uRes, uTime: U.uTime, uWhite: { value: 0 }, uGrain: { value: phone ? 0.022 : 0.03 } },
			vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
			fragmentShader: /* glsl */ `
				uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uWhite, uGrain;
				varying vec2 vUv;
				float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
				void main(){
					vec3 c = texture2D(tDiffuse, vUv).rgb;
					float l = dot(c, vec3(0.299, 0.587, 0.114));
					c *= mix(vec3(0.95, 0.99, 1.035), vec3(1.035, 1.0, 0.95), smoothstep(0.12, 0.85, l));
					c = mix(c, c * c * (3.0 - 2.0 * c), 0.16);
					vec2 p = vUv - 0.5; p.x *= uRes.x / uRes.y;
					c *= 1.0 - smoothstep(0.38, 1.1, length(p)) * 0.3;
					c += (h(vUv * uRes + fract(uTime * 7.13) * 97.0) - 0.5) * uGrain;
					c = mix(c, vec3(0.984, 0.973, 0.945), uWhite);
					gl_FragColor = vec4(c, 1.0);
				}`
		})
	);
	const postQuad = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), postMat);
	postQuad.frustumCulled = false;
	postScene.add(postQuad);

	// ---------- fitting the 3D to the photo ----------
	const fit = { scale: 1, dist: 6, w: 1, h: 1, s: 1 };
	const v3 = new THREE.Vector3();
	const v3b = new THREE.Vector3();
	function lotusScreen() {
		const P = PLATES[current];
		const s = Math.max(fit.w / P.w, fit.h / P.h) * U.uZoom.value;
		return { x: fit.w / 2 + (P.lotus[0] - P.w / 2) * s, y: fit.h / 2 + (P.lotus[1] - P.h / 2) * s, r: P.r * s, s };
	}
	function fitLotus() {
		const P = PLATES[current];
		const L = lotusScreen();
		fit.s = L.s;
		fit.dist = distOf(U.uFocus.value);
		const ndcX = (L.x / fit.w) * 2 - 1,
			ndcY = -((L.y / fit.h) * 2 - 1);
		const worldR = (L.r * 2 * fit.dist * halfH) / fit.h;
		fit.scale = worldR / LOTUS_R;
		lotusRoot.position.set(ndcX * halfH * camera.aspect * fit.dist, ndcY * halfH * fit.dist, -fit.dist);
		lotusRoot.scale.setScalar(fit.scale);
		// lean the lotus toward the camera as much as the photo looks down on the pond
		const elev = Math.asin(clamp(P.pond[3] / P.pond[2], 0.05, 0.95));
		const down = Math.atan(-ndcY * halfH);
		tilt.rotation.x = clamp(elev - down, 0.05, 1.0);
		focusPoint.set(0, 0, -fit.dist);
	}

	function applyVariant(v, tex) {
		current = v;
		const P = PLATES[v];
		plateMat.uniforms.uPlate.value = tex.plate;
		U.uDepth.value = tex.depth;
		U.uFocus.value = tex.focus;
		U.uSize.value.set(P.w, P.h);
		plateMat.uniforms.uPond.value.set(P.pond[0] / P.w, P.pond[1] / P.h, P.pond[2] / P.w, P.pond[3] / P.h);
		plateMat.uniforms.uLotus.value.set(P.lotus[0] / P.w, P.lotus[1] / P.h);
		plateMat.uniforms.uSun.value.set(P.sun[0] / P.w, P.sun[1] / P.h);
		fitLotus();
		sharpen(v);
	}

	// ---------- sizing ----------
	function resize() {
		const w = stage.clientWidth || window.innerWidth,
			h = stage.clientHeight || window.innerHeight;
		fit.w = w;
		fit.h = h;
		pr = prFor(w, h);
		renderer.setPixelRatio(pr);
		U.uPixel.value = pr;
		renderer.setSize(w, h, false);
		rt.setSize(Math.round(w * pr), Math.round(h * pr));
		U.uRes.value.set(w, h);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
		const v = variant();
		if (v !== current && U.uDepth.value) {
			loadVariant(v).then((tex) => alive && applyVariant(v, tex));
		} else if (U.uDepth.value) {
			fitLotus();
			sharpen(current);
		}
	}
	resize();
	const ro = new ResizeObserver(resize);
	ro.observe(stage);

	// ---------- wind and look from the pointer (and the phone's tilt) ----------
	const wind = { target: 0, value: 0, gust: 0, gustX: 0.5, last: null, spawn: 0 };
	const look = { x: 0, y: 0, tx: 0, ty: 0 };
	function onMove(e) {
		const rect = stage.getBoundingClientRect();
		const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
		const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
		const now = performance.now();
		if (wind.last) {
			const dt = Math.max(now - wind.last.t, 8);
			const vx = (e.clientX - wind.last.x) / dt; // px per ms
			const vy = (e.clientY - wind.last.y) / dt;
			const speed = Math.hypot(vx, vy);
			wind.target = clamp(wind.target + vx * 0.9, -2.2, 2.2);
			wind.gust = clamp(Math.max(Math.abs(wind.gust), speed * 0.9), 0, 2.4);
			wind.spawn += speed * dt * 0.006;
		}
		wind.gustX = (nx + 1) / 2;
		wind.last = { x: e.clientX, y: e.clientY, t: now };
		if (e.pointerType !== 'touch') {
			look.tx = nx;
			look.ty = ny;
		}
	}
	function onLeave() {
		wind.last = null;
		look.tx = look.ty = 0;
	}
	function onDown(e) {
		wind.last = { x: e.clientX, y: e.clientY, t: performance.now() };
	}
	let tiltBase = null;
	function onTilt(e) {
		if (e.beta == null || e.gamma == null) return;
		if (!tiltBase) tiltBase = { b: e.beta, g: e.gamma };
		look.tx = clamp((e.gamma - tiltBase.g) / 18, -1, 1);
		look.ty = clamp((e.beta - tiltBase.b) / 18, -1, 1);
	}
	stage.addEventListener('pointermove', onMove, { passive: true });
	stage.addEventListener('pointerleave', onLeave);
	stage.addEventListener('pointerdown', onDown);
	window.addEventListener('deviceorientation', onTilt);

	// ---------- state over time ----------
	let last = performance.now();
	let t = 0,
		real = 0,
		raf = 0,
		alive = true,
		ready = false,
		glow = 0,
		hover = 0,
		glowCalled = false;
	const clueDelay = opts.clueDelay ?? 3;
	const flight = { start: null, dur: 3.4, p0: new THREE.Vector3(), p1: new THREE.Vector3(), p2: new THREE.Vector3(), p3: new THREE.Vector3(), done: false, trail: 0 };
	let opening = null;

	function bez(out, a, b, c, d, s) {
		const u = 1 - s;
		return out
			.copy(a)
			.multiplyScalar(u * u * u)
			.addScaledVector(b, 3 * u * u * s)
			.addScaledVector(c, 3 * u * s * s)
			.addScaledVector(d, s * s * s);
	}
	function screenPoint(nx, ny, dist) {
		v3.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
		return v3.multiplyScalar(dist).add(camera.position).clone();
	}
	function topOfLotus(out) {
		return out.set(0, 0.22, 0).applyMatrix4(tilt.matrixWorld);
	}
	function startFlight() {
		flight.start = real;
		scene.updateMatrixWorld();
		topOfLotus(flight.p3);
		const k = fit.scale;
		flight.p0.copy(screenPoint(1.25, 1.2, fit.dist * 0.6));
		flight.p1.copy(flight.p0).add(v3.set(-1.2, -0.3, -1.2).multiplyScalar(k * 1.4));
		flight.p2.copy(flight.p3).add(v3.set(1.0, 1.0, 1.0).multiplyScalar(k * 1.3));
		birdScale = clamp(k * 1.15, 0.5, 1.6);
		bird.visible = true;
	}

	function render() {
		renderer.setRenderTarget(rt);
		renderer.clear(true, true, false);
		renderer.render(bgScene, flatCam);
		renderer.clearDepth();
		renderer.render(scene, camera);
		renderer.setRenderTarget(null);
		renderer.render(postScene, flatCam);
	}

	function step() {
		if (!alive) return;
		raf = requestAnimationFrame(step);
		if (!U.uDepth.value) return;
		const nowMs = performance.now();
		const realDt = Math.min((nowMs - last) / 1000, 0.25);
		last = nowMs;
		const dt = Math.min(realDt, 0.05);
		t += dt;
		real += realDt;
		U.uTime.value = t;
		const now = nowMs / 1000;
		const ot = opening ? now - opening.t0 : 0;

		// wind: the pointer's push fades, a soft breeze always remains
		wind.target *= Math.exp(-dt * 1.6);
		wind.gust *= Math.exp(-dt * 1.4);
		const breeze = 0.22 * Math.sin(t * 0.37) + 0.1 * Math.sin(t * 1.13 + 1.0);
		wind.value = lerp(wind.value, wind.target + breeze, 1 - Math.exp(-dt * 3.5));
		U.uWind.value = wind.value;
		U.uGust.value.set(wind.gustX, wind.gust, 0.18);

		// the layers move against each other with the pointer; a slow drift when it is still
		look.x = lerp(look.x, look.tx, 1 - Math.exp(-dt * 1.8));
		look.y = lerp(look.y, look.ty, 1 - Math.exp(-dt * 1.8));
		const P = PLATES[current];
		const amp = (phone ? 0.014 : 0.018) * (1 - easeInOut(ot / 1.6));
		const lx = look.x + Math.sin(t * 0.13) * 0.25,
			ly = look.y + Math.sin(t * 0.09 + 1.3) * 0.15;
		U.uPar.value.set(-lx * amp, -ly * amp * 0.5 * (P.w / P.h));
		// the 3D camera moves the same way, so the lotus and the leaves stay in the photo
		const s = fit.s;
		camera.position.set(
			-U.uPar.value.x * DA * 2 * halfH * camera.aspect * ((P.w * s) / fit.w),
			U.uPar.value.y * DA * 2 * halfH * ((P.h * s) / fit.h),
			0
		);
		camera.lookAt(focusPoint);
		// opening: the view eases forward into the light
		const push = opening ? easeInOut(ot / 2.4) : 0;
		U.uZoom.value = ZOOM + push * 0.06;
		plateMat.uniforms.uOpen.value = push;
		if (opening) fitLotus();

		// leaves: idle ones drift down, the pointer's wind shakes more loose
		wind.spawn += dt * (phone ? 0.9 : 1.8);
		while (wind.spawn > 1) {
			wind.spawn -= 1;
			dropLeaf(wind.gust > 0.3 ? wind.gustX * 2 - 1 : null);
		}
		for (let i = 0; i < fallMax; i++) {
			const f = fallen[i];
			if (!f.alive) continue;
			const dist = -f.p.z;
			const hw = dist * halfH * camera.aspect;
			const local = wind.value * 0.5 + wind.gust * Math.sign(wind.target || 1) * Math.exp(-Math.abs((f.p.x / hw + 1) / 2 - wind.gustX) / 0.2) * 1.1;
			f.v.x += (local - f.v.x) * dt * 1.2 + Math.sin(t * 2.6 + f.phase) * 0.35 * dt;
			f.v.z += Math.cos(t * 1.9 + f.phase) * 0.12 * dt - f.v.z * dt * 0.8;
			f.v.y += (-0.32 - f.v.y) * dt * 1.5 + Math.abs(local) * 0.04 * dt;
			f.p.addScaledVector(f.v, dt);
			f.rot.x += f.spin.x * dt * (1 + Math.abs(local));
			f.rot.y += f.spin.y * dt;
			f.rot.z += f.spin.z * dt;
			if (f.p.y < -dist * halfH * 1.15 || Math.abs(f.p.x) > hw * 1.5) f.alive = false;
			tmpO.position.copy(f.p);
			tmpO.rotation.copy(f.rot);
			tmpO.scale.setScalar(f.alive ? f.s : 0);
			tmpO.updateMatrix();
			fallMesh.setMatrixAt(i, tmpO.matrix);
		}
		fallMesh.instanceMatrix.needsUpdate = true;

		// dust drifts in the light
		for (let i = 0; i < dust.n; i++) {
			const sd = dust.seed[i];
			dust.pos[i * 3] += (Math.sin(t * 0.3 + sd) * 0.012 + wind.value * 0.02) * dt * 4;
			dust.pos[i * 3 + 1] += Math.cos(t * 0.25 + sd * 1.7) * 0.008 * dt * 4;
			if (dust.pos[i * 3] > 3.2) dust.pos[i * 3] -= 6.4;
			if (dust.pos[i * 3] < -3.2) dust.pos[i * 3] += 6.4;
		}
		dust.p.geometry.attributes.position.needsUpdate = true;

		// the lotus rocks very slightly on the water
		if (!opening) lotus.position.y = Math.sin(t * 0.8) * 0.006;
		lotus.rotation.z = Math.sin(t * 0.6) * 0.012 + wind.value * 0.008;
		reflection.rotation.z = -lotus.rotation.z;
		pad.position.y = Math.sin(t * 0.8 + 0.4) * 0.003;
		scene.updateMatrixWorld();

		// the bird: from the top right corner straight to the lotus
		if (flight.start == null && real > clueDelay && !opening) startFlight();
		if (flight.start != null && !flight.done) {
			const sf = clamp((real - flight.start) / flight.dur, 0, 1);
			const e = easeInOut(sf * 0.92 + 0.04);
			topOfLotus(flight.p3);
			bez(bird.position, flight.p0, flight.p1, flight.p2, flight.p3, e);
			bez(v3b, flight.p0, flight.p1, flight.p2, flight.p3, Math.min(e + 0.02, 1));
			if (v3b.distanceToSquared(bird.position) > 1e-8) bird.lookAt(v3b);
			const glide = sf > 0.7;
			const flap = glide ? 0.15 + Math.sin(t * 4) * 0.08 : Math.sin(t * 16) * 0.9;
			for (const w of bird.userData.wings) w.pivot.rotation.z = w.side * flap;
			const fade = sf > 0.82 ? 1 - (sf - 0.82) / 0.18 : 1;
			bird.scale.setScalar(birdScale * Math.max(fade, 0.001));
			birdMat.opacity = fade;
			flight.trail += realDt;
			if (flight.trail > 0.05 && sf < 0.85) {
				flight.trail = 0;
				burst(bird.position, 2, 0.05 * fit.scale, 0.9);
			}
			if (sf >= 1) {
				flight.done = true;
				bird.visible = false;
				burst(flight.p3, 46, 0.35 * fit.scale, 1.4);
				plateMat.uniforms.uRing.value = 1;
			}
		}
		plateMat.uniforms.uRing.value *= Math.exp(-realDt * 0.35);
		const target = (flight.done ? 1 : 0) + hover * 0.35;
		glow = lerp(glow, Math.min(target, 1.3), 1 - Math.exp(-realDt * (flight.done ? 1.6 : 4)));
		if (flight.done && !glowCalled && glow > 0.55) {
			glowCalled = true;
			opts.onGlow && opts.onGlow();
		}

		// the opening: petals loosen, lift and float out over the screen as light
		if (opening) {
			for (const p of opening.petals) {
				const sp = clamp((ot - p.delay) / p.dur, 0, 1);
				if (sp <= 0) continue;
				const e = easeOut(sp);
				p.mesh.position.copy(p.from).lerp(p.to, e).addScaledVector(p.lift, Math.sin(Math.PI * e) * 0.6);
				p.mesh.quaternion.copy(p.q0).slerp(p.q1, e);
				p.mesh.scale.setScalar(p.s0 * (1 + e * p.grow));
				p.mat.uniforms.uLight.value = clamp(sp * 2.2, 0, 0.9);
				p.mat.uniforms.uAlpha.value = sp < 0.25 ? 1 - sp * 2.2 : 0.45 * Math.pow(1 - (sp - 0.25) / 0.75, 1.4);
			}
			const k = clamp(1 - ot / 0.8, 0, 1);
			pod.scale.setScalar(k);
			podTop.scale.setScalar(k);
			stamens.scale.setScalar(k);
			const m = clamp(1 - ot / 0.5, 0, 1);
			for (const r of mirrors) r.mat.uniforms.uAlpha.value = m;
			padMat.uniforms.uAlpha.value = clamp(1 - ot / 1.4, 0, 1);
			shadowMat.opacity = 0.38 * clamp(1 - ot / 1.0, 0, 1);
			halo.material.opacity = clamp(1.2 - ot * 0.7, 0, 1) * 0.5;
			halo.scale.setScalar(2.6 + ot * 3);
			postMat.uniforms.uWhite.value = 0.55 * easeInOut((ot - 0.6) / 1.8);
		} else {
			petalShared.uGlow.value = glow;
			halo.material.opacity = glow * (0.2 + 0.06 * Math.sin(t * 2.3));
		}

		// sparkles
		for (let i = 0; i < SPARK; i++) {
			const sp = spark.list[i];
			if (sp.life > 0) {
				sp.life -= realDt;
				sp.v.multiplyScalar(Math.exp(-realDt * 1.2));
				sp.v.y += realDt * 0.03;
				sp.p.addScaledVector(sp.v, realDt);
			}
			const a = Math.max(sp.life / sp.max, 0);
			spark.pos.set([sp.p.x, sp.p.y, sp.p.z], i * 3);
			spark.col.set([a * 1.0, a * 0.9, a * 0.65], i * 3);
		}
		spark.points.geometry.attributes.position.needsUpdate = true;
		spark.points.geometry.attributes.color.needsUpdate = true;

		render();

		// tell the page where the lotus is, so its button sits on top of it
		if (opts.onFrame) {
			topOfLotus(v3).project(camera);
			const x = (v3.x * 0.5 + 0.5) * fit.w,
				y = (-v3.y * 0.5 + 0.5) * fit.h;
			opts.onFrame({ x, y, r: lotusScreen().r });
		}
		if (!ready) {
			ready = true;
			opts.onReady && opts.onReady();
		}
	}

	canvas.addEventListener('webglcontextlost', (e) => {
		e.preventDefault();
		alive = false;
		opts.onFail && opts.onFail();
	});

	loadVariant(current)
		.then((tex) => {
			if (!alive) return;
			applyVariant(current, tex);
			// a few leaves already in the air
			for (let i = 0; i < (phone ? 16 : 36); i++) dropLeaf(null, R() * 2.2 - 1.1);
			last = performance.now();
		})
		.catch(() => {
			if (!alive) return;
			alive = false;
			opts.onFail && opts.onFail();
		});
	raf = requestAnimationFrame(step);

	return {
		setHover(on) {
			hover = on ? 1 : 0;
		},
		open() {
			if (opening) return opening.promise;
			scene.updateMatrixWorld();
			opening = { t0: performance.now() / 1000, petals: [] };
			petalShared.uGlow.value = glow;
			burst(topOfLotus(new THREE.Vector3()), 120, 0.9 * fit.scale, 2.0);
			if (!flight.done) bird.visible = false;
			for (const p of petals) {
				scene.attach(p.mesh);
				const from = p.mesh.position.clone();
				const nx = (R() * 2 - 1) * 1.5,
					ny = R() * 2.3 - 1.0;
				const to = screenPoint(nx, ny, fit.dist * (0.2 + R() * 0.35));
				const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * 6.28, R() * 6.28, R() * 6.28));
				opening.petals.push({
					mesh: p.mesh,
					mat: p.mat,
					from,
					to,
					s0: p.mesh.scale.x,
					lift: new THREE.Vector3(0, (0.6 + R() * 0.6) * fit.scale, 0),
					q0: p.mesh.quaternion.clone(),
					q1,
					grow: 0.8 + R() * 1.6,
					delay: (3 - Math.min(p.ring, 2)) * 0.08 + R() * 0.18,
					dur: 1.6 + R() * 0.6
				});
			}
			opening.promise = new Promise((res) => setTimeout(res, 2400));
			return opening.promise;
		},
		dispose() {
			alive = false;
			cancelAnimationFrame(raf);
			ro.disconnect();
			stage.removeEventListener('pointermove', onMove);
			stage.removeEventListener('pointerleave', onLeave);
			stage.removeEventListener('pointerdown', onDown);
			window.removeEventListener('deviceorientation', onTilt);
			for (const d of disposables) d.dispose && d.dispose();
			renderer.dispose();
			renderer.forceContextLoss && renderer.forceContextLoss();
			canvas.remove();
		}
	};
}
