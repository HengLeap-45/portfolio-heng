/*
 * Space background: an animated Solar System behind the page.
 *
 * Four canvas layers, back to front:
 *   sky     - navy gradient, nebula clouds, Milky Way band, static stars, galaxies (drifts very slowly)
 *   fx      - twinkling stars and drifting cosmic dust (1x DPR for fast compositing)
 *   orbits  - static orbit paths and asteroid belt (drawn once, GPU-translated with parallax)
 *   planets - the Sun with flares, eight planets, Earth turning on its axis (dirty-rect cleared)
 *
 * Textures and sphere geometries are built with zero per-pixel heap allocations.
 * The animation pauses automatically when the tab is hidden.
 * Dark mode shows deep space with stars and the Solar System; light mode shows a bright daytime sky with the Solar System and drifting motes.
 * Reduced motion: one still frame, no loops, no parallax.
 * Phones: sky and stars only, no planets.
 * Pointer events are off, so the background never blocks clicks or scrolling.
 */
(function initSpaceBackground() {
	"use strict";

	const TAU = Math.PI * 2;
	const D2R = Math.PI / 180;
	const INV255 = 1 / 255;
	const OVER = 0.04; // layers are 4% larger on each side, so parallax never shows an edge
	const ORBIT_RATIO = 0.42; // flattening of the orbit paths
	const HAZE_R = 18;
	const HAZE_G = 28;
	const HAZE_B = 62;
	const STAR_TINTS = ["255,255,255", "190,215,255", "255,220,170"];
	const STAR_SIZES = [5, 8, 12, 18]; // CSS pixels
	const LANDS = [[[-168,66],[-156,71],[-140,70],[-125,70],[-110,73],[-95,72],[-85,68],[-80,63],[-94,59],[-82,55],[-79,52],[-77,58],[-64,60],[-60,55],[-56,52],[-66,45],[-70,42],[-76,38],[-76,34],[-81,31],[-80,26],[-82,27],[-84,30],[-89,30],[-94,29],[-97,27],[-97,22],[-92,18],[-88,21],[-87,16],[-83,15],[-83,10],[-78,8],[-84,10],[-88,13],[-92,15],[-97,16],[-105,20],[-110,24],[-112,30],[-115,30],[-118,34],[-122,37],[-124,42],[-124,48],[-130,54],[-138,58],[-150,60],[-160,58],[-165,62]],[[-73,78],[-60,82],[-30,83],[-20,80],[-22,70],[-42,60],[-50,64],[-55,70],[-68,76]],[[-78,8],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-5],[-39,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-42],[-68,-50],[-70,-55],[-74,-50],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0]],[[-9,43],[-9,37],[-5,36],[0,38],[3,43],[8,44],[12,42],[16,41],[13,45],[19,42],[22,37],[24,38],[26,41],[29,41],[27,37],[30,36],[35,36],[36,34],[34,31],[35,29],[38,27],[43,13],[52,16],[57,25],[56,26],[61,25],[67,25],[72,21],[77,8],[80,15],[83,17],[87,21],[92,22],[95,16],[98,8],[101,3],[104,1],[103,10],[106,10],[109,12],[108,20],[113,22],[121,31],[122,38],[126,36],[129,35],[130,42],[141,46],[140,52],[156,57],[163,62],[178,65],[180,68],[180,72],[140,72],[120,73],[105,78],[90,76],[80,73],[70,73],[60,70],[45,68],[40,66],[32,70],[25,71],[15,68],[10,64],[5,60],[5,58],[10,59],[12,56],[10,54],[8,54],[6,53],[2,51],[-2,48],[-5,48],[-2,44]],[[-17,21],[-17,15],[-16,11],[-13,8],[-8,4],[0,5],[8,4],[10,2],[9,-1],[12,-5],[13,-12],[12,-18],[16,-27],[18,-34],[25,-34],[32,-28],[35,-24],[35,-18],[40,-15],[40,-10],[39,-4],[43,2],[51,11],[44,10],[43,12],[37,20],[33,30],[32,31],[25,32],[20,31],[10,33],[10,37],[0,36],[-6,36],[-9,30],[-14,27]],[[114,-22],[114,-34],[118,-35],[126,-32],[131,-31],[137,-35],[140,-38],[146,-39],[150,-37],[153,-28],[153,-25],[146,-19],[142,-11],[141,-17],[136,-15],[131,-11],[126,-14],[122,-18]],[[-180,-70],[-120,-72],[-60,-65],[0,-70],[60,-67],[120,-66],[180,-70],[180,-90],[-180,-90]],[[-5,50],[1,51],[-1,53],[-3,56],[-5,58],[-6,55],[-3,54],[-5,52]],[[-24,65],[-14,66],[-14,64],[-22,63]],[[130,31],[135,34],[141,36],[142,41],[140,40],[136,37],[131,34]],[[120,18],[122,18],[124,13],[121,12],[120,14]],[[109,1],[110,-3],[116,-4],[118,1],[117,7],[112,3]],[[95,5],[98,2],[106,-6],[104,-5]],[[105,-6],[112,-7],[114,-8],[106,-7]],[[131,-1],[141,-3],[150,-10],[141,-9],[137,-5]],[[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],[[172,-34],[178,-38],[175,-41],[167,-46],[172,-41]]];

	const PLANET_DEFS = [
		{ key: "mercury", kind: "mercury", a: 0.085, th0: 0.35, r: 0.014, haze: 0, rim: [0, 0, 0], rimStr: 0, tilt: 0, TW: 128, TH: 64, seed: 101 },
		{ key: "venus", kind: "venus", a: 0.11, th0: -0.5, r: 0.03, haze: 0.05, rim: [255, 230, 150], rimStr: 0.5, tilt: 0, TW: 128, TH: 64, seed: 102 },
		{ key: "earth", kind: "earth", isEarth: true, a: 0.13, th0: 0.6, r: 0.085, haze: 0, rim: [90, 150, 255], rimStr: 0.9, tilt: 0.4, spin: 0.05, TW: 512, TH: 256, seed: 103 },
		{ key: "mars", kind: "mars", a: 0.155, th0: -0.7, r: 0.024, haze: 0.2, rim: [205, 115, 75], rimStr: 0.25, tilt: 0.4, TW: 128, TH: 64, seed: 104 },
		{ key: "jupiter", kind: "jupiter", a: 0.2, th0: 0.22, r: 0.085, haze: 0.1, rim: [230, 205, 180], rimStr: 0.25, tilt: -0.05, TW: 256, TH: 128, seed: 105 },
		{ key: "saturn", kind: "saturn", a: 0.26, th0: -0.5, r: 0.065, haze: 0.15, rim: [240, 230, 180], rimStr: 0.3, tilt: 0.45, ring: { tilt: -0.3, inner: 1.25, outer: 2.3, flat: 0.28, col: [225, 205, 165] }, TW: 256, TH: 128, seed: 106 },
		{ key: "uranus", kind: "uranus", a: 0.29, th0: 0.15, r: 0.04, haze: 0.25, rim: [130, 230, 255], rimStr: 0.6, tilt: 1.2, TW: 128, TH: 64, seed: 107 },
		{ key: "neptune", kind: "neptune", a: 0.33, th0: -0.65, r: 0.04, haze: 0.25, rim: [80, 130, 255], rimStr: 0.7, tilt: 0.5, TW: 128, TH: 64, seed: 108 },
	];

	/* ---------- DOM ---------- */
	const root = document.createElement("div");
	root.id = "space-bg";
	root.setAttribute("aria-hidden", "true");

	function makeLayer(name) {
		const cv = document.createElement("canvas");
		cv.className = `space-layer space-${name}`;
		root.appendChild(cv);
		return { cv, ctx: cv.getContext("2d") };
	}
	const sky = makeLayer("sky");
	const fx = makeLayer("fx");
	const orbitsL = makeLayer("orbits");
	const planetsL = makeLayer("planets");
	if (!sky.ctx || !fx.ctx || !orbitsL.ctx || !planetsL.ctx) return;
	document.body.prepend(root);

	/* ---------- state ---------- */
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	let started = false;
	let rafId = 0;
	let planetsReady = false;
	let buildToken = 0;
	let W = 0,
		H = 0,
		LW = 0,
		LH = 0,
		DPR = 1,
		small = false,
		dark = true;
	let sunX = 0,
		sunY = 0,
		sunR = 0;
	let sunSprite = null,
		sunSpriteLight = null,
		flareSprite = null,
		flareSpriteLight = null,
		moteSprite = null,
		moteSpriteDark = null,
		starSprites = [],
		stars = [],
		motes = [],
		flares = [],
		planets = [],
		planetOrder = [],
		prevRects = [],
		TEX = null;
	const sphereCoordsCache = new Map();
	const par = { x: 0, y: 0, tx: 0, ty: 0 };
	let lastT = 0;

	/* ---------- helpers ---------- */
	const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
	const smooth = (a, b, v) => {
		const t = clamp01((v - a) / (b - a));
		return t * t * (3 - 2 * t);
	};
	const gauss = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(TAU * Math.random());
	const norm3 = (x, y, z) => {
		const l = Math.hypot(x, y, z) || 1;
		return [x / l, y / l, z / l];
	};
	const isDark = () => {
		const t = document.documentElement.getAttribute("data-theme");
		return t === "dark" || (t !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
	};
	const planetsOn = () => !small;

	// Allocation-free 3D value noise on the unit sphere
	function hash3(x, y, z) {
		let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1442695041);
		h = Math.imul(h ^ (h >>> 13), 1274126177);
		return ((h ^ (h >>> 16)) >>> 0) * 2.3283064365386963e-10;
	}
	function vnoise(x, y, z) {
		const x0 = Math.floor(x),
			y0 = Math.floor(y),
			z0 = Math.floor(z);
		const x1 = x0 + 1,
			y1 = y0 + 1,
			z1 = z0 + 1;
		const fx_ = x - x0,
			fy = y - y0,
			fz = z - z0;
		const ux = fx_ * fx_ * (3 - 2 * fx_),
			uy = fy * fy * (3 - 2 * fy),
			uz = fz * fz * (3 - 2 * fz);
		const n000 = hash3(x0, y0, z0);
		const n100 = hash3(x1, y0, z0);
		const n010 = hash3(x0, y1, z0);
		const n110 = hash3(x1, y1, z0);
		const n001 = hash3(x0, y0, z1);
		const n101 = hash3(x1, y0, z1);
		const n011 = hash3(x0, y1, z1);
		const n111 = hash3(x1, y1, z1);
		const nx00 = n000 + (n100 - n000) * ux;
		const nx10 = n010 + (n110 - n010) * ux;
		const nx01 = n001 + (n101 - n001) * ux;
		const nx11 = n011 + (n111 - n011) * ux;
		const nxy0 = nx00 + (nx10 - nx00) * uy;
		const nxy1 = nx01 + (nx11 - nx01) * uy;
		return nxy0 + (nxy1 - nxy0) * uz;
	}
	function fbm(x, y, z, oct) {
		let s = 0,
			a = 0.5,
			n = 0;
		for (let i = 0; i < oct; i++) {
			s += a * vnoise(x, y, z);
			n += a;
			x *= 2.03;
			y *= 2.03;
			z *= 2.03;
			a *= 0.5;
		}
		return s / n;
	}

	function getSphereCoords(TW, TH) {
		const key = `${TW}x${TH}`;
		let cached = sphereCoordsCache.get(key);
		if (cached) return cached;
		const N = TW * TH;
		const px = new Float32Array(N);
		const py = new Float32Array(N);
		const pz = new Float32Array(N);
		const latArr = new Float32Array(TH);
		const lonArr = new Float32Array(TW);
		const sinLon = new Float32Array(TW);
		const cosLon = new Float32Array(TW);
		for (let i = 0; i < TW; i++) {
			const lon = (((i + 0.5) / TW) * 360 - 180) * D2R;
			lonArr[i] = lon;
			sinLon[i] = Math.sin(lon);
			cosLon[i] = Math.cos(lon);
		}
		for (let j = 0; j < TH; j++) {
			const lat = (90 - ((j + 0.5) / TH) * 180) * D2R;
			latArr[j] = lat;
			const cl = Math.cos(lat);
			const sl = Math.sin(lat);
			const row = j * TW;
			for (let i = 0; i < TW; i++) {
				const k = row + i;
				px[k] = cl * sinLon[i];
				py[k] = sl;
				pz[k] = cl * cosLon[i];
			}
		}
		cached = { px, py, pz, latArr, lonArr };
		sphereCoordsCache.set(key, cached);
		return cached;
	}

	function glowCanvas(size, stops) {
		const c = document.createElement("canvas");
		c.width = c.height = Math.max(2, size);
		const g = c.getContext("2d");
		const h = c.width / 2;
		const grd = g.createRadialGradient(h, h, 0, h, h, h);
		for (const [o, col] of stops) grd.addColorStop(o, col);
		g.fillStyle = grd;
		g.fillRect(0, 0, c.width, c.height);
		return c;
	}

	function blob(c, x, y, r, rgb, a) {
		const g = c.createRadialGradient(x, y, 0, x, y, r);
		g.addColorStop(0, `rgba(${rgb},${a})`);
		g.addColorStop(1, `rgba(${rgb},0)`);
		c.fillStyle = g;
		c.fillRect(x - r, y - r, r * 2, r * 2);
	}

	/* ---------- planet textures (built once, zero per-pixel allocations) ---------- */
	function landMask(TW, TH) {
		const cv = document.createElement("canvas");
		cv.width = TW;
		cv.height = TH;
		const g = cv.getContext("2d", { willReadFrequently: true });
		g.fillStyle = "#fff";
		for (const poly of LANDS) {
			g.beginPath();
			for (let i = 0; i < poly.length; i++) {
				const x = ((poly[i][0] + 180) / 360) * TW;
				const y = ((90 - poly[i][1]) / 180) * TH;
				if (i) g.lineTo(x, y);
				else g.moveTo(x, y);
			}
			g.closePath();
			g.fill();
		}
		const d = g.getImageData(0, 0, TW, TH).data;
		const m = new Float32Array(TW * TH);
		for (let k = 0; k < m.length; k++) m[k] = d[k * 4 + 3] * INV255;
		return m;
	}

	function buildTexture(def) {
		const TW = def.TW,
			TH = def.TH,
			N = TW * TH,
			s = def.seed;
		const R = new Uint8Array(N),
			G = new Uint8Array(N),
			B = new Uint8Array(N),
			C = new Uint8Array(N),
			O = new Uint8Array(N);
		const mask = def.kind === "earth" ? landMask(TW, TH) : null;
		const { px: PX, py: PY, pz: PZ, latArr, lonArr } = getSphereCoords(TW, TH);
		const kind = def.kind;
		const cosRedSpotLat = Math.cos(-0.38);

		for (let j = 0; j < TH; j++) {
			const lat = latArr[j];
			const absLat = Math.abs(lat);
			const row = j * TW;
			const desertBand = kind === "earth" ? clamp01(1 - Math.abs(absLat / D2R - 24) / 14) : 0;
			const polarIce = kind === "earth" ? smooth(1.2, 1.35, absLat) : 0;
			const marsIce = kind === "mars" ? smooth(1.1, 1.35, absLat) : 0;

			for (let i = 0; i < TW; i++) {
				const k = row + i;
				const px = PX[k],
					py = PY[k],
					pz = PZ[k];
				const n = fbm(px * 3 + s, py * 3, pz * 3, 4);
				let r = 0.5,
					g = 0.5,
					b = 0.5,
					cloud = 0,
					ocean = 0;

				if (kind === "earth") {
					const edge = mask[k];
					const v = edge + (n - 0.5) * 0.4;
					const land = smooth(0.42, 0.58, v);
					const sh = smooth(0.25, 0.5, v);
					const wr = 0.015 + 0.035 * sh;
					const wg = 0.07 + 0.18 * sh;
					const wb = 0.22 + 0.2 * sh;
					const n2 = fbm(px * 5 + s + 9, py * 5, pz * 5, 3);
					const grT = smooth(0.45, 0.6, n2);
					const grR = 0.17 - 0.07 * grT;
					const grG = 0.32 - 0.1 * grT;
					const grB = 0.13 - 0.04 * grT;
					const elT = smooth(0.6, 0.75, n2) * 0.7;
					const elR = grR + (0.36 - grR) * elT;
					const elG = grG + (0.27 - grG) * elT;
					const elB = grB + (0.16 - grB) * elT;
					const desert = smooth(0.5, 0.7, n) * desertBand;
					const lr = elR + (0.66 - elR) * desert;
					const lg = elG + (0.56 - elG) * desert;
					const lb = elB + (0.38 - elB) * desert;
					r = wr + (lr - wr) * land;
					g = wg + (lg - wg) * land;
					b = wb + (lb - wb) * land;
					if (polarIce > 0) {
						r += (0.93 - r) * polarIce;
						g += (0.95 - g) * polarIce;
						b += (0.97 - b) * polarIce;
					}
					cloud = smooth(0.52, 0.74, fbm(px * 2.4 + 3.3, py * 2.4, pz * 2.4, 3)) * 0.9;
					ocean = land < 0.5 ? 1 : 0;
				} else if (kind === "mercury") {
					const crater = smooth(0.55, 0.7, fbm(px * 6 + s, py * 6, pz * 6, 3));
					const mul = 0.8 + 0.25 * n;
					r = (0.5 - 0.14 * crater) * mul;
					g = (0.48 - 0.14 * crater) * mul;
					b = (0.46 - 0.13 * crater) * mul;
				} else if (kind === "venus") {
					const band = 0.5 + 0.5 * Math.sin(lat * 7 + 2 * n);
					r = 0.95 - 0.13 * band;
					g = 0.86 - 0.16 * band;
					b = 0.6 - 0.15 * band;
					cloud = smooth(0.4, 0.8, n) * 0.4;
				} else if (kind === "mars") {
					const darkT = smooth(0.52, 0.68, n) * 0.55;
					r = 0.72 - 0.34 * darkT;
					g = 0.38 - 0.18 * darkT;
					b = 0.22 - 0.08 * darkT;
					if (marsIce > 0) {
						r += (0.92 - r) * marsIce;
						g += (0.9 - g) * marsIce;
						b += (0.88 - b) * marsIce;
					}
				} else if (kind === "jupiter") {
					const band = 0.5 + 0.5 * Math.sin(lat * 12 + 1.6 * n);
					r = 0.92 - 0.22 * band;
					g = 0.85 - 0.33 * band;
					b = 0.73 - 0.37 * band;
					const b2 = smooth(0.7, 0.9, band) * 0.4;
					r += (0.52 - r) * b2;
					g += (0.36 - g) * b2;
					b += (0.25 - b) * b2;
					let dl = lonArr[i] - 0.6;
					dl = (((dl + Math.PI) % TAU) + TAU) % TAU - Math.PI;
					const d = Math.hypot(dl * cosRedSpotLat * 1.6, (lat + 0.38) * 2.6);
					const spot = smooth(0.34, 0.2, d) * 0.9;
					if (spot > 0) {
						r += (0.72 - r) * spot;
						g += (0.33 - g) * spot;
						b += (0.22 - b) * spot;
					}
					cloud = smooth(0.55, 0.8, fbm(px * 12, py * 12, pz * 12, 2)) * 0.25;
				} else if (kind === "saturn") {
					const band = 0.5 + 0.5 * Math.sin(lat * 9 + 1.2 * n);
					r = 0.95 - 0.13 * band;
					g = 0.88 - 0.18 * band;
					b = 0.7 - 0.2 * band;
				} else if (kind === "uranus") {
					const band = 0.5 + 0.5 * Math.sin(lat * 4 + n);
					r = 0.62 - 0.12 * band;
					g = 0.86 - 0.08 * band;
					b = 0.9 - 0.04 * band;
				} else if (kind === "neptune") {
					const band = 0.5 + 0.5 * Math.sin(lat * 8 + n);
					r = 0.18 - 0.08 * band;
					g = 0.4 - 0.14 * band;
					b = 0.92 - 0.22 * band;
					cloud = smooth(0.6, 0.8, fbm(px * 5, py * 5, pz * 5, 3)) * 0.6;
				}

				R[k] = (clamp01(r) * 255 + 0.5) | 0;
				G[k] = (clamp01(g) * 255 + 0.5) | 0;
				B[k] = (clamp01(b) * 255 + 0.5) | 0;
				C[k] = (clamp01(cloud) * 255 + 0.5) | 0;
				O[k] = ocean;
			}
		}
		return { TW, TH, R, G, B, C, O };
	}

	/* ---------- sphere shading (compact active-pixel lists) ---------- */
	function buildGeom(D, Rpx, L, def) {
		const N = D * D,
			c0 = D / 2,
			TW = def.TW,
			TH = def.TH;
		const Hv = norm3(L[0], L[1], L[2] + 1);
		const hz = def.haze,
			keepHz = 1 - hz,
			rk = def.rimStr,
			rc = def.rim;
		const hazeR = HAZE_R * hz,
			hazeG = HAZE_G * hz,
			hazeB = HAZE_B * hz;

		const tmpIdx = new Uint32Array(N);
		const tmpCol = new Int32Array(N);
		const tmpRow = new Int32Array(N);
		const tmpAlpha = new Uint8Array(N);
		const tmpLit = new Float32Array(N);
		const tmpCl = new Float32Array(N);
		const tmpGlint = new Float32Array(N);
		const tmpRimR = new Float32Array(N);
		const tmpRimG = new Float32Array(N);
		const tmpRimB = new Float32Array(N);

		let count = 0;
		for (let y = 0; y < D; y++) {
			const ny = -(y + 0.5 - c0) / Rpx;
			const ny2 = ny * ny;
			if (ny2 >= 1) continue;
			const rowOffset = y * D;
			const texRow = Math.min(TH - 1, Math.floor(((Math.PI / 2 - Math.asin(Math.max(-1, Math.min(1, ny)))) / Math.PI) * TH)) * TW;
			for (let x = 0; x < D; x++) {
				const nx = (x + 0.5 - c0) / Rpx;
				const r2 = nx * nx + ny2;
				if (r2 >= 1) continue;
				const r = Math.sqrt(r2);
				const nz = Math.sqrt(1 - r2);
				const alpha = Math.round(clamp01((1 - r) * Rpx + 0.5) * 255);
				if (alpha === 0) continue;

				const Ldot = clamp01((nx * L[0] + ny * L[1] + nz * L[2]) * 1.5 + 0.08);
				const spec = Math.pow(Math.max(0, nx * Hv[0] + ny * Hv[1] + nz * Hv[2]), 30);
				const oneMinusNz = 1 - nz;
				const rim = oneMinusNz * oneMinusNz * oneMinusNz * rk;

				tmpIdx[count] = (rowOffset + x) * 4;
				tmpCol[count] = Math.floor(((Math.atan2(nx, nz) + Math.PI) / TAU) * TW) % TW;
				tmpRow[count] = texRow;
				tmpAlpha[count] = alpha;
				tmpLit[count] = (0.05 + 0.95 * Ldot) * keepHz;
				tmpCl[count] = 255 * (0.12 + 0.88 * Ldot) * keepHz;
				tmpGlint[count] = spec * Ldot * 140 * keepHz;
				tmpRimR[count] = rim * rc[0] * keepHz + hazeR;
				tmpRimG[count] = rim * rc[1] * keepHz + hazeG;
				tmpRimB[count] = rim * rc[2] * keepHz + hazeB;
				count++;
			}
		}

		return {
			D,
			count,
			pIdx: tmpIdx.subarray(0, count),
			pCol: tmpCol.subarray(0, count),
			pRow: tmpRow.subarray(0, count),
			pAlpha: tmpAlpha.subarray(0, count),
			pLit: tmpLit.subarray(0, count),
			pCl: tmpCl.subarray(0, count),
			pGlint: tmpGlint.subarray(0, count),
			pRimR: tmpRimR.subarray(0, count),
			pRimG: tmpRimG.subarray(0, count),
			pRimB: tmpRimB.subarray(0, count),
		};
	}

	function paintSphere(p, shift) {
		const T = p.tex,
			G = p.geom,
			out = p.img.data,
			count = G.count,
			TW = T.TW,
			mask = TW - 1;
		const pIdx = G.pIdx,
			pCol = G.pCol,
			pRow = G.pRow,
			pLit = G.pLit,
			pCl = G.pCl,
			pGlint = G.pGlint,
			pRimR = G.pRimR,
			pRimG = G.pRimG,
			pRimB = G.pRimB;
		const TR = T.R,
			TG = T.G,
			TB = T.B,
			TC = T.C,
			TO = T.O;

		for (let k = 0; k < count; k++) {
			const o = pIdx[k];
			const idx = pRow[k] + ((pCol[k] - shift + TW) & mask);
			const c = TC[idx] * INV255;
			const keep = 1 - c;
			const lit = pLit[k] * keep;
			const cl = pCl[k] * c;
			const glint = TO[idx] * pGlint[k] * keep;
			out[o] = TR[idx] * lit + cl + glint + pRimR[k];
			out[o + 1] = TG[idx] * lit + cl + glint + pRimG[k];
			out[o + 2] = TB[idx] * lit + cl + glint * 1.05 + pRimB[k];
		}
		p.cctx.putImageData(p.img, 0, 0);
	}

	function buildRing(p) {
		const ring = p.ring;
		const Rpx = p.R * DPR;
		const S = Math.ceil(ring.outer * Rpx * 2 + 6);
		const back = document.createElement("canvas"),
			front = document.createElement("canvas");
		back.width = back.height = front.width = front.height = S;
		const bctx = back.getContext("2d"),
			fctx = front.getContext("2d");
		const bi = bctx.createImageData(S, S),
			fi = fctx.createImageData(S, S);
		const ct = Math.cos(ring.tilt),
			st = Math.sin(ring.tilt),
			c0 = S / 2;
		const invFlat = 1 / ring.flat;
		const invRpx = 1 / Rpx;
		const rCol0 = ring.col[0],
			rCol1 = ring.col[1],
			rCol2 = ring.col[2];

		for (let y = 0; y < S; y++) {
			const dy = y + 0.5 - c0;
			const rowOff = y * S;
			for (let x = 0; x < S; x++) {
				const dx = x + 0.5 - c0;
				const u = dx * ct + dy * st;
				const v = -dx * st + dy * ct;
				const vf = v * invFlat;
				const rr = Math.sqrt(u * u + vf * vf) * invRpx;
				if (rr < ring.inner || rr > ring.outer) continue;
				const edge = Math.min((rr - ring.inner) / 0.05, (ring.outer - rr) / 0.08, 1);
				let a = clamp01(edge) * 0.85 * (0.7 + 0.3 * Math.sin(rr * 38));
				if (rr > 1.62 && rr < 1.7) a *= 0.1;
				const data = v < 0 ? bi.data : fi.data;
				const o = (rowOff + x) * 4;
				data[o] = rCol0;
				data[o + 1] = rCol1;
				data[o + 2] = rCol2;
				data[o + 3] = Math.round(a * 255);
			}
		}
		bctx.putImageData(bi, 0, 0);
		fctx.putImageData(fi, 0, 0);
		p.ringBack = back;
		p.ringFront = front;
		p.ringS = S;
	}

	/* ---------- layout ---------- */
	function buildSprites() {
		starSprites = STAR_TINTS.map((t) =>
			STAR_SIZES.map((d) =>
				glowCanvas(Math.round(d), [
					[0, `rgba(${t},1)`],
					[0.25, `rgba(${t},0.85)`],
					[0.6, `rgba(${t},0.2)`],
					[1, `rgba(${t},0)`],
				]),
			),
		);
		moteSprite = glowCanvas(12, [
			[0, "rgba(220,225,255,0.9)"],
			[0.4, "rgba(200,210,255,0.35)"],
			[1, "rgba(200,210,255,0)"],
		]);
		moteSpriteDark = glowCanvas(12, [
			[0, "rgba(70,90,150,0.9)"],
			[0.4, "rgba(70,90,150,0.3)"],
			[1, "rgba(70,90,150,0)"],
		]);
		sunSprite = glowCanvas(Math.round(8 * sunR * DPR), [
			[0, "rgba(255,246,220,1)"],
			[0.12, "rgba(255,214,140,1)"],
			[0.24, "rgba(255,150,60,1)"],
			[0.26, "rgba(255,120,40,0.85)"],
			[0.4, "rgba(255,100,30,0.28)"],
			[0.7, "rgba(255,80,20,0.07)"],
			[1, "rgba(255,70,20,0)"],
		]);
		sunSpriteLight = glowCanvas(Math.round(8 * sunR * DPR), [
			[0, "rgba(255,252,235,1)"],
			[0.14, "rgba(255,224,130,0.98)"],
			[0.24, "rgba(255,180,70,0.92)"],
			[0.28, "rgba(255,195,95,0.45)"],
			[0.48, "rgba(255,215,130,0.18)"],
			[0.75, "rgba(255,225,165,0.05)"],
			[1, "rgba(255,235,190,0)"],
		]);
		flareSprite = glowCanvas(Math.round(64 * DPR), [
			[0, "rgba(255,170,90,0.9)"],
			[0.3, "rgba(255,110,50,0.5)"],
			[1, "rgba(255,80,30,0)"],
		]);
		flareSpriteLight = glowCanvas(Math.round(64 * DPR), [
			[0, "rgba(255,205,110,0.75)"],
			[0.35, "rgba(255,175,80,0.32)"],
			[1, "rgba(255,165,70,0)"],
		]);
	}

	function renderSky() {
		const c = sky.ctx;
		c.setTransform(DPR, 0, 0, DPR, 0, 0);
		c.clearRect(0, 0, LW, LH);
		if (!dark) {
			const g = c.createLinearGradient(0, 0, 0, LH);
			g.addColorStop(0, "#eaf2ff");
			g.addColorStop(0.55, "#f4f7ff");
			g.addColorStop(1, "#fffcf7");
			c.fillStyle = g;
			c.fillRect(0, 0, LW, LH);
			const big = Math.max(LW, LH);
			blob(c, sunX, sunY, 0.36 * big, "255,222,155", 0.24);
			blob(c, LW * 0.82, LH * 0.2, 0.35 * big, "165,195,255", 0.22);
			blob(c, LW * 0.18, LH * 0.8, 0.32 * big, "215,195,255", 0.2);
			blob(c, LW * 0.5, LH * 0.12, 0.24 * big, "180,225,255", 0.15);
			return;
		}
		const g = c.createLinearGradient(0, 0, 0, LH);
		g.addColorStop(0, "#060820");
		g.addColorStop(0.55, "#080b26");
		g.addColorStop(1, "#020308");
		c.fillStyle = g;
		c.fillRect(0, 0, LW, LH);

		const big = Math.max(LW, LH);
		const NEB = [
			[0.82, 0.25, 0.42, "120,70,210", 0.26],
			[0.22, 0.78, 0.5, "40,90,190", 0.2],
			[0.62, 0.86, 0.36, "170,60,160", 0.12],
			[0.42, 0.14, 0.3, "60,160,200", 0.1],
			[0.92, 0.75, 0.3, "90,60,170", 0.14],
			[0.08, 0.2, 0.3, "70,50,150", 0.12],
		];
		for (const [x, y, r, rgb, a] of NEB) blob(c, x * LW, y * LH, r * big, rgb, a);

		// Batched Milky Way stars (8 fillStyle switches instead of 2,200)
		const buckets = [
			"rgba(210,200,255,0.12)",
			"rgba(210,200,255,0.22)",
			"rgba(210,200,255,0.34)",
			"rgba(255,230,200,0.12)",
			"rgba(255,230,200,0.22)",
			"rgba(255,230,200,0.34)",
		];
		const bx = buckets.map(() => []);
		for (let i = 0; i < 2000; i++) {
			const u = Math.random();
			const x = u * LW * 1.05 - 0.02 * LW;
			const y = LH * (0.82 - 0.74 * u) + gauss() * 0.09 * LH;
			const bi = (Math.random() < 0.5 ? 0 : 3) + ((Math.random() * 3) | 0);
			bx[bi].push(x, y);
		}
		for (let b = 0; b < buckets.length; b++) {
			const pts = bx[b];
			c.fillStyle = buckets[b];
			for (let k = 0; k < pts.length; k += 2) c.fillRect(pts[k], pts[k + 1], 1.2, 1.2);
		}

		// Bake subtle static background stars onto sky so fx only animates twinkling stars
		const staticCount = small ? 220 : 650;
		for (let i = 0; i < staticCount; i++) {
			const x = Math.random() * LW;
			const y = Math.random() * LH;
			const d = STAR_SIZES[Math.floor(Math.pow(Math.random(), 3) * STAR_SIZES.length)];
			const tint = Math.random() < 0.6 ? 0 : Math.random() < 0.5 ? 1 : 2;
			const spr = starSprites[tint][STAR_SIZES.indexOf(d)];
			c.globalAlpha = 0.2 + Math.random() * 0.45;
			c.drawImage(spr, x - d / 2, y - d / 2, d, d);
		}
		c.globalAlpha = 1;

		// Distant galaxies
		for (const [x, y, s, ang] of [
			[0.07, 0.12, 0.012, 0.4],
			[0.3, 0.9, 0.009, -0.6],
			[0.78, 0.52, 0.011, 0.2],
			[0.45, 0.07, 0.007, 0.9],
		]) {
			c.save();
			c.translate(x * LW, y * LH);
			c.rotate(ang);
			c.scale(1, 0.45);
			blob(c, 0, 0, s * big, "230,220,255", 0.3);
			c.restore();
		}
	}

	function renderOrbits() {
		const g = orbitsL.ctx;
		g.setTransform(DPR, 0, 0, DPR, 0, 0);
		g.clearRect(0, 0, LW, LH);
		if (!planetsOn()) return;
		const outerStroke = dark ? "rgba(120,160,255,0.1)" : "rgba(85,120,200,0.09)";
		const innerStroke = dark ? "rgba(190,215,255,0.32)" : "rgba(75,110,185,0.22)";
		for (const def of PLANET_DEFS) {
			const a = def.a * LW,
				b = a * ORBIT_RATIO;
			g.beginPath();
			g.ellipse(sunX, sunY, a, b, 0, 0, TAU);
			g.strokeStyle = outerStroke;
			g.lineWidth = 4;
			g.stroke();
			g.strokeStyle = innerStroke;
			g.lineWidth = 1;
			g.stroke();
		}
		const ab = 0.177 * LW;
		g.fillStyle = dark ? "rgba(190,180,170,0.5)" : "rgba(95,110,145,0.28)";
		for (let i = 0; i < 240; i++) {
			const t = Math.random() * TAU,
				rr = ab * (1 + gauss() * 0.012);
			g.fillRect(sunX + rr * Math.cos(t), sunY + rr * ORBIT_RATIO * Math.sin(t), 1.3, 1.3);
		}
	}

	function makeStars() {
		// Prominent twinkling stars (static field is already baked on sky)
		const n = small ? 100 : 280;
		stars = [];
		for (let i = 0; i < n; i++) {
			const size = Math.floor(Math.pow(Math.random(), 2.6) * STAR_SIZES.length);
			const tint = Math.random() < 0.6 ? 0 : Math.random() < 0.5 ? 1 : 2;
			stars.push({
				x: Math.random() * LW,
				y: Math.random() * LH,
				spr: starSprites[tint][size],
				d: STAR_SIZES[size],
				b: 0.4 + Math.random() * 0.6,
				tw: 0.6 + Math.random() * 2,
				ph: Math.random() * TAU,
			});
		}
	}

	function makeMotes() {
		const n = small ? 36 : 90;
		motes = [];
		for (let i = 0; i < n; i++) {
			motes.push({
				x: Math.random() * LW,
				y: Math.random() * LH,
				vx: (Math.random() - 0.5) * 0.12,
				vy: -0.02 - Math.random() * 0.06,
				s: 1 + Math.random() * 1.6,
				a: 0.2 + Math.random() * 0.5,
				tw: 0.3 + Math.random() * 0.8,
				ph: Math.random() * TAU,
			});
		}
	}

	function makeFlares() {
		flares = [0, 1, 2, 3].map(() => ({
			a: Math.random() * TAU,
			sp: (Math.random() < 0.5 ? 1 : -1) * (0.05 + Math.random() * 0.06),
			s: sunR * (0.35 + Math.random() * 0.3),
			p: 0.8 + Math.random() * 0.8,
			ph: Math.random() * TAU,
		}));
	}

	function planetPos(p, t) {
		const a = p.a * LW,
			ang = p.th0 + p.speed * t;
		return [sunX + a * Math.cos(ang), sunY + a * ORBIT_RATIO * Math.sin(ang)];
	}

	function buildOnePlanet(i) {
		const def = PLANET_DEFS[i];
		const p = Object.assign({}, def, {
			tex: TEX[i],
			speed: 0.02 / Math.pow(def.a / 0.085, 1.5),
			R: def.r * LH,
		});
		p.Rs = p.R + 2;
		const [x, y] = planetPos(p, 0);
		const Ld = norm3(sunX - x, -(sunY - y), 0.3);
		const D = Math.round(2 * p.Rs * DPR);
		p.geom = buildGeom(D, p.R * DPR, Ld, def);
		const cv = document.createElement("canvas");
		cv.width = cv.height = D;
		p.cv = cv;
		p.cctx = cv.getContext("2d");
		p.img = p.cctx.createImageData(D, D);
		const alphaOut = p.img.data;
		for (let k = 0; k < p.geom.count; k++) alphaOut[p.geom.pIdx[k] + 3] = p.geom.pAlpha[k];
		p.shift = -1;
		if (p.ring) buildRing(p);
		paintSphere(p, 0);
		p.shift = 0;
		return p;
	}

	function finalizePlanets(built) {
		planets = built;
		planetOrder = [...planets.filter((p) => !p.isEarth), ...planets.filter((p) => p.isEarth)];
		planetsReady = true;
	}

	function setupPlanets(incremental) {
		const token = ++buildToken;
		planets = [];
		planetsReady = false;
		if (small) return;
		if (!incremental) {
			if (!TEX) TEX = PLANET_DEFS.map(buildTexture);
			finalizePlanets(PLANET_DEFS.map((_, i) => buildOnePlanet(i)));
			return;
		}
		if (!TEX) TEX = new Array(PLANET_DEFS.length);
		const built = new Array(PLANET_DEFS.length);
		let idx = 0;
		function chunk() {
			if (!started || token !== buildToken || small) return;
			const budgetEnd = performance.now() + 12;
			while (idx < PLANET_DEFS.length) {
				if (!TEX[idx]) TEX[idx] = buildTexture(PLANET_DEFS[idx]);
				built[idx] = buildOnePlanet(idx);
				idx++;
				if (idx < PLANET_DEFS.length && performance.now() >= budgetEnd) {
					requestAnimationFrame(chunk);
					return;
				}
			}
			finalizePlanets(built);
		}
		requestAnimationFrame(chunk);
	}

	function sizeLayer(L, dpr) {
		L.cv.style.left = `${-OVER * W}px`;
		L.cv.style.top = `${-OVER * H}px`;
		L.cv.style.width = `${LW}px`;
		L.cv.style.height = `${LH}px`;
		L.cv.width = Math.round(LW * dpr);
		L.cv.height = Math.round(LH * dpr);
	}

	function applyThemeLayerStyles() {
		const showPlanets = planetsOn() ? "block" : "none";
		orbitsL.cv.style.display = showPlanets;
		planetsL.cv.style.display = showPlanets;
		orbitsL.cv.style.opacity = dark ? "1" : "0.85";
		planetsL.cv.style.opacity = dark ? "1" : "0.78";
	}

	function layout(deferPlanets) {
		W = window.innerWidth;
		H = window.innerHeight;
		small = W < 700;
		LW = W * (1 + 2 * OVER);
		LH = H * (1 + 2 * OVER);
		DPR = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);

		sizeLayer(sky, DPR);
		sizeLayer(fx, 1);
		sizeLayer(orbitsL, DPR);
		sizeLayer(planetsL, DPR);

		sunX = 0.56 * LW;
		sunY = 0.5 * LH;
		sunR = 0.1 * LH;
		prevRects = [];

		applyThemeLayerStyles();

		buildSprites();
		renderSky();
		renderOrbits();
		makeStars();
		makeMotes();
		makeFlares();

		setupPlanets(Boolean(deferPlanets && !small));
	}

	/* ---------- drawing ---------- */
	function applyTransforms(t) {
		const px = par.x * W,
			py = par.y * H;
		const m = reduceMotion ? 0 : 1;
		sky.cv.style.transform = `translate3d(${(px * 0.006 + Math.sin(t * 0.05) * 6 * m).toFixed(2)}px, ${(py * 0.006 + Math.cos(t * 0.04) * 5 * m).toFixed(2)}px, 0)`;
		fx.cv.style.transform = `translate3d(${(px * 0.015).toFixed(2)}px, ${(py * 0.015).toFixed(2)}px, 0)`;
		const pt = `translate3d(${(px * 0.03).toFixed(2)}px, ${(py * 0.03).toFixed(2)}px, 0)`;
		orbitsL.cv.style.transform = pt;
		planetsL.cv.style.transform = pt;
	}

	function drawFx(t, dt) {
		const c = fx.ctx;
		c.setTransform(1, 0, 0, 1, 0, 0);
		c.clearRect(0, 0, fx.cv.width, fx.cv.height);
		if (dark) {
			for (let i = 0; i < stars.length; i++) {
				const s = stars[i];
				c.globalAlpha = s.b * (0.5 + 0.5 * Math.sin(t * s.tw + s.ph));
				c.drawImage(s.spr, s.x - s.d * 0.5, s.y - s.d * 0.5, s.d, s.d);
			}
		}
		const spr = dark ? moteSprite : moteSpriteDark;
		const step = dt * 60;
		for (let i = 0; i < motes.length; i++) {
			const m = motes[i];
			m.x += m.vx * step;
			m.y += m.vy * step;
			if (m.x < -10) m.x = LW + 10;
			else if (m.x > LW + 10) m.x = -10;
			if (m.y < -10) m.y = LH + 10;
			else if (m.y > LH + 10) m.y = -10;
			c.globalAlpha = m.a * (0.6 + 0.4 * Math.sin(t * m.tw + m.ph));
			c.drawImage(spr, m.x - m.s * 2, m.y - m.s * 2, m.s * 4, m.s * 4);
		}
		c.globalAlpha = 1;
	}

	function drawPlanets(t, dt) {
		if (!planetsReady) return;
		const c = planetsL.ctx;
		c.setTransform(DPR, 0, 0, DPR, 0, 0);

		if (prevRects.length === 0) {
			c.clearRect(0, 0, LW, LH);
		} else {
			for (let i = 0; i < prevRects.length; i += 4) {
				c.clearRect(prevRects[i], prevRects[i + 1], prevRects[i + 2], prevRects[i + 3]);
			}
			prevRects.length = 0;
		}

		// Sun + flares
		const SP = 4 * sunR;
		c.globalAlpha = (dark ? 0.93 : 0.88) + 0.07 * Math.sin(t * 0.8);
		c.drawImage(dark ? sunSprite : sunSpriteLight, sunX - SP, sunY - SP, SP * 2, SP * 2);
		prevRects.push(Math.floor(sunX - SP - 4), Math.floor(sunY - SP - 4), Math.ceil(SP * 2 + 8), Math.ceil(SP * 2 + 8));

		const fSpr = dark ? flareSprite : flareSpriteLight;
		for (let i = 0; i < flares.length; i++) {
			const f = flares[i];
			f.a += f.sp * dt;
			const ax = sunX + Math.cos(f.a) * sunR * 1.04,
				ay = sunY + Math.sin(f.a) * sunR * 1.04;
			c.globalAlpha = (dark ? 0.25 : 0.18) + 0.5 * (0.5 + 0.5 * Math.sin(t * f.p + f.ph));
			c.drawImage(fSpr, ax - f.s / 2, ay - f.s / 2, f.s, f.s);
		}
		c.globalAlpha = 1;

		// Planets: distant ones first, Earth last so it sits in front
		for (let i = 0; i < planetOrder.length; i++) {
			const p = planetOrder[i];
			const [x, y] = planetPos(p, t);
			if (p.isEarth) {
				const TW = p.tex.TW;
				const shift = ((Math.round(((p.spin * t) / TAU) * TW) % TW) + TW) % TW;
				if (shift !== p.shift) {
					paintSphere(p, shift);
					p.shift = shift;
				}
			}
			let bound = p.Rs * 1.45;
			if (p.ringBack) {
				const s = p.ringS / DPR;
				c.drawImage(p.ringBack, x - s / 2, y - s / 2, s, s);
				if (s / 2 > bound) bound = s / 2;
			}
			c.save();
			c.translate(x, y);
			c.rotate(p.tilt);
			c.drawImage(p.cv, -p.Rs, -p.Rs, p.Rs * 2, p.Rs * 2);
			c.restore();
			if (p.ringFront) {
				const s = p.ringS / DPR;
				c.drawImage(p.ringFront, x - s / 2, y - s / 2, s, s);
			}
			prevRects.push(Math.floor(x - bound - 4), Math.floor(y - bound - 4), Math.ceil(bound * 2 + 8), Math.ceil(bound * 2 + 8));
		}
	}

	function step(t, dt) {
		applyTransforms(t);
		drawFx(t, dt);
		if (planetsOn()) drawPlanets(t, dt);
	}

	function frame(now) {
		if (document.hidden) {
			rafId = 0;
			return;
		}
		rafId = requestAnimationFrame(frame);
		const t = now * 0.001;
		const dt = Math.min(0.05, Math.max(0, t - lastT));
		lastT = t;
		par.x += (par.tx - par.x) * 0.05;
		par.y += (par.ty - par.y) * 0.05;
		step(t, dt);
	}

	function startLoop() {
		if (reduceMotion || rafId || document.hidden) return;
		lastT = performance.now() * 0.001;
		rafId = requestAnimationFrame(frame);
	}

	/* ---------- events ---------- */
	window.addEventListener(
		"pointermove",
		(e) => {
			if (e.pointerType && e.pointerType !== "mouse") return;
			par.tx = (e.clientX / window.innerWidth) * 2 - 1;
			par.ty = (e.clientY / window.innerHeight) * 2 - 1;
		},
		{ passive: true },
	);
	document.addEventListener("mouseleave", () => {
		par.tx = 0;
		par.ty = 0;
	});

	document.addEventListener("visibilitychange", () => {
		if (!started || reduceMotion) return;
		if (document.hidden) {
			if (rafId) {
				cancelAnimationFrame(rafId);
				rafId = 0;
			}
		} else {
			startLoop();
		}
	});

	let resizeTimer = null;
	window.addEventListener("resize", () => {
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(() => {
			if (started) {
				layout(false);
				if (reduceMotion) step(0, 0);
			}
		}, 180);
	});

	function onThemeChange() {
		const d = isDark();
		if (d === dark) return;
		dark = d;
		if (!started) return;
		renderSky();
		renderOrbits();
		planetsL.ctx.setTransform(1, 0, 0, 1, 0, 0);
		planetsL.ctx.clearRect(0, 0, planetsL.cv.width, planetsL.cv.height);
		prevRects.length = 0;
		applyThemeLayerStyles();
		if (planetsOn() && !planetsReady) {
			setupPlanets(!reduceMotion);
		}
		if (reduceMotion) step(0, 0);
		else {
			drawFx(lastT, 0);
			if (planetsOn()) drawPlanets(lastT, 0);
		}
	}
	new MutationObserver(onThemeChange).observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-theme"],
	});
	const mq = window.matchMedia("(prefers-color-scheme: dark)");
	if (mq.addEventListener) mq.addEventListener("change", onThemeChange);
	else if (mq.addListener) mq.addListener(onThemeChange);

	/* ---------- start ---------- */
	function start() {
		if (started) return;
		started = true;
		dark = isDark();
		layout(!reduceMotion);
		if (reduceMotion) {
			step(0, 0);
		} else {
			startLoop();
		}
	}
	setTimeout(start, 0);
})();
