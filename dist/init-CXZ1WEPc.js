import { t as e } from "./rolldown-runtime-DKYsOz5J.js";
import { B as t, p as n, t as r, z as i } from "./adapter-D7RgPSWs.js";
import { t as a } from "./path-G7HQmWq_.js";
import { a as o, i as s, r as c, t as l } from "./Ticker-phgpgLKk.js";
// node_modules/js-binary-schema-parser/lib/index.js
var u = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.loop = e.conditional = e.parse = void 0, e.parse = function e(t, n) {
		var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : r;
		if (Array.isArray(n)) n.forEach(function(n) {
			return e(t, n, r, i);
		});
		else if (typeof n == "function") n(t, r, i, e);
		else {
			var a = Object.keys(n)[0];
			Array.isArray(n[a]) ? (i[a] = {}, e(t, n[a], r, i[a])) : i[a] = n[a](t, r, i, e);
		}
		return r;
	}, e.conditional = function(e, t) {
		return function(n, r, i, a) {
			t(n, r, i) && a(n, e, r, i);
		};
	}, e.loop = function(e, t) {
		return function(n, r, i, a) {
			for (var o = [], s = n.pos; t(n, r, i);) {
				var c = {};
				if (a(n, e, r, c), n.pos === s) break;
				s = n.pos, o.push(c);
			}
			return o;
		};
	};
})), 
// node_modules/js-binary-schema-parser/lib/parsers/uint8.js
d = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.readBits = e.readArray = e.readUnsigned = e.readString = e.peekBytes = e.readBytes = e.peekByte = e.readByte = e.buildStream = void 0, e.buildStream = function(e) {
		return {
			data: e,
			pos: 0
		};
	};
	var t = function() {
		return function(e) {
			return e.data[e.pos++];
		};
	};
	e.readByte = t, e.peekByte = function() {
		var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0;
		return function(t) {
			return t.data[t.pos + e];
		};
	};
	var n = function(e) {
		return function(t) {
			return t.data.subarray(t.pos, t.pos += e);
		};
	};
	e.readBytes = n, e.peekBytes = function(e) {
		return function(t) {
			return t.data.subarray(t.pos, t.pos + e);
		};
	}, e.readString = function(e) {
		return function(t) {
			return Array.from(n(e)(t)).map(function(e) {
				return String.fromCharCode(e);
			}).join("");
		};
	}, e.readUnsigned = function(e) {
		return function(t) {
			var r = n(2)(t);
			return e ? (r[1] << 8) + r[0] : (r[0] << 8) + r[1];
		};
	}, e.readArray = function(e, t) {
		return function(r, i, a) {
			for (var o = typeof t == "function" ? t(r, i, a) : t, s = n(e), c = Array(o), l = 0; l < o; l++) c[l] = s(r);
			return c;
		};
	};
	var r = function(e, t, n) {
		for (var r = 0, i = 0; i < n; i++) r += e[t + i] && 2 ** (n - i - 1);
		return r;
	};
	e.readBits = function(e) {
		return function(n) {
			for (var i = t()(n), a = Array(8), o = 0; o < 8; o++) a[7 - o] = !!(i & 1 << o);
			return Object.keys(e).reduce(function(t, n) {
				var i = e[n];
				return t[n] = i.length ? r(a, i.index, i.length) : a[i.index], t;
			}, {});
		};
	};
})), 
// node_modules/js-binary-schema-parser/lib/schemas/gif.js
f = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = void 0;
	var t = u(), n = d(), r = { blocks: function(e) {
		for (var t = [], r = e.data.length, i = 0, a = (0, n.readByte)()(e); a !== 0 && a; a = (0, n.readByte)()(e)) {
			if (e.pos + a >= r) {
				var o = r - e.pos;
				t.push((0, n.readBytes)(o)(e)), i += o;
				break;
			}
			t.push((0, n.readBytes)(a)(e)), i += a;
		}
		for (var s = new Uint8Array(i), c = 0, l = 0; l < t.length; l++) s.set(t[l], c), c += t[l].length;
		return s;
	} }, i = (0, t.conditional)({ gce: [
		{ codes: (0, n.readBytes)(2) },
		{ byteSize: (0, n.readByte)() },
		{ extras: (0, n.readBits)({
			future: {
				index: 0,
				length: 3
			},
			disposal: {
				index: 3,
				length: 3
			},
			userInput: { index: 6 },
			transparentColorGiven: { index: 7 }
		}) },
		{ delay: (0, n.readUnsigned)(!0) },
		{ transparentColorIndex: (0, n.readByte)() },
		{ terminator: (0, n.readByte)() }
	] }, function(e) {
		var t = (0, n.peekBytes)(2)(e);
		return t[0] === 33 && t[1] === 249;
	}), a = (0, t.conditional)({ image: [
		{ code: (0, n.readByte)() },
		{ descriptor: [
			{ left: (0, n.readUnsigned)(!0) },
			{ top: (0, n.readUnsigned)(!0) },
			{ width: (0, n.readUnsigned)(!0) },
			{ height: (0, n.readUnsigned)(!0) },
			{ lct: (0, n.readBits)({
				exists: { index: 0 },
				interlaced: { index: 1 },
				sort: { index: 2 },
				future: {
					index: 3,
					length: 2
				},
				size: {
					index: 5,
					length: 3
				}
			}) }
		] },
		(0, t.conditional)({ lct: (0, n.readArray)(3, function(e, t, n) {
			return 2 ** (n.descriptor.lct.size + 1);
		}) }, function(e, t, n) {
			return n.descriptor.lct.exists;
		}),
		{ data: [{ minCodeSize: (0, n.readByte)() }, r] }
	] }, function(e) {
		return (0, n.peekByte)()(e) === 44;
	}), o = (0, t.conditional)({ text: [
		{ codes: (0, n.readBytes)(2) },
		{ blockSize: (0, n.readByte)() },
		{ preData: function(e, t, r) {
			return (0, n.readBytes)(r.text.blockSize)(e);
		} },
		r
	] }, function(e) {
		var t = (0, n.peekBytes)(2)(e);
		return t[0] === 33 && t[1] === 1;
	}), s = (0, t.conditional)({ application: [
		{ codes: (0, n.readBytes)(2) },
		{ blockSize: (0, n.readByte)() },
		{ id: function(e, t, r) {
			return (0, n.readString)(r.blockSize)(e);
		} },
		r
	] }, function(e) {
		var t = (0, n.peekBytes)(2)(e);
		return t[0] === 33 && t[1] === 255;
	}), c = (0, t.conditional)({ comment: [{ codes: (0, n.readBytes)(2) }, r] }, function(e) {
		var t = (0, n.peekBytes)(2)(e);
		return t[0] === 33 && t[1] === 254;
	});
	e.default = [
		{ header: [{ signature: (0, n.readString)(3) }, { version: (0, n.readString)(3) }] },
		{ lsd: [
			{ width: (0, n.readUnsigned)(!0) },
			{ height: (0, n.readUnsigned)(!0) },
			{ gct: (0, n.readBits)({
				exists: { index: 0 },
				resolution: {
					index: 1,
					length: 3
				},
				sort: { index: 4 },
				size: {
					index: 5,
					length: 3
				}
			}) },
			{ backgroundColorIndex: (0, n.readByte)() },
			{ pixelAspectRatio: (0, n.readByte)() }
		] },
		(0, t.conditional)({ gct: (0, n.readArray)(3, function(e, t) {
			return 2 ** (t.lsd.gct.size + 1);
		}) }, function(e, t) {
			return t.lsd.gct.exists;
		}),
		{ frames: (0, t.loop)([
			i,
			s,
			c,
			a,
			o
		], function(e) {
			var t = (0, n.peekByte)()(e);
			return t === 33 || t === 44;
		}) }
	];
})), 
// node_modules/gifuct-js/lib/deinterlace.js
p = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.deinterlace = void 0, e.deinterlace = function(e, t) {
		for (var n = Array(e.length), r = e.length / t, i = function(r, i) {
			var a = e.slice(i * t, (i + 1) * t);
			n.splice.apply(n, [r * t, t].concat(a));
		}, a = [
			0,
			4,
			2,
			1
		], o = [
			8,
			8,
			4,
			2
		], s = 0, c = 0; c < 4; c++) for (var l = a[c]; l < r; l += o[c]) i(l, s), s++;
		return n;
	};
})), 
// node_modules/gifuct-js/lib/lzw.js
m = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.lzw = void 0, e.lzw = function(e, t, n) {
		var r = 4096, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b = Array(n), x = Array(r), S = Array(r), C = Array(r + 1);
		for (h = e, a = 1 << h, c = a + 1, i = a + 2, u = -1, s = h + 1, o = (1 << s) - 1, f = 0; f < a; f++) x[f] = 0, S[f] = f;
		var m = d = g = _ = y = v = 0, d, g, _, y, v;
		for (p = 0; p < n;) {
			if (_ === 0) {
				if (d < s) {
					m += t[v] << d, d += 8, v++;
					continue;
				}
				if (f = m & o, m >>= s, d -= s, f > i || f == c) break;
				if (f == a) {
					s = h + 1, o = (1 << s) - 1, i = a + 2, u = -1;
					continue;
				}
				if (u == -1) {
					C[_++] = S[f], g = u = f;
					continue;
				}
				for (l = f, f == i && (C[_++] = g, f = u); f > a;) C[_++] = S[f], f = x[f];
				g = S[f] & 255, C[_++] = g, i < r && (x[i] = u, S[i] = g, (++i & o) === 0 && i < r && (s++, o += i)), u = l;
			}
			_--, b[y++] = C[_], p++;
		}
		for (p = y; p < n; p++) b[p] = 0;
		return b;
	};
})), 
// node_modules/pixi.js/lib/gif/GifSource.mjs
h = (/* @__PURE__ */ e(((e) => {
	var t;
	Object.defineProperty(e, "__esModule", { value: !0 }), e.decompressFrames = e.decompressFrame = e.parseGIF = void 0;
	var n = (t = f()) && t.__esModule ? t : { default: t }, r = u(), i = d(), a = p(), o = m();
	e.parseGIF = function(e) {
		var t = new Uint8Array(e);
		return (0, r.parse)((0, i.buildStream)(t), n.default);
	};
	var s = function(e) {
		for (var t = e.pixels.length, n = new Uint8ClampedArray(t * 4), r = 0; r < t; r++) {
			var i = r * 4, a = e.pixels[r], o = e.colorTable[a] || [
				0,
				0,
				0
			];
			n[i] = o[0], n[i + 1] = o[1], n[i + 2] = o[2], n[i + 3] = a === e.transparentIndex ? 0 : 255;
		}
		return n;
	}, c = function(e, t, n) {
		if (!e.image) console.warn("gif frame does not have associated image.");
		else {
			var r = e.image, i = r.descriptor.width * r.descriptor.height, c = (0, o.lzw)(r.data.minCodeSize, r.data.blocks, i);
			r.descriptor.lct.interlaced && (c = (0, a.deinterlace)(c, r.descriptor.width));
			var l = {
				pixels: c,
				dims: {
					top: e.image.descriptor.top,
					left: e.image.descriptor.left,
					width: e.image.descriptor.width,
					height: e.image.descriptor.height
				}
			};
			return l.colorTable = r.descriptor.lct && r.descriptor.lct.exists ? r.lct : t, e.gce && (l.delay = (e.gce.delay || 10) * 10, l.disposalType = e.gce.extras.disposal, e.gce.extras.transparentColorGiven && (l.transparentIndex = e.gce.transparentColorIndex)), n && (l.patch = s(l)), l;
		}
	};
	e.decompressFrame = c, e.decompressFrames = function(e, t) {
		return e.frames.filter(function(e) {
			return e.image;
		}).map(function(n) {
			return c(n, e.gct, t);
		});
	};
})))(), g = class e {
	constructor(e) {
		if (!e || !e.length) throw Error("Invalid frames");
		let [{ texture: { width: t, height: n } }] = e;
		this.width = t, this.height = n, this.frames = e, this.textures = this.frames.map((e) => e.texture), this.totalFrames = this.frames.length, this.duration = this.frames[this.totalFrames - 1].end;
	}
	destroy() {
		for (let e of this.textures) e.destroy(!0);
		for (let e of this.frames) e.texture = null;
		this.frames.length = 0, this.textures.length = 0, Object.assign(this, {
			frames: null,
			textures: null,
			width: 0,
			height: 0,
			duration: 0,
			totalFrames: 0
		});
	}
	static from(t, i) {
		if (!t || t.byteLength === 0) throw Error("Invalid buffer");
		let a = (e) => {
			let t = null;
			for (let n of e.frames) t = n.gce ?? t, "image" in n && !("gce" in n) && (n.gce = t);
		}, o = (0, h.parseGIF)(t);
		a(o);
		let c = (0, h.decompressFrames)(o, !0), l = [], u = o.lsd.width, d = o.lsd.height, f = r.get().createCanvas(u, d), p = f.getContext("2d", { willReadFrequently: !0 }), m = r.get().createCanvas(), g = m.getContext("2d"), _ = 0, v = null, { fps: y = 30, ...b } = i ?? {}, x = 1e3 / y;
		for (let e = 0; e < c.length; e++) {
			let { disposalType: t = 2, delay: i = x, patch: a, dims: { width: o, height: f, left: h, top: y } } = c[e];
			m.width = o, m.height = f, g.clearRect(0, 0, o, f);
			let S = g.createImageData(o, f);
			S.data.set(a), g.putImageData(S, 0, 0), t === 3 && (v = p.getImageData(0, 0, u, d)), p.drawImage(m, h, y);
			let C = p.getImageData(0, 0, u, d);
			t === 2 ? p.clearRect(0, 0, u, d) : t === 3 && p.putImageData(v, 0, 0);
			let w = r.get().createCanvas(C.width, C.height);
			w.getContext("2d").putImageData(C, 0, 0), l.push({
				start: _,
				end: _ + i,
				texture: new n({ source: new s({
					resource: w,
					...b
				}) })
			}), _ += i;
		}
		return f.width = f.height = 0, m.width = m.height = 0, new e(l);
	}
}, 
// node_modules/pixi.js/lib/gif/GifAsset.mjs
_ = {
	extension: i.Asset,
	detection: {
		test: async () => !0,
		add: async (e) => [...e, "gif"],
		remove: async (e) => e.filter((e) => e !== "gif")
	},
	loader: {
		name: "gifLoader",
		id: "gif",
		test: (e) => a.extname(e) === ".gif" || e.startsWith("data:image/gif"),
		load: async (e, t) => {
			let n = await (await r.get().fetch(e)).arrayBuffer();
			return g.from(n, t?.data);
		},
		unload: async (e) => {
			e.destroy();
		}
	}
}, 
// node_modules/pixi.js/lib/gif/GifSprite.mjs
v = class e extends o {
	constructor(...t) {
		let r = t[0] instanceof g ? { source: t[0] } : t[0], { source: i, fps: a, loop: o, animationSpeed: s, autoPlay: c, autoUpdate: l, onComplete: u, onFrameChange: d, onLoop: f, ...p } = Object.assign({}, e.defaultOptions, r);
		super({
			texture: n.EMPTY,
			...p
		}), this.animationSpeed = 1, this.loop = !0, this.duration = 0, this.autoPlay = !0, this.dirty = !1, this._currentFrame = 0, this._autoUpdate = !1, this._isConnectedToTicker = !1, this._playing = !1, this._currentTime = 0, this.onRender = () => this._updateFrame(), this.texture = i.textures[0], this.duration = i.frames[i.frames.length - 1].end, this._source = i, this._playing = !1, this._currentTime = 0, this._isConnectedToTicker = !1, Object.assign(this, {
			fps: a,
			loop: o,
			animationSpeed: s,
			autoPlay: c,
			autoUpdate: l,
			onComplete: u,
			onFrameChange: d,
			onLoop: f
		}), this.currentFrame = 0, c && this.play();
	}
	stop() {
		this._playing && (this._playing = !1, this._autoUpdate && this._isConnectedToTicker && (l.shared.remove(this.update, this), this._isConnectedToTicker = !1));
	}
	play() {
		this._playing || (this._playing = !0, this._autoUpdate && !this._isConnectedToTicker && (l.shared.add(this.update, this, c.HIGH), this._isConnectedToTicker = !0), !this.loop && this.currentFrame === this._source.frames.length - 1 && (this._currentTime = 0));
	}
	get progress() {
		return this._currentTime / this.duration;
	}
	get playing() {
		return this._playing;
	}
	update(e) {
		if (!this._playing) return;
		let t = this.animationSpeed * e.deltaTime / l.targetFPMS, n = this._currentTime + t, r = n % this.duration, i = this._source.frames.findIndex((e) => e.start <= r && e.end > r);
		n >= this.duration ? this.loop ? (this._currentTime = r, this._updateFrameIndex(i), this.onLoop?.()) : (this._currentTime = this.duration, this._updateFrameIndex(this.totalFrames - 1), this.onComplete?.(), this.stop()) : (this._currentTime = r, this._updateFrameIndex(i));
	}
	_updateFrame() {
		this.dirty &&= (this.texture = this._source.frames[this._currentFrame].texture, !1);
	}
	get autoUpdate() {
		return this._autoUpdate;
	}
	set autoUpdate(e) {
		e !== this._autoUpdate && (this._autoUpdate = e, !this._autoUpdate && this._isConnectedToTicker ? (l.shared.remove(this.update, this), this._isConnectedToTicker = !1) : this._autoUpdate && !this._isConnectedToTicker && this._playing && (l.shared.add(this.update, this), this._isConnectedToTicker = !0));
	}
	get currentFrame() {
		return this._currentFrame;
	}
	set currentFrame(e) {
		this._updateFrameIndex(e), this._currentTime = this._source.frames[e].start;
	}
	get source() {
		return this._source;
	}
	_updateFrameIndex(e) {
		if (e < 0 || e >= this.totalFrames) throw Error(`Frame index out of range, expecting 0 to ${this.totalFrames}, got ${e}`);
		this._currentFrame !== e && (this._currentFrame = e, this.dirty = !0, this.onFrameChange?.(e));
	}
	get totalFrames() {
		return this._source.totalFrames;
	}
	destroy(e = !1) {
		this.stop(), super.destroy(), e && this._source.destroy(), this._source = null, this.onComplete = null, this.onFrameChange = null, this.onLoop = null;
	}
	clone() {
		let t = new e({
			source: this._source,
			autoUpdate: this._autoUpdate,
			loop: this.loop,
			autoPlay: this.autoPlay,
			animationSpeed: this.animationSpeed,
			onComplete: this.onComplete,
			onFrameChange: this.onFrameChange,
			onLoop: this.onLoop
		});
		return t.dirty = !0, t;
	}
};
v.defaultOptions = {
	fps: 30,
	loop: !0,
	animationSpeed: 1,
	autoPlay: !0,
	autoUpdate: !0,
	onComplete: null,
	onFrameChange: null,
	onLoop: null
};
var y = v;
// node_modules/pixi.js/lib/gif/init.mjs
t.add(_);
export { g as GifSource, y as GifSprite };
