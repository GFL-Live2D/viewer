import { r as e, t } from "./rolldown-runtime-DKYsOz5J.js";
// node_modules/pixi.js/lib/extensions/Extensions.mjs
var n = /* @__PURE__ */ ((e) => (e.Application = "application", e.WebGLPipes = "webgl-pipes", e.WebGLPipesAdaptor = "webgl-pipes-adaptor", e.WebGLSystem = "webgl-system", e.WebGLLoader = "webgl-loader", e.WebGPUPipes = "webgpu-pipes", e.WebGPUPipesAdaptor = "webgpu-pipes-adaptor", e.WebGPUSystem = "webgpu-system", e.WebGPULoader = "webgpu-loader", e.CanvasSystem = "canvas-system", e.CanvasPipesAdaptor = "canvas-pipes-adaptor", e.CanvasPipes = "canvas-pipes", e.CanvasLoader = "canvas-loader", e.Asset = "asset", e.LoadParser = "load-parser", e.ResolveParser = "resolve-parser", e.CacheParser = "cache-parser", e.DetectionParser = "detection-parser", e.MaskEffect = "mask-effect", e.BlendMode = "blend-mode", e.TextureSource = "texture-source", e.TextureUploaderWebGL = "texture-uploader-webgl", e.TextureUploaderWebGPU = "texture-uploader-webgpu", e.Environment = "environment", e.ShapeBuilder = "shape-builder", e.Batcher = "batcher", e))(n || {}), a = (e) => {
	if (typeof e == "function" || typeof e == "object" && e.extension) {
		if (!e.extension) throw Error("Extension class must have an extension object");
		e = {
			...typeof e.extension == "object" ? e.extension : { type: e.extension },
			ref: e
		};
	}
	if (typeof e == "object") e = { ...e };
	else throw Error("Invalid extension type");
	return typeof e.type == "string" && (e.type = [e.type]), e;
}, i = (e, t) => a(e).priority ?? t, r = {
	_addHandlers: {},
	_removeHandlers: {},
	_queue: {},
	remove(...e) {
		return e.map(a).forEach((e) => {
			e.type.forEach((t) => this._removeHandlers[t]?.(e));
		}), this;
	},
	add(...e) {
		return e.map(a).forEach((e) => {
			e.type.forEach((t) => {
				let n = this._addHandlers, r = this._queue;
				n[t] ? n[t]?.(e) : (r[t] = r[t] || [], r[t]?.push(e));
			});
		}), this;
	},
	handle(e, t, n) {
		let r = this._addHandlers, i = this._removeHandlers;
		if (r[e] || i[e]) throw Error(`Extension type ${e} already has a handler`);
		r[e] = t, i[e] = n;
		let a = this._queue;
		return a[e] && (a[e]?.forEach((e) => t(e)), delete a[e]), this;
	},
	handleByMap(e, t) {
		return this.handle(e, (e) => {
			e.name && (t[e.name] = e.ref);
		}, (e) => {
			e.name && delete t[e.name];
		});
	},
	handleByNamedList(e, t, n = -1) {
		return this.handle(e, (e) => {
			t.findIndex((t) => t.name === e.name) >= 0 || (t.push({
				name: e.name,
				value: e.ref
			}), t.sort((e, t) => i(t.value, n) - i(e.value, n)));
		}, (e) => {
			let n = t.findIndex((t) => t.name === e.name);
			n !== -1 && t.splice(n, 1);
		});
	},
	handleByList(e, t, n = -1) {
		return this.handle(e, (e) => {
			t.includes(e.ref) || (t.push(e.ref), t.sort((e, t) => i(t, n) - i(e, n)));
		}, (e) => {
			let n = t.indexOf(e.ref);
			n !== -1 && t.splice(n, 1);
		});
	},
	mixin(e, ...t) {
		for (let n of t) Object.defineProperties(e.prototype, Object.getOwnPropertyDescriptors(n));
	}
}, o = (/* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1)), c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn !== t || i && !o.once || n && o.context !== n || s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})))(), 1)).default, 
// node_modules/pixi.js/lib/maths/misc/const.mjs
s = Math.PI * 2, c = 180 / Math.PI, l = Math.PI / 180, 
// node_modules/pixi.js/lib/maths/point/Point.mjs
u = class e {
	constructor(e = 0, t = 0) {
		this.x = 0, this.y = 0, this.x = e, this.y = t;
	}
	clone() {
		return new e(this.x, this.y);
	}
	copyFrom(e) {
		return this.set(e.x, e.y), this;
	}
	copyTo(e) {
		return e.set(this.x, this.y), e;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y;
	}
	set(e = 0, t = e) {
		return this.x = e, this.y = t, this;
	}
	toString() {
		return `[pixi.js/math:Point x=${this.x} y=${this.y}]`;
	}
	static get shared() {
		return d.x = 0, d.y = 0, d;
	}
}, d = new u(), 
// node_modules/pixi.js/lib/maths/matrix/Matrix.mjs
f = class e {
	constructor(e = 1, t = 0, n = 0, r = 1, i = 0, a = 0) {
		this.array = null, this.a = e, this.b = t, this.c = n, this.d = r, this.tx = i, this.ty = a;
	}
	fromArray(e) {
		this.a = e[0], this.b = e[1], this.c = e[3], this.d = e[4], this.tx = e[2], this.ty = e[5];
	}
	set(e, t, n, r, i, a) {
		return this.a = e, this.b = t, this.c = n, this.d = r, this.tx = i, this.ty = a, this;
	}
	toArray(e, t) {
		this.array ||= /* @__PURE__ */ new Float32Array(9);
		let n = t || this.array;
		return e ? (n[0] = this.a, n[1] = this.b, n[2] = 0, n[3] = this.c, n[4] = this.d, n[5] = 0, n[6] = this.tx, n[7] = this.ty) : (n[0] = this.a, n[1] = this.c, n[2] = this.tx, n[3] = this.b, n[4] = this.d, n[5] = this.ty, n[6] = 0, n[7] = 0), n[8] = 1, n;
	}
	apply(e, t) {
		t ||= new u();
		let n = e.x, r = e.y;
		return t.x = this.a * n + this.c * r + this.tx, t.y = this.b * n + this.d * r + this.ty, t;
	}
	applyInverse(e, t) {
		t ||= new u();
		let n = this.a, r = this.b, i = this.c, a = this.d, o = this.tx, s = this.ty, c = 1 / (n * a + i * -r), l = e.x, d = e.y;
		return t.x = a * c * l + -i * c * d + (s * i - o * a) * c, t.y = n * c * d + -r * c * l + (-s * n + o * r) * c, t;
	}
	translate(e, t) {
		return this.tx += e, this.ty += t, this;
	}
	scale(e, t) {
		return this.a *= e, this.d *= t, this.c *= e, this.b *= t, this.tx *= e, this.ty *= t, this;
	}
	rotate(e) {
		let t = Math.cos(e), n = Math.sin(e), r = this.a, i = this.c, a = this.tx;
		return this.a = r * t - this.b * n, this.b = r * n + this.b * t, this.c = i * t - this.d * n, this.d = i * n + this.d * t, this.tx = a * t - this.ty * n, this.ty = a * n + this.ty * t, this;
	}
	append(e) {
		let t = this.a, n = this.b, r = this.c, i = this.d;
		return this.a = e.a * t + e.b * r, this.b = e.a * n + e.b * i, this.c = e.c * t + e.d * r, this.d = e.c * n + e.d * i, this.tx = e.tx * t + e.ty * r + this.tx, this.ty = e.tx * n + e.ty * i + this.ty, this;
	}
	appendFrom(e, t) {
		let n = e.a, r = e.b, i = e.c, a = e.d, o = e.tx, s = e.ty, c = t.a, l = t.b, u = t.c, d = t.d;
		return this.a = n * c + r * u, this.b = n * l + r * d, this.c = i * c + a * u, this.d = i * l + a * d, this.tx = o * c + s * u + t.tx, this.ty = o * l + s * d + t.ty, this;
	}
	setTransform(e, t, n, r, i, a, o, s, c) {
		return this.a = Math.cos(o + c) * i, this.b = Math.sin(o + c) * i, this.c = -Math.sin(o - s) * a, this.d = Math.cos(o - s) * a, this.tx = e - (n * this.a + r * this.c), this.ty = t - (n * this.b + r * this.d), this;
	}
	prepend(e) {
		let t = this.tx;
		if (e.a !== 1 || e.b !== 0 || e.c !== 0 || e.d !== 1) {
			let t = this.a, n = this.c;
			this.a = t * e.a + this.b * e.c, this.b = t * e.b + this.b * e.d, this.c = n * e.a + this.d * e.c, this.d = n * e.b + this.d * e.d;
		}
		return this.tx = t * e.a + this.ty * e.c + e.tx, this.ty = t * e.b + this.ty * e.d + e.ty, this;
	}
	decompose(e) {
		let t = this.a, n = this.b, r = this.c, i = this.d, a = e.pivot, o = -Math.atan2(-r, i), c = Math.atan2(n, t), l = Math.abs(o + c), u = Math.sqrt(t * t + n * n);
		return l < 1e-5 || Math.abs(s - l) < 1e-5 ? (e.rotation = c, e.skew.x = e.skew.y = 0) : Math.abs(Math.PI - l) < 1e-5 ? (e.rotation = c - Math.PI, e.skew.x = e.skew.y = 0, u = -u) : (e.rotation = 0, e.skew.x = o, e.skew.y = c), e.scale.x = u, e.scale.y = Math.sqrt(r * r + i * i), e.position.x = this.tx + (a.x * t + a.y * r), e.position.y = this.ty + (a.x * n + a.y * i), e;
	}
	invert() {
		let e = this.a, t = this.b, n = this.c, r = this.d, i = this.tx, a = e * r - t * n;
		return this.a = r / a, this.b = -t / a, this.c = -n / a, this.d = e / a, this.tx = (n * this.ty - r * i) / a, this.ty = -(e * this.ty - t * i) / a, this;
	}
	isIdentity() {
		return this.a === 1 && this.b === 0 && this.c === 0 && this.d === 1 && this.tx === 0 && this.ty === 0;
	}
	identity() {
		return this.a = 1, this.b = 0, this.c = 0, this.d = 1, this.tx = 0, this.ty = 0, this;
	}
	clone() {
		let t = new e();
		return t.a = this.a, t.b = this.b, t.c = this.c, t.d = this.d, t.tx = this.tx, t.ty = this.ty, t;
	}
	copyTo(e) {
		return e.a = this.a, e.b = this.b, e.c = this.c, e.d = this.d, e.tx = this.tx, e.ty = this.ty, e;
	}
	copyFrom(e) {
		return this.a = e.a, this.b = e.b, this.c = e.c, this.d = e.d, this.tx = e.tx, this.ty = e.ty, this;
	}
	equals(e) {
		return e.a === this.a && e.b === this.b && e.c === this.c && e.d === this.d && e.tx === this.tx && e.ty === this.ty;
	}
	toString() {
		return `[pixi.js:Matrix a=${this.a} b=${this.b} c=${this.c} d=${this.d} tx=${this.tx} ty=${this.ty}]`;
	}
	static get IDENTITY() {
		return m.identity();
	}
	static get shared() {
		return p.identity();
	}
}, p = new f(), m = new f(), 
// node_modules/pixi.js/lib/maths/matrix/groupD8.mjs
h = [
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1
], g = [
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1
], _ = [
	0,
	-1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1
], v = [
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1
], y = [], b = [], x = Math.sign;
for (let e = 0; e < 16; e++) {
	let t = [];
	y.push(t);
	for (let n = 0; n < 16; n++) {
		let r = x(h[e] * h[n] + _[e] * g[n]), i = x(g[e] * h[n] + v[e] * g[n]), a = x(h[e] * _[n] + _[e] * v[n]), o = x(g[e] * _[n] + v[e] * v[n]);
		for (let e = 0; e < 16; e++) if (h[e] === r && g[e] === i && _[e] === a && v[e] === o) {
			t.push(e);
			break;
		}
	}
}
for (let e = 0; e < 16; e++) {
	let t = new f();
	t.set(h[e], g[e], _[e], v[e], 0, 0), b.push(t);
}
var S = {
	E: 0,
	SE: 1,
	S: 2,
	SW: 3,
	W: 4,
	NW: 5,
	N: 6,
	NE: 7,
	MIRROR_VERTICAL: 8,
	MAIN_DIAGONAL: 10,
	MIRROR_HORIZONTAL: 12,
	REVERSE_DIAGONAL: 14,
	uX: (e) => h[e],
	uY: (e) => g[e],
	vX: (e) => _[e],
	vY: (e) => v[e],
	inv: (e) => e & 8 ? e & 15 : -e & 7,
	add: (e, t) => y[e][t],
	sub: (e, t) => y[e][S.inv(t)],
	rotate180: (e) => e ^ 4,
	isVertical: (e) => (e & 3) == 2,
	byDirection: (e, t) => Math.abs(e) * 2 <= Math.abs(t) ? t >= 0 ? S.S : S.N : Math.abs(t) * 2 <= Math.abs(e) ? e > 0 ? S.E : S.W : t > 0 ? e > 0 ? S.SE : S.SW : e > 0 ? S.NE : S.NW,
	matrixAppendRotationInv: (e, t, n = 0, r = 0, i = 0, a = 0) => {
		let o = b[S.inv(t)], s = o.a, c = o.b, l = o.c, u = o.d, d = n - Math.min(0, s * i, l * a, s * i + l * a), f = r - Math.min(0, c * i, u * a, c * i + u * a), p = e.a, m = e.b, h = e.c, g = e.d;
		e.a = s * p + c * h, e.b = s * m + c * g, e.c = l * p + u * h, e.d = l * m + u * g, e.tx = d * p + f * h + e.tx, e.ty = d * m + f * g + e.ty;
	},
	transformRectCoords: (e, t, n, r) => {
		let { x: i, y: a, width: o, height: s } = e, { x: c, y: l, width: u, height: d } = t;
		return n === S.E ? (r.set(i + c, a + l, o, s), r) : n === S.S ? r.set(u - a - s + c, i + l, s, o) : n === S.W ? r.set(u - i - o + c, d - a - s + l, o, s) : n === S.N ? r.set(a + c, d - i - o + l, s, o) : r.set(i + c, a + l, o, s);
	}
}, 
// node_modules/pixi.js/lib/maths/shapes/Rectangle.mjs
C = [
	new u(),
	new u(),
	new u(),
	new u()
], w = class e {
	constructor(e = 0, t = 0, n = 0, r = 0) {
		this.type = "rectangle", this.x = Number(e), this.y = Number(t), this.width = Number(n), this.height = Number(r);
	}
	get left() {
		return this.x;
	}
	get right() {
		return this.x + this.width;
	}
	get top() {
		return this.y;
	}
	get bottom() {
		return this.y + this.height;
	}
	isEmpty() {
		return this.left === this.right || this.top === this.bottom;
	}
	static get EMPTY() {
		return new e(0, 0, 0, 0);
	}
	clone() {
		return new e(this.x, this.y, this.width, this.height);
	}
	copyFromBounds(e) {
		return this.x = e.minX, this.y = e.minY, this.width = e.maxX - e.minX, this.height = e.maxY - e.minY, this;
	}
	copyFrom(e) {
		return this.x = e.x, this.y = e.y, this.width = e.width, this.height = e.height, this;
	}
	copyTo(e) {
		return e.copyFrom(this), e;
	}
	contains(e, t) {
		return this.width <= 0 || this.height <= 0 ? !1 : e >= this.x && e < this.x + this.width && t >= this.y && t < this.y + this.height;
	}
	strokeContains(e, t, n, r = .5) {
		let { width: i, height: a } = this;
		if (i <= 0 || a <= 0) return !1;
		let o = this.x, s = this.y, c = n * (1 - r), l = n - c, u = o - c, d = o + i + c, f = s - c, p = s + a + c, m = o + l, h = o + i - l, g = s + l, _ = s + a - l;
		return e >= u && e <= d && t >= f && t <= p && !(e > m && e < h && t > g && t < _);
	}
	intersects(e, t) {
		if (!t) {
			let t = this.x < e.x ? e.x : this.x;
			if ((this.right > e.right ? e.right : this.right) <= t) return !1;
			let n = this.y < e.y ? e.y : this.y;
			return (this.bottom > e.bottom ? e.bottom : this.bottom) > n;
		}
		let n = this.left, r = this.right, i = this.top, a = this.bottom;
		if (r <= n || a <= i) return !1;
		let o = C[0].set(e.left, e.top), s = C[1].set(e.left, e.bottom), c = C[2].set(e.right, e.top), l = C[3].set(e.right, e.bottom);
		if (c.x <= o.x || s.y <= o.y) return !1;
		let u = Math.sign(t.a * t.d - t.b * t.c);
		if (u === 0 || (t.apply(o, o), t.apply(s, s), t.apply(c, c), t.apply(l, l), Math.max(o.x, s.x, c.x, l.x) <= n || Math.min(o.x, s.x, c.x, l.x) >= r || Math.max(o.y, s.y, c.y, l.y) <= i || Math.min(o.y, s.y, c.y, l.y) >= a)) return !1;
		let d = u * (s.y - o.y), f = u * (o.x - s.x), p = d * n + f * i, m = d * r + f * i, h = d * n + f * a, g = d * r + f * a;
		if (Math.max(p, m, h, g) <= d * o.x + f * o.y || Math.min(p, m, h, g) >= d * l.x + f * l.y) return !1;
		let _ = u * (o.y - c.y), v = u * (c.x - o.x), y = _ * n + v * i, b = _ * r + v * i, x = _ * n + v * a, S = _ * r + v * a;
		return !(Math.max(y, b, x, S) <= _ * o.x + v * o.y || Math.min(y, b, x, S) >= _ * l.x + v * l.y);
	}
	pad(e = 0, t = e) {
		return this.x -= e, this.y -= t, this.width += e * 2, this.height += t * 2, this;
	}
	fit(e) {
		let t = Math.max(this.x, e.x), n = Math.min(this.x + this.width, e.x + e.width), r = Math.max(this.y, e.y), i = Math.min(this.y + this.height, e.y + e.height);
		return this.x = t, this.width = Math.max(n - t, 0), this.y = r, this.height = Math.max(i - r, 0), this;
	}
	ceil(e = 1, t = .001) {
		let n = Math.ceil((this.x + this.width - t) * e) / e, r = Math.ceil((this.y + this.height - t) * e) / e;
		return this.x = Math.floor((this.x + t) * e) / e, this.y = Math.floor((this.y + t) * e) / e, this.width = n - this.x, this.height = r - this.y, this;
	}
	scale(e, t = e) {
		return this.x *= e, this.y *= t, this.width *= e, this.height *= t, this;
	}
	enlarge(e) {
		let t = Math.min(this.x, e.x), n = Math.max(this.x + this.width, e.x + e.width), r = Math.min(this.y, e.y), i = Math.max(this.y + this.height, e.y + e.height);
		return this.x = t, this.width = n - t, this.y = r, this.height = i - r, this;
	}
	getBounds(t) {
		return (t ||= new e()).copyFrom(this), t;
	}
	containsRect(e) {
		if (this.width <= 0 || this.height <= 0) return !1;
		let t = e.x, n = e.y, r = e.x + e.width, i = e.y + e.height;
		return t >= this.x && t < this.x + this.width && n >= this.y && n < this.y + this.height && r >= this.x && r <= this.x + this.width && i >= this.y && i <= this.y + this.height;
	}
	set(e, t, n, r) {
		return this.x = e, this.y = t, this.width = n, this.height = r, this;
	}
	toString() {
		return `[pixi.js/math:Rectangle x=${this.x} y=${this.y} width=${this.width} height=${this.height}]`;
	}
}, 
// node_modules/pixi.js/lib/utils/data/uid.mjs
T = { default: -1 };
function E(e = "default") {
	return T[e] === void 0 && (T[e] = -1), ++T[e];
}
function ee() {
	for (let e in T) delete T[e];
}
// node_modules/pixi.js/lib/utils/logging/deprecation.mjs
var te = /* @__PURE__ */ new Set(), D = "8.0.0", ne = "8.3.4", re = "8.21.0", ie = "8.22.0", O = {
	quiet: !1,
	noColor: !1
}, k = ((e, t, n = 3) => {
	if (O.quiet || te.has(t)) return;
	let r = (/* @__PURE__ */ Error()).stack, i = `${t}
Deprecated since v${e}`, a = typeof console.groupCollapsed == "function" && !O.noColor;
	r === void 0 ? console.warn("PixiJS Deprecation Warning: ", i) : (r = r.split("\n").splice(n).join("\n"), a ? (console.groupCollapsed("%cPixiJS Deprecation Warning: %c%s", "color:#614108;background:#fffbe6", "font-weight:normal;color:#614108;background:#fffbe6", i), console.warn(r), console.groupEnd()) : (console.warn("PixiJS Deprecation Warning: ", i), console.warn(r))), te.add(t);
});
Object.defineProperties(k, {
	quiet: {
		get: () => O.quiet,
		set: (e) => {
			O.quiet = e;
		},
		enumerable: !0,
		configurable: !1
	},
	noColor: {
		get: () => O.noColor,
		set: (e) => {
			O.noColor = e;
		},
		enumerable: !0,
		configurable: !1
	}
});
// node_modules/pixi.js/lib/utils/misc/NOOP.mjs
var A = () => {};
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/utils/isIntegerFormat.mjs
function ae(e) {
	return e.endsWith("int");
}
// node_modules/pixi.js/lib/maths/misc/pow2.mjs
function oe(e) {
	return e += +(e === 0), --e, e |= e >>> 1, e |= e >>> 2, e |= e >>> 4, e |= e >>> 8, (e |= e >>> 16) + 1;
}
function j(e) {
	return !(e & e - 1) && !!e;
}
function se(e) {
	let t = (e > 65535) << 4;
	e >>>= t;
	let n = (e > 255) << 3;
	return e >>>= n, t |= n, n = (e > 15) << 2, e >>>= n, t |= n, n = (e > 3) << 1, e >>>= n, (t |= n) | e >> 1;
}
// node_modules/pixi.js/lib/scene/container/utils/definedProps.mjs
function ce(e) {
	let t = {};
	for (let n in e) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/TextureStyle.mjs
var le = /* @__PURE__ */ Object.create(null), ue = class e extends o {
	constructor(t = {}) {
		super(), this._resourceType = "textureSampler", this._maxAnisotropy = 1, this.destroyed = !1, t = {
			...e.defaultOptions,
			...t
		}, this.addressMode = t.addressMode, this.addressModeU = t.addressModeU ?? this.addressModeU, this.addressModeV = t.addressModeV ?? this.addressModeV, this.addressModeW = t.addressModeW ?? this.addressModeW, this.scaleMode = t.scaleMode, this.magFilter = t.magFilter ?? this.magFilter, this.minFilter = t.minFilter ?? this.minFilter, this.mipmapFilter = t.mipmapFilter ?? this.mipmapFilter, this.lodMinClamp = t.lodMinClamp, this.lodMaxClamp = t.lodMaxClamp, this.compare = t.compare, this.maxAnisotropy = t.maxAnisotropy ?? 1;
	}
	set addressMode(e) {
		this.addressModeU = e, this.addressModeV = e, this.addressModeW = e;
	}
	get addressMode() {
		return this.addressModeU;
	}
	set wrapMode(e) {
		k(D, "TextureStyle.wrapMode is now TextureStyle.addressMode"), this.addressMode = e;
	}
	get wrapMode() {
		return this.addressMode;
	}
	set scaleMode(e) {
		this.magFilter = e, this.minFilter = e, this.mipmapFilter = e;
	}
	get scaleMode() {
		return this.magFilter;
	}
	set maxAnisotropy(e) {
		this._maxAnisotropy = Math.min(e, 16), this._maxAnisotropy > 1 && (this.scaleMode = "linear");
	}
	get maxAnisotropy() {
		return this._maxAnisotropy;
	}
	get _resourceId() {
		return this._sharedResourceId || this._generateResourceId();
	}
	update() {
		this._sharedResourceId = null, this.emit("change", this);
	}
	_generateResourceId() {
		var e;
		let t = `${this.addressModeU}-${this.addressModeV}-${this.addressModeW}-${this.magFilter}-${this.minFilter}-${this.mipmapFilter}-${this.lodMinClamp}-${this.lodMaxClamp}-${this.compare}-${this._maxAnisotropy}`;
		return this._sharedResourceId = ((e = le[t]) === void 0 && (le[t] = E("resource")), e), this._resourceId;
	}
	destroy() {
		this.destroyed = !0, this.emit("destroy", this), this.emit("change", this), this.removeAllListeners();
	}
};
ue.defaultOptions = {
	addressMode: "clamp-to-edge",
	scaleMode: "linear"
};
var de = ue, 
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/sources/TextureSource.mjs
et = class e extends o {
	constructor(t = {}) {
		var n;
		super(), this.options = t, this._gpuData = /* @__PURE__ */ Object.create(null), this._gcLastUsed = -1, this.uid = E("textureSource"), this._resourceType = "textureSource", this._resourceId = E("resource"), this.uploadMethodId = "unknown", this._resolution = 1, this.pixelWidth = 1, this.pixelHeight = 1, this.width = 1, this.height = 1, this.sampleCount = 1, this.mipLevelCount = 1, this.autoGenerateMipmaps = !1, this.format = "rgba8unorm", this.dimension = "2d", this.viewDimension = "2d", this.arrayLayerCount = 1, this.depth = 1, this._ownsStyle = !1, this.antialias = !1, this.transient = !1, this.storage = !1, this._batchTick = -1, this._textureBindLocation = -1;
		let r = t;
		t = {
			...e.defaultOptions,
			...t
		};
		let i = (n = t).viewDimension ? n.viewDimension : n.depth ? "3d" : n.arrayLayerCount > 1 ? "2d-array" : "2d", a = i === "3d" || i === "1d" ? i : "2d";
		(function(e, t, n) {
			if (e.depth !== void 0 && typeof e.depth != "number") throw Error(`[TextureSource] depth is a 3D texture's depth in texels, but got ${e.depth}. For a depth buffer, use the depth option of a RenderTarget or the renderer.`);
			if (e.depth && e.arrayLayerCount > 1) throw Error("[TextureSource] depth and arrayLayerCount can't be combined: use depth for a 3D texture or arrayLayerCount for a 2D array.");
			if (e.depth && t !== "3d") throw Error(`[TextureSource] depth makes a 3D texture, but viewDimension is '${t}'. Use arrayLayerCount for layered textures.`);
			if (t === "3d" && e.arrayLayerCount > 1) throw Error("[TextureSource] a 3D texture takes depth, not arrayLayerCount.");
			if (e.dimensions && e.dimensions !== n) throw Error(`[TextureSource] dimensions '${e.dimensions}' doesn't match viewDimension '${t}'. Leave dimensions out; it is derived from the view.`);
			if (e.dimensions && k(ie, "TextureSource dimensions is derived from viewDimension and depth; leave it out."), n === "3d" && e.antialias) throw Error("[TextureSource] a 3D texture can't be antialiased: WebGPU has no multisampled 3D textures.");
		})(r, i, a), this.label = t.label ?? "", this.resource = t.resource, this.autoGarbageCollect = t.autoGarbageCollect, this._resolution = t.resolution, this.pixelWidth = t.width ? t.width * this._resolution : this.resource ? this.resourceWidth ?? 1 : 1, this.pixelHeight = t.height ? t.height * this._resolution : this.resource ? this.resourceHeight ?? 1 : 1, this.width = this.pixelWidth / this._resolution, this.height = this.pixelHeight / this._resolution, this.format = t.format, this.dimension = a, this.viewDimension = i, this.arrayLayerCount = t.arrayLayerCount, this.depth = a === "3d" ? t.depth ?? 1 : 1, this.mipLevelCount = t.mipLevelCount, this.autoGenerateMipmaps = t.autoGenerateMipmaps, this.sampleCount = t.sampleCount, this.antialias = a !== "3d" && t.antialias, this.transient = t.transient ?? !1, this.storage = t.storage ?? !1, this.alphaMode = t.alphaMode, this.style = new de(ce(t)), this._ownsStyle = !0, this.destroyed = !1, this._refreshPOT();
	}
	get depthOrArrayLayers() {
		return this.dimension === "3d" ? this.depth : this.arrayLayerCount || 1;
	}
	get source() {
		return this;
	}
	get style() {
		return this._style;
	}
	set style(e) {
		this.style !== e && (this._ownsStyle = !1, this._style?.off("change", this._onStyleChange, this), this._style = e, this._style?.on("change", this._onStyleChange, this), this._onStyleChange());
	}
	set maxAnisotropy(e) {
		this._style.maxAnisotropy = e;
	}
	get maxAnisotropy() {
		return this._style.maxAnisotropy;
	}
	get addressMode() {
		return this._style.addressMode;
	}
	set addressMode(e) {
		this._style.addressMode = e;
	}
	get repeatMode() {
		return this._style.addressMode;
	}
	set repeatMode(e) {
		this._style.addressMode = e;
	}
	get magFilter() {
		return this._style.magFilter;
	}
	set magFilter(e) {
		this._style.magFilter = e;
	}
	get minFilter() {
		return this._style.minFilter;
	}
	set minFilter(e) {
		this._style.minFilter = e;
	}
	get mipmapFilter() {
		return this._style.mipmapFilter;
	}
	set mipmapFilter(e) {
		this._style.mipmapFilter = e;
	}
	get lodMinClamp() {
		return this._style.lodMinClamp;
	}
	set lodMinClamp(e) {
		this._style.lodMinClamp = e;
	}
	get lodMaxClamp() {
		return this._style.lodMaxClamp;
	}
	set lodMaxClamp(e) {
		this._style.lodMaxClamp = e;
	}
	_onStyleChange() {
		this.emit("styleChange", this);
	}
	update() {
		if (this.resource) {
			let e = this._resolution;
			if (this.resize(this.resourceWidth / e, this.resourceHeight / e)) return;
		}
		this.emit("update", this);
	}
	destroy() {
		this.destroyed = !0, this.unload(), this.emit("destroy", this), this._style &&= (this._ownsStyle && this._style.destroy(), null), this.uploadMethodId = null, this.resource = null, this.removeAllListeners();
	}
	unload() {
		this._resourceId = E("resource"), this.emit("change", this), this.emit("unload", this);
		for (let e in this._gpuData) this._gpuData[e]?.destroy?.();
		this._gpuData = /* @__PURE__ */ Object.create(null);
	}
	get resourceWidth() {
		let { resource: e } = this;
		return e.naturalWidth || e.videoWidth || e.displayWidth || e.width;
	}
	get resourceHeight() {
		let { resource: e } = this;
		return e.naturalHeight || e.videoHeight || e.displayHeight || e.height;
	}
	get resolution() {
		return this._resolution;
	}
	set resolution(e) {
		this._resolution !== e && (this._resolution = e, this.width = this.pixelWidth / e, this.height = this.pixelHeight / e);
	}
	resize(e, t, n) {
		n ||= this._resolution, e ||= this.width, t ||= this.height;
		let r = Math.round(e * n), i = Math.round(t * n);
		return this.width = r / n, this.height = i / n, this._resolution = n, this.pixelWidth === r && this.pixelHeight === i ? !1 : (this._refreshPOT(), this.pixelWidth = r, this.pixelHeight = i, this.emit("resize", this), this._resourceId = E("resource"), this.emit("change", this), !0);
	}
	updateMipmaps() {
		this.autoGenerateMipmaps && this.mipLevelCount > 1 && this.emit("updateMipmaps", this);
	}
	set wrapMode(e) {
		this._style.wrapMode = e;
	}
	get wrapMode() {
		return this._style.wrapMode;
	}
	set scaleMode(e) {
		this._style.scaleMode = e;
	}
	get scaleMode() {
		return this._style.scaleMode;
	}
	_refreshPOT() {
		this.isPowerOfTwo = j(this.pixelWidth) && j(this.pixelHeight);
	}
	static test(e) {
		throw Error("Unimplemented");
	}
};
et.defaultOptions = {
	resolution: 1,
	format: "bgra8unorm",
	alphaMode: "premultiply-alpha-on-upload",
	arrayLayerCount: 1,
	mipLevelCount: 1,
	autoGenerateMipmaps: !1,
	sampleCount: 1,
	antialias: !1,
	autoGarbageCollect: !1
};
var M = et, 
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/sources/BufferImageSource.mjs
N = class extends M {
	constructor(e) {
		let t = e.depth ?? e.arrayLayerCount ?? 1, n = e.resource || new Float32Array(e.width * e.height * t * 4), r = e.format;
		r ||= n instanceof Float32Array ? "rgba32float" : n instanceof Int32Array || n instanceof Uint32Array ? "rgba32uint" : n instanceof Int16Array || n instanceof Uint16Array ? "rgba16uint" : (n instanceof Int8Array, "bgra8unorm");
		let i = ae(r) || t > 1;
		super({
			...i && { alphaMode: "no-premultiply-alpha" },
			...e,
			resource: n,
			format: r
		}), this.uploadMethodId = "buffer", this._updateStart = 0, this._updateEnd = 1e400;
	}
	update(e = 0, t = 1e400) {
		this._updateStart = e, this._updateEnd = t, super.update(), this._updateStart = 0, this._updateEnd = 1e400;
	}
	static test(e) {
		return e instanceof Int8Array || e instanceof Uint8Array || e instanceof Uint8ClampedArray || e instanceof Int16Array || e instanceof Uint16Array || e instanceof Int32Array || e instanceof Uint32Array || e instanceof Float32Array;
	}
};
N.extension = n.TextureSource;
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/TextureMatrix.mjs
var tt = new f(), nt = class {
	constructor(e, t) {
		this.mapCoord = new f(), this.uClampFrame = /* @__PURE__ */ new Float32Array(4), this.uClampOffset = /* @__PURE__ */ new Float32Array(2), this._updateID = 0, this.clampOffset = 0, this.clampMargin = t === void 0 ? e.width < 10 ? 0 : .5 : t, this.isSimple = !1, this.texture = e;
	}
	get texture() {
		return this._texture;
	}
	set texture(e) {
		this._texture !== e && (this._texture?.removeListener("update", this.update, this), this._texture = e, this._texture.addListener("update", this.update, this)), this.update();
	}
	destroy() {
		this._texture?.removeListener("update", this.update, this), this._texture = null;
	}
	multiplyUvs(e, t) {
		t === void 0 && (t = e);
		let n = this.mapCoord;
		for (let r = 0; r < e.length; r += 2) {
			let i = e[r], a = e[r + 1];
			t[r] = i * n.a + a * n.c + n.tx, t[r + 1] = i * n.b + a * n.d + n.ty;
		}
		return t;
	}
	update() {
		let e = this._texture;
		this._updateID++;
		let t = e.uvs;
		this.mapCoord.set(t.x1 - t.x0, t.y1 - t.y0, t.x3 - t.x0, t.y3 - t.y0, t.x0, t.y0);
		let n = e.orig, r = e.trim;
		r && (tt.set(n.width / r.width, 0, 0, n.height / r.height, -r.x / r.width, -r.y / r.height), this.mapCoord.append(tt));
		let i = e.source, a = this.uClampFrame, o = this.clampMargin / i._resolution, s = this.clampOffset / i._resolution;
		return a[0] = (e.frame.x + o + s) / i.width, a[1] = (e.frame.y + o + s) / i.height, a[2] = (e.frame.x + e.frame.width - o + s) / i.width, a[3] = (e.frame.y + e.frame.height - o + s) / i.height, this.uClampOffset[0] = this.clampOffset / i.pixelWidth, this.uClampOffset[1] = this.clampOffset / i.pixelHeight, this.isSimple = e.frame.width === i.width && e.frame.height === i.height && e.rotate === 0, !0;
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/Texture.mjs
P = class extends o {
	constructor({ source: e, label: t, frame: n, orig: r, trim: i, defaultAnchor: a, defaultBorders: o, rotate: s, dynamic: c } = {}) {
		if (super(), this.uid = E("texture"), this.uvs = {
			x0: 0,
			y0: 0,
			x1: 0,
			y1: 0,
			x2: 0,
			y2: 0,
			x3: 0,
			y3: 0
		}, this.frame = new w(), this.noFrame = !1, this.dynamic = !1, this.isTexture = !0, this.label = t, this.source = e?.source ?? new M(), this.noFrame = !n, n) this.frame.copyFrom(n);
		else {
			let { width: e, height: t } = this._source;
			this.frame.width = e, this.frame.height = t;
		}
		this.orig = r || this.frame, this.trim = i, this.rotate = s ?? 0, this.defaultAnchor = a, this.defaultBorders = o, this.destroyed = !1, this.dynamic = c || !1, this.updateUvs();
	}
	set source(e) {
		this._source && this._source.off("resize", this.update, this), this._source = e, e.on("resize", this.update, this), this.emit("update", this);
	}
	get source() {
		return this._source;
	}
	get textureMatrix() {
		return this._textureMatrix ||= new nt(this), this._textureMatrix;
	}
	get width() {
		return this.orig.width;
	}
	get height() {
		return this.orig.height;
	}
	updateUvs() {
		let { uvs: e, frame: t } = this, { width: n, height: r } = this._source, i = t.x / n, a = t.y / r, o = t.width / n, s = t.height / r, c = this.rotate;
		if (c) {
			let t = o / 2, n = s / 2, r = i + t, l = a + n;
			c = S.add(c, S.NW), e.x0 = r + t * S.uX(c), e.y0 = l + n * S.uY(c), c = S.add(c, 2), e.x1 = r + t * S.uX(c), e.y1 = l + n * S.uY(c), c = S.add(c, 2), e.x2 = r + t * S.uX(c), e.y2 = l + n * S.uY(c), c = S.add(c, 2), e.x3 = r + t * S.uX(c), e.y3 = l + n * S.uY(c);
		} else e.x0 = i, e.y0 = a, e.x1 = i + o, e.y1 = a, e.x2 = i + o, e.y2 = a + s, e.x3 = i, e.y3 = a + s;
	}
	destroy(e = !1) {
		this._source && (this._source.off("resize", this.update, this), e && (this._source.destroy(), this._source = null)), this._textureMatrix = null, this.destroyed = !0, this.emit("destroy", this), this.removeAllListeners();
	}
	update() {
		this.noFrame && (this.frame.width = this._source.width, this.frame.height = this._source.height), this.updateUvs(), this.emit("update", this);
	}
	get baseTexture() {
		return k(D, "Texture.baseTexture is now Texture.source"), this._source;
	}
};
P.EMPTY = new P({
	label: "EMPTY",
	source: new M({ label: "EMPTY" })
}), P.EMPTY.destroy = A, P.WHITE = new P({
	source: new N({
		resource: new Uint8Array([
			255,
			255,
			255,
			255
		]),
		width: 1,
		height: 1,
		alphaMode: "premultiply-alpha-on-upload",
		label: "WHITE"
	}),
	label: "WHITE"
}), P.WHITE.destroy = A;
// node_modules/colord/index.mjs
for (var rt = new f(), it = class e {
	constructor(e = 1e400, t = 1e400, n = -1e400, r = -1e400) {
		this.minX = 1e400, this.minY = 1e400, this.maxX = -1e400, this.maxY = -1e400, this.matrix = rt, this.minX = e, this.minY = t, this.maxX = n, this.maxY = r;
	}
	isEmpty() {
		return this.minX > this.maxX || this.minY > this.maxY;
	}
	get rectangle() {
		this._rectangle ||= new w();
		let e = this._rectangle;
		return this.minX > this.maxX || this.minY > this.maxY ? (e.x = 0, e.y = 0, e.width = 0, e.height = 0) : e.copyFromBounds(this), e;
	}
	clear() {
		return this.minX = 1e400, this.minY = 1e400, this.maxX = -1e400, this.maxY = -1e400, this.matrix = rt, this;
	}
	set(e, t, n, r) {
		this.minX = e, this.minY = t, this.maxX = n, this.maxY = r;
	}
	addFrame(e, t, n, r, i) {
		i ||= this.matrix;
		let a = i.a, o = i.b, s = i.c, c = i.d, l = i.tx, u = i.ty, d = this.minX, f = this.minY, p = this.maxX, m = this.maxY, h = a * e + s * t + l, g = o * e + c * t + u;
		h < d && (d = h), g < f && (f = g), h > p && (p = h), g > m && (m = g), h = a * n + s * t + l, g = o * n + c * t + u, h < d && (d = h), g < f && (f = g), h > p && (p = h), g > m && (m = g), h = a * e + s * r + l, g = o * e + c * r + u, h < d && (d = h), g < f && (f = g), h > p && (p = h), g > m && (m = g), h = a * n + s * r + l, g = o * n + c * r + u, h < d && (d = h), g < f && (f = g), h > p && (p = h), g > m && (m = g), this.minX = d, this.minY = f, this.maxX = p, this.maxY = m;
	}
	addRect(e, t) {
		this.addFrame(e.x, e.y, e.x + e.width, e.y + e.height, t);
	}
	addBounds(e, t) {
		this.addFrame(e.minX, e.minY, e.maxX, e.maxY, t);
	}
	addBoundsMask(e) {
		this.minX = this.minX > e.minX ? this.minX : e.minX, this.minY = this.minY > e.minY ? this.minY : e.minY, this.maxX = this.maxX < e.maxX ? this.maxX : e.maxX, this.maxY = this.maxY < e.maxY ? this.maxY : e.maxY;
	}
	applyMatrix(e) {
		let t = this.minX, n = this.minY, r = this.maxX, i = this.maxY, { a, b: o, c: s, d: c, tx: l, ty: u } = e, d = a * t + s * n + l, f = o * t + c * n + u;
		this.minX = d, this.minY = f, this.maxX = d, this.maxY = f, d = a * r + s * n + l, f = o * r + c * n + u, this.minX = d < this.minX ? d : this.minX, this.minY = f < this.minY ? f : this.minY, this.maxX = d > this.maxX ? d : this.maxX, this.maxY = f > this.maxY ? f : this.maxY, d = a * t + s * i + l, f = o * t + c * i + u, this.minX = d < this.minX ? d : this.minX, this.minY = f < this.minY ? f : this.minY, this.maxX = d > this.maxX ? d : this.maxX, this.maxY = f > this.maxY ? f : this.maxY, d = a * r + s * i + l, f = o * r + c * i + u, this.minX = d < this.minX ? d : this.minX, this.minY = f < this.minY ? f : this.minY, this.maxX = d > this.maxX ? d : this.maxX, this.maxY = f > this.maxY ? f : this.maxY;
	}
	fit(e) {
		return this.minX < e.left && (this.minX = e.left), this.maxX > e.right && (this.maxX = e.right), this.minY < e.top && (this.minY = e.top), this.maxY > e.bottom && (this.maxY = e.bottom), this;
	}
	fitBounds(e, t, n, r) {
		return this.minX < e && (this.minX = e), this.maxX > t && (this.maxX = t), this.minY < n && (this.minY = n), this.maxY > r && (this.maxY = r), this;
	}
	pad(e, t = e) {
		return this.minX -= e, this.maxX += e, this.minY -= t, this.maxY += t, this;
	}
	ceil() {
		return this.minX = Math.floor(this.minX), this.minY = Math.floor(this.minY), this.maxX = Math.ceil(this.maxX), this.maxY = Math.ceil(this.maxY), this;
	}
	clone() {
		return new e(this.minX, this.minY, this.maxX, this.maxY);
	}
	scale(e, t = e) {
		return this.minX *= e, this.minY *= t, this.maxX *= e, this.maxY *= t, this;
	}
	get x() {
		return this.minX;
	}
	set x(e) {
		let t = this.maxX - this.minX;
		this.minX = e, this.maxX = e + t;
	}
	get y() {
		return this.minY;
	}
	set y(e) {
		let t = this.maxY - this.minY;
		this.minY = e, this.maxY = e + t;
	}
	get width() {
		return this.maxX - this.minX;
	}
	set width(e) {
		this.maxX = this.minX + e;
	}
	get height() {
		return this.maxY - this.minY;
	}
	set height(e) {
		this.maxY = this.minY + e;
	}
	get left() {
		return this.minX;
	}
	get right() {
		return this.maxX;
	}
	get top() {
		return this.minY;
	}
	get bottom() {
		return this.maxY;
	}
	get isPositive() {
		return this.maxX - this.minX > 0 && this.maxY - this.minY > 0;
	}
	get isValid() {
		return this.minX + this.minY !== 1e400;
	}
	addVertexData(e, t, n, r) {
		let i = this.minX, a = this.minY, o = this.maxX, s = this.maxY;
		r ||= this.matrix;
		let c = r.a, l = r.b, u = r.c, d = r.d, f = r.tx, p = r.ty;
		for (let r = t; r < n; r += 2) {
			let t = e[r], n = e[r + 1], m = c * t + u * n + f, h = l * t + d * n + p;
			i = m < i ? m : i, a = h < a ? h : a, o = m > o ? m : o, s = h > s ? h : s;
		}
		this.minX = i, this.minY = a, this.maxX = o, this.maxY = s;
	}
	containsPoint(e, t) {
		return this.minX <= e && this.minY <= t && this.maxX >= e && this.maxY >= t;
	}
	toString() {
		return `[pixi.js:Bounds minX=${this.minX} minY=${this.minY} maxX=${this.maxX} maxY=${this.maxY} width=${this.width} height=${this.height}]`;
	}
	copyFrom(e) {
		return this.minX = e.minX, this.minY = e.minY, this.maxX = e.maxX, this.maxY = e.maxY, this;
	}
}, at = {
	grad: .9,
	turn: 360,
	rad: 360 / (2 * Math.PI)
}, F = function(e) {
	return typeof e == "string" ? e.length > 0 : typeof e == "number";
}, I = function(e, t, n) {
	return t === void 0 && (t = 0), n === void 0 && (n = 10 ** t), Math.round(n * e) / n + 0;
}, L = function(e) {
	var t = Math.round(100 * e) / 100;
	return Math.round(255 * t) === 255 * e ? t : Math.round(1e3 * e) / 1e3;
}, R = function(e, t, n) {
	return t === void 0 && (t = 0), n === void 0 && (n = 1), e > n ? n : e > t ? e : t;
}, ot = function(e) {
	return (e = isFinite(e) ? e % 360 : 0) < 0 ? e + 360 : e;
}, z = function(e, t) {
	return t === void 0 && (t = 0), I(t ? e : e + 1e-9, t) % 360;
}, st = function(e) {
	return {
		r: R(e.r, 0, 255),
		g: R(e.g, 0, 255),
		b: R(e.b, 0, 255),
		a: R(e.a)
	};
}, B = function(e) {
	return {
		r: I(e.r),
		g: I(e.g),
		b: I(e.b),
		a: L(e.a)
	};
}, ct = /^#([0-9a-f]{3,8})$/i, V = function(e, t) {
	var n = e.charCodeAt(t);
	return (15 & n) + 9 * (n >> 6);
}, H = function(e, t) {
	return V(e, t) << 4 | V(e, t + 1);
}, lt = [], U = 0; U < 256; U++) lt.push((U < 16 ? "0" : "") + U.toString(16));
var W = function(e) {
	return lt[R(e, 0, 255)];
}, ut = function(e) {
	var t = e.r, n = e.g, r = e.b, i = e.a, a = Math.max(t, n, r), o = a - Math.min(t, n, r), s = o ? a === t ? (n - r) / o : a === n ? 2 + (r - t) / o : 4 + (t - n) / o : 0;
	return {
		h: 60 * (s < 0 ? s + 6 : s),
		s: a ? o / a * 100 : 0,
		v: a / 255 * 100,
		a: i
	};
}, dt = function(e) {
	var t = e.h, n = e.s, r = e.v, i = e.a;
	t = t / 360 * 6, n /= 100, r /= 100;
	var a = Math.floor(t), o = r * (1 - n), s = r * (1 - (t - a) * n), c = r * (1 - (1 - t + a) * n), l = a % 6, u = function(e) {
		return Math.round(255e9 * e) / 1e9 + 0;
	};
	return {
		r: u([
			r,
			s,
			o,
			o,
			c,
			r
		][l]),
		g: u([
			c,
			r,
			r,
			s,
			o,
			o
		][l]),
		b: u([
			o,
			o,
			c,
			r,
			r,
			s
		][l]),
		a: i
	};
}, en = function(e) {
	return {
		h: ot(e.h),
		s: R(e.s, 0, 100),
		l: R(e.l, 0, 100),
		a: R(e.a)
	};
}, tn = function(e) {
	return {
		h: z(e.h),
		s: I(e.s + 1e-9),
		l: I(e.l),
		a: L(e.a)
	};
}, nn = function(e) {
	return dt((n = (t = e).s, {
		h: t.h,
		s: (n *= ((r = t.l) < 50 ? r : 100 - r) / 100) > 0 ? 2 * n / (r + n) * 100 : 0,
		v: r + n,
		a: t.a
	}));
	var t, n, r;
}, G = function(e) {
	return {
		h: (t = ut(e)).h,
		s: (i = (200 - (n = t.s)) * (r = t.v) / 100) > 0 && i < 200 ? n * r / 100 / (i <= 100 ? i : 200 - i) * 100 : 0,
		l: i / 2,
		a: t.a
	};
	var t, n, r, i;
}, rn = /^hsla?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%\s*(?:,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, an = /^hsla?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%?\s*(?:\/\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, on = /^rgba?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*(?:,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, sn = /^rgba?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*(?:\/\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, K = {
	string: [
		[function(e) {
			if (!ct.test(e)) return null;
			var t = e.length;
			return t <= 5 ? {
				r: 17 * V(e, 1),
				g: 17 * V(e, 2),
				b: 17 * V(e, 3),
				a: t === 5 ? 17 * V(e, 4) / 255 : 1
			} : t === 7 || t === 9 ? {
				r: H(e, 1),
				g: H(e, 3),
				b: H(e, 5),
				a: t === 9 ? H(e, 7) / 255 : 1
			} : null;
		}, "hex"],
		[function(e) {
			var t = on.exec(e);
			if (t && (t[2] !== t[4] || t[4] !== t[6])) return null;
			var n = t || sn.exec(e);
			return n ? st({
				r: Number(n[1]) / (n[2] ? 100 / 255 : 1),
				g: Number(n[3]) / (n[4] ? 100 / 255 : 1),
				b: Number(n[5]) / (n[6] ? 100 / 255 : 1),
				a: n[7] === void 0 ? 1 : Number(n[7]) / (n[8] ? 100 : 1)
			}) : null;
		}, "rgb"],
		[function(e) {
			var t = rn.exec(e) || an.exec(e);
			if (!t) return null;
			var n, r;
			return nn(en({
				h: (n = t[1], (r = t[2]) === void 0 && (r = "deg"), Number(n) * (at[r.toLowerCase()] || 1)),
				s: Number(t[3]),
				l: Number(t[4]),
				a: t[5] === void 0 ? 1 : Number(t[5]) / (t[6] ? 100 : 1)
			}));
		}, "hsl"]
	],
	object: [
		[function(e) {
			var t = e.r, n = e.g, r = e.b, i = e.a, a = i === void 0 ? 1 : i;
			return F(t) && F(n) && F(r) ? st({
				r: Number(t),
				g: Number(n),
				b: Number(r),
				a: Number(a)
			}) : null;
		}, "rgb"],
		[function(e) {
			var t = e.h, n = e.s, r = e.l, i = e.a, a = i === void 0 ? 1 : i;
			return !F(t) || !F(n) || !F(r) ? null : nn(en({
				h: Number(t),
				s: Number(n),
				l: Number(r),
				a: Number(a)
			}));
		}, "hsl"],
		[function(e) {
			var t, n = e.h, r = e.s, i = e.v, a = e.a, o = a === void 0 ? 1 : a;
			return !F(n) || !F(r) || !F(i) ? null : dt((t = {
				h: Number(n),
				s: Number(r),
				v: Number(i),
				a: Number(o)
			}, {
				h: ot(t.h),
				s: R(t.s, 0, 100),
				v: R(t.v, 0, 100),
				a: R(t.a)
			}));
		}, "hsv"]
	]
}, cn = function(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n][0](e);
		if (r) return [r, t[n][1]];
	}
	return [null, void 0];
}, ln = function(e) {
	return typeof e == "string" ? cn(e.trim(), K.string) : typeof e == "object" && e ? cn(e, K.object) : [null, void 0];
}, q = function(e, t, n) {
	var r = G(e);
	return {
		h: r.h,
		s: R(r.s + t * (n ? r.s : 100), 0, 100),
		l: r.l,
		a: r.a
	};
}, J = function(e) {
	return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3 / 255;
}, un = function(e, t, n) {
	var r = G(e);
	return {
		h: r.h,
		s: r.s,
		l: R(r.l + t * (n ? r.l : 100), 0, 100),
		a: r.a
	};
}, Y = function() {
	function e(e) {
		this.parsed = ln(e)[0], this.rgba = this.parsed || {
			r: 0,
			g: 0,
			b: 0,
			a: 1
		};
	}
	return e.prototype.isValid = function() {
		return this.parsed !== null;
	}, e.prototype.brightness = function() {
		return I(J(this.rgba) + 1e-9, 2);
	}, e.prototype.isDark = function() {
		return J(this.rgba) < .5;
	}, e.prototype.isLight = function() {
		return J(this.rgba) >= .5;
	}, e.prototype.toHex = function() {
		return e = B(this.rgba), t = e.r, n = e.g, r = e.b, a = (i = e.a) < 1 ? W(I(255 * i)) : "", "#" + W(t) + W(n) + W(r) + a;
		var e, t, n, r, i, a;
	}, e.prototype.toRgb = function() {
		return B(this.rgba);
	}, e.prototype.toRgbString = function() {
		return e = B(this.rgba), t = e.r, n = e.g, r = e.b, (i = e.a) < 1 ? "rgba(" + t + ", " + n + ", " + r + ", " + i + ")" : "rgb(" + t + ", " + n + ", " + r + ")";
		var e, t, n, r, i;
	}, e.prototype.toHsl = function() {
		return tn(G(this.rgba));
	}, e.prototype.toHslString = function() {
		return e = tn(G(this.rgba)), t = e.h, n = e.s, r = e.l, (i = e.a) < 1 ? "hsla(" + t + ", " + n + "%, " + r + "%, " + i + ")" : "hsl(" + t + ", " + n + "%, " + r + "%)";
		var e, t, n, r, i;
	}, e.prototype.toHsv = function() {
		return e = ut(this.rgba), {
			h: z(e.h),
			s: I(e.s + 1e-9),
			v: I(e.v),
			a: L(e.a)
		};
		var e;
	}, e.prototype.invert = function() {
		return X({
			r: 255 - (e = this.rgba).r,
			g: 255 - e.g,
			b: 255 - e.b,
			a: e.a
		});
		var e;
	}, e.prototype.saturate = function(e, t) {
		return e === void 0 && (e = .1), X(q(this.rgba, e, t?.relative));
	}, e.prototype.desaturate = function(e, t) {
		return e === void 0 && (e = .1), X(q(this.rgba, -e, t?.relative));
	}, e.prototype.grayscale = function() {
		return X(q(this.rgba, -1));
	}, e.prototype.lighten = function(e, t) {
		return e === void 0 && (e = .1), X(un(this.rgba, e, t?.relative));
	}, e.prototype.darken = function(e, t) {
		return e === void 0 && (e = .1), X(un(this.rgba, -e, t?.relative));
	}, e.prototype.rotate = function(e) {
		return e === void 0 && (e = 15), this.hue(G(this.rgba).h + e);
	}, e.prototype.alpha = function(e) {
		return typeof e == "number" ? X({
			r: (t = this.rgba).r,
			g: t.g,
			b: t.b,
			a: e
		}) : L(this.rgba.a);
		var t;
	}, e.prototype.hue = function(e) {
		var t = G(this.rgba);
		return typeof e == "number" ? X({
			h: e,
			s: t.s,
			l: t.l,
			a: t.a
		}) : z(t.h);
	}, e.prototype.isEqual = function(e) {
		return this.toHex() === X(e).toHex();
	}, e;
}(), X = function(e) {
	return e instanceof Y ? e : new Y(e);
}, dn = [];
// node_modules/pixi.js/lib/color/Color.mjs
[function(e, t) {
	var n = {
		white: "#ffffff",
		bisque: "#ffe4c4",
		blue: "#0000ff",
		cadetblue: "#5f9ea0",
		chartreuse: "#7fff00",
		chocolate: "#d2691e",
		coral: "#ff7f50",
		antiquewhite: "#faebd7",
		aqua: "#00ffff",
		azure: "#f0ffff",
		whitesmoke: "#f5f5f5",
		papayawhip: "#ffefd5",
		plum: "#dda0dd",
		blanchedalmond: "#ffebcd",
		black: "#000000",
		gold: "#ffd700",
		goldenrod: "#daa520",
		gainsboro: "#dcdcdc",
		cornsilk: "#fff8dc",
		cornflowerblue: "#6495ed",
		burlywood: "#deb887",
		aquamarine: "#7fffd4",
		beige: "#f5f5dc",
		crimson: "#dc143c",
		cyan: "#00ffff",
		darkblue: "#00008b",
		darkcyan: "#008b8b",
		darkgoldenrod: "#b8860b",
		darkkhaki: "#bdb76b",
		darkgray: "#a9a9a9",
		darkgreen: "#006400",
		darkgrey: "#a9a9a9",
		peachpuff: "#ffdab9",
		darkmagenta: "#8b008b",
		darkred: "#8b0000",
		darkorchid: "#9932cc",
		darkorange: "#ff8c00",
		darkslateblue: "#483d8b",
		gray: "#808080",
		darkslategray: "#2f4f4f",
		darkslategrey: "#2f4f4f",
		deeppink: "#ff1493",
		deepskyblue: "#00bfff",
		wheat: "#f5deb3",
		firebrick: "#b22222",
		floralwhite: "#fffaf0",
		ghostwhite: "#f8f8ff",
		darkviolet: "#9400d3",
		magenta: "#ff00ff",
		green: "#008000",
		dodgerblue: "#1e90ff",
		grey: "#808080",
		honeydew: "#f0fff0",
		hotpink: "#ff69b4",
		blueviolet: "#8a2be2",
		forestgreen: "#228b22",
		lawngreen: "#7cfc00",
		indianred: "#cd5c5c",
		indigo: "#4b0082",
		fuchsia: "#ff00ff",
		brown: "#a52a2a",
		maroon: "#800000",
		mediumblue: "#0000cd",
		lightcoral: "#f08080",
		darkturquoise: "#00ced1",
		lightcyan: "#e0ffff",
		ivory: "#fffff0",
		lightyellow: "#ffffe0",
		lightsalmon: "#ffa07a",
		lightseagreen: "#20b2aa",
		linen: "#faf0e6",
		mediumaquamarine: "#66cdaa",
		lemonchiffon: "#fffacd",
		lime: "#00ff00",
		khaki: "#f0e68c",
		mediumseagreen: "#3cb371",
		limegreen: "#32cd32",
		mediumspringgreen: "#00fa9a",
		lightskyblue: "#87cefa",
		lightblue: "#add8e6",
		midnightblue: "#191970",
		lightpink: "#ffb6c1",
		mistyrose: "#ffe4e1",
		moccasin: "#ffe4b5",
		mintcream: "#f5fffa",
		lightslategray: "#778899",
		lightslategrey: "#778899",
		navajowhite: "#ffdead",
		navy: "#000080",
		mediumvioletred: "#c71585",
		powderblue: "#b0e0e6",
		palegoldenrod: "#eee8aa",
		oldlace: "#fdf5e6",
		paleturquoise: "#afeeee",
		mediumturquoise: "#48d1cc",
		mediumorchid: "#ba55d3",
		rebeccapurple: "#663399",
		lightsteelblue: "#b0c4de",
		mediumslateblue: "#7b68ee",
		thistle: "#d8bfd8",
		tan: "#d2b48c",
		orchid: "#da70d6",
		mediumpurple: "#9370db",
		purple: "#800080",
		pink: "#ffc0cb",
		skyblue: "#87ceeb",
		springgreen: "#00ff7f",
		palegreen: "#98fb98",
		red: "#ff0000",
		yellow: "#ffff00",
		slateblue: "#6a5acd",
		lavenderblush: "#fff0f5",
		peru: "#cd853f",
		palevioletred: "#db7093",
		violet: "#ee82ee",
		teal: "#008080",
		slategray: "#708090",
		slategrey: "#708090",
		aliceblue: "#f0f8ff",
		darkseagreen: "#8fbc8f",
		darkolivegreen: "#556b2f",
		greenyellow: "#adff2f",
		seagreen: "#2e8b57",
		seashell: "#fff5ee",
		tomato: "#ff6347",
		silver: "#c0c0c0",
		sienna: "#a0522d",
		lavender: "#e6e6fa",
		lightgreen: "#90ee90",
		orange: "#ffa500",
		orangered: "#ff4500",
		steelblue: "#4682b4",
		royalblue: "#4169e1",
		turquoise: "#40e0d0",
		yellowgreen: "#9acd32",
		salmon: "#fa8072",
		saddlebrown: "#8b4513",
		sandybrown: "#f4a460",
		rosybrown: "#bc8f8f",
		darksalmon: "#e9967a",
		lightgoldenrodyellow: "#fafad2",
		snow: "#fffafa",
		lightgrey: "#d3d3d3",
		lightgray: "#d3d3d3",
		dimgray: "#696969",
		dimgrey: "#696969",
		olivedrab: "#6b8e23",
		olive: "#808000"
	}, r = {};
	for (var i in n) r[n[i]] = i;
	var a = {};
	e.prototype.toName = function(t) {
		if (!(this.rgba.a || this.rgba.r || this.rgba.g || this.rgba.b)) return "transparent";
		var i, o, s = r[this.toHex()];
		if (s) return s;
		if (t?.closest) {
			var c = this.toRgb(), l = 1 / 0, u = "black";
			if (!a.length) for (var d in n) a[d] = new e(n[d]).toRgb();
			for (var f in n) {
				var p = (i = c, o = a[f], (i.r - o.r) ** 2 + (i.g - o.g) ** 2 + (i.b - o.b) ** 2);
				p < l && (l = p, u = f);
			}
			return u;
		}
	}, t.string.push([function(t) {
		var r = t.toLowerCase(), i = r === "transparent" ? "#0000" : n[r];
		return typeof i == "string" ? new e(i).toRgb() : null;
	}, "name"]);
}].forEach(function(e) {
	var t = typeof e == "function" ? e : e.default;
	dn.indexOf(t) < 0 && (t(Y, K), dn.push(t));
});
var Z = class e {
	constructor(e = 0xffffff) {
		this._value = null, this._components = /* @__PURE__ */ new Float32Array(4), this._components.fill(1), this._int = 0xffffff, this.value = e;
	}
	get red() {
		return this._components[0];
	}
	get green() {
		return this._components[1];
	}
	get blue() {
		return this._components[2];
	}
	get alpha() {
		return this._components[3];
	}
	setValue(e) {
		return this.value = e, this;
	}
	set value(t) {
		if (t instanceof e) this._value = this._cloneSource(t._value), this._int = t._int, this._components.set(t._components);
		else if (t === null) throw Error("Cannot set Color#value to null");
		else this._value !== null && this._isSourceEqual(this._value, t) || (this._value = this._cloneSource(t), this._normalize(this._value));
	}
	get value() {
		return this._value;
	}
	_cloneSource(e) {
		return typeof e == "string" || typeof e == "number" || e instanceof Number || e === null ? e : Array.isArray(e) || ArrayBuffer.isView(e) ? e.slice(0) : typeof e == "object" && e ? { ...e } : e;
	}
	_isSourceEqual(e, t) {
		let n = typeof e;
		if (n !== typeof t) return !1;
		if (n === "number" || n === "string" || e instanceof Number) return e === t;
		if (Array.isArray(e) && Array.isArray(t) || ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) return e.length === t.length && e.every((e, n) => e === t[n]);
		if (e !== null && t !== null) {
			let n = Object.keys(e), r = Object.keys(t);
			return n.length === r.length && n.every((n) => e[n] === t[n]);
		}
		return e === t;
	}
	toRgba() {
		let [e, t, n, r] = this._components;
		return {
			r: e,
			g: t,
			b: n,
			a: r
		};
	}
	toRgb() {
		let [e, t, n] = this._components;
		return {
			r: e,
			g: t,
			b: n
		};
	}
	toRgbaString() {
		let [e, t, n] = this.toUint8RgbArray();
		return `rgba(${e},${t},${n},${this.alpha})`;
	}
	toUint8RgbArray(e) {
		let [t, n, r] = this._components;
		return this._arrayRgb ||= [], e ||= this._arrayRgb, e[0] = Math.round(t * 255), e[1] = Math.round(n * 255), e[2] = Math.round(r * 255), e;
	}
	toArray(e) {
		this._arrayRgba ||= [], e ||= this._arrayRgba;
		let [t, n, r, i] = this._components;
		return e[0] = t, e[1] = n, e[2] = r, e[3] = i, e;
	}
	toRgbArray(e) {
		this._arrayRgb ||= [], e ||= this._arrayRgb;
		let [t, n, r] = this._components;
		return e[0] = t, e[1] = n, e[2] = r, e;
	}
	toNumber() {
		return this._int;
	}
	toBgrNumber() {
		let [e, t, n] = this.toUint8RgbArray();
		return (n << 16) + (t << 8) + e;
	}
	toLittleEndianNumber() {
		let e = this._int;
		return (e >> 16) + (e & 65280) + ((e & 255) << 16);
	}
	multiply(t) {
		let [n, r, i, a] = e._temp.setValue(t)._components;
		return this._components[0] *= n, this._components[1] *= r, this._components[2] *= i, this._components[3] *= a, this._refreshInt(), this._value = null, this;
	}
	premultiply(e, t = !0) {
		return t && (this._components[0] *= e, this._components[1] *= e, this._components[2] *= e), this._components[3] = e, this._refreshInt(), this._value = null, this;
	}
	toPremultiplied(e, t = !0) {
		if (e === 1) return (255 << 24) + this._int;
		if (e === 0) return t ? 0 : this._int;
		let n = this._int >> 16 & 255, r = this._int >> 8 & 255, i = this._int & 255;
		return t && (n = n * e + .5 | 0, r = r * e + .5 | 0, i = i * e + .5 | 0), (e * 255 << 24) + (n << 16) + (r << 8) + i;
	}
	toHex() {
		let e = this._int.toString(16);
		return `#${"000000".substring(0, 6 - e.length) + e}`;
	}
	toHexa() {
		let e = Math.round(this._components[3] * 255).toString(16);
		return this.toHex() + "00".substring(0, 2 - e.length) + e;
	}
	setAlpha(e) {
		return this._components[3] = this._clamp(e), this._value = null, this;
	}
	_normalize(t) {
		let n, r, i, a;
		if ((typeof t == "number" || t instanceof Number) && t >= 0 && t <= 0xffffff) {
			let e = t;
			n = (e >> 16 & 255) / 255, r = (e >> 8 & 255) / 255, i = (e & 255) / 255, a = 1;
		} else if ((Array.isArray(t) || t instanceof Float32Array) && t.length >= 3 && t.length <= 4) t = this._clamp(t), [n, r, i, a = 1] = t;
		else if ((t instanceof Uint8Array || t instanceof Uint8ClampedArray) && t.length >= 3 && t.length <= 4) t = this._clamp(t, 0, 255), [n, r, i, a = 255] = t, n /= 255, r /= 255, i /= 255, a /= 255;
		else if (typeof t == "string" || typeof t == "object") {
			if (typeof t == "string") {
				let n = e.HEX_PATTERN.exec(t);
				n && (t = `#${n[2]}`);
			}
			let o = X(t);
			o.isValid() && ({r: n, g: r, b: i, a} = o.rgba, n /= 255, r /= 255, i /= 255);
		}
		if (n !== void 0) this._components[0] = n, this._components[1] = r, this._components[2] = i, this._components[3] = a, this._refreshInt();
		else throw Error(`Unable to convert color ${t}`);
	}
	_refreshInt() {
		this._clamp(this._components);
		let [e, t, n] = this._components;
		this._int = (Math.round(e * 255) << 16) + (Math.round(t * 255) << 8) + Math.round(n * 255);
	}
	_clamp(e, t = 0, n = 1) {
		return typeof e == "number" ? Math.min(Math.max(e, t), n) : (e.forEach((r, i) => {
			e[i] = Math.min(Math.max(r, t), n);
		}), e);
	}
	static isColorLike(t) {
		return t == null ? !1 : typeof t == "number" || typeof t == "string" || t instanceof Number || t instanceof e || Array.isArray(t) || t instanceof Uint8Array || t instanceof Uint8ClampedArray || t instanceof Float32Array || t.r !== void 0 && t.g !== void 0 && t.b !== void 0 || t.r !== void 0 && t.g !== void 0 && t.b !== void 0 && t.a !== void 0 || t.h !== void 0 && t.s !== void 0 && t.l !== void 0 || t.h !== void 0 && t.s !== void 0 && t.l !== void 0 && t.a !== void 0 || t.h !== void 0 && t.s !== void 0 && t.v !== void 0 || t.h !== void 0 && t.s !== void 0 && t.v !== void 0 && t.a !== void 0;
	}
};
Z.shared = new Z(), Z._temp = new Z(), Z.HEX_PATTERN = /^(#|0x)?(([a-f0-9]{3}){1,2}([a-f0-9]{2})?)$/i;
var er = Z, 
// node_modules/pixi.js/lib/utils/logging/warn.mjs
tr = 0, nr = 500;
function rr(...e) {
	tr !== nr && (++tr === nr ? console.warn("PixiJS Warning: too many warnings, no more warnings will be reported to the console by PixiJS.") : console.warn("PixiJS Warning: ", ...e));
}
// node_modules/pixi.js/lib/utils/pool/GlobalResourceRegistry.mjs
var Q = {
	_registeredResources: /* @__PURE__ */ new Set(),
	register(e) {
		this._registeredResources.add(e);
	},
	unregister(e) {
		this._registeredResources.delete(e);
	},
	release() {
		this._registeredResources.forEach((e) => e.clear());
	},
	get registeredCount() {
		return this._registeredResources.size;
	},
	isRegistered(e) {
		return this._registeredResources.has(e);
	},
	reset() {
		this._registeredResources.clear();
	}
}, 
// node_modules/pixi.js/lib/utils/pool/Pool.mjs
ir = class {
	constructor(e, t) {
		this._pool = [], this._count = 0, this._index = 0, this._classType = e, t && this.prepopulate(t);
	}
	prepopulate(e) {
		for (let t = 0; t < e; t++) this._pool[this._index++] = new this._classType();
		this._count += e;
	}
	get(e) {
		let t;
		return this._index > 0 ? t = this._pool[--this._index] : (t = new this._classType(), this._count++), t.init?.(e), t;
	}
	return(e) {
		e.reset?.(), this._pool[this._index++] = e;
	}
	get totalSize() {
		return this._count;
	}
	get totalFree() {
		return this._index;
	}
	get totalUsed() {
		return this._count - this._index;
	}
	clear() {
		if (this._pool.length > 0 && this._pool[0].destroy) for (let e = 0; e < this._index; e++) this._pool[e].destroy();
		this._pool.length = 0, this._count = 0, this._index = 0;
	}
}, 
// node_modules/pixi.js/lib/utils/pool/PoolGroup.mjs
ar = class {
	constructor() {
		this._poolsByClass = /* @__PURE__ */ new Map();
	}
	prepopulate(e, t) {
		this.getPool(e).prepopulate(t);
	}
	get(e, t) {
		return this.getPool(e).get(t);
	}
	return(e) {
		this.getPool(e.constructor).return(e);
	}
	getPool(e) {
		return this._poolsByClass.has(e) || this._poolsByClass.set(e, new ir(e)), this._poolsByClass.get(e);
	}
	stats() {
		let e = {};
		return this._poolsByClass.forEach((t) => {
			let n = e[t._classType.name] ? t._classType.name + t._classType.ID : t._classType.name;
			e[n] = {
				free: t.totalFree,
				used: t.totalUsed,
				size: t.totalSize
			};
		}), e;
	}
	clear() {
		this._poolsByClass.forEach((e) => e.clear()), this._poolsByClass.clear();
	}
}, or = new ar();
Q.register(or);
// node_modules/pixi.js/lib/scene/container/utils/multiplyHexColors.mjs
function sr(e, t) {
	if (e === 0xffffff || !t) return t;
	if (t === 0xffffff || !e) return e;
	let n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255, a = t >> 16 & 255, o = t >> 8 & 255, s = t & 255, c = n * a / 255 | 0, l = r * o / 255 | 0, u = i * s / 255 | 0;
	return (c << 16) + (l << 8) + u;
}
// node_modules/pixi.js/lib/rendering/renderers/shared/instructions/InstructionSet.mjs
var cr = class {
	constructor() {
		this.uid = E("instructionSet"), this.instructions = [], this.instructionSize = 0, this.renderables = [], this.gcTick = 0;
	}
	reset() {
		this.instructionSize = 0;
	}
	destroy() {
		if (this.renderPipes) for (let e in this.renderPipes) this.renderPipes[e].destroyInstructionSet?.(this);
		this.instructions.length = 0, this.renderables.length = 0, this.renderPipes = null, this.gcTick = 0;
	}
	add(e) {
		this.instructions[this.instructionSize++] = e;
	}
	log() {
		this.instructions.length = this.instructionSize, console.table(this.instructions, ["type", "action"]);
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/utils/ScreenSizeRegistry.mjs
lr = class {
	constructor() {
		this._screenSizes = /* @__PURE__ */ new Map(), this._widths = [], this._heights = [], this._logicalWidths = [], this._logicalHeights = [];
	}
	get size() {
		return this._screenSizes.size;
	}
	set(e, t, n, r = 1) {
		let i = this._screenSizes.get(e);
		return i && i.pixelWidth === t && i.pixelHeight === n && i.resolution === r ? !1 : (this._screenSizes.set(e, {
			pixelWidth: t,
			pixelHeight: n,
			resolution: r
		}), this._update(), !0);
	}
	remove(e) {
		return this._screenSizes.delete(e) ? (this._update(), !0) : !1;
	}
	getFittingWidth(e, t = 1) {
		return this._getFittingAxis(e, t, this._widths, this._logicalWidths);
	}
	getFittingHeight(e, t = 1) {
		return this._getFittingAxis(e, t, this._heights, this._logicalHeights);
	}
	hasWidth(e) {
		return this._widths.includes(e);
	}
	hasHeight(e) {
		return this._heights.includes(e);
	}
	_getFittingAxis(e, t, n, r) {
		let i;
		for (let t = 0; t < n.length; t++) if (n[t] >= e) {
			i = n[t];
			break;
		}
		for (let n = 0; n < r.length; n++) {
			let a = Math.ceil(r[n] * t - 1e-6);
			if (a >= e) return i === void 0 ? a : Math.min(i, a);
		}
		return i;
	}
	_update() {
		let e = [...this._screenSizes.values()];
		this._widths = $(e.map((e) => e.pixelWidth)), this._heights = $(e.map((e) => e.pixelHeight)), this._logicalWidths = $(e.map((e) => e.pixelWidth / e.resolution)), this._logicalHeights = $(e.map((e) => e.pixelHeight / e.resolution));
	}
};
function $(e) {
	return e.filter((t, n) => e.indexOf(t) === n).sort((e, t) => e - t);
}
// node_modules/pixi.js/lib/environment-browser/BrowserAdapter.mjs
var ur = {
	createCanvas: (e, t) => {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	},
	createImage: () => new Image(),
	getCanvasRenderingContext2D: () => CanvasRenderingContext2D,
	getWebGLRenderingContext: () => WebGLRenderingContext,
	getNavigator: () => navigator,
	getBaseUrl: () => document.baseURI ?? window.location.href,
	getFontFaceSet: () => document.fonts,
	fetch: (e, t) => fetch(e, t),
	parseXML: (e) => new DOMParser().parseFromString(e, "text/xml")
}, 
// node_modules/pixi.js/lib/environment/adapter.mjs
dr = ur, ei = {
	get() {
		return dr;
	},
	set(e) {
		dr = e;
	}
};
export { E as A, r as B, A as C, ie as D, re as E, l as F, s as I, c as L, S as M, f as N, ne as O, u as P, o as R, ae as S, D as T, i as V, de as _, sr as a, se as b, ir as c, er as d, it as f, M as g, N as h, cr as i, w as j, ee as k, Q as l, nt as m, ur as n, or as o, P as p, lr as r, ar as s, ei as t, rr as u, ce as v, k as w, oe as x, j as y, n as z };
