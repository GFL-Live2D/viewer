import { N as o, P as e, R as se, f as it, p as i, t as a, z as t } from "./adapter-D7RgPSWs.js";
import { a as s, i as c, r as l } from "./lib-BlBIbca6.js";
import { L as u, i as d, s as f, t as p } from "./Ticker-phgpgLKk.js";
import { t as m } from "./WebGLRenderer-H8oc57ug.js";
import { t as h } from "./WebGPURenderer-Cn9rwYwr.js";
// node_modules/untitled-pixi-live2d-engine/dist/cubism.es.js
var g = Object.defineProperty, _ = Object.defineProperties, ee = Object.getOwnPropertyDescriptors, te = Object.getOwnPropertySymbols, ne = Object.prototype.hasOwnProperty, re = Object.prototype.propertyIsEnumerable, v = Math.pow, ie = (e, t, n) => t in e ? g(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ae = (e, t) => {
	for (var n in t ||= {}) ne.call(t, n) && ie(e, n, t[n]);
	if (te) for (var n of te(t)) re.call(t, n) && ie(e, n, t[n]);
	return e;
}, oe = (e, t) => _(e, ee(t)), y = (e, t, n) => ie(e, typeof t == "symbol" ? t : t + "", n), b = (e, t, n) => new Promise((r, i) => {
	var a = (e) => {
		try {
			s(n.next(e));
		} catch (e) {
			i(e);
		}
	}, o = (e) => {
		try {
			s(n.throw(e));
		} catch (e) {
			i(e);
		}
	}, s = (e) => e.done ? r(e.value) : Promise.resolve(e.value).then(a, o);
	s((n = n.apply(e, t)).next());
}), n = class e {
	constructor(e = 0) {
		e < 1 ? (this._ptr = [], this._capacity = 0) : (this._ptr = Array(e), this._capacity = e), this._size = 0;
	}
	at(e) {
		return this._ptr[e];
	}
	set(e, t) {
		this._ptr[e] = t;
	}
	get(e = 0) {
		let t = [];
		for (let n = e; n < this._size; n++) t.push(this._ptr[n]);
		return t;
	}
	pushBack(t) {
		this._size >= this._capacity && this.prepareCapacity(this._capacity == 0 ? e.DefaultSize : this._capacity * 2), this._ptr[this._size++] = t;
	}
	clear() {
		this._ptr.length = 0, this._size = 0;
	}
	getSize() {
		return this._size;
	}
	assign(e, t) {
		this._size < e && this.prepareCapacity(e);
		for (let n = 0; n < e; n++) this._ptr[n] = t;
		this._size = e;
	}
	resize(e, t = null) {
		this.updateSize(e, t, !0);
	}
	updateSize(e, t = null, n = !0) {
		if (this._size < e) {
			if (this.prepareCapacity(e), n) for (let n = this._size; n < e; n++) typeof t == "function" ? this._ptr[n] = JSON.parse(JSON.stringify(new t())) : this._ptr[n] = t;
			else for (let n = this._size; n < e; n++) this._ptr[n] = t;
		} else {
			let t = this._size - e;
			this._ptr.splice(this._size - t, t);
		}
		this._size = e;
	}
	insert(e, t, n) {
		let r = e._index, i = t._index, a = n._index, o = a - i;
		this.prepareCapacity(this._size + o);
		let s = this._size - r;
		if (s > 0) for (let e = 0; e < s; e++) this._ptr.splice(r + e, 0, null);
		for (let e = i; e < a; e++, r++) this._ptr[r] = t._vector._ptr[e];
		this._size += o;
	}
	remove(e) {
		return e < 0 || this._size <= e ? !1 : (this._ptr.splice(e, 1), --this._size, !0);
	}
	erase(e) {
		let t = e._index;
		return t < 0 || this._size <= t ? e : (this._ptr.splice(t, 1), --this._size, new ce(this, t));
	}
	prepareCapacity(e) {
		e > this._capacity && (this._capacity == 0 ? this._ptr = Array(e) : this._ptr.length = e, this._capacity = e);
	}
	begin() {
		return this._size == 0 ? this.end() : new ce(this, 0);
	}
	end() {
		return new ce(this, this._size);
	}
	getOffset(t) {
		let n = new e();
		return n._ptr = this.get(t), n._size = this.get(t).length, n._capacity = this.get(t).length, n;
	}
};
n.DefaultSize = 10;
var x = n, ce = class e {
	constructor(e, t) {
		this._vector = e ?? null, this._index = t ?? 0;
	}
	set(e) {
		return this._index = e._index, this._vector = e._vector, this;
	}
	preIncrement() {
		return ++this._index, this;
	}
	preDecrement() {
		return --this._index, this;
	}
	increment() {
		return new e(this._vector, this._index++);
	}
	decrement() {
		return new e(this._vector, this._index--);
	}
	ptr() {
		return this._vector._ptr[this._index];
	}
	substitution(e) {
		return this._index = e._index, this._vector = e._vector, this;
	}
	notEqual(e) {
		return this._index != e._index || this._vector != e._vector;
	}
}, le;
{
	let e = le ||= {};
	e.csmVector = x, e.iterator = ce;
}
var S = class {
	append(e, t) {
		return this.s += t === void 0 ? e : e.substr(0, t), this;
	}
	expansion(e, t) {
		for (let n = 0; n < e; n++) this.append(t);
		return this;
	}
	getBytes() {
		return encodeURIComponent(this.s).replace(/%../g, "x").length;
	}
	getLength() {
		return this.s.length;
	}
	isLess(e) {
		return this.s < e.s;
	}
	isGreat(e) {
		return this.s > e.s;
	}
	isEqual(e) {
		return this.s == e;
	}
	isEmpty() {
		return this.s.length == 0;
	}
	constructor(e) {
		this.s = e;
	}
}, ue;
{
	let e = ue ||= {};
	e.csmString = S;
}
var de = class e {
	static createIdInternal(t) {
		return new e(t);
	}
	getString() {
		return this._id;
	}
	isEqual(t) {
		return typeof t == "string" ? this._id.isEqual(t) : t instanceof S ? this._id.isEqual(t.s) : t instanceof e && this._id.isEqual(t._id.s);
	}
	isNotEqual(t) {
		return typeof t == "string" ? !this._id.isEqual(t) : t instanceof S ? !this._id.isEqual(t.s) : t instanceof e && !this._id.isEqual(t._id.s);
	}
	constructor(e) {
		this._id = typeof e == "string" ? new S(e) : e;
	}
}, fe;
{
	let e = fe ||= {};
	e.CubismId = de;
}
var pe = class {
	constructor() {
		this._ids = new x();
	}
	release() {
		for (let e = 0; e < this._ids.getSize(); ++e) this._ids.set(e, void 0);
		this._ids = null;
	}
	registerIds(e) {
		for (let t = 0; t < e.length; t++) this.registerId(e[t]);
	}
	registerId(e) {
		let t = null;
		if (typeof e == "string") {
			if ((t = this.findId(e)) != null) return t;
			t = de.createIdInternal(e), this._ids.pushBack(t);
		} else return this.registerId(e.s);
		return t;
	}
	getId(e) {
		return this.registerId(e);
	}
	isExist(e) {
		return typeof e == "string" ? this.findId(e) != null : this.isExist(e.s);
	}
	findId(e) {
		for (let t = 0; t < this._ids.getSize(); ++t) if (this._ids.at(t).getString().isEqual(e)) return this._ids.at(t);
		return null;
	}
}, me;
{
	let e = me ||= {};
	e.CubismIdManager = pe;
}
var he = class e {
	constructor() {
		this._tr = /* @__PURE__ */ new Float32Array(16), this.loadIdentity();
	}
	static multiply(e, t, n) {
		let r = new Float32Array([
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		]);
		for (let n = 0; n < 4; ++n) for (let i = 0; i < 4; ++i) for (let a = 0; a < 4; ++a) r[i + n * 4] += e[a + n * 4] * t[i + a * 4];
		for (let e = 0; e < 16; ++e) n[e] = r[e];
	}
	loadIdentity() {
		let e = new Float32Array([
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		]);
		this.setMatrix(e);
	}
	setMatrix(e) {
		for (let t = 0; t < 16; ++t) this._tr[t] = e[t];
	}
	getArray() {
		return this._tr;
	}
	getScaleX() {
		return this._tr[0];
	}
	getScaleY() {
		return this._tr[5];
	}
	getTranslateX() {
		return this._tr[12];
	}
	getTranslateY() {
		return this._tr[13];
	}
	transformX(e) {
		return this._tr[0] * e + this._tr[12];
	}
	transformY(e) {
		return this._tr[5] * e + this._tr[13];
	}
	invertTransformX(e) {
		return (e - this._tr[12]) / this._tr[0];
	}
	invertTransformY(e) {
		return (e - this._tr[13]) / this._tr[5];
	}
	translateRelative(t, n) {
		let r = new Float32Array([
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			t,
			n,
			0,
			1
		]);
		e.multiply(r, this._tr, this._tr);
	}
	translate(e, t) {
		this._tr[12] = e, this._tr[13] = t;
	}
	translateX(e) {
		this._tr[12] = e;
	}
	translateY(e) {
		this._tr[13] = e;
	}
	scaleRelative(t, n) {
		let r = new Float32Array([
			t,
			0,
			0,
			0,
			0,
			n,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		]);
		e.multiply(r, this._tr, this._tr);
	}
	scale(e, t) {
		this._tr[0] = e, this._tr[5] = t;
	}
	multiplyByMatrix(t) {
		e.multiply(t.getArray(), this._tr, this._tr);
	}
	clone() {
		let t = new e();
		for (let e = 0; e < this._tr.length; e++) t._tr[e] = this._tr[e];
		return t;
	}
}, ge;
{
	let e = ge ||= {};
	e.CubismMatrix44 = he;
}
var _e = class {
	constructor(e, t, n, r) {
		this.x = e, this.y = t, this.width = n, this.height = r;
	}
	getCenterX() {
		return this.x + .5 * this.width;
	}
	getCenterY() {
		return this.y + .5 * this.height;
	}
	getRight() {
		return this.x + this.width;
	}
	getBottom() {
		return this.y + this.height;
	}
	setRect(e) {
		this.x = e.x, this.y = e.y, this.width = e.width, this.height = e.height;
	}
	expand(e, t) {
		this.x -= e, this.y -= t, this.width += e * 2, this.height += t * 2;
	}
}, et;
{
	let e = et ||= {};
	e.csmRect = _e;
}
var tt = class {
	static create() {
		return null;
	}
	static delete(e) {}
	initialize(e) {
		this._model = e;
	}
	drawModel() {
		this.getModel() != null && (this.saveProfile(), this.doDrawModel(), this.restoreProfile());
	}
	setMvpMatrix(e) {
		this._mvpMatrix4x4.setMatrix(e.getArray());
	}
	getMvpMatrix() {
		return this._mvpMatrix4x4;
	}
	setModelColor(e, t, n, r) {
		e < 0 ? e = 0 : e > 1 && (e = 1), t < 0 ? t = 0 : t > 1 && (t = 1), n < 0 ? n = 0 : n > 1 && (n = 1), r < 0 ? r = 0 : r > 1 && (r = 1), this._modelColor.r = e, this._modelColor.g = t, this._modelColor.b = n, this._modelColor.a = r;
	}
	getModelColor() {
		return JSON.parse(JSON.stringify(this._modelColor));
	}
	getModelColorWithOpacity(e) {
		let t = this.getModelColor();
		return t.a *= e, this.isPremultipliedAlpha() && (t.r *= t.a, t.g *= t.a, t.b *= t.a), t;
	}
	setIsPremultipliedAlpha(e) {
		this._isPremultipliedAlpha = e;
	}
	isPremultipliedAlpha() {
		return this._isPremultipliedAlpha;
	}
	setIsCulling(e) {
		this._isCulling = e;
	}
	isCulling() {
		return this._isCulling;
	}
	setAnisotropy(e) {
		this._anisotropy = e;
	}
	getAnisotropy() {
		return this._anisotropy;
	}
	getModel() {
		return this._model;
	}
	useHighPrecisionMask(e) {
		this._useHighPrecisionMask = e;
	}
	isUsingHighPrecisionMask() {
		return this._useHighPrecisionMask;
	}
	constructor() {
		this._isCulling = !1, this._isPremultipliedAlpha = !1, this._anisotropy = 0, this._model = null, this._modelColor = new w(), this._useHighPrecisionMask = !1, this._mvpMatrix4x4 = new he(), this._mvpMatrix4x4.loadIdentity();
	}
}, C = /* @__PURE__ */ ((e) => (e[e.CubismBlendMode_Normal = 0] = "CubismBlendMode_Normal", e[e.CubismBlendMode_Additive = 1] = "CubismBlendMode_Additive", e[e.CubismBlendMode_Multiplicative = 2] = "CubismBlendMode_Multiplicative", e))(C || {}), w = class {
	constructor(e = 1, t = 1, n = 1, r = 1) {
		this.r = e, this.g = t, this.b = n, this.a = r;
	}
}, nt = class {
	constructor(e, t) {
		this._clippingIdList = e, this._clippingIdCount = t, this._allClippedDrawRect = new _e(), this._layoutBounds = new _e(), this._clippedDrawableIndexList = [], this._matrixForMask = new he(), this._matrixForDraw = new he(), this._bufferIndex = 0;
	}
	release() {
		this._layoutBounds != null && (this._layoutBounds = null), this._allClippedDrawRect != null && (this._allClippedDrawRect = null), this._clippedDrawableIndexList != null && (this._clippedDrawableIndexList = null);
	}
	addClippedDrawable(e) {
		this._clippedDrawableIndexList.push(e);
	}
}, rt;
{
	let e = rt ||= {};
	e.CubismBlendMode = C, e.CubismRenderer = tt, e.CubismTextureColor = w;
}
var r = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
	__proto__: null,
	CSM_LOG_LEVEL: 0,
	CSM_LOG_LEVEL_DEBUG: 1,
	CSM_LOG_LEVEL_ERROR: 4,
	CSM_LOG_LEVEL_INFO: 2,
	CSM_LOG_LEVEL_OFF: 5,
	CSM_LOG_LEVEL_VERBOSE: 0,
	CSM_LOG_LEVEL_WARNING: 3
}, Symbol.toStringTag, { value: "Module" })), at = (e, t, n) => {
	lt.print(e, "[CSM]" + t, n);
}, ot = (e, t, n) => {
	at(e, t + "\n", n);
}, T = (e) => {
	console.assert(e);
}, st = (e, ...t) => {
	ot(mn.LogLevel_Debug, "[D]" + e, t);
}, ct = (e, ...t) => {
	ot(mn.LogLevel_Info, "[I]" + e, t);
}, E = (e, ...t) => {
	ot(mn.LogLevel_Warning, "[W]" + e, t);
}, D = (e, ...t) => {
	ot(mn.LogLevel_Error, "[E]" + e, t);
}, lt = class {
	static print(e, t, n) {
		if (e < N.getLoggingLevel()) return;
		let r = N.coreLogFunction;
		r && r(t.replace(/\{(\d+)\}/g, (e, t) => n[t]));
	}
	static dumpBytes(e, t, n) {
		for (let r = 0; r < n; r++) r % 16 == 0 && r > 0 ? this.print(e, "\n") : r % 8 == 0 && r > 0 && this.print(e, "  "), this.print(e, "{0} ", [t[r] & 255]);
		this.print(e, "\n");
	}
	constructor() {}
}, ut;
{
	let e = ut ||= {};
	e.CubismDebug = lt;
}
var dt = class {
	constructor(e, t) {
		this.first = e ?? null, this.second = t ?? null;
	}
}, ft = class e {
	constructor(e) {
		e == null || e < 1 ? (this._keyValues = [], this._dummyValue = null, this._size = 0) : (this._keyValues = Array(e), this._size = e);
	}
	release() {
		this.clear();
	}
	appendKey(e) {
		let t = -1;
		for (let n = 0; n < this._size; n++) if (this._keyValues[n].first == e) {
			t = n;
			break;
		}
		t == -1 ? (this.prepareCapacity(this._size + 1, !1), this._keyValues[this._size] = new dt(e), this._size += 1) : E("The key `{0}` is already append.", e);
	}
	getValue(e) {
		let t = -1;
		for (let n = 0; n < this._size; n++) if (this._keyValues[n].first == e) {
			t = n;
			break;
		}
		return t >= 0 ? this._keyValues[t].second : (this.appendKey(e), this._keyValues[this._size - 1].second);
	}
	setValue(e, t) {
		let n = -1;
		for (let t = 0; t < this._size; t++) if (this._keyValues[t].first == e) {
			n = t;
			break;
		}
		n >= 0 ? this._keyValues[n].second = t : (this.appendKey(e), this._keyValues[this._size - 1].second = t);
	}
	isExist(e) {
		for (let t = 0; t < this._size; t++) if (this._keyValues[t].first == e) return !0;
		return !1;
	}
	clear() {
		this._keyValues = void 0, this._keyValues = null, this._keyValues = [], this._size = 0;
	}
	getSize() {
		return this._size;
	}
	prepareCapacity(t, n) {
		t > this._keyValues.length && (this._keyValues.length == 0 ? !n && t < e.DefaultSize && (t = e.DefaultSize) : !n && t < this._keyValues.length * 2 && (t = this._keyValues.length * 2), this._keyValues.length = t);
	}
	begin() {
		return new pt(this, 0);
	}
	end() {
		return new pt(this, this._size);
	}
	erase(e) {
		let t = e._index;
		return t < 0 || this._size <= t ? e : (this._keyValues.splice(t, 1), --this._size, new pt(this, t));
	}
	dumpAsInt() {
		for (let e = 0; e < this._size; e++) st("{0} ,", this._keyValues[e]), st("\n");
	}
};
ft.DefaultSize = 10;
var O = ft, pt = class e {
	constructor(e, t) {
		this._map = e ?? new O(), this._index = t ?? 0;
	}
	set(e) {
		return this._index = e._index, this._map = e._map, this;
	}
	preIncrement() {
		return ++this._index, this;
	}
	preDecrement() {
		return --this._index, this;
	}
	increment() {
		return new e(this._map, this._index++);
	}
	decrement() {
		let t = new e(this._map, this._index);
		return this._map = t._map, this._index = t._index, this;
	}
	ptr() {
		return this._map._keyValues[this._index];
	}
	notEqual(e) {
		return this._index != e._index || this._map != e._map;
	}
}, mt;
{
	let e = mt ||= {};
	e.csmMap = O, e.csmPair = dt, e.iterator = pt;
}
var ht = class e {
	static parseJsonObject(t, n) {
		return Object.keys(t).forEach((r) => {
			if (typeof t[r] == "boolean") {
				let e = !!t[r];
				n.put(r, new j(e));
			} else if (typeof t[r] == "string") {
				let e = String(t[r]);
				n.put(r, new tn(e));
			} else if (typeof t[r] == "number") {
				let e = Number(t[r]);
				n.put(r, new en(e));
			} else t[r] instanceof Array ? n.put(r, e.parseJsonArray(t[r])) : t[r] instanceof Object ? n.put(r, e.parseJsonObject(t[r], new on())) : t[r] == null ? n.put(r, new rn()) : n.put(r, t[r]);
		}), n;
	}
	static parseJsonArray(e) {
		let t = new an();
		return Object.keys(e).forEach((n) => {
			if (typeof Number(n) == "number") {
				if (typeof e[n] == "boolean") {
					let r = !!e[n];
					t.add(new j(r));
				} else if (typeof e[n] == "string") {
					let r = String(e[n]);
					t.add(new tn(r));
				} else if (typeof e[n] == "number") {
					let r = Number(e[n]);
					t.add(new en(r));
				} else e[n] instanceof Array ? t.add(this.parseJsonArray(e[n])) : e[n] instanceof Object ? t.add(this.parseJsonObject(e[n], new on())) : e[n] == null ? t.add(new rn()) : t.add(e[n]);
			} else if (e[n] instanceof Array) t.add(this.parseJsonArray(e[n]));
			else if (e[n] instanceof Object) t.add(this.parseJsonObject(e[n], new on()));
			else if (e[n] == null) t.add(new rn());
			else {
				let r = Array(e[n]);
				for (let e = 0; e < r.length; e++) t.add(r[e]);
			}
		}), t;
	}
}, gt = "Error: type mismatch", _t = "Error: index out of bounds", k = class e {
	constructor() {}
	getRawString(e, t) {
		return this.getString(e, t);
	}
	toInt(e = 0) {
		return e;
	}
	toFloat(e = 0) {
		return e;
	}
	toBoolean(e = !1) {
		return e;
	}
	getSize() {
		return 0;
	}
	getArray(e = null) {
		return e;
	}
	getVector(e = new x()) {
		return e;
	}
	getMap(e) {
		return e;
	}
	getValueByIndex(t) {
		return e.errorValue.setErrorNotForClientCall(gt);
	}
	getValueByString(t) {
		return e.nullValue.setErrorNotForClientCall(gt);
	}
	getKeys() {
		return e.dummyKeys;
	}
	isError() {
		return !1;
	}
	isNull() {
		return !1;
	}
	isBool() {
		return !1;
	}
	isFloat() {
		return !1;
	}
	isString() {
		return !1;
	}
	isArray() {
		return !1;
	}
	isMap() {
		return !1;
	}
	equals(e) {
		return !1;
	}
	isStatic() {
		return !1;
	}
	setErrorNotForClientCall(e) {
		return nn.errorValue;
	}
	static staticInitializeNotForClientCall() {
		j.trueValue = new j(!0), j.falseValue = new j(!1), e.errorValue = new nn("ERROR", !0), e.nullValue = new rn(), e.dummyKeys = new x();
	}
	static staticReleaseNotForClientCall() {
		j.trueValue = null, j.falseValue = null, e.errorValue = null, e.nullValue = null, e.dummyKeys = null;
	}
}, A = class e {
	constructor(e, t) {
		this._parseCallback = ht.parseJsonObject, this._error = null, this._lineCount = 0, this._root = null, e != null && this.parseBytes(e, t, this._parseCallback);
	}
	static create(t, n) {
		let r = new e();
		return r.parseBytes(t, n, r._parseCallback) ? r : (e.delete(r), null);
	}
	static delete(e) {}
	getRoot() {
		return this._root;
	}
	static arrayBufferToString(e) {
		let t = new Uint8Array(e), n = "";
		for (let e = 0, r = t.length; e < r; ++e) n += "%" + this.pad(t[e].toString(16));
		return n = decodeURIComponent(n);
	}
	static pad(e) {
		return e.length < 2 ? "0" + e : e;
	}
	parseBytes(t, n, r) {
		let i = [,], a = e.arrayBufferToString(t);
		if (this._root = r == null ? this.parseValue(a, n, 0, i) : r(JSON.parse(a), new on()), this._error) {
			let e = "\0";
			return e = "Json parse error : @line " + (this._lineCount + 1) + "\n", this._root = new tn(e), ct("{0}", this._root.getRawString()), !1;
		}
		return this._root != null || (this._root = new nn(new S(this._error), !1), !1);
	}
	getParseError() {
		return this._error;
	}
	checkEndOfFile() {
		return this._root.getArray()[1].equals("EOF");
	}
	parseValue(e, t, n, r) {
		if (this._error) return null;
		let i = null, a = n, o;
		for (; a < t; a++) switch (e[a]) {
			case "-":
			case ".":
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9": {
				let t = [,];
				return o = cn(e.slice(a), t), r[0] = e.indexOf(t[0]), new en(o);
			}
			case "\"": return new tn(this.parseString(e, t, a + 1, r));
			case "[": return i = this.parseArray(e, t, a + 1, r);
			case "{": return i = this.parseObject(e, t, a + 1, r);
			case "n": return a + 3 < t ? (i = new rn(), r[0] = a + 4) : this._error = "parse null", i;
			case "t": return a + 3 < t ? (i = j.trueValue, r[0] = a + 4) : this._error = "parse true", i;
			case "f": return a + 4 < t ? (i = j.falseValue, r[0] = a + 5) : this._error = "illegal ',' position", i;
			case ",": return this._error = "illegal ',' position", null;
			case "]": return r[0] = a, null;
			case "\n": this._lineCount++;
		}
		return this._error = "illegal end of value", null;
	}
	parseString(e, t, n, r) {
		if (this._error) return null;
		if (!e) return this._error = "string is null", null;
		let i = n, a = new S(""), o = n;
		for (; i < t; i++) switch (e[i]) {
			case "\"": return r[0] = i + 1, a.append(e.slice(o), i - o), a.s;
			case "//": if (++i - 1 > o && a.append(e.slice(o), i - o), o = i + 1, i < t) switch (e[i]) {
				case "\\":
					a.expansion(1, "\\");
					break;
				case "\"":
					a.expansion(1, "\"");
					break;
				case "/":
					a.expansion(1, "/");
					break;
				case "b":
					a.expansion(1, "\b");
					break;
				case "f":
					a.expansion(1, "\f");
					break;
				case "n":
					a.expansion(1, "\n");
					break;
				case "r":
					a.expansion(1, "\r");
					break;
				case "t":
					a.expansion(1, "	");
					break;
				case "u": this._error = "parse string/unicord escape not supported";
			}
			else this._error = "parse string/escape error";
		}
		return this._error = "parse string/illegal end", null;
	}
	parseObject(e, t, n, r) {
		if (this._error) return null;
		if (!e) return this._error = "buffer is null", null;
		let i = new on(), a = "", o = n, s = [,], c = !1;
		for (; o < t; o++) {
			e: for (; o < t; o++) switch (e[o]) {
				case "\"":
					if (a = this.parseString(e, t, o + 1, s), this._error) return null;
					o = s[0], c = !0;
					break e;
				case "}": return r[0] = o + 1, i;
				case ":":
					this._error = "illegal ':' position";
					break;
				case "\n": this._lineCount++;
			}
			if (!c) return this._error = "key not found", null;
			c = !1;
			e: for (; o < t; o++) switch (e[o]) {
				case ":":
					c = !0, o++;
					break e;
				case "}":
					this._error = "illegal '}' position";
					break;
				case "\n": this._lineCount++;
			}
			if (!c) return this._error = "':' not found", null;
			let n = this.parseValue(e, t, o, s);
			if (this._error) return null;
			o = s[0], i.put(a, n);
			e: for (; o < t; o++) switch (e[o]) {
				case ",": break e;
				case "}": return r[0] = o + 1, i;
				case "\n": this._lineCount++;
			}
		}
		return this._error = "illegal end of perseObject", null;
	}
	parseArray(e, t, n, r) {
		if (this._error) return null;
		if (!e) return this._error = "buffer is null", null;
		let i = new an(), a = n, o = [,];
		for (; a < t; a++) {
			let n = this.parseValue(e, t, a, o);
			if (this._error) return null;
			a = o[0], n && i.add(n);
			e: for (; a < t; a++) switch (e[a]) {
				case ",": break e;
				case "]": return r[0] = a + 1, i;
				case "\n": ++this._lineCount;
			}
		}
		return i = void 0, this._error = "illegal end of parseObject", null;
	}
}, en = class extends k {
	constructor(e) {
		super(), this._value = e;
	}
	isFloat() {
		return !0;
	}
	getString(e, t) {
		return this._value = NaN, this._stringBuffer = "\0", this._stringBuffer;
	}
	toInt(e = 0) {
		return parseInt(this._value.toString());
	}
	toFloat(e = 0) {
		return this._value;
	}
	equals(e) {
		return typeof e == "number" && !Math.round(e) && e == this._value;
	}
}, j = class extends k {
	isBool() {
		return !0;
	}
	toBoolean(e = !1) {
		return this._boolValue;
	}
	getString(e, t) {
		return this._stringBuffer = this._boolValue ? "true" : "false", this._stringBuffer;
	}
	equals(e) {
		return typeof e == "boolean" && e == this._boolValue;
	}
	isStatic() {
		return !0;
	}
	constructor(e) {
		super(), this._boolValue = e;
	}
}, tn = class extends k {
	constructor(e) {
		super(), typeof e == "string" && (this._stringBuffer = e), e instanceof S && (this._stringBuffer = e.s);
	}
	isString() {
		return !0;
	}
	getString(e, t) {
		return this._stringBuffer;
	}
	equals(e) {
		return typeof e == "string" ? this._stringBuffer == e : e instanceof S && this._stringBuffer == e.s;
	}
}, nn = class extends tn {
	isStatic() {
		return this._isStatic;
	}
	setErrorNotForClientCall(e) {
		return this._stringBuffer = e, this;
	}
	constructor(e, t) {
		super(e), this._isStatic = t;
	}
	isError() {
		return !0;
	}
}, rn = class extends k {
	isNull() {
		return !0;
	}
	getString(e, t) {
		return this._stringBuffer;
	}
	isStatic() {
		return !0;
	}
	setErrorNotForClientCall(e) {
		return this._stringBuffer = e, nn.nullValue;
	}
	constructor() {
		super(), this._stringBuffer = "NullValue";
	}
}, an = class extends k {
	constructor() {
		super(), this._array = new x();
	}
	release() {
		for (let e = this._array.begin(); e.notEqual(this._array.end()); e.preIncrement()) {
			let t = e.ptr();
			t && !t.isStatic() && (t = void 0, t = null);
		}
	}
	isArray() {
		return !0;
	}
	getValueByIndex(e) {
		return e < 0 || this._array.getSize() <= e ? k.errorValue.setErrorNotForClientCall(_t) : this._array.at(e) ?? k.nullValue;
	}
	getValueByString(e) {
		return k.errorValue.setErrorNotForClientCall(gt);
	}
	getString(e, t) {
		let n = t + "[\n";
		for (let e = this._array.begin(); e.notEqual(this._array.end()); e.increment()) {
			let n = e.ptr();
			this._stringBuffer += t + "" + n.getString(t + " ") + "\n";
		}
		return this._stringBuffer = n + t + "]\n", this._stringBuffer;
	}
	add(e) {
		this._array.pushBack(e);
	}
	getVector(e = null) {
		return this._array;
	}
	getSize() {
		return this._array.getSize();
	}
}, on = class extends k {
	constructor() {
		super(), this._map = new O();
	}
	release() {
		let e = this._map.begin();
		for (; e.notEqual(this._map.end());) {
			let t = e.ptr().second;
			t && !t.isStatic() && (t = void 0, t = null), e.preIncrement();
		}
	}
	isMap() {
		return !0;
	}
	getValueByString(e) {
		if (e instanceof S) return this._map.getValue(e.s) ?? k.nullValue;
		for (let t = this._map.begin(); t.notEqual(this._map.end()); t.preIncrement()) if (t.ptr().first == e) return t.ptr().second == null ? k.nullValue : t.ptr().second;
		return k.nullValue;
	}
	getValueByIndex(e) {
		return k.errorValue.setErrorNotForClientCall(gt);
	}
	getString(e, t) {
		this._stringBuffer = t + "{\n";
		let n = this._map.begin();
		for (; n.notEqual(this._map.end());) {
			let e = n.ptr().first, r = n.ptr().second;
			this._stringBuffer += t + " " + e + " : " + r.getString(t + "   ") + " \n", n.preIncrement();
		}
		return this._stringBuffer += t + "}\n", this._stringBuffer;
	}
	getMap(e) {
		return this._map;
	}
	put(e, t) {
		this._map.setValue(e, t);
	}
	getKeys() {
		if (!this._keys) {
			this._keys = new x();
			let e = this._map.begin();
			for (; e.notEqual(this._map.end());) {
				let t = e.ptr().first;
				this._keys.pushBack(t), e.preIncrement();
			}
		}
		return this._keys;
	}
	getSize() {
		return this._keys.getSize();
	}
}, sn;
{
	let e = sn ||= {};
	e.CubismJson = A, e.JsonArray = an, e.JsonBoolean = j, e.JsonError = nn, e.JsonFloat = en, e.JsonMap = on, e.JsonNullvalue = rn, e.JsonString = tn, e.Value = k;
}
function cn(e, t) {
	let n = 0;
	for (let t = 1;; t++) {
		let r = e.slice(t - 1, t);
		if (r == "e" || r == "-" || r == "E") continue;
		let i = e.substring(0, t), a = Number(i);
		if (isNaN(a)) break;
		n = t;
	}
	let r = parseFloat(e);
	return isNaN(r) && (r = NaN), t[0] = e.slice(n), r;
}
var M = !1, ln = !1, un = null, dn = null, fn = Object.freeze({
	vertexOffset: 0,
	vertexStep: 2
});
function pn(e) {
	e &&= void 0;
}
var N = class {
	static startUp(e = null) {
		if (M) return ct("CubismFramework.startUp() is already done."), M;
		if ((un = e) != null && Live2DCubismCore.Logging.csmSetLogFunction(un.logFunction), M = !0) {
			let e = Live2DCubismCore.Version.csmGetVersion(), t = (e & 0xff000000) >> 24, n = (e & 0xff0000) >> 16, r = e & 65535;
			ct("Live2D Cubism Core version: {0}.{1}.{2} ({3})", ("00" + t).slice(-2), ("00" + n).slice(-2), ("0000" + r).slice(-4), e);
		}
		return ct("CubismFramework.startUp() is complete."), M;
	}
	static cleanUp() {
		ln = M = !1, dn = un = null;
	}
	static initialize(e = 0) {
		T(M), M ? ln ? E("CubismFramework.initialize() skipped, already initialized.") : (k.staticInitializeNotForClientCall(), dn = new pe(), Live2DCubismCore.Memory.initializeAmountOfMemory(e), ln = !0, ct("CubismFramework.initialize() is complete.")) : E("CubismFramework is not started.");
	}
	static dispose() {
		T(M), M ? ln ? (k.staticReleaseNotForClientCall(), dn.release(), dn = null, tt.staticRelease(), ln = !1, ct("CubismFramework.dispose() is complete.")) : E("CubismFramework.dispose() skipped, not initialized.") : E("CubismFramework is not started.");
	}
	static isStarted() {
		return M;
	}
	static isInitialized() {
		return ln;
	}
	static coreLogFunction(e) {
		Live2DCubismCore.Logging.csmGetLogFunction() && Live2DCubismCore.Logging.csmGetLogFunction()(e);
	}
	static getLoggingLevel() {
		return un == null ? 5 : un.loggingLevel;
	}
	static getIdManager() {
		return dn;
	}
	constructor() {}
}, mn = /* @__PURE__ */ ((e) => (e[e.LogLevel_Verbose = 0] = "LogLevel_Verbose", e[e.LogLevel_Debug = 1] = "LogLevel_Debug", e[e.LogLevel_Info = 2] = "LogLevel_Info", e[e.LogLevel_Warning = 3] = "LogLevel_Warning", e[e.LogLevel_Error = 4] = "LogLevel_Error", e[e.LogLevel_Off = 5] = "LogLevel_Off", e))(mn || {}), hn;
{
	let e = hn ||= {};
	e.Constant = fn, e.csmDelete = pn, e.CubismFramework = N;
}
var P = {
	LOG_LEVEL_VERBOSE: 0,
	LOG_LEVEL_WARNING: 1,
	LOG_LEVEL_ERROR: 2,
	LOG_LEVEL_NONE: 999,
	logLevel: 1,
	sound: !0,
	fftSize: 512,
	motionSync: !0,
	motionFadingDuration: 500,
	idleMotionFadingDuration: 2e3,
	expressionFadingDuration: 500,
	preserveExpressionOnMotion: !0,
	cubism: r
}, F = {
	log(e, ...t) {
		P.logLevel <= P.LOG_LEVEL_VERBOSE && console.log(`[${e}]`, ...t);
	},
	warn(e, ...t) {
		P.logLevel <= P.LOG_LEVEL_WARNING && console.warn(`[${e}]`, ...t);
	},
	error(e, ...t) {
		P.logLevel <= P.LOG_LEVEL_ERROR && console.error(`[${e}]`, ...t);
	}
};
function gn(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
function _n(e, t, n, r, i) {
	let a = t[r];
	a !== null && typeof a === e && (n[i] = a);
}
function er(e, t, n, r, i) {
	let a = t[r];
	Array.isArray(a) && (n[i] = a.filter((t) => t !== null && typeof t === e));
}
function tr(e) {
	let t = e.lastIndexOf("/");
	return t != -1 && (e = e.slice(0, t)), (t = e.lastIndexOf("/")) !== -1 && (e = e.slice(t + 1)), e;
}
var nr = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
function rr(e, t) {
	if (!t) return e;
	if (nr.test(t)) return t;
	if (t.startsWith("/")) return nr.test(e) ? new URL(t, e).toString() : t;
	if (nr.test(e)) return new URL(t, e).toString();
	let n = "http://example.com", r = e.startsWith("/") ? n + e : `${n}/${e}`, i = new URL(t, r), a = i.pathname + i.search + i.hash;
	return !e.startsWith("/") && a.startsWith("/") && (a = a.slice(1)), a;
}
var ir = class extends se {
	constructor(e, t) {
		super(), y(this, "expressionDataType", "json"), y(this, "tag"), y(this, "settings"), y(this, "expressions", []), y(this, "defaultExpression"), y(this, "currentExpression"), y(this, "reserveExpressionIndex", -1), y(this, "destroyed", !1), this.settings = e, this.tag = `ExpressionManager(${e.name})`;
	}
	init() {
		this.defaultExpression = this.createDefaultExpression(), this.currentExpression = this.defaultExpression, this.stopAllExpressions();
	}
	createDefaultExpression() {
		return this.createExpression({}, void 0);
	}
	loadExpression(e) {
		return b(this, null, function* () {
			if (!this.definitions[e]) {
				F.warn(this.tag, `Undefined expression at [${e}]`);
				return;
			}
			if (this.expressions[e] === null) {
				F.warn(this.tag, `Cannot set expression at [${e}] because it's already failed in loading.`);
				return;
			}
			if (this.expressions[e]) return this.expressions[e];
			let t = yield this._loadExpression(e);
			return this.expressions[e] = t, t;
		});
	}
	_loadExpression(e) {
		throw Error("Not implemented.");
	}
	setRandomExpression() {
		return b(this, null, function* () {
			if (this.definitions.length) {
				let e = [];
				for (let t = 0; t < this.definitions.length; t++) this.expressions[t] !== null && this.expressions[t] !== this.currentExpression && t !== this.reserveExpressionIndex && e.push(t);
				if (e.length) {
					let t = Math.floor(Math.random() * e.length);
					return this.setExpression(t);
				}
			}
			return !1;
		});
	}
	resetExpression() {
		this._setExpression(this.defaultExpression);
	}
	restoreExpression() {
		this._setExpression(this.currentExpression);
	}
	setExpression(e) {
		return b(this, null, function* () {
			if (typeof e != "number" && (e = this.getExpressionIndex(e)), !(e > -1 && e < this.definitions.length) || e === this.expressions.indexOf(this.currentExpression)) return !1;
			this.reserveExpressionIndex = e;
			let t = yield this.loadExpression(e);
			return !t || this.reserveExpressionIndex !== e ? !1 : (this.reserveExpressionIndex = -1, this.currentExpression = t, this._setExpression(t), !0);
		});
	}
	update(e, t) {
		return !this.isFinished() && this.updateParameters(e, t);
	}
	destroy() {
		this.destroyed = !0, this.emit("destroy");
		let e = this;
		e.definitions = void 0, e.expressions = void 0;
	}
}, ar = .01, or = 40 / 7.5, sr = 1 / 150, cr = class {
	constructor() {
		y(this, "targetX", 0), y(this, "targetY", 0), y(this, "x", 0), y(this, "y", 0), y(this, "vx", 0), y(this, "vy", 0);
	}
	focus(e, t, n = !1) {
		this.targetX = gn(e, -1, 1), this.targetY = gn(t, -1, 1), n && (this.x = this.targetX, this.y = this.targetY);
	}
	update(e) {
		let t = this.targetX - this.x, n = this.targetY - this.y;
		if (Math.abs(t) < ar && Math.abs(n) < ar) return;
		let r = Math.sqrt(v(t, 2) + v(n, 2)), i = or / (1e3 / e), a = t / r * i - this.vx, o = n / r * i - this.vy, s = Math.sqrt(v(a, 2) + v(o, 2)), c = i * sr * e;
		s > c && (a *= c / s, o *= c / s), this.vx += a, this.vy += o;
		let l = Math.sqrt(v(this.vx, 2) + v(this.vy, 2)), u = .5 * (Math.sqrt(v(c, 2) + 8 * c * r) - c);
		l > u && (this.vx *= u / l, this.vy *= u / l), this.x += this.vx, this.y += this.vy;
	}
}, lr = class {
	constructor(e) {
		y(this, "json"), y(this, "name"), y(this, "url"), y(this, "pose"), y(this, "physics"), this.json = e, this.url = e.url, this.name = tr(this.url);
	}
	normalizeName() {
		this.name && this.name.toLowerCase() !== "name" || (this.name = tr(this.url));
	}
	setModelName(...e) {
		for (let t of e) {
			let e = typeof t == "string" ? t.trim() : "";
			if (e && e.toLowerCase() !== "name") {
				this.name = e;
				return;
			}
		}
		this.normalizeName();
	}
	getFileStem(e) {
		return e ? e.split(/[/\\]/).filter(Boolean).pop()?.replace(/\.[^.]+$/, "") : void 0;
	}
	resolveURL(e) {
		return rr(this.url, e);
	}
	replaceFiles(e) {
		this.moc = e(this.moc, "moc"), this.pose !== void 0 && (this.pose = e(this.pose, "pose")), this.physics !== void 0 && (this.physics = e(this.physics, "physics"));
		for (let t = 0; t < this.textures.length; t++) this.textures[t] = e(this.textures[t], `textures[${t}]`);
	}
	getDefinedFiles() {
		let e = [];
		return this.replaceFiles((t) => (e.push(t), t)), e;
	}
	validateFiles(e) {
		let t = (t, n) => {
			let r = this.resolveURL(t);
			if (!e.includes(r)) {
				if (n) throw Error(`File "${t}" is defined in settings, but doesn't exist in given files`);
				return !1;
			}
			return !0;
		};
		return [this.moc, ...this.textures].forEach((e) => t(e, !0)), this.getDefinedFiles().filter((e) => t(e, !1));
	}
}, I = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.IDLE = 1] = "IDLE", e[e.NORMAL = 2] = "NORMAL", e[e.FORCE = 3] = "FORCE", e))(I || {}), ur = class {
	constructor() {
		y(this, "tag"), y(this, "debug", !1), y(this, "currentPriority", 0), y(this, "reservePriority", 0), y(this, "currentGroup"), y(this, "currentIndex"), y(this, "reservedGroup"), y(this, "reservedIndex"), y(this, "reservedIdleGroup"), y(this, "reservedIdleIndex");
	}
	reserve(e, t, n) {
		if (n <= 0) return F.log(this.tag, "Cannot start a motion with MotionPriority.NONE."), !1;
		if (e === this.currentGroup && t === this.currentIndex) return F.log(this.tag, "Motion is already playing.", this.dump(e, t)), !1;
		if (e === this.reservedGroup && t === this.reservedIndex || e === this.reservedIdleGroup && t === this.reservedIdleIndex) return F.log(this.tag, "Motion is already reserved.", this.dump(e, t)), !1;
		if (n === 1) {
			if (this.currentPriority !== 0) return F.log(this.tag, "Cannot start idle motion because another motion is playing.", this.dump(e, t)), !1;
			if (this.reservedIdleGroup !== void 0) return F.log(this.tag, "Cannot start idle motion because another idle motion has reserved.", this.dump(e, t)), !1;
			this.setReservedIdle(e, t);
		} else {
			if (n < 3) {
				if (n <= this.currentPriority) return F.log(this.tag, "Cannot start motion because another motion is playing as an equivalent or higher priority.", this.dump(e, t)), !1;
				if (n <= this.reservePriority) return F.log(this.tag, "Cannot start motion because another motion has reserved as an equivalent or higher priority.", this.dump(e, t)), !1;
			}
			this.setReserved(e, t, n);
		}
		return !0;
	}
	start(e, t, n, r) {
		if (r === 1) {
			if (this.setReservedIdle(void 0, void 0), this.currentPriority !== 0) return F.log(this.tag, "Cannot start idle motion because another motion is playing.", this.dump(t, n)), !1;
		} else {
			if (t !== this.reservedGroup || n !== this.reservedIndex) return F.log(this.tag, "Cannot start motion because another motion has taken the place.", this.dump(t, n)), !1;
			this.setReserved(void 0, void 0, 0);
		}
		return e ? (this.setCurrent(t, n, r), !0) : !1;
	}
	complete() {
		this.setCurrent(void 0, void 0, 0);
	}
	setCurrent(e, t, n) {
		this.currentPriority = n, this.currentGroup = e, this.currentIndex = t;
	}
	setReserved(e, t, n) {
		this.reservePriority = n, this.reservedGroup = e, this.reservedIndex = t;
	}
	setReservedIdle(e, t) {
		this.reservedIdleGroup = e, this.reservedIdleIndex = t;
	}
	isActive(e, t) {
		return e === this.currentGroup && t === this.currentIndex || e === this.reservedGroup && t === this.reservedIndex || e === this.reservedIdleGroup && t === this.reservedIdleIndex;
	}
	reset() {
		this.setCurrent(void 0, void 0, 0), this.setReserved(void 0, void 0, 0), this.setReservedIdle(void 0, void 0);
	}
	shouldRequestIdleMotion() {
		return this.currentGroup === void 0 && this.reservedIdleGroup === void 0;
	}
	shouldOverrideExpression() {
		return !P.preserveExpressionOnMotion && this.currentPriority > 1;
	}
	dump(e, t) {
		return this.debug ? `
<Requested> group = "${e}", index = ${t}
` + [
			"currentPriority",
			"reservePriority",
			"currentGroup",
			"currentIndex",
			"reservedGroup",
			"reservedIndex",
			"reservedIdleGroup",
			"reservedIdleIndex"
		].map((e) => "[" + e + "] " + this[e]).join("\n") : "";
	}
}, L = "SoundManager", dr = .5, fr = "live2d-sound-", pr = 0, mr, hr = /* @__PURE__ */ new WeakSet();
function gr(e) {
	if (!hr.has(e)) {
		try {
			e.disableAutoPause = !0;
		} catch (e) {
			F.warn(L, "Failed to disable @pixi/sound auto pause.", e);
		}
		hr.add(e);
	}
	return e;
}
function _r() {
	return b(this, null, function* () {
		let e = typeof PIXI < "u" ? PIXI == null ? void 0 : PIXI.sound : void 0;
		return e ? gr(e) : mr ??= import("./lib-iByC_h-s.js").then(({ sound: e }) => gr(e)).catch((e) => (F.warn(L, "@pixi/sound is not available. Load pixi-sound.js before using motion sounds, speak(), or lip sync.", e), null));
	});
}
function ei(e, t) {
	try {
		e.remove(t);
	} catch (e) {
		F.warn(L, `Failed to remove sound "${t}".`, e);
	}
}
function ti(e) {
	let t = e.media.buffer;
	if (t && typeof t == "object") return typeof t.getChannelData == "function" ? t : void 0;
}
var R = class {
	static get volume() {
		return this._volume;
	}
	static set volume(e) {
		this._volume = (e > 1 ? 1 : e < 0 ? 0 : e) || 0, this.audios.forEach((e) => e.volume = this._volume);
	}
	static add(e, t) {
		return b(this, null, function* () {
			let n = null, r;
			try {
				if (!(n = yield _r())) throw Error("@pixi/sound is not available");
				r = `${fr}${pr++}`;
				let t = n, i = r, a = yield new Promise((n, r) => {
					let a = t.add(i, {
						url: e,
						volume: this._volume,
						preload: !0,
						loaded: (t, i) => {
							if (t) {
								r(t);
								return;
							}
							let o = i ?? a;
							o ? ti(o) ? n(o) : r(/* @__PURE__ */ Error(`Error: ${e} is not WebAudioMedia`)) : r(/* @__PURE__ */ Error(`Error: ${e} failed to load`));
						}
					});
				});
				return this.aliases.set(a, {
					alias: i,
					library: t
				}), this.audios.push(a), a;
			} catch (i) {
				return n && r && ei(n, r), F.warn(L, `Error occurred on "${e}"`, i), t?.(i), null;
			}
		});
	}
	static play(e, t) {
		e.play({
			singleInstance: !0,
			complete: () => {
				t?.(), this.dispose(e);
			}
		});
	}
	static addAnalyzer(e, t) {
		let n = ti(e);
		if (!n) {
			F.warn(L, "Cannot create audio analyzer because WebAudio media is unavailable.");
			return;
		}
		let r = t.createBufferSource();
		r.buffer = n;
		let i = t.createAnalyser();
		return i.fftSize = P.fftSize, i.minDecibels = -90, i.maxDecibels = -10, i.smoothingTimeConstant = .85, r.connect(i), r.start(0), this.analysers.push(i), i;
	}
	static analyze(e) {
		if (!e) return parseFloat(Math.random().toFixed(1));
		let t = new Float32Array(e.fftSize);
		e.getFloatTimeDomainData(t);
		let n = 0;
		for (let e = 0; e < t.length; e++) n += v(t[e], 2);
		let r = Math.sqrt(n / t.length), i = 20 * Math.log10(r || v(10, -5)), a = Math.min(Math.max((i - e.minDecibels) / (e.maxDecibels - e.minDecibels), 0), 1);
		return parseFloat(a.toFixed(1));
	}
	static dispose(e) {
		try {
			e.pause();
		} catch (e) {
			F.warn(L, "Failed to pause audio.", e);
		}
		let t = this.aliases.get(e);
		t ? (ei(t.library, t.alias), this.aliases.delete(e)) : function(e) {
			try {
				e.destroy();
			} catch (e) {
				F.warn(L, "Failed to destroy audio.", e);
			}
		}(e), function(e, t) {
			let n = e.indexOf(t);
			n !== -1 && e.splice(n, 1);
		}(this.audios, e);
	}
	static destroy() {
		for (let e = this.contexts.length - 1; e >= 0; e--) this.contexts[e]?.close().catch((e) => {
			F.warn(L, "Failed to close AudioContext.", e);
		});
		for (let e = this.audios.length - 1; e >= 0; e--) this.dispose(this.audios[e]);
	}
};
y(R, "audios", []), y(R, "analysers", []), y(R, "contexts", []), y(R, "aliases", /* @__PURE__ */ new WeakMap()), y(R, "_volume", dr);
var ni = class extends se {
	constructor(e) {
		super(), y(this, "tag"), y(this, "settings"), y(this, "motionGroups", {}), y(this, "state", new ur()), y(this, "currentAudio"), y(this, "currentAnalyzer"), y(this, "currentContext"), y(this, "playing", !1), y(this, "destroyed", !1), y(this, "parent"), this.settings = e.settings, this.tag = `MotionManager(${this.settings.name})`, this.state.tag = this.tag, this.parent = e;
	}
	init(e) {
		e?.idleMotionGroup && (this.groups.idle = e.idleMotionGroup), this.setupMotions(e), this.stopAllMotions();
	}
	setupMotions(e) {
		if (!this.definitions) {
			F.warn(this.tag, "Motion definitions are not initialized.");
			return;
		}
		for (let e of Object.keys(this.definitions)) this.motionGroups[e] = [];
		let t;
		switch (e?.motionPreload) {
			case "NONE": return;
			case "ALL":
				t = Object.keys(this.definitions);
				break;
			default: t = [this.groups.idle];
		}
		for (let e of t) {
			let t = this.definitions[e];
			if (t) for (let n = 0; n < t.length; n++) this.loadMotion(e, n);
		}
	}
	loadMotion(e, t) {
		return b(this, null, function* () {
			var n;
			if (this.destroyed || !this.getMotionDefinition(e, t)) return;
			let r = (n = this.motionGroups)[e] ?? (n[e] = []);
			if (r[t] === null) {
				F.warn(this.tag, `Cannot start motion at "${e}"[${t}] because it's already failed in loading.`);
				return;
			}
			if (r[t]) return r[t];
			let i = yield this._loadMotion(e, t);
			if (!this.destroyed) return r[t] = i ?? null, i;
		});
	}
	_loadMotion(e, t) {
		throw Error("Not implemented.");
	}
	initializeAudio(e, t) {
		this.currentAudio = e, R.volume = t, this.currentContext = e.context.audioContext, this.currentAnalyzer = R.addAnalyzer(this.currentAudio, this.currentContext);
	}
	speak(e) {
		return b(this, arguments, function* (e, { volume: t = dr, expression: n, resetExpression: r = !0, onFinish: i, onError: a } = {}) {
			if (!P.sound) return !1;
			let o;
			if (this.currentAudio && this.currentAudio.isPlaying) return !1;
			let s, c = e && e.startsWith("data:");
			if (e && !c) {
				let t = document.createElement("a");
				t.href = e, s = e = t.href;
			} else s = "data:audio/";
			let l = e;
			if (l) try {
				if (!(o = yield R.add(l, (e, t = this) => {
					F.error(this.tag, "Error during audio playback:", e), a?.(e), r && n && t.expressionManager && t.expressionManager.resetExpression(), t.currentAudio = void 0;
				}))) return !1;
				this.initializeAudio(o, t);
			} catch (e) {
				return F.warn(this.tag, "Failed to create audio", s, e), !1;
			}
			if (o) {
				let e = !0;
				try {
					P.motionSync && R.play(o, () => {
						i?.(), r && n && this.expressionManager && this.expressionManager.resetExpression(), this.currentAudio = void 0;
					});
				} catch (t) {
					F.warn(this.tag, "Failed to play audio", o.url, t), e = !1;
				}
				if (!e) return !1;
			}
			return this.state.shouldOverrideExpression() && this.expressionManager && this.expressionManager.resetExpression(), n && this.expressionManager && (yield this.expressionManager.setExpression(n)), this.playing = !0, !0;
		});
	}
	startMotion(e, t) {
		return b(this, arguments, function* (e, t, n = I.NORMAL, { sound: r = void 0, volume: i = dr, expression: a = void 0, resetExpression: o = !0, onFinish: s, onError: c, ignoreParamIds: l = [], loop: u = void 0 } = {}) {
			if (this.destroyed || !this.state.reserve(e, t, n) || this.currentAudio && this.currentAudio.isPlaying && n != I.FORCE) return !1;
			let d = this.getMotionDefinition(e, t);
			if (!d) return !1;
			this.currentAudio && R.dispose(this.currentAudio);
			let f, p, m = r && r.startsWith("data:");
			if (r && !m) {
				let e = document.createElement("a");
				e.href = r, p = r = e.href;
			} else p = this.getSoundFile(d), p &&= this.settings.resolveURL(p);
			let h = p;
			if (h) try {
				(f = yield R.add(h, (e, t = this) => {
					F.error(this.tag, "Error during audio playback:", e), c?.(e), o && a && t.expressionManager && t.expressionManager.resetExpression(), t.currentAudio = void 0;
				})) && this.initializeAudio(f, i);
			} catch (e) {
				F.warn(this.tag, "Failed to create audio", p, e);
			}
			let g = yield this.loadMotion(e, t);
			if (f && P.motionSync) try {
				R.play(f, (e = this) => {
					s?.(), o && a && e.expressionManager && e.expressionManager.resetExpression(), e.currentAudio = void 0;
				});
			} catch (e) {
				F.warn(this.tag, "Failed to play audio", f.url, e);
			}
			return this.state.start(g, e, t, n) ? (this.state.shouldOverrideExpression() && this.expressionManager && this.expressionManager.resetExpression(), F.log(this.tag, "Start motion:", this.getMotionName(d)), this.emit("motionStart", e, t, f), a && this.expressionManager && this.state.shouldOverrideExpression() && (yield this.expressionManager.setExpression(a)), this.playing = !0, g && this._startMotion(g, void 0, l, u), !0) : (f && (R.dispose(f), this.currentAudio = void 0), !1);
		});
	}
	startRandomMotion(e, t) {
		return b(this, arguments, function* (e, t, { sound: n, volume: r = dr, expression: i, resetExpression: a = !0, onFinish: o, onError: s, loop: c = void 0 } = {}) {
			if (this.destroyed) return !1;
			let l = this.definitions?.[e];
			if (l?.length) {
				let u = [], d = this.motionGroups[e] ?? [];
				for (let t = 0; t < l.length; t++) d[t] !== null && !this.state.isActive(e, t) && u.push(t);
				if (u.length) {
					let l = u[Math.floor(Math.random() * u.length)];
					return this.startMotion(e, l, t, {
						sound: n,
						volume: r,
						expression: i,
						resetExpression: a,
						onFinish: o,
						onError: s,
						loop: c
					});
				}
			}
			return !1;
		});
	}
	stopSpeaking() {
		this.currentAudio &&= (R.dispose(this.currentAudio), void 0);
	}
	stopAllMotions() {
		this._stopAllMotions(), this.state.reset(), this.stopSpeaking();
	}
	update(e, t) {
		var n;
		return this.isFinished() && (this.playing && (this.playing = !1, this.emit("motionFinish")), this.state.shouldOverrideExpression() && ((n = this.expressionManager) == null || n.restoreExpression()), this.state.complete(), this.state.shouldRequestIdleMotion() && this.startRandomMotion(this.groups.idle, I.IDLE)), this.updateParameters(e, t);
	}
	mouthSync() {
		return this.currentAnalyzer ? R.analyze(this.currentAnalyzer) : 0;
	}
	destroy() {
		var e;
		this.destroyed = !0, this.emit("destroy"), this.stopAllMotions(), (e = this.expressionManager) == null || e.destroy();
		let t = this;
		t.definitions = void 0, t.motionGroups = void 0;
	}
	getMotionAndApplyExpression(e, t, n) {
		return b(this, null, function* () {
			if (this.destroyed || !this.state.reserve(e, t, I.FORCE)) return null;
			let r = this.getMotionDefinition(e, t);
			if (!r) return null;
			this.currentAudio && R.dispose(this.currentAudio);
			let i = yield this.loadMotion(e, t);
			return this.state.start(i, e, t, I.FORCE) ? (this.state.shouldOverrideExpression() && this.expressionManager && this.expressionManager.resetExpression(), F.log(this.tag, "Start motion:", this.getMotionName(r)), this.emit("motionStart", e, t, void 0), n && this.expressionManager && this.state.shouldOverrideExpression() && (yield this.expressionManager.setExpression(n)), i) : null;
		});
	}
	getMotionDefinition(e, t) {
		let n = this.definitions?.[e]?.[t];
		return n || F.warn(this.tag, `Undefined motion at "${e}"[${t}]`), n;
	}
};
function ri(e, t) {
	return 2 * t * e.scale;
}
function ii(e) {
	return 2 * e.scale;
}
function ai(e, t, n) {
	e.scale = n / (2 * t);
}
function oi(e, t) {
	e.scale = t / 2;
}
function si(e, t) {
	e.x = t;
}
function ci(e, t) {
	e.y = t;
}
function li(e, t, n) {
	si(e, n - ri(e, t) / 2);
}
function ui(e, t) {
	ci(e, t - ii(e) / 2);
}
function di(e, t, n) {
	si(e, n - ri(e, t));
}
function fi(e, t) {
	ci(e, t - ii(e));
}
var pi = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, mi = class extends se {
	constructor() {
		super(...arguments), y(this, "focusController", new cr()), y(this, "pose"), y(this, "physics"), y(this, "originalWidth", 0), y(this, "originalHeight", 0), y(this, "width", 0), y(this, "height", 0), y(this, "localTransform", new o()), y(this, "drawingMatrix", new o()), y(this, "hitAreas", {}), y(this, "textureFlipY", !1), y(this, "viewport", [
			0,
			0,
			0,
			0
		]), y(this, "destroyed", !1);
	}
	init() {
		this.setupLayout(), this.setupHitAreas();
	}
	setupLayout() {
		let e = this, t = this.getSize();
		e.originalWidth = t[0], e.originalHeight = t[1];
		let n = function(e, t, n, r) {
			let i = ae({
				width: 2,
				height: 2
			}, r), a = i.width ?? 2, o = i.height ?? 2;
			e.identity(), e.scale(a / 2, o / 2);
			let s = t * e.a, c = n * e.d, l = i.x !== void 0 && i.x - a / 2 || i.centerX !== void 0 && i.centerX || i.left !== void 0 && i.left - a / 2 || i.right !== void 0 && i.right + a / 2 || 0, u = i.y !== void 0 && i.y - o / 2 || i.centerY !== void 0 && i.centerY || i.top !== void 0 && i.top - o / 2 || i.bottom !== void 0 && i.bottom + o / 2 || 0;
			return e.translate(s * l, -c * u), {
				width: s,
				height: c
			};
		}(this.localTransform, this.originalWidth, this.originalHeight, this.getLayout());
		e.width = n.width, e.height = n.height;
	}
	setupHitAreas() {
		let e = this.getHitAreaDefs();
		this.hitAreas = {};
		for (let t of e) t.name && (this.hitAreas[t.name] = t);
	}
	hitTest(e, t) {
		return Object.keys(this.hitAreas).filter((n) => this.isHit(n, e, t));
	}
	isHit(e, t, n) {
		let r = this.hitAreas[e];
		if (!r) return !1;
		let i = r.index;
		if (i < 0) {
			if (!r.id || (i = this.getDrawableIndex(r.id)) < 0) return !1;
			r.index = i;
		}
		let a = this.getDrawableBounds(i, pi);
		return a.x <= t && t <= a.x + a.width && a.y <= n && n <= a.y + a.height;
	}
	getDrawableBounds(e, t) {
		let n = this.getDrawableVertices(e), r = n[0], i = n[0], a = n[1], o = n[1];
		for (let e = 0; e < n.length; e += 2) {
			let t = n[e], s = n[e + 1];
			r = Math.min(t, r), i = Math.max(t, i), a = Math.min(s, a), o = Math.max(s, o);
		}
		return t ??= {}, t.x = r, t.y = a, t.width = i - r, t.height = o - a, t;
	}
	updateTransform(e) {
		this.drawingMatrix.copyFrom(e).append(this.localTransform);
	}
	drawWebGPU(e, t, n) {
		throw Error("This Live2D runtime does not implement WebGPU rendering.");
	}
	update(e, t) {
		this.focusController.update(e);
	}
	destroy() {
		this.destroyed = !0, this.emit("destroy"), this.motionManager.destroy(), this.motionManager = void 0, this.parallelMotionManager.forEach((e) => e.destroy()), this.parallelMotionManager = [];
	}
	updateMotions(e, t) {
		this.emit("beforeMotionUpdate");
		let n = this.motionManager.update(e, t), r = this.parallelMotionManager.map((n) => n.update(e, t)), i = n || r.reduce((e, t) => e || t, !1);
		return this.emit("afterMotionUpdate"), i;
	}
}, hi = "XHRLoader", gi = class extends Error {
	constructor(e, t, n, r = !1) {
		super(e), this.url = t, this.status = n, this.aborted = r;
	}
}, _i = class e {
	static createXHR(t, n, r, i, a) {
		let o = new XMLHttpRequest();
		if (e.allXhrSet.add(o), t) {
			let n = e.xhrMap.get(t);
			n ? n.add(o) : (n = /* @__PURE__ */ new Set([o]), e.xhrMap.set(t, n));
		}
		return o.open("GET", n), o.responseType = r, o.onload = () => {
			var e;
			(o.status === 200 || o.status === 0) && o.response ? i(o.response) : (e = o.onerror) == null || e.call(o, new ProgressEvent("error"));
		}, o.onerror = () => {
			F.warn(hi, `Failed to load resource as ${o.responseType} (Status ${o.status}): ${n}`), a(new gi("Network error.", n, o.status));
		}, o.onabort = () => a(new gi("Aborted.", n, o.status, !0)), o.onloadend = () => {
			var n;
			e.allXhrSet.delete(o), t && ((n = e.xhrMap.get(t)) == null || n.delete(o));
		}, o;
	}
	static cancelXHRs() {
		var t;
		(t = e.xhrMap.get(this)) == null || t.forEach((t) => {
			t.abort(), e.allXhrSet.delete(t);
		}), e.xhrMap.delete(this);
	}
	static release() {
		e.allXhrSet.forEach((e) => e.abort()), e.allXhrSet.clear(), e.xhrMap = /* @__PURE__ */ new WeakMap();
	}
};
y(_i, "xhrMap", /* @__PURE__ */ new WeakMap()), y(_i, "allXhrSet", /* @__PURE__ */ new Set()), y(_i, "loader", (e) => new Promise((t, n) => {
	let r = e.target, i = e.target && typeof _i.cancelXHRs == "function" ? _i.cancelXHRs.bind(e.target) : void 0, a = _i.createXHR(e.target, e.settings ? e.settings.resolveURL(e.url) : e.url, e.type, (n) => {
		e.result = n, t();
	}, n);
	if (e.target && i && typeof r.listeners == "function" && typeof r.once == "function") {
		let e = r.listeners("destroy");
		Array.isArray(e) && e.includes(i) || r.once("destroy", i);
	}
	a.send();
}));
function ea(e, t) {
	let n = -1;
	return r(0);
	function r(i, a) {
		if (a) return Promise.reject(a);
		if (i <= n) return Promise.reject(/* @__PURE__ */ Error("next() called multiple times"));
		n = i;
		let o = e[i];
		if (!o) return Promise.resolve();
		try {
			return Promise.resolve(o(t, r.bind(null, i + 1)));
		} catch (e) {
			let t = e instanceof Error ? e : Error(String(e));
			return Promise.reject(t);
		}
	}
}
var ta = class {
	static load(e) {
		return b(this, null, function* () {
			return yield ea(this.middlewares, e), e.result;
		});
	}
};
y(ta, "middlewares", [_i.loader]);
var na = class e extends lr {
	constructor(t) {
		if (super(t), y(this, "moc"), y(this, "textures"), y(this, "layout"), y(this, "hitAreas"), y(this, "initParams"), y(this, "initOpacities"), y(this, "expressions"), y(this, "motions", {}), !e.isValidJSON(t)) throw TypeError("Invalid JSON.");
		this.moc = t.model, er("string", t, this, "textures", "textures"), this.copy(t);
	}
	static isValidJSON(e) {
		if (!e || typeof e != "object") return !1;
		let t = Array.isArray(e.textures) ? e.textures.every((e) => typeof e == "string") : !1;
		return typeof e.model == "string" && t;
	}
	copy(e) {
		_n("string", e, this, "name", "name"), _n("string", e, this, "pose", "pose"), _n("string", e, this, "physics", "physics"), _n("object", e, this, "layout", "layout"), _n("object", e, this, "motions", "motions"), er("object", e, this, "hit_areas", "hitAreas"), er("object", e, this, "expressions", "expressions"), er("object", e, this, "init_params", "initParams"), er("object", e, this, "init_opacities", "initOpacities");
		let t = this.getFileStem(this.moc);
		this.setModelName(this.name, t);
	}
	replaceFiles(e) {
		super.replaceFiles(e);
		for (let [t, n] of Object.entries(this.motions)) for (let r = 0; r < n.length; r++) n[r].file = e(n[r].file, `motions.${t}[${r}].file`), n[r].sound !== void 0 && (n[r].sound = e(n[r].sound, `motions.${t}[${r}].sound`));
		if (this.expressions) for (let t = 0; t < this.expressions.length; t++) this.expressions[t].file = e(this.expressions[t].file, `expressions[${t}].file`);
	}
}, ra = .5, ia = 4096;
function aa({ lod: e, effectiveScale: t, textureWidth: n, textureHeight: r, lodScaleThreshold: i, lodTextureSizeThreshold: a, lodMaxLevel: o }) {
	if (oa(e) !== "single-auto" || !Number.isFinite(t) || t <= 0) return;
	let s = Math.floor(n), c = Math.floor(r);
	if (s <= 1 || c <= 1 || t >= sa(i, ra)) return;
	let l = sa(a, ia);
	if (Math.max(s, c) < l) return;
	let u = Math.round(Math.log2(1 / t)), d = Math.max(1, Math.floor(Math.log2(Math.max(s, c)))), f = function(e, t, n) {
		return Math.min(n, Math.max(t, e));
	}(Math.max(1, u), 1, Math.min(d, o !== void 0 && Number.isFinite(o) && o >= 1 ? Math.floor(o) : d)), p = v(2, f);
	return {
		level: f,
		width: Math.max(1, Math.round(s / p)),
		height: Math.max(1, Math.round(c / p))
	};
}
function oa(e) {
	return e === !1 || e === "single-auto" ? e : "full";
}
function sa(e, t) {
	return e !== void 0 && Number.isFinite(e) && e > 0 ? e : t;
}
function ca(e, t = {}) {
	let n = s.config, r = n?.crossOrigin, i = n?.preferCreateImageBitmap, a = n?.preferWorkers;
	return t.crossOrigin !== void 0 && n && (n.crossOrigin = t.crossOrigin), t.preferCreateImageBitmap === !1 && n && (n.preferCreateImageBitmap = !1, n.preferWorkers = !1), c.load({
		src: e,
		format: t.format,
		parser: "texture",
		data: { autoGenerateMipmaps: oa(t.lod) === "full" }
	}).catch((e) => {
		throw e instanceof Error ? e : Error("Texture loading error", { cause: e });
	}).finally(() => {
		n && (n.crossOrigin = r ?? n.crossOrigin, t.preferCreateImageBitmap === !1 && (n.preferCreateImageBitmap = i ?? n.preferCreateImageBitmap, n.preferWorkers = a ?? n.preferWorkers));
	});
}
function la() {}
var ua = "Live2DFactory", da = (e, t) => b(null, null, function* () {
	if (typeof e.source == "string") {
		let t = yield ta.load({
			url: e.source,
			type: "json",
			target: e.live2dModel
		});
		t.url = typeof t.url == "string" ? t.url : e.source, e.source = t, e.live2dModel.emit("settingsJSONLoaded", t);
	}
	return t();
}), fa = (e, t) => b(null, null, function* () {
	if (e.source instanceof lr) return e.settings = e.source, t();
	if (typeof e.source == "object") {
		let n = V.findRuntime(e.source);
		if (n) {
			let r = n.createModelSettings(e.source);
			return e.settings = r, e.live2dModel.emit("settingsLoaded", r), t();
		}
	}
	let n = e.source && typeof e.source.url == "string" ? e.source.url : void 0, r = V.runtimes.map((e) => e.version).join(", ");
	if (V.runtimes.length === 0) throw TypeError([
		"Unknown settings format: no Live2D runtimes registered.",
		"Import a published runtime entry before loading models (e.g. \"<package>/cubism\" for Cubism 3/4/5, \"<package>/cubism-legacy\" for Cubism 2).",
		n ? `Settings URL: ${n}` : void 0
	].filter(Boolean).join("\n"));
	let i = (() => {
		try {
			return !e.source || typeof e.source != "object" || Array.isArray(e.source) ? void 0 : Object.keys(e.source).slice(0, 30).join(", ");
		} catch {}
	})();
	throw TypeError([
		"Unknown settings format: no matching runtime found for the loaded settings JSON.",
		r ? `Registered runtimes (versions): ${r}` : void 0,
		i ? `Settings JSON keys: ${i}` : void 0,
		n ? `Settings URL: ${n}` : void 0
	].filter(Boolean).join("\n"));
}), pa = (e, t) => {
	if (e.settings) {
		let n = V.findRuntime(e.settings);
		if (n) return n.ready().then(() => t());
	}
	return t();
}, ma = (e, t) => b(null, null, function* () {
	yield t();
	let n = e.internalModel;
	if (n) {
		let t = e.settings, r = V.findRuntime(t);
		if (r) {
			let i = [], a = t instanceof na ? "json" : "arraybuffer";
			t.pose && i.push(ta.load({
				settings: t,
				url: t.pose,
				type: a,
				target: n
			}).then((t) => {
				n.pose = r.createPose(n.coreModel, t), e.live2dModel.emit("poseLoaded", n.pose);
			}).catch((t) => {
				e.live2dModel.emit("poseLoadError", t), F.warn(ua, "Failed to load pose.", t);
			})), t.physics && i.push(ta.load({
				settings: t,
				url: t.physics,
				type: a,
				target: n
			}).then((t) => {
				n.physics = r.createPhysics(n.coreModel, t), e.live2dModel.emit("physicsLoaded", n.physics);
			}).catch((t) => {
				e.live2dModel.emit("physicsLoadError", t), F.warn(ua, "Failed to load physics.", t);
			})), i.length && (yield Promise.all(i));
		}
	}
}), ha = (e, t) => b(null, null, function* () {
	if (e.settings) {
		let n = e.live2dModel, r = ae({ crossOrigin: e.options.crossOrigin }, e.options.textureOptions);
		e.settings instanceof na && (r.preferCreateImageBitmap = !1);
		let i = Promise.all(e.settings.textures.map((t) => ca(e.settings.resolveURL(t), oe(ae({}, r), { format: function(e) {
			let [t = ""] = e.split(/[?#]/, 1), n = t.slice(t.lastIndexOf("/") + 1), r = n.lastIndexOf(".");
			if (!(r <= 0 || r === n.length - 1)) return n.slice(r + 1).toLowerCase();
		}(t) }))));
		if (i.catch(la), yield t(), e.internalModel) n.internalModel = e.internalModel, n.emit("modelLoaded", e.internalModel);
		else throw TypeError("Missing internal model.");
		n.textures = yield i, n.emit("textureLoaded", n.textures);
	} else throw TypeError("Missing settings.");
}), ga = (e, t) => b(null, null, function* () {
	let n = e.settings;
	if (n instanceof lr) {
		let r = V.findRuntime(n);
		if (!r) throw TypeError("Unknown model settings.");
		let i = yield ta.load({
			settings: n,
			url: n.moc,
			type: "arraybuffer",
			target: e.live2dModel
		});
		if (!r.isValidMoc(i)) throw Error("Invalid moc data");
		let a = r.createCoreModel(i);
		return e.internalModel = r.createInternalModel(a, n, e.options), t();
	}
	throw TypeError("Missing settings.");
}), z = class e {
	static resolveURL(t, n) {
		let r = e.filesMap[t]?.[n];
		if (r === void 0) throw Error("Cannot find this file from uploaded files: " + n);
		return r;
	}
	static upload(t, n) {
		let r = {};
		for (let e of n.getDefinedFiles()) {
			let i = decodeURI(rr(n.url, e)), a = t.find((e) => e.webkitRelativePath === i);
			a && (r[e] = URL.createObjectURL(a));
		}
		e.filesMap[n._objectURL] = r;
	}
	static createSettings(t) {
		return b(this, null, function* () {
			let n = t.find((e) => e.name.endsWith("model.json") || e.name.endsWith("model3.json"));
			if (!n) throw TypeError("Settings file not found");
			let r = yield e.readText(n), i = JSON.parse(r);
			i.url = n.webkitRelativePath;
			let a = V.findRuntime(i);
			if (!a) throw Error("Unknown settings JSON");
			let o = a.createModelSettings(i);
			return o._objectURL = URL.createObjectURL(n), o;
		});
	}
	static readText(e) {
		return b(this, null, function* () {
			return new Promise((t, n) => {
				let r = new FileReader();
				r.onload = () => t(r.result), r.onerror = n, r.readAsText(e, "utf8");
			});
		});
	}
};
y(z, "live2dFactory"), y(z, "filesMap", {}), y(z, "factory", (e, t) => b(null, null, function* () {
	if (Array.isArray(e.source) && e.source[0] instanceof File) {
		let t = e.source, n = t.settings;
		if (!n) n = yield z.createSettings(t);
		else if (!n._objectURL) throw Error("\"_objectURL\" must be specified in ModelSettings");
		n.validateFiles(t.map((e) => encodeURI(e.webkitRelativePath))), z.upload(t, n), n.resolveURL = function(e) {
			return z.resolveURL(this._objectURL, e);
		}, e.source = n, e.live2dModel.once("modelLoaded", (e) => {
			e.once("destroy", function() {
				let e = this.settings._objectURL;
				if (URL.revokeObjectURL(e), z.filesMap[e]) for (let t of Object.values(z.filesMap[e])) URL.revokeObjectURL(t);
				delete z.filesMap[e];
			});
		});
	}
	return t();
}));
var B = class e {
	static registerRuntime(t) {
		e.runtimes.push(t), e.runtimes.sort((e, t) => t.version - e.version);
	}
	static findRuntime(t) {
		for (let n of e.runtimes) if (n.test(t)) return n;
	}
	static setupLive2DModel(t, n, r) {
		return b(this, null, function* () {
			let i = new Promise((e) => t.once("textureLoaded", e)), a = new Promise((e) => t.once("modelLoaded", e)), o = Promise.all([i, a]).then(() => t.emit("ready"));
			yield ea(e.live2DModelMiddlewares, {
				live2dModel: t,
				source: n,
				options: r || {}
			}), yield o, t.emit("load");
		});
	}
	static loadMotion(t, n, r) {
		let i = (e) => t.emit("motionLoadError", n, r, e);
		try {
			let a = t.definitions[n]?.[r];
			if (!a) return Promise.resolve(void 0);
			t.once("destroy", () => e.releaseMotionTasks(t));
			let o = e.motionTasksMap.get(t);
			o || (o = {}, e.motionTasksMap.set(t, o));
			let s = o[n];
			s || (s = [], o[n] = s);
			let c = t.getMotionFile(a);
			return s[r] ?? (s[r] = ta.load({
				url: c,
				settings: t.settings,
				type: t.motionDataType,
				target: t
			}).then((i) => {
				let o = e.motionTasksMap.get(t)?.[n];
				o && (o[r] = void 0);
				let s = t.createMotion(i, n, a);
				return t.emit("motionLoaded", n, r, s), s;
			}).catch((e) => {
				F.warn(t.tag, `Failed to load motion: ${c}
`, e), i(e);
			})), s[r];
		} catch (e) {
			F.warn(t.tag, `Failed to load motion at "${n}"[${r}]
`, e), i(e);
		}
		return Promise.resolve(void 0);
	}
	static loadExpression(t, n) {
		let r = (e) => t.emit("expressionLoadError", n, e);
		try {
			let i = t.definitions[n];
			if (!i) return Promise.resolve(void 0);
			t.once("destroy", () => e.releaseExpressionTasks(t));
			let a = e.expressionTasksMap.get(t);
			a || (a = [], e.expressionTasksMap.set(t, a));
			let o = t.getExpressionFile(i), s = t.expressionDataType ?? "json";
			return a[n] ?? (a[n] = ta.load({
				url: o,
				settings: t.settings,
				type: s,
				target: t
			}).then((r) => {
				let a = e.expressionTasksMap.get(t);
				a && (a[n] = void 0);
				let o = t.createExpression(r, i);
				return t.emit("expressionLoaded", n, o), o;
			}).catch((e) => {
				F.warn(t.tag, `Failed to load expression: ${o}
`, e), r(e);
			})), a[n];
		} catch (e) {
			F.warn(t.tag, `Failed to load expression at [${n}]
`, e), r(e);
		}
		return Promise.resolve(void 0);
	}
	static releaseMotionTasks(t) {
		e.motionTasksMap.delete(t);
	}
	static releaseExpressionTasks(t) {
		e.expressionTasksMap.delete(t);
	}
};
y(B, "runtimes", []), y(B, "urlToJSON", da), y(B, "jsonToSettings", fa), y(B, "waitUntilReady", pa), y(B, "setupOptionals", ma), y(B, "setupEssentials", ha), y(B, "createInternalModel", ga), y(B, "live2DModelMiddlewares", [
	z.factory,
	da,
	fa,
	pa,
	ma,
	ha,
	ga
]), y(B, "motionTasksMap", /* @__PURE__ */ new WeakMap()), y(B, "expressionTasksMap", /* @__PURE__ */ new WeakMap());
var V = B;
ni.prototype._loadMotion = function(e, t) {
	return V.loadMotion(this, e, t);
}, ir.prototype._loadExpression = function(e) {
	return V.loadExpression(this, e);
}, z.live2dFactory = V;
var _a = class e {
	constructor(t, { autoUpdate: n = !0, autoHitTest: r = !0, autoFocus: i = !0, autoInteract: a, ticker: o } = {}) {
		y(this, "model"), y(this, "destroyed", !1), y(this, "_ticker"), y(this, "_autoUpdate", !1), y(this, "_autoHitTest", !1), y(this, "_autoFocus", !1), o ??= e.defaultTicker ?? (typeof PIXI < "u" ? PIXI.Ticker.shared : p.shared), a !== void 0 && (i = r = a, F.warn(t.tag, "options.autoInteract is deprecated since v0.5.0, use autoHitTest and autoFocus instead.")), this.model = t, this.ticker = o, this.autoUpdate = n, this.autoHitTest = r, this.autoFocus = i, (r || i) && (this.model.eventMode = "static");
	}
	get ticker() {
		return this._ticker;
	}
	set ticker(e) {
		var t, n;
		this._ticker && this._ticker.remove(to, this), this._ticker = e, this._autoUpdate && ((t = this._ticker) == null || t.add(to, this), (n = this._ticker) == null || n.start());
	}
	get autoUpdate() {
		return this._autoUpdate;
	}
	set autoUpdate(e) {
		var t;
		this.destroyed || (e ? this._ticker ? (this._ticker.add(to, this), this._autoUpdate = !0) : F.warn(this.model.tag, "No Ticker to be used for automatic updates. Either set option.ticker when creating Live2DModel, or expose PIXI to global scope (window.PIXI = PIXI).") : ((t = this._ticker) == null || t.remove(to, this), this._autoUpdate = !1));
	}
	get autoHitTest() {
		return this._autoHitTest;
	}
	set autoHitTest(e) {
		e !== this.autoHitTest && (e ? this.model.on("pointertap", no, this) : this.model.off("pointertap", no, this), this._autoHitTest = e);
	}
	get autoFocus() {
		return this._autoFocus;
	}
	set autoFocus(e) {
		e !== this.autoFocus && (e ? (this.model.on("globalpointermove", ro, this), this.model.on("pointermove", ro, this)) : (this.model.off("globalpointermove", ro, this), this.model.off("pointermove", ro, this)), this._autoFocus = e);
	}
	get autoInteract() {
		return this._autoHitTest && this._autoFocus;
	}
	set autoInteract(e) {
		this.autoHitTest = e, this.autoFocus = e;
	}
	onTickerUpdate() {
		let e = this.ticker.deltaMS;
		this.model.update(e);
	}
	onTap(e) {
		this.model.tap(e.global.x, e.global.y);
	}
	onPointerMove(e) {
		this.model.focus(e.global.x, e.global.y);
	}
	destroy() {
		this.autoFocus = !1, this.autoHitTest = !1, this.autoUpdate = !1, this.ticker = void 0, this.destroyed = !0;
	}
};
y(_a, "defaultTicker");
var eo = _a;
function to() {
	this.onTickerUpdate();
}
function no(e) {
	this.onTap(e);
}
function ro(e) {
	this.onPointerMove(e);
}
var io = class extends l {}, H = new e(), ao = new o(), oo = new o(), so = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, co = new it(), lo = 0, uo = !1, fo = !1, po = class {
	constructor(e) {
		this.renderer = e;
	}
	addPrepare(e, t) {
		var n, r;
		(r = (n = this.renderer.renderPipes.batch)?.break) == null || r.call(n, t), t.add({
			renderPipeId: "live2d",
			action: "prepare",
			canBundle: !1,
			prepare: e
		});
	}
	addRenderable(e, t) {
		var n, r;
		(r = (n = this.renderer.renderPipes.batch)?.break) == null || r.call(n, t), t.add(e);
	}
	execute(e) {
		e instanceof go ? !e.visible || e.alpha <= 0 || e.renderLive2D(this.renderer) : e.prepare();
	}
	updateRenderable() {}
	destroyRenderable() {}
	validateRenderable() {
		return !1;
	}
	destroy() {}
};
y(po, "extension", {
	type: [t.WebGLPipes, t.WebGPUPipes],
	name: "live2d"
});
var mo = po;
function ho(e) {
	return Math.max(Math.hypot(e.a, e.b), Math.hypot(e.c, e.d));
}
var go = class extends f {
	constructor(e) {
		super(), y(this, "renderPipeId", "live2d"), y(this, "tag", "Live2DModel(uninitialized)"), y(this, "internalModel"), y(this, "textures", []), y(this, "textureOptions"), y(this, "anchorMode"), y(this, "textureLODStates", []), y(this, "textureLODFailures", []), y(this, "textureLODSubmissions", /* @__PURE__ */ new Set()), y(this, "transform", new io()), y(this, "anchor"), y(this, "_bounds", new it()), y(this, "_boundsDirty", !0), y(this, "_boundsRetryAfterDraw", !1), y(this, "gl", null), y(this, "textureUploadPending", !1), y(this, "elapsedTime", 0), y(this, "deltaTime", 0), y(this, "automator"), y(this, "currentGlId", 0), y(this, "renderLive2D", (e) => {
			if (e instanceof h) {
				fo || (fo = !0, console.warn("[untitled-pixi-live2d-engine] WebGPU rendering is experimental and may change in minor releases.")), this.renderWebGPU(e);
				return;
			}
			if (!(e instanceof m)) throw Error("Renderer is not supported");
			e.geometry.resetState(), e.shader.resetState(), e.texture.resetState(), this.ensureWebGLContext(e);
			let t = this.textureUploadPending;
			this.textureUploadPending = !1;
			let { projectionMatrix: n, offset: r, worldTransformMatrix: i } = e.globalUniforms.globalUniformData, a = oo.copyFrom(i).append(this.groupTransform), o = ho(a) * e.resolution;
			for (let n = 0; n < this.textures.length; n++) {
				let r = this.textures[n], i = this.resolveTextureForRender(n, r, o);
				try {
					this.uploadTextureForRender(e, i, t);
				} catch {
					if (i === r) throw Error("Failed to upload Live2D texture.");
					let a = this.textureLODStates[n];
					a?.texture === i && (this.markTextureLODFailure(n, r, a.level), this.destroyTextureLODState(n)), i = r, this.uploadTextureForRender(e, i, t);
				}
				this.internalModel.bindTexture(n, e.texture.getGlSource(i.source).texture);
			}
			let s = e.renderTarget.viewport, c = e.renderTarget.renderTarget, l = s.y;
			c?.isRoot && (l = c.colorTexture.source.pixelHeight - s.height - s.y), this.internalModel.viewport = [
				s.x,
				l,
				s.width,
				s.height
			];
			let u = this.deltaTime;
			this.deltaTime = 0, u && this.internalModel.update(u, this.elapsedTime), a.tx -= r?.x ?? 0, a.ty -= r?.y ?? 0;
			let d = ao.copyFrom(n).append(a);
			this.internalModel.updateTransform(d), this.internalModel.draw(e.gl), this._boundsRetryAfterDraw && this.updateDrawableBounds(!0), e.state.resetState(), e.texture.resetState();
			let f = e.renderTarget?.defaultClearColor, p = e.renderTarget?.adaptor?._clearColorCache;
			f && (e.gl.clearColor(f[0], f[1], f[2], f[3]), p && (p[0] = f[0], p[1] = f[1], p[2] = f[2], p[3] = f[3]));
		}), this.textureOptions = e?.textureOptions, this.anchorMode = e?.anchorMode ?? "canvas", this.anchor = new u({ _onUpdate: () => this.onAnchorChange() }, 0, 0), this.automator = new eo(this, e), this.once("modelLoaded", () => this.initializeOnModelLoad(e));
	}
	get isRenderable() {
		return !0;
	}
	get canBundle() {
		return !1;
	}
	static from(e, t) {
		return b(this, null, function* () {
			let n = new this(t);
			return yield V.setupLive2DModel(n, e, t), n;
		});
	}
	static fromSync(e, t) {
		let n = new this(t);
		return V.setupLive2DModel(n, e, t).then(() => (t?.onLoad)?.call(t)).catch((e) => (t?.onError)?.call(t, e)), n;
	}
	static registerTicker(e) {
		eo.defaultTicker = e.shared;
	}
	get bounds() {
		return this.internalModel ? this._boundsDirty && this.updateDrawableBounds() : this._bounds.set(0, 0, 0, 0), this._bounds;
	}
	updateDrawableBounds(e = !1) {
		if (!this.internalModel) {
			this._bounds.set(0, 0, 0, 0), this._boundsDirty = !1;
			return;
		}
		let t = this.internalModel.getDrawableIDs();
		co.clear();
		for (let e = 0; e < t.length; e++) {
			let n = t[e], r = this.internalModel.getDrawableIndex(n);
			if (r < 0) continue;
			let i = this.internalModel.getDrawableBounds(r, so);
			Number.isFinite(i.x) && Number.isFinite(i.y) && Number.isFinite(i.width) && Number.isFinite(i.height) && co.addFrame(i.x, i.y, i.x + i.width, i.y + i.height, o.IDENTITY);
		}
		if (this._bounds.clear(), co.isValid && co.isPositive) this._bounds.addFrame(co.minX, co.minY, co.maxX, co.maxY, this.internalModel.localTransform), this._boundsRetryAfterDraw = !1;
		else {
			let e = this.internalModel.originalWidth || this.internalModel.width, t = this.internalModel.originalHeight || this.internalModel.height;
			this._bounds.addFrame(0, 0, e, t, this.internalModel.localTransform), this._boundsRetryAfterDraw = !0;
		}
		this._boundsDirty = !1, this._didViewChangeTick++, e && this.anchorMode === "drawable" && this.onAnchorChange();
	}
	prepareForRender(e) {
		if (!this.internalModel) return;
		e instanceof m && this.ensureWebGLContext(e);
		let t = this.deltaTime;
		this.deltaTime = 0, t && this.internalModel.update(t, this.elapsedTime), this.updateDrawableBounds();
	}
	ensureWebGLContext(e) {
		this.gl !== e.gl && (this.gl = e.gl, this.internalModel.updateWebGLContext(e.gl, this.generateUID()), this.textureUploadPending = !0);
	}
	generateUID() {
		return ++lo;
	}
	collectRenderables(e, t, n) {
		var r, i, a, o;
		if (this.parentRenderLayer && this.parentRenderLayer !== n || this.globalDisplayStatus < 7 || !this.includeInBuild) return;
		this.sortableChildren && this.sortChildren(), function(e) {
			e.renderPipes.live2d || (uo || (uo = !0, console.warn("[untitled-pixi-live2d-engine] Lazy Live2D render pipe registration is deprecated. Register Live2DPlugin explicitly with `extensions.add(Live2DPlugin)` before creating the Pixi renderer.")), e.renderPipes.live2d = new po(e));
		}(t);
		let s = t.renderPipes, c = () => {
			s.live2d.addRenderable(this, e);
		}, l = () => {
			let r = this.children, i = r.length;
			for (let a = 0; a < i; a++) r[a].collectRenderables(e, t, n);
		}, u = this.effects;
		if (u) {
			u.length && s.live2d.addPrepare(() => this.prepareForRender(t), e);
			for (let t = 0; t < u.length; t++) {
				let n = u[t], a = n.filters;
				if (a) for (let e of a) e && typeof e.resolution == "number" && e.resolution === 1 && (e.resolution = "inherit");
				(i = (r = s[n.pipe])?.push) == null || i.call(r, n, this, e);
			}
			c(), l();
			for (let t = u.length - 1; t >= 0; t--) {
				let n = u[t];
				(o = (a = s[n.pipe])?.pop) == null || o.call(a, n, this, e);
			}
		} else c(), l();
	}
	initializeOnModelLoad(e) {
		this.tag = `Live2DModel(${this.internalModel.settings.name})`, this.updateDrawableBounds(!0), this.anchorMode === "canvas" && this.onAnchorChange();
	}
	onAnchorChange() {
		if (this.internalModel && this.pivot) {
			if (this.anchorMode === "drawable") {
				let e = this.bounds;
				this.pivot.set(e.minX + this.anchor.x * e.width, e.minY + this.anchor.y * e.height);
			} else this.pivot.set(this.anchor.x * this.internalModel.width, this.anchor.y * this.internalModel.height);
		}
	}
	motion(e, t, n) {
		return b(this, arguments, function* (e, t, n, { sound: r = void 0, volume: i = dr, expression: a = void 0, resetExpression: o = !0, onFinish: s, onError: c, loop: l = void 0 } = {}) {
			return t === void 0 ? this.internalModel.motionManager.startRandomMotion(e, n, {
				sound: r,
				volume: i,
				expression: a,
				resetExpression: o,
				onFinish: s,
				onError: c,
				loop: l
			}) : this.internalModel.motionManager.startMotion(e, t, n, {
				sound: r,
				volume: i,
				expression: a,
				resetExpression: o,
				onFinish: s,
				onError: c,
				loop: l
			});
		});
	}
	motionLastFrame(e, t) {
		return b(this, arguments, function* (e, t, { expression: n = void 0 } = {}) {
			return this.internalModel.motionManager.motionLastFrame(e, t, { expression: n });
		});
	}
	parallelMotion(e) {
		return b(this, null, function* () {
			this.internalModel.extendParallelMotionManager(e.length);
			let t = e.map((e, t) => this.internalModel.parallelMotionManager[t].startMotion(e.group, e.index, e.priority, {
				ignoreParamIds: e.ignoreParamIds,
				loop: e.loop
			})), n = [];
			for (let e of t) n.push(yield e);
			return n;
		});
	}
	parallelLastFrame(e) {
		return b(this, null, function* () {
			this.internalModel.extendParallelMotionManager(e.length);
			let t = e.map((e, t) => this.internalModel.parallelMotionManager[t].playMotionLastFrame(e.group, e.index)), n = [];
			for (let e of t) n.push(yield e);
			return n;
		});
	}
	stopMotions() {
		return this.internalModel.motionManager.stopAllMotions();
	}
	speak(e, { volume: t = dr, expression: n, resetExpression: r = !0, onFinish: i, onError: a } = {}) {
		return this.internalModel.motionManager.speak(e, {
			volume: t,
			expression: n,
			resetExpression: r,
			onFinish: i,
			onError: a
		});
	}
	stopSpeaking() {
		return this.internalModel.motionManager.stopSpeaking();
	}
	expression(e) {
		return this.internalModel.motionManager.expressionManager ? e === void 0 ? this.internalModel.motionManager.expressionManager.setRandomExpression() : this.internalModel.motionManager.expressionManager.setExpression(e) : Promise.resolve(!1);
	}
	focus(e, t, n = !1) {
		H.x = e, H.y = t, this.toModelPosition(H, H, !0);
		let r = H.x / this.internalModel.originalWidth * 2 - 1, i = H.y / this.internalModel.originalHeight * 2 - 1, a = Math.atan2(i, r);
		this.internalModel.focusController.focus(Math.cos(a), -Math.sin(a), n);
	}
	tap(e, t) {
		let n = this.hitTest(e, t);
		n.length && this.emit("hit", n);
	}
	hitTest(e, t) {
		return H.x = e, H.y = t, this.toModelPosition(H, H), this.internalModel.hitTest(H.x, H.y);
	}
	toModelPosition(e, t = e.clone(), n) {
		return n || this.updateLocalTransform(), this.toLocal(e, void 0, t, n), this.internalModel.localTransform.applyInverse(t, t), t;
	}
	containsPoint(e) {
		return this.bounds.containsPoint(e.x, e.y);
	}
	_calculateBounds() {
		if (!this.internalModel) {
			this.getBounds().set(0, 0, 0, 0);
			return;
		}
		let e = this.bounds;
		this.getBounds().addFrame(e.minX, e.minY, e.maxX, e.maxY, this.transform.matrix);
	}
	update(e) {
		this.deltaTime += e, this.elapsedTime += e;
	}
	resolveTextureForRender(e, t, n) {
		let r = aa(oe(ae({}, this.textureOptions), {
			effectiveScale: n,
			textureWidth: t.source.pixelWidth,
			textureHeight: t.source.pixelHeight
		}));
		if (!r) return t;
		let o = this.textureLODFailures[e];
		if (o?.source === t && o.levels.has(r.level)) return t;
		let s = this.textureLODStates[e];
		if (s?.source === t && s.level === r.level && !s.texture.destroyed) return s.texture;
		this.destroyTextureLODState(e);
		let c = function(e, t, n, r, o) {
			let s = e.source.resource;
			if (!function(e) {
				if (!e || typeof e != "object") return !1;
				let { width: t, height: n } = e;
				return typeof t == "number" && t > 0 && typeof n == "number" && n > 0;
			}(s)) return;
			let c = a.get().createCanvas(n, r), l = c.getContext("2d");
			if (!l) return;
			try {
				l.clearRect(0, 0, n, r), l.imageSmoothingEnabled = o !== "nearest", "imageSmoothingQuality" in l && o !== "nearest" && (l.imageSmoothingQuality = "high"), l.drawImage(s, 0, 0, e.source.pixelWidth, e.source.pixelHeight, 0, 0, n, r);
			} catch {
				return;
			}
			let u = `${e.label ?? e.source.label ?? "Live2DTexture"} LOD ${t}`;
			return new i({
				label: u,
				source: new d({
					resource: c,
					width: n,
					height: r,
					resolution: 1,
					scaleMode: o === "nearest" ? "nearest" : "linear",
					autoGenerateMipmaps: !1,
					label: u
				})
			});
		}(t, r.level, r.width, r.height, this.textureOptions?.lodFilter);
		return c ? (this.textureLODStates[e] = {
			source: t,
			level: r.level,
			texture: c
		}, c) : (this.markTextureLODFailure(e, t, r.level), t);
	}
	markTextureLODFailure(e, t, n) {
		let r = this.textureLODFailures[e];
		r?.source !== t && (r = {
			source: t,
			levels: /* @__PURE__ */ new Set()
		}, this.textureLODFailures[e] = r), r.levels.add(n);
	}
	destroyTextureLODState(e) {
		let t = this.textureLODStates[e];
		t && (this.textureLODStates[e] = void 0, this.textureLODSubmissions.size ? Promise.all(this.textureLODSubmissions).then(() => t.texture.destroy(!0)) : t.texture.destroy(!0));
	}
	destroyTextureLODStates() {
		for (let e = 0; e < this.textureLODStates.length; e++) this.destroyTextureLODState(e);
		this.textureLODFailures.length = 0;
	}
	uploadTextureForRender(e, t, n) {
		let r = !!t.source._gpuData[e.uid];
		(n || !r) && (e.gl.pixelStorei(WebGLRenderingContext.UNPACK_FLIP_Y_WEBGL, this.internalModel.textureFlipY), e.texture.bind(t, 0));
	}
	renderWebGPU(e) {
		let { projectionMatrix: t, offset: n, worldTransformMatrix: r, worldColor: i } = e.globalUniforms.globalUniformData, a = oo.copyFrom(r).append(this.groupTransform), o = ho(a) * e.resolution, s = this.textures.map((e, t) => this.resolveTextureForRender(t, e, o));
		if (s.some((e, t) => this.textureLODStates[t]?.texture === e)) {
			let t = e.encoder.commandFinished;
			this.textureLODSubmissions.has(t) || (this.textureLODSubmissions.add(t), t.then(() => this.textureLODSubmissions.delete(t)));
		}
		let c = this.deltaTime;
		this.deltaTime = 0, c && this.internalModel.update(c, this.elapsedTime), a.tx -= n?.x ?? 0, a.ty -= n?.y ?? 0, this.internalModel.updateTransform(ao.copyFrom(t).append(a));
		let l = (i >>> 24) / 255;
		this.internalModel.drawWebGPU(e, s, this.groupAlpha * l), this._boundsRetryAfterDraw && this.updateDrawableBounds(!0);
	}
	destroy(e) {
		this.emit("destroy"), this.destroyTextureLODStates(), e?.texture && this.textures.forEach((t) => t.destroy(e.baseTexture)), this.automator.destroy(), this.internalModel.destroy(), super.destroy(e);
	}
};
if (typeof window > "u" || window.Live2DCubismCore === void 0) throw Error("Could not find Cubism runtime. This plugin requires live2dcubismcore.js to be loaded.");
var U = class e {
	constructor(e, t) {
		this.x = e, this.y = t, this.x = e ?? 0, this.y = t ?? 0;
	}
	add(t) {
		let n = new e(0, 0);
		return n.x = this.x + t.x, n.y = this.y + t.y, n;
	}
	substract(t) {
		let n = new e(0, 0);
		return n.x = this.x - t.x, n.y = this.y - t.y, n;
	}
	multiply(t) {
		let n = new e(0, 0);
		return n.x = this.x * t.x, n.y = this.y * t.y, n;
	}
	multiplyByScaler(t) {
		return this.multiply(new e(t, t));
	}
	division(t) {
		let n = new e(0, 0);
		return n.x = this.x / t.x, n.y = this.y / t.y, n;
	}
	divisionByScalar(t) {
		return this.division(new e(t, t));
	}
	getLength() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	getDistanceWith(e) {
		return Math.sqrt((this.x - e.x) * (this.x - e.x) + (this.y - e.y) * (this.y - e.y));
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	normalize() {
		let e = (this.x * this.x + this.y * this.y) ** .5;
		this.x /= e, this.y /= e;
	}
	isEqual(e) {
		return this.x == e.x && this.y == e.y;
	}
	isNotEqual(e) {
		return !this.isEqual(e);
	}
}, _o;
{
	let e = _o ||= {};
	e.CubismVector2 = U;
}
var es = class e {
	static range(e, t, n) {
		return e < t ? e = t : e > n && (e = n), e;
	}
	static sin(e) {
		return Math.sin(e);
	}
	static cos(e) {
		return Math.cos(e);
	}
	static abs(e) {
		return Math.abs(e);
	}
	static sqrt(e) {
		return Math.sqrt(e);
	}
	static cbrt(e) {
		if (e === 0) return e;
		let t = e, n = t < 0, r;
		return n && (t = -t), t === 1e400 ? r = 1e400 : (r = Math.exp(Math.log(t) / 3), r = (t / (r * r) + 2 * r) / 3), n ? -r : r;
	}
	static getEasingSine(e) {
		return e < 0 ? 0 : e > 1 ? 1 : .5 - .5 * this.cos(e * Math.PI);
	}
	static max(e, t) {
		return e > t ? e : t;
	}
	static min(e, t) {
		return e > t ? t : e;
	}
	static clamp(e, t, n) {
		return e < t ? t : n < e ? n : e;
	}
	static degreesToRadian(e) {
		return e / 180 * Math.PI;
	}
	static radianToDegrees(e) {
		return e * 180 / Math.PI;
	}
	static directionToRadian(e, t) {
		let n = Math.atan2(t.y, t.x) - Math.atan2(e.y, e.x);
		for (; n < -Math.PI;) n += Math.PI * 2;
		for (; n > Math.PI;) n -= Math.PI * 2;
		return n;
	}
	static directionToDegrees(e, t) {
		let n = this.directionToRadian(e, t), r = this.radianToDegrees(n);
		return t.x - e.x > 0 && (r = -r), r;
	}
	static radianToDirection(e) {
		let t = new U();
		return t.x = this.sin(e), t.y = this.cos(e), t;
	}
	static quadraticEquation(t, n, r) {
		return this.abs(t) < e.Epsilon ? this.abs(n) < e.Epsilon ? -r : -r / n : -(n + this.sqrt(n * n - 4 * t * r)) / (2 * t);
	}
	static cardanoAlgorithmForBezier(t, n, r, i) {
		if (this.abs(t) < e.Epsilon) return this.range(this.quadraticEquation(n, r, i), 0, 1);
		let a = n / t, o = r / t, s = i / t, c = (3 * o - a * a) / 3, l = c / 3, u = (2 * a * a * a - 9 * a * o + 27 * s) / 27, d = u / 2, f = d * d + l * l * l;
		if (f < 0) {
			let e = -c / 3, t = e * e * e, n = this.sqrt(t), r = -u / (2 * n), i = this.range(r, -1, 1), o = Math.acos(i), s = 2 * this.cbrt(n), l = s * this.cos(o / 3) - a / 3;
			if (this.abs(l - .5) < .51) return this.range(l, 0, 1);
			let d = s * this.cos((o + 2 * Math.PI) / 3) - a / 3;
			if (this.abs(d - .5) < .51) return this.range(d, 0, 1);
			let f = s * this.cos((o + 4 * Math.PI) / 3) - a / 3;
			return this.range(f, 0, 1);
		}
		if (f == 0) {
			let e;
			e = d < 0 ? this.cbrt(-d) : -this.cbrt(d);
			let t = 2 * e - a / 3;
			if (this.abs(t - .5) < .51) return this.range(t, 0, 1);
			let n = -e - a / 3;
			return this.range(n, 0, 1);
		}
		let p = this.sqrt(f), m = this.cbrt(p - d) - this.cbrt(p + d) - a / 3;
		return this.range(m, 0, 1);
	}
	static mod(e, t) {
		if (!isFinite(e) || t === 0 || isNaN(e) || isNaN(t)) return console.warn(`divided: ${e}, divisor: ${t} mod() returns 'NaN'.`), NaN;
		let n = Math.abs(e), r = Math.abs(t);
		return (n - Math.floor(n / r) * r) * Math.sign(e);
	}
	constructor() {}
};
es.Epsilon = 1e-5;
var W = es, ts;
{
	let e = ts ||= {};
	e.CubismMath = W;
}
var ns = class {
	constructor() {
		this.setBeganMotionHandler = (e) => this._onBeganMotion = e, this.getBeganMotionHandler = () => this._onBeganMotion, this.setFinishedMotionHandler = (e) => this._onFinishedMotion = e, this.getFinishedMotionHandler = () => this._onFinishedMotion, this._fadeInSeconds = -1, this._fadeOutSeconds = -1, this._weight = 1, this._offsetSeconds = 0, this._isLoop = !1, this._isLoopFadeIn = !0, this._previousLoopState = this._isLoop, this._firedEventValues = new x();
	}
	static delete(e) {
		e.release(), e = null;
	}
	release() {
		this._weight = 0;
	}
	updateParameters(e, t, n) {
		if (!t.isAvailable() || t.isFinished()) return;
		this.setupMotionQueueEntry(t, n);
		let r = this.updateFadeWeight(t, n);
		this.doUpdateParameters(e, n, r, t), t.getEndTime() > 0 && t.getEndTime() < n && t.setIsFinished(!0);
	}
	setupMotionQueueEntry(e, t) {
		e == null || e.isStarted() || e.isAvailable() && (e.setIsStarted(!0), e.setStartTime(t - this._offsetSeconds), e.setFadeInStartTime(t), e.getEndTime() < 0 && this.adjustEndTime(e), e._motion._onBeganMotion && e._motion._onBeganMotion(e._motion));
	}
	updateFadeWeight(e, t) {
		e ?? lt.print(mn.LogLevel_Error, "motionQueueEntry is null.");
		let n = this._weight, r = this._fadeInSeconds == 0 ? 1 : W.getEasingSine((t - e.getFadeInStartTime()) / this._fadeInSeconds), i = this._fadeOutSeconds == 0 || e.getEndTime() < 0 ? 1 : W.getEasingSine((e.getEndTime() - t) / this._fadeOutSeconds);
		return n = n * r * i, e.setState(t, n), T(0 <= n && n <= 1), n;
	}
	setFadeInTime(e) {
		this._fadeInSeconds = e;
	}
	setFadeOutTime(e) {
		this._fadeOutSeconds = e;
	}
	getFadeOutTime() {
		return this._fadeOutSeconds;
	}
	getFadeInTime() {
		return this._fadeInSeconds;
	}
	setWeight(e) {
		this._weight = e;
	}
	getWeight() {
		return this._weight;
	}
	getDuration() {
		return -1;
	}
	getLoopDuration() {
		return -1;
	}
	setOffsetTime(e) {
		this._offsetSeconds = e;
	}
	setLoop(e) {
		this._isLoop = e;
	}
	getLoop() {
		return this._isLoop;
	}
	setLoopFadeIn(e) {
		this._isLoopFadeIn = e;
	}
	getLoopFadeIn() {
		return this._isLoopFadeIn;
	}
	getFiredEvent(e, t) {
		return this._firedEventValues;
	}
	isExistModelOpacity() {
		return !1;
	}
	getModelOpacityIndex() {
		return -1;
	}
	getModelOpacityId(e) {
		return null;
	}
	getModelOpacityValue() {
		return 1;
	}
	adjustEndTime(e) {
		let t = this.getDuration(), n = t <= 0 ? -1 : e.getStartTime() + t;
		e.setEndTime(n);
	}
}, rs;
{
	let e = rs ||= {};
	e.ACubismMotion = ns;
}
var is = "FadeInTime", as = "FadeOutTime", os = "Parameters", ss = "Id", cs = "Value", ls = "Blend", us = "Add", ds = "Multiply", fs = "Overwrite", ps = 1, ms = class e extends ns {
	static create(t, n) {
		let r = new e();
		return r.parse(t, n), r;
	}
	doUpdateParameters(e, t, n, r) {
		for (let t = 0; t < this._parameters.getSize(); ++t) {
			let r = this._parameters.at(t);
			switch (r.blendType) {
				case 0:
					e.addParameterValueById(r.parameterId, r.value, n);
					break;
				case 1:
					e.multiplyParameterValueById(r.parameterId, r.value, n);
					break;
				case 2: e.setParameterValueById(r.parameterId, r.value, n);
			}
		}
	}
	calculateExpressionParameters(t, n, r, i, a, o) {
		if (r != null && i != null && r.isAvailable()) {
			this._fadeWeight = this.updateFadeWeight(r, n);
			for (let n = 0; n < i.getSize(); ++n) {
				let r = i.at(n);
				if (r.parameterId == null) continue;
				let s = r.overwriteValue = t.getParameterValueById(r.parameterId), c = this.getExpressionParameters(), l = -1;
				for (let e = 0; e < c.getSize(); ++e) if (r.parameterId == c.at(e).parameterId) {
					l = e;
					break;
				}
				if (l < 0) {
					a == 0 ? (r.additiveValue = e.DefaultAdditiveValue, r.multiplyValue = e.DefaultMultiplyValue, r.overwriteValue = s) : (r.additiveValue = this.calculateValue(r.additiveValue, e.DefaultAdditiveValue, o), r.multiplyValue = this.calculateValue(r.multiplyValue, e.DefaultMultiplyValue, o), r.overwriteValue = this.calculateValue(r.overwriteValue, s, o));
					continue;
				}
				let u = c.at(l).value, d, f, p;
				switch (c.at(l).blendType) {
					case 0:
						d = u, f = e.DefaultMultiplyValue, p = s;
						break;
					case 1:
						d = e.DefaultAdditiveValue, f = u, p = s;
						break;
					case 2:
						d = e.DefaultAdditiveValue, f = e.DefaultMultiplyValue, p = u;
						break;
					default: return;
				}
				a == 0 ? (r.additiveValue = d, r.multiplyValue = f, r.overwriteValue = p) : (r.additiveValue = r.additiveValue * (1 - o) + d * o, r.multiplyValue = r.multiplyValue * (1 - o) + f * o, r.overwriteValue = r.overwriteValue * (1 - o) + p * o);
			}
		}
	}
	getExpressionParameters() {
		return this._parameters;
	}
	getFadeWeight() {
		return this._fadeWeight;
	}
	parse(e, t) {
		let n = A.create(e, t);
		if (!n) return;
		let r = n.getRoot();
		this.setFadeInTime(r.getValueByString(is).toFloat(ps)), this.setFadeOutTime(r.getValueByString(as).toFloat(ps));
		let i = r.getValueByString(os).getSize();
		this._parameters.prepareCapacity(i);
		for (let e = 0; e < i; ++e) {
			let t = r.getValueByString(os).getValueByIndex(e), n = N.getIdManager().getId(t.getValueByString(ss).getRawString()), i = t.getValueByString(cs).toFloat(), a;
			a = t.getValueByString(ls).isNull() || t.getValueByString(ls).getString() == us ? 0 : t.getValueByString(ls).getString() == ds ? 1 : t.getValueByString(ls).getString() == fs ? 2 : 0;
			let o = new _s();
			o.parameterId = n, o.blendType = a, o.value = i, this._parameters.pushBack(o);
		}
		A.delete(n);
	}
	calculateValue(e, t, n) {
		return e * (1 - n) + t * n;
	}
	constructor() {
		super(), this._parameters = new x(), this._fadeWeight = 0;
	}
};
ms.DefaultAdditiveValue = 0, ms.DefaultMultiplyValue = 1;
var hs = ms, gs = /* @__PURE__ */ ((e) => (e[e.Additive = 0] = "Additive", e[e.Multiply = 1] = "Multiply", e[e.Overwrite = 2] = "Overwrite", e))(gs || {}), _s = class {}, ec;
{
	let e = ec ||= {};
	e.CubismExpressionMotion = hs, e.ExpressionBlendType = gs, e.ExpressionParameter = _s;
}
var tc = class {
	constructor() {
		this._autoDelete = !1, this._motion = null, this._available = !0, this._finished = !1, this._started = !1, this._startTimeSeconds = -1, this._fadeInStartTimeSeconds = 0, this._endTimeSeconds = -1, this._stateTimeSeconds = 0, this._stateWeight = 0, this._lastEventCheckSeconds = 0, this._motionQueueEntryHandle = this, this._fadeOutSeconds = 0, this._isTriggeredFadeOut = !1;
	}
	release() {
		this._autoDelete && this._motion && ns.delete(this._motion);
	}
	setFadeOut(e) {
		this._fadeOutSeconds = e, this._isTriggeredFadeOut = !0;
	}
	startFadeOut(e, t) {
		let n = t + e;
		this._isTriggeredFadeOut = !0, (this._endTimeSeconds < 0 || n < this._endTimeSeconds) && (this._endTimeSeconds = n);
	}
	isFinished() {
		return this._finished;
	}
	isStarted() {
		return this._started;
	}
	getStartTime() {
		return this._startTimeSeconds;
	}
	getFadeInStartTime() {
		return this._fadeInStartTimeSeconds;
	}
	getEndTime() {
		return this._endTimeSeconds;
	}
	setStartTime(e) {
		this._startTimeSeconds = e;
	}
	setFadeInStartTime(e) {
		this._fadeInStartTimeSeconds = e;
	}
	setEndTime(e) {
		this._endTimeSeconds = e;
	}
	setIsFinished(e) {
		this._finished = e;
	}
	setIsStarted(e) {
		this._started = e;
	}
	isAvailable() {
		return this._available;
	}
	setIsAvailable(e) {
		this._available = e;
	}
	setState(e, t) {
		this._stateTimeSeconds = e, this._stateWeight = t;
	}
	getStateTime() {
		return this._stateTimeSeconds;
	}
	getStateWeight() {
		return this._stateWeight;
	}
	getLastCheckEventSeconds() {
		return this._lastEventCheckSeconds;
	}
	setLastCheckEventSeconds(e) {
		this._lastEventCheckSeconds = e;
	}
	isTriggeredFadeOut() {
		return this._isTriggeredFadeOut;
	}
	getFadeOutSeconds() {
		return this._fadeOutSeconds;
	}
	getCubismMotion() {
		return this._motion;
	}
}, nc;
{
	let e = nc ||= {};
	e.CubismMotionQueueEntry = tc;
}
var rc = class {
	constructor() {
		this._userTimeSeconds = 0, this._eventCallBack = null, this._eventCustomData = null, this._motions = new x();
	}
	release() {
		for (let e = 0; e < this._motions.getSize(); ++e) this._motions.at(e) && (this._motions.at(e).release(), this._motions.set(e, null));
		this._motions = null;
	}
	startMotion(e, t, n) {
		if (e == null) return ic;
		let r = null;
		for (let e = 0; e < this._motions.getSize(); ++e) (r = this._motions.at(e)) != null && r.setFadeOut(r._motion.getFadeOutTime());
		return r = new tc(), r._autoDelete = t, r._motion = e, this._motions.pushBack(r), r._motionQueueEntryHandle;
	}
	isFinished() {
		for (let e = this._motions.begin(); e.notEqual(this._motions.end());) {
			let t = e.ptr();
			if (t == null) e = this._motions.erase(e);
			else if (t._motion == null) t.release(), t = null, e = this._motions.erase(e);
			else if (t.isFinished()) e.preIncrement();
			else return !1;
		}
		return !0;
	}
	isFinishedByHandle(e) {
		for (let t = this._motions.begin(); t.notEqual(this._motions.end()); t.increment()) {
			let n = t.ptr();
			if (n != null && n._motionQueueEntryHandle == e && !n.isFinished()) return !1;
		}
		return !0;
	}
	stopAllMotions() {
		for (let e = this._motions.begin(); e.notEqual(this._motions.end());) {
			let t = e.ptr();
			t == null || (t.release(), t = null), e = this._motions.erase(e);
		}
	}
	getCubismMotionQueueEntries() {
		return this._motions;
	}
	getCubismMotionQueueEntry(e) {
		for (let t = this._motions.begin(); t.notEqual(this._motions.end()); t.preIncrement()) {
			let n = t.ptr();
			if (n != null && n._motionQueueEntryHandle == e) return n;
		}
		return null;
	}
	setEventCallback(e, t = null) {
		this._eventCallBack = e, this._eventCustomData = t;
	}
	doUpdateMotion(e, t) {
		let n = !1;
		for (let r = this._motions.begin(); r.notEqual(this._motions.end());) {
			let i = r.ptr();
			if (i == null) {
				r = this._motions.erase(r);
				continue;
			}
			let a = i._motion;
			if (a == null) {
				i.release(), i = null, r = this._motions.erase(r);
				continue;
			}
			a.updateParameters(e, i, t), n = !0;
			let o = a.getFiredEvent(i.getLastCheckEventSeconds() - i.getStartTime(), t - i.getStartTime());
			for (let e = 0; e < o.getSize(); ++e) this._eventCallBack(this, o.at(e), this._eventCustomData);
			i.setLastCheckEventSeconds(t), i.isFinished() ? (i.release(), i = null, r = this._motions.erase(r)) : (i.isTriggeredFadeOut() && i.startFadeOut(i.getFadeOutSeconds(), t), r.preIncrement());
		}
		return n;
	}
}, ic = -1, ac;
{
	let e = ac ||= {};
	e.CubismMotionQueueManager = rc, e.InvalidMotionQueueEntryHandleValue = ic;
}
var oc = class extends ir {
	constructor(e, t) {
		super(e, t), y(this, "expressionDataType", "arraybuffer"), y(this, "queueManager", new rc()), y(this, "definitions"), this.definitions = e.expressions?.filter((e) => !!e && typeof e.File == "string") ?? [], this.init();
	}
	isFinished() {
		return this.queueManager.isFinished();
	}
	getExpressionIndex(e) {
		return this.definitions.findIndex((t) => t.Name === e);
	}
	getExpressionFile(e) {
		return e.File;
	}
	createExpression(e, t) {
		return hs.create(e, e.byteLength);
	}
	_setExpression(e) {
		return this.queueManager.startMotion(e, !1);
	}
	stopAllExpressions() {
		this.queueManager.stopAllMotions();
	}
	updateParameters(e, t) {
		return this.queueManager.doUpdateMotion(e, t);
	}
	createDefaultExpression() {
		let e = new TextEncoder().encode(JSON.stringify({
			FadeInTime: 0,
			FadeOutTime: 0,
			Parameters: []
		})).buffer;
		return hs.create(e, e.byteLength);
	}
}, G = /* @__PURE__ */ ((e) => (e[e.CubismMotionCurveTarget_Model = 0] = "CubismMotionCurveTarget_Model", e[e.CubismMotionCurveTarget_Parameter = 1] = "CubismMotionCurveTarget_Parameter", e[e.CubismMotionCurveTarget_PartOpacity = 2] = "CubismMotionCurveTarget_PartOpacity", e))(G || {}), K = /* @__PURE__ */ ((e) => (e[e.CubismMotionSegmentType_Linear = 0] = "CubismMotionSegmentType_Linear", e[e.CubismMotionSegmentType_Bezier = 1] = "CubismMotionSegmentType_Bezier", e[e.CubismMotionSegmentType_Stepped = 2] = "CubismMotionSegmentType_Stepped", e[e.CubismMotionSegmentType_InverseStepped = 3] = "CubismMotionSegmentType_InverseStepped", e))(K || {}), sc = class {
	constructor() {
		this.time = 0, this.value = 0;
	}
}, cc = class {
	constructor() {
		this.evaluate = null, this.basePointIndex = 0, this.segmentType = 0;
	}
}, lc = class {
	constructor() {
		this.type = 0, this.segmentCount = 0, this.baseSegmentIndex = 0, this.fadeInTime = 0, this.fadeOutTime = 0;
	}
}, uc = class {
	constructor() {
		this.fireTime = 0;
	}
}, dc = class {
	constructor() {
		this.duration = 0, this.loop = !1, this.curveCount = 0, this.eventCount = 0, this.fps = 0, this.curves = new x(), this.segments = new x(), this.points = new x(), this.events = new x();
	}
}, fc;
{
	let e = fc ||= {};
	e.CubismMotionCurve = lc, e.CubismMotionCurveTarget = G, e.CubismMotionData = dc, e.CubismMotionEvent = uc, e.CubismMotionPoint = sc, e.CubismMotionSegment = cc, e.CubismMotionSegmentType = K;
}
var q = "Meta", pc = "Duration", mc = "Loop", hc = "AreBeziersRestricted", gc = "CurveCount", _c = "Fps", el = "TotalSegmentCount", tl = "TotalPointCount", J = "Curves", nl = "Target", rl = "Id", il = "FadeInTime", al = "FadeOutTime", ol = "Segments", sl = "UserData", cl = "UserDataCount", ll = "TotalUserDataSize", ul = "Time", dl = "Value", fl = class {
	constructor(e, t) {
		this._json = A.create(e, t);
	}
	release() {
		A.delete(this._json);
	}
	getMotionDuration() {
		return this._json.getRoot().getValueByString(q).getValueByString(pc).toFloat();
	}
	isMotionLoop() {
		return this._json.getRoot().getValueByString(q).getValueByString(mc).toBoolean();
	}
	hasConsistency() {
		let e = !0;
		if (!this._json || !this._json.getRoot()) return !1;
		let t = this._json.getRoot().getValueByString(J).getVector().getSize(), n = 0, r = 0;
		for (let e = 0; e < t; ++e) for (let t = 0; t < this.getMotionCurveSegmentCount(e);) {
			switch (t == 0 && (r += 1, t += 2), this.getMotionCurveSegment(e, t)) {
				case K.CubismMotionSegmentType_Linear:
					r += 1, t += 3;
					break;
				case K.CubismMotionSegmentType_Bezier:
					r += 3, t += 7;
					break;
				case K.CubismMotionSegmentType_Stepped:
				case K.CubismMotionSegmentType_InverseStepped:
					r += 1, t += 3;
					break;
				default: T(0);
			}
			++n;
		}
		return t != this.getMotionCurveCount() && (E("The number of curves does not match the metadata."), e = !1), n != this.getMotionTotalSegmentCount() && (E("The number of segment does not match the metadata."), e = !1), r != this.getMotionTotalPointCount() && (E("The number of point does not match the metadata."), e = !1), e;
	}
	getEvaluationOptionFlag(e) {
		return e == 0 && this._json.getRoot().getValueByString(q).getValueByString(hc).toBoolean();
	}
	getMotionCurveCount() {
		return this._json.getRoot().getValueByString(q).getValueByString(gc).toInt();
	}
	getMotionFps() {
		return this._json.getRoot().getValueByString(q).getValueByString(_c).toFloat();
	}
	getMotionTotalSegmentCount() {
		return this._json.getRoot().getValueByString(q).getValueByString(el).toInt();
	}
	getMotionTotalPointCount() {
		return this._json.getRoot().getValueByString(q).getValueByString(tl).toInt();
	}
	isExistMotionFadeInTime() {
		return !this._json.getRoot().getValueByString(q).getValueByString(il).isNull();
	}
	isExistMotionFadeOutTime() {
		return !this._json.getRoot().getValueByString(q).getValueByString(al).isNull();
	}
	getMotionFadeInTime() {
		return this._json.getRoot().getValueByString(q).getValueByString(il).toFloat();
	}
	getMotionFadeOutTime() {
		return this._json.getRoot().getValueByString(q).getValueByString(al).toFloat();
	}
	getMotionCurveTarget(e) {
		return this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(nl).getRawString();
	}
	getMotionCurveId(e) {
		return N.getIdManager().getId(this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(rl).getRawString());
	}
	isExistMotionCurveFadeInTime(e) {
		return !this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(il).isNull();
	}
	isExistMotionCurveFadeOutTime(e) {
		return !this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(al).isNull();
	}
	getMotionCurveFadeInTime(e) {
		return this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(il).toFloat();
	}
	getMotionCurveFadeOutTime(e) {
		return this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(al).toFloat();
	}
	getMotionCurveSegmentCount(e) {
		return this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(ol).getVector().getSize();
	}
	getMotionCurveSegment(e, t) {
		return this._json.getRoot().getValueByString(J).getValueByIndex(e).getValueByString(ol).getValueByIndex(t).toFloat();
	}
	getEventCount() {
		return this._json.getRoot().getValueByString(q).getValueByString(cl).toInt();
	}
	getTotalEventValueSize() {
		return this._json.getRoot().getValueByString(q).getValueByString(ll).toInt();
	}
	getEventTime(e) {
		return this._json.getRoot().getValueByString(sl).getValueByIndex(e).getValueByString(ul).toFloat();
	}
	getEventValue(e) {
		return new S(this._json.getRoot().getValueByString(sl).getValueByIndex(e).getValueByString(dl).getRawString());
	}
}, pl = /* @__PURE__ */ ((e) => (e[e.EvaluationOptionFlag_AreBeziersRistricted = 0] = "EvaluationOptionFlag_AreBeziersRistricted", e))(pl || {}), ml;
{
	let e = ml ||= {};
	e.CubismMotionJson = fl;
}
var hl = "EyeBlink", gl = "LipSync", _l = "Model", eu = "Parameter", tu = "PartOpacity", nu = "Opacity";
function Y(e, t, n) {
	let r = new sc();
	return r.time = e.time + (t.time - e.time) * n, r.value = e.value + (t.value - e.value) * n, r;
}
function ru(e, t) {
	let n = (t - e[0].time) / (e[1].time - e[0].time);
	return n < 0 && (n = 0), e[0].value + (e[1].value - e[0].value) * n;
}
function iu(e, t) {
	let n = (t - e[0].time) / (e[3].time - e[0].time);
	n < 0 && (n = 0);
	let r = Y(e[0], e[1], n), i = Y(e[1], e[2], n), a = Y(e[2], e[3], n);
	return Y(Y(r, i, n), Y(i, a, n), n).value;
}
function au(e, t) {
	let n = e[0].time, r = e[3].time, i = e[1].time, a = e[2].time, o = r - 3 * a + 3 * i - n, s = 3 * a - 6 * i + 3 * n, c = 3 * i - 3 * n, l = n - t, u = W.cardanoAlgorithmForBezier(o, s, c, l), d = Y(e[0], e[1], u), f = Y(e[1], e[2], u), p = Y(e[2], e[3], u);
	return Y(Y(d, f, u), Y(f, p, u), u).value;
}
function ou(e, t) {
	return e[0].value;
}
function su(e, t) {
	return e[1].value;
}
function cu(e, t, n, r, i) {
	let a = e.curves.at(t), o = -1, s = a.baseSegmentIndex + a.segmentCount, c = 0;
	for (let t = a.baseSegmentIndex; t < s; ++t) if (c = e.segments.at(t).basePointIndex + (e.segments.at(t).segmentType == K.CubismMotionSegmentType_Bezier ? 3 : 1), e.points.at(c).time > n) {
		o = t;
		break;
	}
	if (o == -1) return r && n < i ? function(e, t, n, r, i, a) {
		let o = [new sc(), new sc()];
		{
			let t = e.points.at(r);
			o[0].time = t.time, o[0].value = t.value;
		}
		{
			let t = e.points.at(n);
			o[1].time = a, o[1].value = t.value;
		}
		switch (e.segments.at(t).segmentType) {
			case K.CubismMotionSegmentType_Linear:
			case K.CubismMotionSegmentType_Bezier:
			default: return ru(o, i);
			case K.CubismMotionSegmentType_Stepped: return ou(o);
			case K.CubismMotionSegmentType_InverseStepped: return su(o);
		}
	}(e, s - 1, e.segments.at(a.baseSegmentIndex).basePointIndex, c, n, i) : e.points.at(c).value;
	let l = e.segments.at(o);
	return l.evaluate(e.points.get(l.basePointIndex), n);
}
var lu = class e extends ns {
	constructor() {
		super(), this._motionBehavior = 1, this._sourceFrameRate = 30, this._loopDurationSeconds = -1, this._isLoop = !1, this._isLoopFadeIn = !0, this._lastWeight = 0, this._motionData = null, this._modelCurveIdEyeBlink = null, this._modelCurveIdLipSync = null, this._modelCurveIdOpacity = null, this._eyeBlinkParameterIds = null, this._lipSyncParameterIds = null, this._modelOpacity = 1, this._debugMode = !1;
	}
	static create(t, n, r, i, a = !1) {
		let o = new e();
		if (o.parse(t, n, a), o._motionData) o._sourceFrameRate = o._motionData.fps, o._loopDurationSeconds = o._motionData.duration, o._onFinishedMotion = r, o._onBeganMotion = i;
		else return pn(o), null;
		return o;
	}
	doUpdateParameters(e, t, n, r) {
		this._modelCurveIdEyeBlink ??= N.getIdManager().getId(hl), this._modelCurveIdLipSync ??= N.getIdManager().getId(gl), this._modelCurveIdOpacity ??= N.getIdManager().getId(nu), this._motionBehavior === 1 && this._previousLoopState !== this._isLoop && (this.adjustEndTime(r), this._previousLoopState = this._isLoop);
		let i = t - r.getStartTime();
		i < 0 && (i = 0);
		let a = Number.MAX_VALUE, o = Number.MAX_VALUE, s = 0, c = 0;
		this._eyeBlinkParameterIds.getSize() > 64 && st("too many eye blink targets : {0}", this._eyeBlinkParameterIds.getSize()), this._lipSyncParameterIds.getSize() > 64 && st("too many lip sync targets : {0}", this._lipSyncParameterIds.getSize());
		let l = this._fadeInSeconds <= 0 ? 1 : W.getEasingSine((t - r.getFadeInStartTime()) / this._fadeInSeconds), u = this._fadeOutSeconds <= 0 || r.getEndTime() < 0 ? 1 : W.getEasingSine((r.getEndTime() - t) / this._fadeOutSeconds), d, f, p, m = i, h = this._motionData.duration, g = this._motionBehavior === 1 && this._isLoop;
		if (this._isLoop) for (this._motionBehavior === 1 && (h += 1 / this._motionData.fps); m > h;) m -= h;
		let _ = this._motionData.curves;
		for (f = 0; f < this._motionData.curveCount && _.at(f).type == G.CubismMotionCurveTarget_Model; ++f) d = cu(this._motionData, f, m, g, h), _.at(f).id == this._modelCurveIdEyeBlink ? o = d : _.at(f).id == this._modelCurveIdLipSync ? a = d : _.at(f).id == this._modelCurveIdOpacity && (this._modelOpacity = d, e.setModelOapcity(this.getModelOpacityValue()));
		for (; f < this._motionData.curveCount && _.at(f).type == G.CubismMotionCurveTarget_Parameter; ++f) {
			if ((p = e.getParameterIndex(_.at(f).id)) == -1) continue;
			let i = e.getParameterValueByIndex(p), ee;
			if (d = cu(this._motionData, f, m, g, h), o != Number.MAX_VALUE) {
				for (let e = 0; e < this._eyeBlinkParameterIds.getSize() && e < 64; ++e) if (this._eyeBlinkParameterIds.at(e) == _.at(f).id) {
					d *= o, c |= 1 << e;
					break;
				}
			}
			if (a != Number.MAX_VALUE) {
				for (let e = 0; e < this._lipSyncParameterIds.getSize() && e < 64; ++e) if (this._lipSyncParameterIds.at(e) == _.at(f).id) {
					d += a, s |= 1 << e;
					break;
				}
			}
			if (e.isRepeat(p) && (d = e.getParameterRepeatValue(p, d)), _.at(f).fadeInTime < 0 && _.at(f).fadeOutTime < 0) ee = i + (d - i) * n;
			else {
				let e, n;
				e = _.at(f).fadeInTime < 0 ? l : _.at(f).fadeInTime == 0 ? 1 : W.getEasingSine((t - r.getFadeInStartTime()) / _.at(f).fadeInTime), n = _.at(f).fadeOutTime < 0 ? u : _.at(f).fadeOutTime == 0 || r.getEndTime() < 0 ? 1 : W.getEasingSine((r.getEndTime() - t) / _.at(f).fadeOutTime);
				let a = this._weight * e * n;
				ee = i + (d - i) * a;
			}
			e.setParameterValueByIndex(p, ee, 1);
		}
		if (o != Number.MAX_VALUE) for (let t = 0; t < this._eyeBlinkParameterIds.getSize() && t < 64; ++t) {
			let r = e.getParameterValueById(this._eyeBlinkParameterIds.at(t));
			if (c >> t & 1) continue;
			let i = r + (o - r) * n;
			e.setParameterValueById(this._eyeBlinkParameterIds.at(t), i);
		}
		if (a != Number.MAX_VALUE) for (let t = 0; t < this._lipSyncParameterIds.getSize() && t < 64; ++t) {
			let r = e.getParameterValueById(this._lipSyncParameterIds.at(t));
			if (s >> t & 1) continue;
			let i = r + (a - r) * n;
			e.setParameterValueById(this._lipSyncParameterIds.at(t), i);
		}
		for (; f < this._motionData.curveCount && _.at(f).type == G.CubismMotionCurveTarget_PartOpacity; ++f) (p = e.getParameterIndex(_.at(f).id)) != -1 && (d = cu(this._motionData, f, m, g, h), e.setParameterValueByIndex(p, d));
		i >= h && (this._isLoop ? this.updateForNextLoop(r, t, m) : (this._onFinishedMotion && this._onFinishedMotion(this), r.setIsFinished(!0))), this._lastWeight = n;
	}
	setIsLoop(e) {
		E("setIsLoop() is a deprecated function. Please use setLoop()."), this._isLoop = e;
	}
	isLoop() {
		return E("isLoop() is a deprecated function. Please use getLoop()."), this._isLoop;
	}
	setIsLoopFadeIn(e) {
		E("setIsLoopFadeIn() is a deprecated function. Please use setLoopFadeIn()."), this._isLoopFadeIn = e;
	}
	isLoopFadeIn() {
		return E("isLoopFadeIn() is a deprecated function. Please use getLoopFadeIn()."), this._isLoopFadeIn;
	}
	setMotionBehavior(e) {
		this._motionBehavior = e;
	}
	getMotionBehavior() {
		return this._motionBehavior;
	}
	getDuration() {
		return this._isLoop ? -1 : this._loopDurationSeconds;
	}
	getLoopDuration() {
		return this._loopDurationSeconds;
	}
	setParameterFadeInTime(e, t) {
		let n = this._motionData.curves;
		for (let r = 0; r < this._motionData.curveCount; ++r) if (e == n.at(r).id) {
			n.at(r).fadeInTime = t;
			return;
		}
	}
	setParameterFadeOutTime(e, t) {
		let n = this._motionData.curves;
		for (let r = 0; r < this._motionData.curveCount; ++r) if (e == n.at(r).id) {
			n.at(r).fadeOutTime = t;
			return;
		}
	}
	getParameterFadeInTime(e) {
		let t = this._motionData.curves;
		for (let n = 0; n < this._motionData.curveCount; ++n) if (e == t.at(n).id) return t.at(n).fadeInTime;
		return -1;
	}
	getParameterFadeOutTime(e) {
		let t = this._motionData.curves;
		for (let n = 0; n < this._motionData.curveCount; ++n) if (e == t.at(n).id) return t.at(n).fadeOutTime;
		return -1;
	}
	setEffectIds(e, t) {
		this._eyeBlinkParameterIds = e, this._lipSyncParameterIds = t;
	}
	release() {
		this._motionData = void 0, this._motionData = null;
	}
	updateForNextLoop(e, t, n) {
		switch (this._motionBehavior) {
			case 1:
			default:
				e.setStartTime(t - n), this._isLoopFadeIn && e.setFadeInStartTime(t - n), this._onFinishedMotion != null && this._onFinishedMotion(this);
				break;
			case 0: e.setStartTime(t), this._isLoopFadeIn && e.setFadeInStartTime(t);
		}
	}
	parse(e, t, n = !1) {
		let r = new fl(e, t);
		if (!r) {
			r.release(), r = void 0;
			return;
		}
		if (n && !r.hasConsistency()) {
			r.release(), D("Inconsistent motion3.json.");
			return;
		}
		this._motionData = new dc(), this._motionData.duration = r.getMotionDuration(), this._motionData.loop = r.isMotionLoop(), this._motionData.curveCount = r.getMotionCurveCount(), this._motionData.fps = r.getMotionFps(), this._motionData.eventCount = r.getEventCount();
		let i = r.getEvaluationOptionFlag(pl.EvaluationOptionFlag_AreBeziersRistricted);
		this._fadeInSeconds = r.isExistMotionFadeInTime() ? r.getMotionFadeInTime() < 0 ? 1 : r.getMotionFadeInTime() : 1, this._fadeOutSeconds = r.isExistMotionFadeOutTime() ? r.getMotionFadeOutTime() < 0 ? 1 : r.getMotionFadeOutTime() : 1, this._motionData.curves.updateSize(this._motionData.curveCount, lc, !0), this._motionData.segments.updateSize(r.getMotionTotalSegmentCount(), cc, !0), this._motionData.points.updateSize(r.getMotionTotalPointCount(), sc, !0), this._motionData.events.updateSize(this._motionData.eventCount, uc, !0);
		let a = 0, o = 0;
		for (let e = 0; e < this._motionData.curveCount; ++e) {
			r.getMotionCurveTarget(e) == _l ? this._motionData.curves.at(e).type = G.CubismMotionCurveTarget_Model : r.getMotionCurveTarget(e) == eu ? this._motionData.curves.at(e).type = G.CubismMotionCurveTarget_Parameter : r.getMotionCurveTarget(e) == tu ? this._motionData.curves.at(e).type = G.CubismMotionCurveTarget_PartOpacity : E("Warning : Unable to get segment type from Curve! The number of \"CurveCount\" may be incorrect!"), this._motionData.curves.at(e).id = r.getMotionCurveId(e), this._motionData.curves.at(e).baseSegmentIndex = o, this._motionData.curves.at(e).fadeInTime = r.isExistMotionCurveFadeInTime(e) ? r.getMotionCurveFadeInTime(e) : -1, this._motionData.curves.at(e).fadeOutTime = r.isExistMotionCurveFadeOutTime(e) ? r.getMotionCurveFadeOutTime(e) : -1;
			for (let t = 0; t < r.getMotionCurveSegmentCount(e);) {
				switch (t == 0 ? (this._motionData.segments.at(o).basePointIndex = a, this._motionData.points.at(a).time = r.getMotionCurveSegment(e, t), this._motionData.points.at(a).value = r.getMotionCurveSegment(e, t + 1), a += 1, t += 2) : this._motionData.segments.at(o).basePointIndex = a - 1, r.getMotionCurveSegment(e, t)) {
					case K.CubismMotionSegmentType_Linear:
						this._motionData.segments.at(o).segmentType = K.CubismMotionSegmentType_Linear, this._motionData.segments.at(o).evaluate = ru, this._motionData.points.at(a).time = r.getMotionCurveSegment(e, t + 1), this._motionData.points.at(a).value = r.getMotionCurveSegment(e, t + 2), a += 1, t += 3;
						break;
					case K.CubismMotionSegmentType_Bezier:
						this._motionData.segments.at(o).segmentType = K.CubismMotionSegmentType_Bezier, i ? this._motionData.segments.at(o).evaluate = iu : this._motionData.segments.at(o).evaluate = au, this._motionData.points.at(a).time = r.getMotionCurveSegment(e, t + 1), this._motionData.points.at(a).value = r.getMotionCurveSegment(e, t + 2), this._motionData.points.at(a + 1).time = r.getMotionCurveSegment(e, t + 3), this._motionData.points.at(a + 1).value = r.getMotionCurveSegment(e, t + 4), this._motionData.points.at(a + 2).time = r.getMotionCurveSegment(e, t + 5), this._motionData.points.at(a + 2).value = r.getMotionCurveSegment(e, t + 6), a += 3, t += 7;
						break;
					case K.CubismMotionSegmentType_Stepped:
						this._motionData.segments.at(o).segmentType = K.CubismMotionSegmentType_Stepped, this._motionData.segments.at(o).evaluate = ou, this._motionData.points.at(a).time = r.getMotionCurveSegment(e, t + 1), this._motionData.points.at(a).value = r.getMotionCurveSegment(e, t + 2), a += 1, t += 3;
						break;
					case K.CubismMotionSegmentType_InverseStepped:
						this._motionData.segments.at(o).segmentType = K.CubismMotionSegmentType_InverseStepped, this._motionData.segments.at(o).evaluate = su, this._motionData.points.at(a).time = r.getMotionCurveSegment(e, t + 1), this._motionData.points.at(a).value = r.getMotionCurveSegment(e, t + 2), a += 1, t += 3;
						break;
					default: T(0);
				}
				++this._motionData.curves.at(e).segmentCount, ++o;
			}
		}
		for (let e = 0; e < r.getEventCount(); ++e) this._motionData.events.at(e).fireTime = r.getEventTime(e), this._motionData.events.at(e).value = r.getEventValue(e);
		r.release(), r = void 0, r = null;
	}
	getFiredEvent(e, t) {
		this._firedEventValues.updateSize(0);
		for (let n = 0; n < this._motionData.eventCount; ++n) this._motionData.events.at(n).fireTime > e && this._motionData.events.at(n).fireTime <= t && this._firedEventValues.pushBack(new S(this._motionData.events.at(n).value.s));
		return this._firedEventValues;
	}
	isExistModelOpacity() {
		for (let e = 0; e < this._motionData.curveCount; e++) {
			let t = this._motionData.curves.at(e);
			if (t.type == G.CubismMotionCurveTarget_Model && t.id.getString().s.localeCompare(nu) == 0) return !0;
		}
		return !1;
	}
	getModelOpacityIndex() {
		if (this.isExistModelOpacity()) for (let e = 0; e < this._motionData.curveCount; e++) {
			let t = this._motionData.curves.at(e);
			if (t.type == G.CubismMotionCurveTarget_Model && t.id.getString().s.localeCompare(nu) == 0) return e;
		}
		return -1;
	}
	getModelOpacityId(e) {
		if (e != -1) {
			let t = this._motionData.curves.at(e);
			if (t.type == G.CubismMotionCurveTarget_Model && t.id.getString().s.localeCompare(nu) == 0) return N.getIdManager().getId(t.id.getString().s);
		}
		return null;
	}
	getModelOpacityValue() {
		return this._modelOpacity;
	}
	setDebugMode(e) {
		this._debugMode = e;
	}
}, uu;
{
	let e = uu ||= {};
	e.CubismMotion = lu;
}
function du(e, t, n) {
	let r = e.startMotion(n, !1), i = e.getCubismMotionQueueEntry(r);
	if (!i) return !1;
	i.setStartTime(0), i.setFadeInStartTime(0);
	let a = n.getDuration(), o = i.getStartTime() + a;
	return n.doUpdateParameters(t.coreModel, o, 1, i), i.setIsFinished(!0), !0;
}
var fu = class extends ni {
	constructor(e) {
		super(e), y(this, "definitions"), y(this, "groups", { idle: "Idle" }), y(this, "motionDataType", "arraybuffer"), y(this, "queueManager", new rc()), y(this, "expressionManager"), y(this, "eyeBlinkIds"), y(this, "lipSyncIds", ["ParamMouthOpenY"]), this.definitions = e.settings.motions ?? {}, this.eyeBlinkIds = e.settings.getEyeBlinkParameters() || [];
		let t = e.settings.getLipSyncParameters();
		t?.length && (this.lipSyncIds = t), this.init(e.options);
	}
	init(e) {
		super.init(e), this.settings.expressions && (this.expressionManager = new oc(this.settings, e)), this.queueManager.setEventCallback((e, t) => {
			let n = typeof t == "string" ? t : typeof t == "number" ? String(t) : t && typeof t == "object" ? t.s : "undefined";
			this.emit("motion:" + n);
		});
	}
	isFinished() {
		return this.queueManager.isFinished();
	}
	_startMotion(e, t, n, r) {
		if (e.setFinishedMotionHandler(t), e.setLoop(r ?? e._motionData.loop), n && n.length > 0) {
			let t = e._motionData.curves, r = function(e) {
				return pu(e) ? new x() : [];
			}(t), i = mu(t);
			for (let e = 0; e < i; e++) {
				let i = hu(t, e);
				if (!i) continue;
				let a = gu(i);
				a && n.includes(a) || _u(r, i);
			}
			e._motionData.curves = r, e._motionData.curveCount = mu(r);
		}
		return this.queueManager.stopAllMotions(), this.queueManager.startMotion(e, !1);
	}
	_stopAllMotions() {
		this.queueManager.stopAllMotions();
	}
	createMotion(e, t, n) {
		let r = !!this.parent.options.checkMotionConsistency, i = lu.create(e, e.byteLength, void 0, void 0, r), a = new fl(e, e.byteLength);
		i.setLoop(a.isMotionLoop());
		let o = (t === this.groups.idle ? P.idleMotionFadingDuration : P.motionFadingDuration) / 1e3;
		return a.getMotionFadeInTime() === void 0 && i.setFadeInTime(n.FadeInTime > 0 ? n.FadeInTime : o), a.getMotionFadeOutTime() === void 0 && i.setFadeOutTime(n.FadeOutTime > 0 ? n.FadeOutTime : o), i.setEffectIds(this.createIdVector(this.eyeBlinkIds), this.createIdVector(this.lipSyncIds)), i;
	}
	getMotionFile(e) {
		return e.File;
	}
	getMotionName(e) {
		return e.File;
	}
	getSoundFile(e) {
		return e.Sound;
	}
	updateParameters(e, t) {
		return this.queueManager.doUpdateMotion(e, t);
	}
	destroy() {
		super.destroy(), this.queueManager.release(), this.queueManager = void 0;
	}
	motionLastFrame(e, t) {
		return b(this, arguments, function* (e, t, { expression: n = void 0 } = {}) {
			let r = yield this.getMotionAndApplyExpression(e, t, n);
			return r ? (this.playing = !0, du(this.queueManager, this.parent, r), this.playing = !1, !0) : !1;
		});
	}
	createIdVector(e) {
		let t = new x(), n = N.getIdManager();
		for (let r of e) t.pushBack(n.getId(r));
		return t;
	}
};
function pu(e) {
	return typeof e.pushBack == "function";
}
function mu(e) {
	return pu(e) ? e.getSize() : e.length;
}
function hu(e, t) {
	return pu(e) ? e.at(t) : e[t];
}
function gu(e) {
	if (!e || typeof e != "object") return;
	let t = e.id;
	if (typeof t == "string") return t;
	if (t && typeof t.getString == "function") return t.getString().s;
}
function _u(e, t) {
	pu(e) ? e.pushBack(t) : e.push(t);
}
var ed = class extends se {
	constructor(e) {
		super(), y(this, "tag"), y(this, "manager"), y(this, "settings"), y(this, "state", new ur()), y(this, "playing", !1), y(this, "destroyed", !1), y(this, "parent"), this.settings = e.settings, this.tag = `ParallelMotionManager(${this.settings.name})`, this.state.tag = this.tag, this.manager = e.motionManager, this.parent = e;
	}
	startMotion(e, t) {
		return b(this, arguments, function* (e, t, n = I.NORMAL, r = {}) {
			let { ignoreParamIds: i = [], loop: a } = Array.isArray(r) ? {
				ignoreParamIds: r,
				loop: void 0
			} : r;
			if (!this.state.reserve(e, t, n)) return !1;
			let o = this.manager.definitions[e]?.[t];
			if (!o) return !1;
			let s = yield this.manager.loadMotion(e, t);
			return this.state.start(s, e, t, n) ? (F.log(this.tag, "Start motion:", this.getMotionName(o)), this.emit("motionStart", e, t, void 0), this.playing = !0, this._startMotion(s, void 0, i, a), !0) : !1;
		});
	}
	startRandomMotion(e, t) {
		return b(this, arguments, function* (e, t, { loop: n = void 0 } = {}) {
			let r = this.manager.definitions[e];
			if (r?.length) {
				let i = [], a = this.manager.motionGroups[e] ?? [];
				for (let t = 0; t < r.length; t++) a[t] !== null && !this.state.isActive(e, t) && i.push(t);
				if (i.length) {
					let r = i[Math.floor(Math.random() * i.length)];
					return this.startMotion(e, r, t, { loop: n });
				}
			}
			return !1;
		});
	}
	stopAllMotions() {
		this._stopAllMotions(), this.state.reset();
	}
	update(e, t) {
		return this.isFinished() && (this.playing && (this.playing = !1, this.emit("motionFinish")), this.state.complete()), this.updateParameters(e, t);
	}
	destroy() {
		this.destroyed = !0, this.emit("destroy"), this.stopAllMotions();
	}
}, td = class extends ed {
	constructor(e) {
		super(e), y(this, "queueManager", new rc()), this.init();
	}
	init() {
		this.queueManager.setEventCallback((e, t) => {
			let n = typeof t == "string" ? t : typeof t == "number" ? String(t) : t && typeof t == "object" ? t.s : "undefined";
			this.emit("motion:" + n);
		});
	}
	isFinished() {
		return this.queueManager.isFinished();
	}
	_startMotion(e, t, n, r) {
		if (e.setFinishedMotionHandler(t), e.setLoop(r ?? e._motionData.loop), n && n.length > 0) {
			let t = e._motionData.curves, r = function(e) {
				return nd(e) ? new x() : [];
			}(t), i = rd(t);
			for (let e = 0; e < i; e++) {
				let i = id(t, e);
				if (!i) continue;
				let a = ad(i);
				a && n.includes(a) || od(r, i);
			}
			e._motionData.curves = r, e._motionData.curveCount = rd(r);
		}
		return this.queueManager.stopAllMotions(), this.queueManager.startMotion(e, !1);
	}
	_stopAllMotions() {
		this.queueManager.stopAllMotions();
	}
	updateParameters(e, t) {
		return this.queueManager.doUpdateMotion(e, t);
	}
	getMotionName(e) {
		return e.File;
	}
	destroy() {
		super.destroy(), this.queueManager.release(), this.queueManager = void 0;
	}
	playMotionLastFrame(e, t) {
		return b(this, null, function* () {
			if (!this.state.reserve(e, t, I.FORCE)) return !1;
			let n = this.manager.definitions[e]?.[t];
			if (!n) return !1;
			let r = yield this.manager.loadMotion(e, t);
			return this.state.start(r, e, t, I.FORCE) ? (F.log(this.tag, "Start motion:", this.getMotionName(n)), this.emit("motionStart", e, t, void 0), this.playing = !0, this.queueManager.stopAllMotions(), du(this.queueManager, this.parent, r) ? (this.playing = !1, !0) : (this.playing = !1, !1)) : !1;
		});
	}
};
function nd(e) {
	return typeof e.pushBack == "function";
}
function rd(e) {
	return nd(e) ? e.getSize() : e.length;
}
function id(e, t) {
	return nd(e) ? e.at(t) : e[t];
}
function ad(e) {
	if (!e || typeof e != "object") return;
	let t = e.id;
	if (typeof t == "string") return t;
	if (t && typeof t.getString == "function") return t.getString().s;
}
function od(e, t) {
	nd(e) ? e.pushBack(t) : e.push(t);
}
var X = Object.freeze({
	HitAreaPrefix: "HitArea",
	HitAreaHead: "Head",
	HitAreaBody: "Body",
	PartsIdCore: "Parts01Core",
	PartsArmPrefix: "Parts01Arm_",
	PartsArmLPrefix: "Parts01ArmL_",
	PartsArmRPrefix: "Parts01ArmR_",
	ParamAngleX: "ParamAngleX",
	ParamAngleY: "ParamAngleY",
	ParamAngleZ: "ParamAngleZ",
	ParamEyeLOpen: "ParamEyeLOpen",
	ParamEyeLSmile: "ParamEyeLSmile",
	ParamEyeROpen: "ParamEyeROpen",
	ParamEyeRSmile: "ParamEyeRSmile",
	ParamEyeBallX: "ParamEyeBallX",
	ParamEyeBallY: "ParamEyeBallY",
	ParamEyeBallForm: "ParamEyeBallForm",
	ParamBrowLY: "ParamBrowLY",
	ParamBrowRY: "ParamBrowRY",
	ParamBrowLX: "ParamBrowLX",
	ParamBrowRX: "ParamBrowRX",
	ParamBrowLAngle: "ParamBrowLAngle",
	ParamBrowRAngle: "ParamBrowRAngle",
	ParamBrowLForm: "ParamBrowLForm",
	ParamBrowRForm: "ParamBrowRForm",
	ParamMouthForm: "ParamMouthForm",
	ParamMouthOpenY: "ParamMouthOpenY",
	ParamCheek: "ParamCheek",
	ParamBodyAngleX: "ParamBodyAngleX",
	ParamBodyAngleY: "ParamBodyAngleY",
	ParamBodyAngleZ: "ParamBodyAngleZ",
	ParamBreath: "ParamBreath",
	ParamArmLA: "ParamArmLA",
	ParamArmRA: "ParamArmRA",
	ParamArmLB: "ParamArmLB",
	ParamArmRB: "ParamArmRB",
	ParamHandL: "ParamHandL",
	ParamHandR: "ParamHandR",
	ParamHairFront: "ParamHairFront",
	ParamHairSide: "ParamHairSide",
	ParamHairBack: "ParamHairBack",
	ParamHairFluffy: "ParamHairFluffy",
	ParamShoulderY: "ParamShoulderY",
	ParamBustX: "ParamBustX",
	ParamBustY: "ParamBustY",
	ParamBaseX: "ParamBaseX",
	ParamBaseY: "ParamBaseY",
	ParamNONE: "NONE:"
}), sd;
{
	let e = sd ||= {};
	e.HitAreaBody = X.HitAreaBody, e.HitAreaHead = X.HitAreaHead, e.HitAreaPrefix = X.HitAreaPrefix, e.ParamAngleX = X.ParamAngleX, e.ParamAngleY = X.ParamAngleY, e.ParamAngleZ = X.ParamAngleZ, e.ParamArmLA = X.ParamArmLA, e.ParamArmLB = X.ParamArmLB, e.ParamArmRA = X.ParamArmRA, e.ParamArmRB = X.ParamArmRB, e.ParamBaseX = X.ParamBaseX, e.ParamBaseY = X.ParamBaseY, e.ParamBodyAngleX = X.ParamBodyAngleX, e.ParamBodyAngleY = X.ParamBodyAngleY, e.ParamBodyAngleZ = X.ParamBodyAngleZ, e.ParamBreath = X.ParamBreath, e.ParamBrowLAngle = X.ParamBrowLAngle, e.ParamBrowLForm = X.ParamBrowLForm, e.ParamBrowLX = X.ParamBrowLX, e.ParamBrowLY = X.ParamBrowLY, e.ParamBrowRAngle = X.ParamBrowRAngle, e.ParamBrowRForm = X.ParamBrowRForm, e.ParamBrowRX = X.ParamBrowRX, e.ParamBrowRY = X.ParamBrowRY, e.ParamBustX = X.ParamBustX, e.ParamBustY = X.ParamBustY, e.ParamCheek = X.ParamCheek, e.ParamEyeBallForm = X.ParamEyeBallForm, e.ParamEyeBallX = X.ParamEyeBallX, e.ParamEyeBallY = X.ParamEyeBallY, e.ParamEyeLOpen = X.ParamEyeLOpen, e.ParamEyeLSmile = X.ParamEyeLSmile, e.ParamEyeROpen = X.ParamEyeROpen, e.ParamEyeRSmile = X.ParamEyeRSmile, e.ParamHairBack = X.ParamHairBack, e.ParamHairFluffy = X.ParamHairFluffy, e.ParamHairFront = X.ParamHairFront, e.ParamHairSide = X.ParamHairSide, e.ParamHandL = X.ParamHandL, e.ParamHandR = X.ParamHandR, e.ParamMouthForm = X.ParamMouthForm, e.ParamMouthOpenY = X.ParamMouthOpenY, e.ParamNONE = X.ParamNONE, e.ParamShoulderY = X.ParamShoulderY, e.PartsArmLPrefix = X.PartsArmLPrefix, e.PartsArmPrefix = X.PartsArmPrefix, e.PartsArmRPrefix = X.PartsArmRPrefix, e.PartsIdCore = X.PartsIdCore;
}
var cd = class e {
	static create() {
		return new e();
	}
	static delete(e) {}
	setParameters(e) {
		this._breathParameters = e;
	}
	getParameters() {
		return this._breathParameters;
	}
	updateParameters(e, t) {
		this._currentTime += t;
		let n = this._currentTime * 2 * Math.PI;
		for (let t = 0; t < this._breathParameters.getSize(); ++t) {
			let r = this._breathParameters.at(t);
			e.addParameterValueById(r.parameterId, r.offset + r.peak * Math.sin(n / r.cycle), r.weight);
		}
	}
	constructor() {
		this._currentTime = 0;
	}
}, ld = class {
	constructor(e, t, n, r, i) {
		this.parameterId = e ?? null, this.offset = t ?? 0, this.peak = n ?? 0, this.cycle = r ?? 0, this.weight = i ?? 0;
	}
}, ud;
{
	let e = ud ||= {};
	e.BreathParameterData = ld, e.CubismBreath = cd;
}
var dd = class e {
	static create(t = null) {
		return new e(t);
	}
	static delete(e) {}
	setBlinkingInterval(e) {
		this._blinkingIntervalSeconds = e;
	}
	setBlinkingSetting(e, t, n) {
		this._closingSeconds = e, this._closedSeconds = t, this._openingSeconds = n;
	}
	setParameterIds(e) {
		this._parameterIds = e;
	}
	getParameterIds() {
		return this._parameterIds;
	}
	updateParameters(t, n) {
		this._userTimeSeconds += n;
		let r, i = 0;
		switch (this._blinkingState) {
			case 2:
				(i = (this._userTimeSeconds - this._stateStartTimeSeconds) / this._closingSeconds) >= 1 && (i = 1, this._blinkingState = 3, this._stateStartTimeSeconds = this._userTimeSeconds), r = 1 - i;
				break;
			case 3:
				(i = (this._userTimeSeconds - this._stateStartTimeSeconds) / this._closedSeconds) >= 1 && (this._blinkingState = 4, this._stateStartTimeSeconds = this._userTimeSeconds), r = 0;
				break;
			case 4:
				(i = (this._userTimeSeconds - this._stateStartTimeSeconds) / this._openingSeconds) >= 1 && (i = 1, this._blinkingState = 1, this._nextBlinkingTime = this.determinNextBlinkingTiming()), r = i;
				break;
			case 1:
				this._nextBlinkingTime < this._userTimeSeconds && (this._blinkingState = 2, this._stateStartTimeSeconds = this._userTimeSeconds), r = 1;
				break;
			default: this._blinkingState = 1, this._nextBlinkingTime = this.determinNextBlinkingTiming(), r = 1;
		}
		e.CloseIfZero || (r = -r);
		for (let e = 0; e < this._parameterIds.getSize(); ++e) t.setParameterValueById(this._parameterIds.at(e), r);
	}
	constructor(e) {
		if (this._blinkingState = 0, this._nextBlinkingTime = 0, this._stateStartTimeSeconds = 0, this._blinkingIntervalSeconds = 4, this._closingSeconds = .1, this._closedSeconds = .05, this._openingSeconds = .15, this._userTimeSeconds = 0, this._parameterIds = new x(), e != null) for (let t = 0; t < e.getEyeBlinkParameterCount(); ++t) this._parameterIds.pushBack(e.getEyeBlinkParameterId(t));
	}
	determinNextBlinkingTiming() {
		let e = Math.random();
		return this._userTimeSeconds + e * (2 * this._blinkingIntervalSeconds - 1);
	}
};
dd.CloseIfZero = !0;
var fd = dd, pd = /* @__PURE__ */ ((e) => (e[e.EyeState_First = 0] = "EyeState_First", e[e.EyeState_Interval = 1] = "EyeState_Interval", e[e.EyeState_Closing = 2] = "EyeState_Closing", e[e.EyeState_Closed = 3] = "EyeState_Closed", e[e.EyeState_Opening = 4] = "EyeState_Opening", e))(pd || {}), md;
{
	let e = md ||= {};
	e.CubismEyeBlink = fd, e.EyeState = pd;
}
var hd = 4, gd = 36, _d = 32, ef = class {
	constructor(e) {
		this._renderTextureCount = 0, this._clippingMaskBufferSize = 256, this._clippingContextListForMask = new x(), this._clippingContextListForDraw = new x(), this._channelColors = new x(), this._tmpBoundsOnModel = new _e(), this._tmpMatrix = new he(), this._tmpMatrixForMask = new he(), this._tmpMatrixForDraw = new he(), this._clippingContexttConstructor = e;
		let t = new w();
		t.r = 1, t.g = 0, t.b = 0, t.a = 0, this._channelColors.pushBack(t), t = new w(), t.r = 0, t.g = 1, t.b = 0, t.a = 0, this._channelColors.pushBack(t), t = new w(), t.r = 0, t.g = 0, t.b = 1, t.a = 0, this._channelColors.pushBack(t), t = new w(), t.r = 0, t.g = 0, t.b = 0, t.a = 1, this._channelColors.pushBack(t);
	}
	release() {
		for (let e = 0; e < this._clippingContextListForMask.getSize(); e++) this._clippingContextListForMask.at(e) && (this._clippingContextListForMask.at(e).release(), this._clippingContextListForMask.set(e, void 0)), this._clippingContextListForMask.set(e, null);
		this._clippingContextListForMask = null;
		for (let e = 0; e < this._clippingContextListForDraw.getSize(); e++) this._clippingContextListForDraw.set(e, null);
		this._clippingContextListForDraw = null;
		for (let e = 0; e < this._channelColors.getSize(); e++) this._channelColors.set(e, null);
		this._channelColors = null, this._clearedFrameBufferFlags != null && this._clearedFrameBufferFlags.clear(), this._clearedFrameBufferFlags = null;
	}
	initialize(e, t) {
		t % 1 != 0 && (E("The number of render textures must be specified as an integer. The decimal point is rounded down and corrected to an integer."), t = ~~t), t < 1 && E("The number of render textures must be an integer greater than or equal to 1. Set the number of render textures to 1."), this._renderTextureCount = t < 1 ? 1 : t, this._clearedFrameBufferFlags = new x(this._renderTextureCount);
		for (let t = 0; t < e.getDrawableCount(); t++) {
			if (e.getDrawableMaskCounts()[t] <= 0) {
				this._clippingContextListForDraw.pushBack(null);
				continue;
			}
			let n = this.findSameClip(e.getDrawableMasks()[t], e.getDrawableMaskCounts()[t]);
			n ?? (n = new this._clippingContexttConstructor(this, e.getDrawableMasks()[t], e.getDrawableMaskCounts()[t]), this._clippingContextListForMask.pushBack(n)), n.addClippedDrawable(t), this._clippingContextListForDraw.pushBack(n);
		}
	}
	findSameClip(e, t) {
		for (let n = 0; n < this._clippingContextListForMask.getSize(); n++) {
			let r = this._clippingContextListForMask.at(n), i = r._clippingIdCount;
			if (i != t) continue;
			let a = 0;
			for (let t = 0; t < i; t++) {
				let n = r._clippingIdList[t];
				for (let t = 0; t < i; t++) if (e[t] == n) {
					a++;
					break;
				}
			}
			if (a == i) return r;
		}
		return null;
	}
	setupMatrixForHighPrecision(e, t) {
		let n = 0;
		for (let t = 0; t < this._clippingContextListForMask.getSize(); t++) {
			let r = this._clippingContextListForMask.at(t);
			this.calcClippedDrawTotalBounds(e, r), r._isUsing && n++;
		}
		if (n > 0) {
			if (this.setupLayoutBounds(0), this._clearedFrameBufferFlags.getSize() != this._renderTextureCount) {
				this._clearedFrameBufferFlags.clear();
				for (let e = 0; e < this._renderTextureCount; e++) this._clearedFrameBufferFlags.pushBack(!1);
			} else for (let e = 0; e < this._renderTextureCount; e++) this._clearedFrameBufferFlags.set(e, !1);
			for (let n = 0; n < this._clippingContextListForMask.getSize(); n++) {
				let r = this._clippingContextListForMask.at(n), i = r._allClippedDrawRect, a = r._layoutBounds, o = 0, s = 0, c = e.getPixelsPerUnit(), l = r.getClippingManager().getClippingMaskBufferSize(), u = a.width * l, d = a.height * l;
				this._tmpBoundsOnModel.setRect(i), this._tmpBoundsOnModel.width * c > u ? (this._tmpBoundsOnModel.expand(i.width * .05, 0), o = a.width / this._tmpBoundsOnModel.width) : o = c / u, this._tmpBoundsOnModel.height * c > d ? (this._tmpBoundsOnModel.expand(0, i.height * .05), s = a.height / this._tmpBoundsOnModel.height) : s = c / d, this.createMatrixForMask(t, a, o, s), r._matrixForMask.setMatrix(this._tmpMatrixForMask.getArray()), r._matrixForDraw.setMatrix(this._tmpMatrixForDraw.getArray());
			}
		}
	}
	createMatrixForMask(e, t, n, r) {
		this._tmpMatrix.loadIdentity(), this._tmpMatrix.translateRelative(-1, -1), this._tmpMatrix.scaleRelative(2, 2), this._tmpMatrix.translateRelative(t.x, t.y), this._tmpMatrix.scaleRelative(n, r), this._tmpMatrix.translateRelative(-this._tmpBoundsOnModel.x, -this._tmpBoundsOnModel.y), this._tmpMatrixForMask.setMatrix(this._tmpMatrix.getArray()), this._tmpMatrix.loadIdentity(), this._tmpMatrix.translateRelative(t.x, t.y * (e ? -1 : 1)), this._tmpMatrix.scaleRelative(n, r * (e ? -1 : 1)), this._tmpMatrix.translateRelative(-this._tmpBoundsOnModel.x, -this._tmpBoundsOnModel.y), this._tmpMatrixForDraw.setMatrix(this._tmpMatrix.getArray());
	}
	setupLayoutBounds(e) {
		let t = this._renderTextureCount <= 1 ? gd : _d * this._renderTextureCount;
		if (e <= 0 || e > t) {
			e > t && D("not supported mask count : {0}\n[Details] render texture count : {1}, mask count : {2}", e - t, this._renderTextureCount, e);
			for (let e = 0; e < this._clippingContextListForMask.getSize(); e++) {
				let t = this._clippingContextListForMask.at(e);
				t._layoutChannelIndex = 0, t._layoutBounds.x = 0, t._layoutBounds.y = 0, t._layoutBounds.width = 1, t._layoutBounds.height = 1, t._bufferIndex = 0;
			}
			return;
		}
		let n = this._renderTextureCount <= 1 ? 9 : 8, r = e / this._renderTextureCount, i = e % this._renderTextureCount;
		r = Math.ceil(r);
		let a = r / hd, o = r % hd;
		a = ~~a;
		let s = 0;
		for (let r = 0; r < this._renderTextureCount; r++) for (let c = 0; c < hd; c++) {
			let l = a + +(c < o), u = o + (a < 1 ? -1 : 0);
			if (c == u && i > 0 && (l -= r < i ? 0 : 1), l != 0) {
				if (l == 1) {
					let e = this._clippingContextListForMask.at(s++);
					e._layoutChannelIndex = c, e._layoutBounds.x = 0, e._layoutBounds.y = 0, e._layoutBounds.width = 1, e._layoutBounds.height = 1, e._bufferIndex = r;
				} else if (l == 2) for (let e = 0; e < l; e++) {
					let t = e % 2;
					t = ~~t;
					let n = this._clippingContextListForMask.at(s++);
					n._layoutChannelIndex = c, n._layoutBounds.x = t * .5, n._layoutBounds.y = 0, n._layoutBounds.width = .5, n._layoutBounds.height = 1, n._bufferIndex = r;
				}
				else if (l <= 4) for (let e = 0; e < l; e++) {
					let t = e % 2, n = e / 2;
					t = ~~t, n = ~~n;
					let i = this._clippingContextListForMask.at(s++);
					i._layoutChannelIndex = c, i._layoutBounds.x = t * .5, i._layoutBounds.y = n * .5, i._layoutBounds.width = .5, i._layoutBounds.height = .5, i._bufferIndex = r;
				}
				else if (l <= n) for (let e = 0; e < l; e++) {
					let t = e % 3, n = e / 3;
					t = ~~t, n = ~~n;
					let i = this._clippingContextListForMask.at(s++);
					i._layoutChannelIndex = c, i._layoutBounds.x = t / 3, i._layoutBounds.y = n / 3, i._layoutBounds.width = 1 / 3, i._layoutBounds.height = 1 / 3, i._bufferIndex = r;
				}
				else {
					D("not supported mask count : {0}\n[Details] render texture count : {1}, mask count : {2}", e - t, this._renderTextureCount, e);
					for (let e = 0; e < l; e++) {
						let e = this._clippingContextListForMask.at(s++);
						e._layoutChannelIndex = 0, e._layoutBounds.x = 0, e._layoutBounds.y = 0, e._layoutBounds.width = 1, e._layoutBounds.height = 1, e._bufferIndex = 0;
					}
				}
			}
		}
	}
	calcClippedDrawTotalBounds(e, t) {
		let n = Number.MAX_VALUE, r = Number.MAX_VALUE, i = Number.MIN_VALUE, a = Number.MIN_VALUE, o = t._clippedDrawableIndexList.length;
		for (let s = 0; s < o; s++) {
			let o = t._clippedDrawableIndexList[s], c = e.getDrawableVertexCount(o), l = e.getDrawableVertices(o), u = Number.MAX_VALUE, d = Number.MAX_VALUE, f = -Number.MAX_VALUE, p = -Number.MAX_VALUE, m = c * fn.vertexStep;
			for (let e = fn.vertexOffset; e < m; e += fn.vertexStep) {
				let t = l[e], n = l[e + 1];
				t < u && (u = t), t > f && (f = t), n < d && (d = n), n > p && (p = n);
			}
			if (u != Number.MAX_VALUE) {
				if (u < n && (n = u), d < r && (r = d), f > i && (i = f), p > a && (a = p), n == Number.MAX_VALUE) t._allClippedDrawRect.x = 0, t._allClippedDrawRect.y = 0, t._allClippedDrawRect.width = 0, t._allClippedDrawRect.height = 0, t._isUsing = !1;
				else {
					t._isUsing = !0;
					let e = i - n, o = a - r;
					t._allClippedDrawRect.x = n, t._allClippedDrawRect.y = r, t._allClippedDrawRect.width = e, t._allClippedDrawRect.height = o;
				}
			}
		}
	}
	getClippingContextListForDraw() {
		return this._clippingContextListForDraw;
	}
	getClippingMaskBufferSize() {
		return this._clippingMaskBufferSize;
	}
	getRenderTextureCount() {
		return this._renderTextureCount;
	}
	getChannelFlagAsColor(e) {
		return this._channelColors.at(e);
	}
	setClippingMaskBufferSize(e) {
		this._clippingMaskBufferSize = e;
	}
}, tf, nf = 10, rf = class {
	constructor() {
		this._shaderSets = new x();
	}
	release() {
		this.releaseShaderProgram();
	}
	setupShaderProgramForDraw(e, t, n) {
		e.isPremultipliedAlpha() || D("NoPremultipliedAlpha is not allowed"), this._shaderSets.getSize() == 0 && this.generateShaders();
		let r, i, a, o, s = e.getClippingContextBufferForDraw() != null, c = t.getDrawableInvertedMaskBit(n), l = s ? c ? 2 : 1 : 0, u;
		switch (t.getDrawableBlendMode(n)) {
			case C.CubismBlendMode_Normal:
			default:
				u = this._shaderSets.at(1 + l), r = this.gl.ONE, i = this.gl.ONE_MINUS_SRC_ALPHA, a = this.gl.ONE, o = this.gl.ONE_MINUS_SRC_ALPHA;
				break;
			case C.CubismBlendMode_Additive:
				u = this._shaderSets.at(4 + l), r = this.gl.ONE, i = this.gl.ONE, a = this.gl.ZERO, o = this.gl.ONE;
				break;
			case C.CubismBlendMode_Multiplicative: u = this._shaderSets.at(7 + l), r = this.gl.DST_COLOR, i = this.gl.ONE_MINUS_SRC_ALPHA, a = this.gl.ZERO, o = this.gl.ONE;
		}
		this.gl.useProgram(u.shaderProgram), e._bufferData.vertex ?? (e._bufferData.vertex = this.gl.createBuffer()), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e._bufferData.vertex);
		let d = t.getDrawableVertices(n);
		this.gl.bufferData(this.gl.ARRAY_BUFFER, d, this.gl.DYNAMIC_DRAW), this.gl.enableVertexAttribArray(u.attributePositionLocation), this.gl.vertexAttribPointer(u.attributePositionLocation, 2, this.gl.FLOAT, !1, 0, 0), e._bufferData.uv ?? (e._bufferData.uv = this.gl.createBuffer()), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e._bufferData.uv);
		let f = t.getDrawableVertexUvs(n);
		if (this.gl.bufferData(this.gl.ARRAY_BUFFER, f, this.gl.DYNAMIC_DRAW), this.gl.enableVertexAttribArray(u.attributeTexCoordLocation), this.gl.vertexAttribPointer(u.attributeTexCoordLocation, 2, this.gl.FLOAT, !1, 0, 0), s) {
			this.gl.activeTexture(this.gl.TEXTURE1);
			let t = e.getClippingContextBufferForDraw().getClippingManager().getColorBuffer().at(e.getClippingContextBufferForDraw()._bufferIndex);
			this.gl.bindTexture(this.gl.TEXTURE_2D, t), this.gl.uniform1i(u.samplerTexture1Location, 1), this.gl.uniformMatrix4fv(u.uniformClipMatrixLocation, !1, e.getClippingContextBufferForDraw()._matrixForDraw.getArray());
			let n = e.getClippingContextBufferForDraw()._layoutChannelIndex, r = e.getClippingContextBufferForDraw().getClippingManager().getChannelFlagAsColor(n);
			this.gl.uniform4f(u.uniformChannelFlagLocation, r.r, r.g, r.b, r.a);
		}
		let p = t.getDrawableTextureIndex(n), m = e.getBindedTextures().getValue(p);
		this.gl.activeTexture(this.gl.TEXTURE0), this.gl.bindTexture(this.gl.TEXTURE_2D, m), this.gl.uniform1i(u.samplerTexture0Location, 0);
		let h = e.getMvpMatrix();
		this.gl.uniformMatrix4fv(u.uniformMatrixLocation, !1, h.getArray());
		let g = e.getModelColorWithOpacity(t.getDrawableOpacity(n)), _ = t.getMultiplyColor(n), ee = t.getScreenColor(n);
		this.gl.uniform4f(u.uniformBaseColorLocation, g.r, g.g, g.b, g.a), this.gl.uniform4f(u.uniformMultiplyColorLocation, _.r, _.g, _.b, _.a), this.gl.uniform4f(u.uniformScreenColorLocation, ee.r, ee.g, ee.b, ee.a), e._bufferData.index ?? (e._bufferData.index = this.gl.createBuffer());
		let te = t.getDrawableVertexIndices(n);
		this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, e._bufferData.index), this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER, te, this.gl.DYNAMIC_DRAW), this.gl.blendFuncSeparate(r, i, a, o);
	}
	setupShaderProgramForMask(e, t, n) {
		e.isPremultipliedAlpha() || D("NoPremultipliedAlpha is not allowed"), this._shaderSets.getSize() == 0 && this.generateShaders();
		let r = this._shaderSets.at(0);
		this.gl.useProgram(r.shaderProgram), e._bufferData.vertex ?? (e._bufferData.vertex = this.gl.createBuffer()), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e._bufferData.vertex);
		let i = t.getDrawableVertices(n);
		this.gl.bufferData(this.gl.ARRAY_BUFFER, i, this.gl.DYNAMIC_DRAW), this.gl.enableVertexAttribArray(r.attributePositionLocation), this.gl.vertexAttribPointer(r.attributePositionLocation, 2, this.gl.FLOAT, !1, 0, 0), e._bufferData.uv ?? (e._bufferData.uv = this.gl.createBuffer()), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e._bufferData.uv);
		let a = t.getDrawableTextureIndex(n), o = e.getBindedTextures().getValue(a);
		this.gl.activeTexture(this.gl.TEXTURE0), this.gl.bindTexture(this.gl.TEXTURE_2D, o), this.gl.uniform1i(r.samplerTexture0Location, 0), e._bufferData.uv ?? (e._bufferData.uv = this.gl.createBuffer()), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e._bufferData.uv);
		let s = t.getDrawableVertexUvs(n);
		this.gl.bufferData(this.gl.ARRAY_BUFFER, s, this.gl.DYNAMIC_DRAW), this.gl.enableVertexAttribArray(r.attributeTexCoordLocation), this.gl.vertexAttribPointer(r.attributeTexCoordLocation, 2, this.gl.FLOAT, !1, 0, 0), e.getClippingContextBufferForMask();
		let c = e.getClippingContextBufferForMask()._layoutChannelIndex, l = e.getClippingContextBufferForMask().getClippingManager().getChannelFlagAsColor(c);
		this.gl.uniform4f(r.uniformChannelFlagLocation, l.r, l.g, l.b, l.a), this.gl.uniformMatrix4fv(r.uniformClipMatrixLocation, !1, e.getClippingContextBufferForMask()._matrixForMask.getArray());
		let u = e.getClippingContextBufferForMask()._layoutBounds;
		this.gl.uniform4f(r.uniformBaseColorLocation, u.x * 2 - 1, u.y * 2 - 1, u.getRight() * 2 - 1, u.getBottom() * 2 - 1);
		let d = t.getMultiplyColor(n), f = t.getScreenColor(n);
		this.gl.uniform4f(r.uniformMultiplyColorLocation, d.r, d.g, d.b, d.a), this.gl.uniform4f(r.uniformScreenColorLocation, f.r, f.g, f.b, f.a);
		let p = this.gl.ZERO, m = this.gl.ONE_MINUS_SRC_COLOR, h = this.gl.ZERO, g = this.gl.ONE_MINUS_SRC_ALPHA;
		e._bufferData.index ?? (e._bufferData.index = this.gl.createBuffer());
		let _ = t.getDrawableVertexIndices(n);
		this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, e._bufferData.index), this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER, _, this.gl.DYNAMIC_DRAW), this.gl.blendFuncSeparate(p, m, h, g);
	}
	releaseShaderProgram() {
		for (let e = 0; e < this._shaderSets.getSize(); e++) this.gl.deleteProgram(this._shaderSets.at(e).shaderProgram), this._shaderSets.at(e).shaderProgram = 0, this._shaderSets.set(e, void 0), this._shaderSets.set(e, null);
	}
	generateShaders() {
		for (let e = 0; e < nf; e++) this._shaderSets.pushBack(new of());
		this._shaderSets.at(0).shaderProgram = this.loadShaderProgram(cf, lf), this._shaderSets.at(1).shaderProgram = this.loadShaderProgram(uf, ff), this._shaderSets.at(2).shaderProgram = this.loadShaderProgram(df, pf), this._shaderSets.at(3).shaderProgram = this.loadShaderProgram(df, mf), this._shaderSets.at(4).shaderProgram = this._shaderSets.at(1).shaderProgram, this._shaderSets.at(5).shaderProgram = this._shaderSets.at(2).shaderProgram, this._shaderSets.at(6).shaderProgram = this._shaderSets.at(3).shaderProgram, this._shaderSets.at(7).shaderProgram = this._shaderSets.at(1).shaderProgram, this._shaderSets.at(8).shaderProgram = this._shaderSets.at(2).shaderProgram, this._shaderSets.at(9).shaderProgram = this._shaderSets.at(3).shaderProgram, this._shaderSets.at(0).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(0).shaderProgram, "a_position"), this._shaderSets.at(0).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(0).shaderProgram, "a_texCoord"), this._shaderSets.at(0).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(0).shaderProgram, "s_texture0"), this._shaderSets.at(0).uniformClipMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(0).shaderProgram, "u_clipMatrix"), this._shaderSets.at(0).uniformChannelFlagLocation = this.gl.getUniformLocation(this._shaderSets.at(0).shaderProgram, "u_channelFlag"), this._shaderSets.at(0).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(0).shaderProgram, "u_baseColor"), this._shaderSets.at(0).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(0).shaderProgram, "u_multiplyColor"), this._shaderSets.at(0).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(0).shaderProgram, "u_screenColor"), this._shaderSets.at(1).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(1).shaderProgram, "a_position"), this._shaderSets.at(1).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(1).shaderProgram, "a_texCoord"), this._shaderSets.at(1).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(1).shaderProgram, "s_texture0"), this._shaderSets.at(1).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(1).shaderProgram, "u_matrix"), this._shaderSets.at(1).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(1).shaderProgram, "u_baseColor"), this._shaderSets.at(1).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(1).shaderProgram, "u_multiplyColor"), this._shaderSets.at(1).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(1).shaderProgram, "u_screenColor"), this._shaderSets.at(2).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(2).shaderProgram, "a_position"), this._shaderSets.at(2).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(2).shaderProgram, "a_texCoord"), this._shaderSets.at(2).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "s_texture0"), this._shaderSets.at(2).samplerTexture1Location = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "s_texture1"), this._shaderSets.at(2).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "u_matrix"), this._shaderSets.at(2).uniformClipMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "u_clipMatrix"), this._shaderSets.at(2).uniformChannelFlagLocation = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "u_channelFlag"), this._shaderSets.at(2).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "u_baseColor"), this._shaderSets.at(2).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "u_multiplyColor"), this._shaderSets.at(2).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(2).shaderProgram, "u_screenColor"), this._shaderSets.at(3).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(3).shaderProgram, "a_position"), this._shaderSets.at(3).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(3).shaderProgram, "a_texCoord"), this._shaderSets.at(3).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "s_texture0"), this._shaderSets.at(3).samplerTexture1Location = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "s_texture1"), this._shaderSets.at(3).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "u_matrix"), this._shaderSets.at(3).uniformClipMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "u_clipMatrix"), this._shaderSets.at(3).uniformChannelFlagLocation = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "u_channelFlag"), this._shaderSets.at(3).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "u_baseColor"), this._shaderSets.at(3).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "u_multiplyColor"), this._shaderSets.at(3).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(3).shaderProgram, "u_screenColor"), this._shaderSets.at(4).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(4).shaderProgram, "a_position"), this._shaderSets.at(4).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(4).shaderProgram, "a_texCoord"), this._shaderSets.at(4).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(4).shaderProgram, "s_texture0"), this._shaderSets.at(4).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(4).shaderProgram, "u_matrix"), this._shaderSets.at(4).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(4).shaderProgram, "u_baseColor"), this._shaderSets.at(4).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(4).shaderProgram, "u_multiplyColor"), this._shaderSets.at(4).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(4).shaderProgram, "u_screenColor"), this._shaderSets.at(5).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(5).shaderProgram, "a_position"), this._shaderSets.at(5).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(5).shaderProgram, "a_texCoord"), this._shaderSets.at(5).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "s_texture0"), this._shaderSets.at(5).samplerTexture1Location = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "s_texture1"), this._shaderSets.at(5).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "u_matrix"), this._shaderSets.at(5).uniformClipMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "u_clipMatrix"), this._shaderSets.at(5).uniformChannelFlagLocation = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "u_channelFlag"), this._shaderSets.at(5).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "u_baseColor"), this._shaderSets.at(5).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "u_multiplyColor"), this._shaderSets.at(5).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(5).shaderProgram, "u_screenColor"), this._shaderSets.at(6).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(6).shaderProgram, "a_position"), this._shaderSets.at(6).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(6).shaderProgram, "a_texCoord"), this._shaderSets.at(6).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "s_texture0"), this._shaderSets.at(6).samplerTexture1Location = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "s_texture1"), this._shaderSets.at(6).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "u_matrix"), this._shaderSets.at(6).uniformClipMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "u_clipMatrix"), this._shaderSets.at(6).uniformChannelFlagLocation = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "u_channelFlag"), this._shaderSets.at(6).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "u_baseColor"), this._shaderSets.at(6).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "u_multiplyColor"), this._shaderSets.at(6).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(6).shaderProgram, "u_screenColor"), this._shaderSets.at(7).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(7).shaderProgram, "a_position"), this._shaderSets.at(7).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(7).shaderProgram, "a_texCoord"), this._shaderSets.at(7).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(7).shaderProgram, "s_texture0"), this._shaderSets.at(7).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(7).shaderProgram, "u_matrix"), this._shaderSets.at(7).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(7).shaderProgram, "u_baseColor"), this._shaderSets.at(7).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(7).shaderProgram, "u_multiplyColor"), this._shaderSets.at(7).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(7).shaderProgram, "u_screenColor"), this._shaderSets.at(8).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(8).shaderProgram, "a_position"), this._shaderSets.at(8).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(8).shaderProgram, "a_texCoord"), this._shaderSets.at(8).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "s_texture0"), this._shaderSets.at(8).samplerTexture1Location = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "s_texture1"), this._shaderSets.at(8).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "u_matrix"), this._shaderSets.at(8).uniformClipMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "u_clipMatrix"), this._shaderSets.at(8).uniformChannelFlagLocation = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "u_channelFlag"), this._shaderSets.at(8).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "u_baseColor"), this._shaderSets.at(8).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "u_multiplyColor"), this._shaderSets.at(8).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(8).shaderProgram, "u_screenColor"), this._shaderSets.at(9).attributePositionLocation = this.gl.getAttribLocation(this._shaderSets.at(9).shaderProgram, "a_position"), this._shaderSets.at(9).attributeTexCoordLocation = this.gl.getAttribLocation(this._shaderSets.at(9).shaderProgram, "a_texCoord"), this._shaderSets.at(9).samplerTexture0Location = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "s_texture0"), this._shaderSets.at(9).samplerTexture1Location = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "s_texture1"), this._shaderSets.at(9).uniformMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "u_matrix"), this._shaderSets.at(9).uniformClipMatrixLocation = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "u_clipMatrix"), this._shaderSets.at(9).uniformChannelFlagLocation = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "u_channelFlag"), this._shaderSets.at(9).uniformBaseColorLocation = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "u_baseColor"), this._shaderSets.at(9).uniformMultiplyColorLocation = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "u_multiplyColor"), this._shaderSets.at(9).uniformScreenColorLocation = this.gl.getUniformLocation(this._shaderSets.at(9).shaderProgram, "u_screenColor");
	}
	loadShaderProgram(e, t) {
		let n = this.gl.createProgram(), r = this.compileShaderSource(this.gl.VERTEX_SHADER, e);
		if (!r) return D("Vertex shader compile error!"), 0;
		let i = this.compileShaderSource(this.gl.FRAGMENT_SHADER, t);
		return i ? (this.gl.attachShader(n, r), this.gl.attachShader(n, i), this.gl.linkProgram(n), this.gl.getProgramParameter(n, this.gl.LINK_STATUS) ? (this.gl.deleteShader(r), this.gl.deleteShader(i), n) : (D("Failed to link program: {0}", n), this.gl.deleteShader(r), r = 0, this.gl.deleteShader(i), i = 0, n &&= (this.gl.deleteProgram(n), 0), 0)) : (D("Vertex shader compile error!"), 0);
	}
	compileShaderSource(e, t) {
		let n = this.gl.createShader(e);
		return this.gl.shaderSource(n, t), this.gl.compileShader(n), n || D("Shader compile log: {0} ", this.gl.getShaderInfoLog(n)), this.gl.getShaderParameter(n, this.gl.COMPILE_STATUS) ? n : (this.gl.deleteShader(n), null);
	}
	setGl(e) {
		this.gl = e;
	}
}, af = class e {
	static getInstance() {
		return tf ??= new e();
	}
	static deleteInstance() {
		tf &&= (tf.release(), null);
	}
	constructor() {
		this._shaderMap = new O();
	}
	release() {
		for (let e = this._shaderMap.begin(); e.notEqual(this._shaderMap.end()); e.preIncrement()) e.ptr().second.release();
		this._shaderMap.clear();
	}
	getShader(e) {
		return this._shaderMap.getValue(e);
	}
	setGlContext(e) {
		if (!this._shaderMap.isExist(e)) {
			let t = new rf();
			t.setGl(e), this._shaderMap.setValue(e, t);
		}
	}
}, of = class {}, sf = /* @__PURE__ */ ((e) => (e[e.ShaderNames_SetupMask = 0] = "ShaderNames_SetupMask", e[e.ShaderNames_NormalPremultipliedAlpha = 1] = "ShaderNames_NormalPremultipliedAlpha", e[e.ShaderNames_NormalMaskedPremultipliedAlpha = 2] = "ShaderNames_NormalMaskedPremultipliedAlpha", e[e.ShaderNames_NomralMaskedInvertedPremultipliedAlpha = 3] = "ShaderNames_NomralMaskedInvertedPremultipliedAlpha", e[e.ShaderNames_AddPremultipliedAlpha = 4] = "ShaderNames_AddPremultipliedAlpha", e[e.ShaderNames_AddMaskedPremultipliedAlpha = 5] = "ShaderNames_AddMaskedPremultipliedAlpha", e[e.ShaderNames_AddMaskedPremultipliedAlphaInverted = 6] = "ShaderNames_AddMaskedPremultipliedAlphaInverted", e[e.ShaderNames_MultPremultipliedAlpha = 7] = "ShaderNames_MultPremultipliedAlpha", e[e.ShaderNames_MultMaskedPremultipliedAlpha = 8] = "ShaderNames_MultMaskedPremultipliedAlpha", e[e.ShaderNames_MultMaskedPremultipliedAlphaInverted = 9] = "ShaderNames_MultMaskedPremultipliedAlphaInverted", e))(sf || {}), cf = "attribute vec4     a_position;attribute vec2     a_texCoord;varying vec2       v_texCoord;varying vec4       v_myPos;uniform mat4       u_clipMatrix;void main(){   gl_Position = u_clipMatrix * a_position;   v_myPos = u_clipMatrix * a_position;   v_texCoord = a_texCoord;   v_texCoord.y = 1.0 - v_texCoord.y;}", lf = "precision mediump float;varying vec2       v_texCoord;varying vec4       v_myPos;uniform vec4       u_baseColor;uniform vec4       u_channelFlag;uniform sampler2D  s_texture0;void main(){   float isInside =        step(u_baseColor.x, v_myPos.x/v_myPos.w)       * step(u_baseColor.y, v_myPos.y/v_myPos.w)       * step(v_myPos.x/v_myPos.w, u_baseColor.z)       * step(v_myPos.y/v_myPos.w, u_baseColor.w);   gl_FragColor = u_channelFlag * texture2D(s_texture0, v_texCoord).a * isInside;}", uf = "attribute vec4     a_position;attribute vec2     a_texCoord;varying vec2       v_texCoord;uniform mat4       u_matrix;void main(){   gl_Position = u_matrix * a_position;   v_texCoord = a_texCoord;   v_texCoord.y = 1.0 - v_texCoord.y;}", df = "attribute vec4     a_position;attribute vec2     a_texCoord;varying vec2       v_texCoord;varying vec4       v_clipPos;uniform mat4       u_matrix;uniform mat4       u_clipMatrix;void main(){   gl_Position = u_matrix * a_position;   v_clipPos = u_clipMatrix * a_position;   v_texCoord = a_texCoord;   v_texCoord.y = 1.0 - v_texCoord.y;}", ff = "precision mediump float;varying vec2       v_texCoord;uniform vec4       u_baseColor;uniform sampler2D  s_texture0;uniform vec4       u_multiplyColor;uniform vec4       u_screenColor;void main(){   vec4 texColor = texture2D(s_texture0, v_texCoord);   texColor.rgb = texColor.rgb * u_multiplyColor.rgb;   texColor.rgb = (texColor.rgb + u_screenColor.rgb * texColor.a) - (texColor.rgb * u_screenColor.rgb);   vec4 color = texColor * u_baseColor;   gl_FragColor = vec4(color.rgb, color.a);}", pf = "precision mediump float;varying vec2       v_texCoord;varying vec4       v_clipPos;uniform vec4       u_baseColor;uniform vec4       u_channelFlag;uniform sampler2D  s_texture0;uniform sampler2D  s_texture1;uniform vec4       u_multiplyColor;uniform vec4       u_screenColor;void main(){   vec4 texColor = texture2D(s_texture0, v_texCoord);   texColor.rgb = texColor.rgb * u_multiplyColor.rgb;   texColor.rgb = (texColor.rgb + u_screenColor.rgb * texColor.a) - (texColor.rgb * u_screenColor.rgb);   vec4 col_formask = texColor * u_baseColor;   vec4 clipMask = (1.0 - texture2D(s_texture1, v_clipPos.xy / v_clipPos.w)) * u_channelFlag;   float maskVal = clipMask.r + clipMask.g + clipMask.b + clipMask.a;   col_formask = col_formask * maskVal;   gl_FragColor = col_formask;}", mf = "precision mediump float;varying vec2      v_texCoord;varying vec4      v_clipPos;uniform sampler2D s_texture0;uniform sampler2D s_texture1;uniform vec4      u_channelFlag;uniform vec4      u_baseColor;uniform vec4      u_multiplyColor;uniform vec4      u_screenColor;void main(){   vec4 texColor = texture2D(s_texture0, v_texCoord);   texColor.rgb = texColor.rgb * u_multiplyColor.rgb;   texColor.rgb = (texColor.rgb + u_screenColor.rgb * texColor.a) - (texColor.rgb * u_screenColor.rgb);   vec4 col_formask = texColor * u_baseColor;   vec4 clipMask = (1.0 - texture2D(s_texture1, v_clipPos.xy / v_clipPos.w)) * u_channelFlag;   float maskVal = clipMask.r + clipMask.g + clipMask.b + clipMask.a;   col_formask = col_formask * (1.0 - maskVal);   gl_FragColor = col_formask;}", hf;
{
	let e = hf ||= {};
	e.CubismShaderSet = of, e.CubismShader_WebGL = rf, e.CubismShaderManager_WebGL = af, e.ShaderNames = sf;
}
var Z, gf, _f = class extends ef {
	getMaskRenderTexture() {
		if (this._maskTexture && this._maskTexture.textures != null) this._maskTexture.frameNo = this._currentFrameNo;
		else {
			this._maskRenderTextures != null && this._maskRenderTextures.clear(), this._maskRenderTextures = new x(), this._maskColorBuffers != null && this._maskColorBuffers.clear(), this._maskColorBuffers = new x();
			let e = this._clippingMaskBufferSize;
			for (let t = 0; t < this._renderTextureCount; t++) this._maskColorBuffers.pushBack(this.gl.createTexture()), this.gl.bindTexture(this.gl.TEXTURE_2D, this._maskColorBuffers.at(t)), this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, e, e, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, null), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR), this.gl.bindTexture(this.gl.TEXTURE_2D, null), this._maskRenderTextures.pushBack(this.gl.createFramebuffer()), this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this._maskRenderTextures.at(t)), this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, this._maskColorBuffers.at(t), 0);
			this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, gf), this._maskTexture = new ep(this._currentFrameNo, this._maskRenderTextures);
		}
		return this._maskTexture.textures;
	}
	setGL(e) {
		this.gl = e;
	}
	constructor() {
		super(tp);
	}
	setupClippingContext(e, t) {
		this._currentFrameNo++;
		let n = 0;
		for (let t = 0; t < this._clippingContextListForMask.getSize(); t++) {
			let r = this._clippingContextListForMask.at(t);
			this.calcClippedDrawTotalBounds(e, r), r._isUsing && n++;
		}
		if (n > 0) {
			this.gl.viewport(0, 0, this._clippingMaskBufferSize, this._clippingMaskBufferSize), this._currentMaskRenderTexture = this.getMaskRenderTexture().at(0), t.preDraw(), this.setupLayoutBounds(n), this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this._currentMaskRenderTexture), this._clearedFrameBufferFlags.getSize() != this._renderTextureCount && (this._clearedFrameBufferFlags.clear(), this._clearedFrameBufferFlags = new x(this._renderTextureCount));
			for (let e = 0; e < this._clearedFrameBufferFlags.getSize(); e++) this._clearedFrameBufferFlags.set(e, !1);
			for (let n = 0; n < this._clippingContextListForMask.getSize(); n++) {
				let r = this._clippingContextListForMask.at(n), i = r._allClippedDrawRect, a = r._layoutBounds, o = 0, s = 0, c = this.getMaskRenderTexture().at(r._bufferIndex);
				this._currentMaskRenderTexture != c && (this._currentMaskRenderTexture = c, t.preDraw(), this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this._currentMaskRenderTexture)), this._tmpBoundsOnModel.setRect(i), this._tmpBoundsOnModel.expand(i.width * .05, i.height * .05), o = a.width / this._tmpBoundsOnModel.width, s = a.height / this._tmpBoundsOnModel.height, this._tmpMatrix.loadIdentity(), this._tmpMatrix.translateRelative(-1, -1), this._tmpMatrix.scaleRelative(2, 2), this._tmpMatrix.translateRelative(a.x, a.y), this._tmpMatrix.scaleRelative(o, s), this._tmpMatrix.translateRelative(-this._tmpBoundsOnModel.x, -this._tmpBoundsOnModel.y), this._tmpMatrixForMask.setMatrix(this._tmpMatrix.getArray()), this._tmpMatrix.loadIdentity(), this._tmpMatrix.translateRelative(a.x, a.y), this._tmpMatrix.scaleRelative(o, s), this._tmpMatrix.translateRelative(-this._tmpBoundsOnModel.x, -this._tmpBoundsOnModel.y), this._tmpMatrixForDraw.setMatrix(this._tmpMatrix.getArray()), r._matrixForMask.setMatrix(this._tmpMatrixForMask.getArray()), r._matrixForDraw.setMatrix(this._tmpMatrixForDraw.getArray());
				let l = r._clippingIdCount;
				for (let n = 0; n < l; n++) {
					let i = r._clippingIdList[n];
					e.getDrawableDynamicFlagVertexPositionsDidChange(i) && (t.setIsCulling(e.getDrawableCulling(i) != 0), this._clearedFrameBufferFlags.at(r._bufferIndex) || (this.gl.clearColor(1, 1, 1, 1), this.gl.clear(this.gl.COLOR_BUFFER_BIT), this._clearedFrameBufferFlags.set(r._bufferIndex, !0)), t.setClippingContextBufferForMask(r), t.drawMeshWebGL(e, i));
				}
			}
			this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, gf), t.setClippingContextBufferForMask(null), this.gl.viewport(Z[0], Z[1], Z[2], Z[3]);
		}
	}
	getColorBuffer() {
		return this._maskColorBuffers;
	}
	getClippingMaskCount() {
		return this._clippingContextListForMask.getSize();
	}
}, ep = class {
	constructor(e, t) {
		this.frameNo = e, this.textures = t;
	}
}, tp = class extends nt {
	constructor(e, t, n) {
		super(t, n), this._owner = e;
	}
	getClippingManager() {
		return this._owner;
	}
	setGl(e) {
		this._owner.setGL(e);
	}
}, np = class {
	setGlEnable(e, t) {
		t ? this.gl.enable(e) : this.gl.disable(e);
	}
	setGlEnableVertexAttribArray(e, t) {
		t ? this.gl.enableVertexAttribArray(e) : this.gl.disableVertexAttribArray(e);
	}
	save() {
		this.gl == null ? D("'gl' is null. WebGLRenderingContext is required.\nPlease call 'CubimRenderer_WebGL.startUp' function.") : (this._lastArrayBufferBinding = this.gl.getParameter(this.gl.ARRAY_BUFFER_BINDING), this._lastElementArrayBufferBinding = this.gl.getParameter(this.gl.ELEMENT_ARRAY_BUFFER_BINDING), this._lastProgram = this.gl.getParameter(this.gl.CURRENT_PROGRAM), this._lastActiveTexture = this.gl.getParameter(this.gl.ACTIVE_TEXTURE), this.gl.activeTexture(this.gl.TEXTURE1), this._lastTexture1Binding2D = this.gl.getParameter(this.gl.TEXTURE_BINDING_2D), this.gl.activeTexture(this.gl.TEXTURE0), this._lastTexture0Binding2D = this.gl.getParameter(this.gl.TEXTURE_BINDING_2D), this._lastVertexAttribArrayEnabled[0] = this.gl.getVertexAttrib(0, this.gl.VERTEX_ATTRIB_ARRAY_ENABLED), this._lastVertexAttribArrayEnabled[1] = this.gl.getVertexAttrib(1, this.gl.VERTEX_ATTRIB_ARRAY_ENABLED), this._lastVertexAttribArrayEnabled[2] = this.gl.getVertexAttrib(2, this.gl.VERTEX_ATTRIB_ARRAY_ENABLED), this._lastVertexAttribArrayEnabled[3] = this.gl.getVertexAttrib(3, this.gl.VERTEX_ATTRIB_ARRAY_ENABLED), this._lastScissorTest = this.gl.isEnabled(this.gl.SCISSOR_TEST), this._lastStencilTest = this.gl.isEnabled(this.gl.STENCIL_TEST), this._lastDepthTest = this.gl.isEnabled(this.gl.DEPTH_TEST), this._lastCullFace = this.gl.isEnabled(this.gl.CULL_FACE), this._lastBlend = this.gl.isEnabled(this.gl.BLEND), this._lastFrontFace = this.gl.getParameter(this.gl.FRONT_FACE), this._lastColorMask = this.gl.getParameter(this.gl.COLOR_WRITEMASK), this._lastBlending[0] = this.gl.getParameter(this.gl.BLEND_SRC_RGB), this._lastBlending[1] = this.gl.getParameter(this.gl.BLEND_DST_RGB), this._lastBlending[2] = this.gl.getParameter(this.gl.BLEND_SRC_ALPHA), this._lastBlending[3] = this.gl.getParameter(this.gl.BLEND_DST_ALPHA), this._lastFBO = this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING), this._lastViewport = this.gl.getParameter(this.gl.VIEWPORT));
	}
	restore() {
		this.gl == null ? D("'gl' is null. WebGLRenderingContext is required.\nPlease call 'CubimRenderer_WebGL.startUp' function.") : (this.gl.useProgram(this._lastProgram), this.setGlEnableVertexAttribArray(0, this._lastVertexAttribArrayEnabled[0]), this.setGlEnableVertexAttribArray(1, this._lastVertexAttribArrayEnabled[1]), this.setGlEnableVertexAttribArray(2, this._lastVertexAttribArrayEnabled[2]), this.setGlEnableVertexAttribArray(3, this._lastVertexAttribArrayEnabled[3]), this.setGlEnable(this.gl.SCISSOR_TEST, this._lastScissorTest), this.setGlEnable(this.gl.STENCIL_TEST, this._lastStencilTest), this.setGlEnable(this.gl.DEPTH_TEST, this._lastDepthTest), this.setGlEnable(this.gl.CULL_FACE, this._lastCullFace), this.setGlEnable(this.gl.BLEND, this._lastBlend), this.gl.frontFace(this._lastFrontFace), this.gl.colorMask(this._lastColorMask[0], this._lastColorMask[1], this._lastColorMask[2], this._lastColorMask[3]), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this._lastArrayBufferBinding), this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this._lastElementArrayBufferBinding), this.gl.activeTexture(this.gl.TEXTURE1), this.gl.bindTexture(this.gl.TEXTURE_2D, this._lastTexture1Binding2D), this.gl.activeTexture(this.gl.TEXTURE0), this.gl.bindTexture(this.gl.TEXTURE_2D, this._lastTexture0Binding2D), this.gl.activeTexture(this._lastActiveTexture), this.gl.blendFuncSeparate(this._lastBlending[0], this._lastBlending[1], this._lastBlending[2], this._lastBlending[3]));
	}
	setGl(e) {
		this.gl = e;
	}
	constructor() {
		this._lastVertexAttribArrayEnabled = [
			,
			,
			,
			,
		], this._lastColorMask = [
			,
			,
			,
			,
		], this._lastBlending = [
			,
			,
			,
			,
		], this._lastViewport = [
			,
			,
			,
			,
		];
	}
}, rp = class extends tt {
	initialize(e, t = 1) {
		e.isUsingMasking() && (this._clippingManager = new _f(), this._clippingManager.initialize(e, t)), this._sortedDrawableIndexList.resize(e.getDrawableCount(), 0), super.initialize(e);
	}
	bindTexture(e, t) {
		this._textures.setValue(e, t);
	}
	getBindedTextures() {
		return this._textures;
	}
	setClippingMaskBufferSize(e) {
		if (!this._model.isUsingMasking()) return;
		let t = this._clippingManager.getRenderTextureCount();
		this._clippingManager.release(), this._clippingManager = void 0, this._clippingManager = null, this._clippingManager = new _f(), this._clippingManager.setClippingMaskBufferSize(e), this._clippingManager.initialize(this.getModel(), t);
	}
	getClippingMaskBufferSize() {
		return this._model.isUsingMasking() ? this._clippingManager.getClippingMaskBufferSize() : -1;
	}
	getRenderTextureCount() {
		return this._model.isUsingMasking() ? this._clippingManager.getRenderTextureCount() : -1;
	}
	constructor() {
		super(), this._clippingContextBufferForMask = null, this._clippingContextBufferForDraw = null, this._rendererProfile = new np(), this.firstDraw = !0, this._textures = new O(), this._sortedDrawableIndexList = new x(), this._bufferData = {
			vertex: WebGLBuffer = null,
			uv: WebGLBuffer = null,
			index: WebGLBuffer = null
		}, this._textures.prepareCapacity(32, !0);
	}
	release() {
		this._clippingManager &&= (this._clippingManager.release(), this._clippingManager = void 0, null), this.gl != null && (this.gl.deleteBuffer(this._bufferData.vertex), this._bufferData.vertex = null, this.gl.deleteBuffer(this._bufferData.uv), this._bufferData.uv = null, this.gl.deleteBuffer(this._bufferData.index), this._bufferData.index = null, this._bufferData = null, this._textures = null);
	}
	doDrawModel() {
		if (this.gl == null) {
			D("'gl' is null. WebGLRenderingContext is required.\nPlease call 'CubimRenderer_WebGL.startUp' function.");
			return;
		}
		this._clippingManager != null && (this.preDraw(), this.isUsingHighPrecisionMask() ? this._clippingManager.setupMatrixForHighPrecision(this.getModel(), !1) : this._clippingManager.setupClippingContext(this.getModel(), this)), this.preDraw();
		let e = this.getModel().getDrawableCount(), t = this.getModel().getDrawableRenderOrders();
		for (let n = 0; n < e; ++n) {
			let e = t[n];
			this._sortedDrawableIndexList.set(e, n);
		}
		for (let t = 0; t < e; ++t) {
			let e = this._sortedDrawableIndexList.at(t);
			if (!this.getModel().getDrawableDynamicFlagIsVisible(e)) continue;
			let n = this._clippingManager == null ? null : this._clippingManager.getClippingContextListForDraw().at(e);
			if (n != null && this.isUsingHighPrecisionMask()) {
				n._isUsing && (this.gl.viewport(0, 0, this._clippingManager.getClippingMaskBufferSize(), this._clippingManager.getClippingMaskBufferSize()), this.preDraw(), this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, n.getClippingManager().getMaskRenderTexture().at(n._bufferIndex)), this.gl.clearColor(1, 1, 1, 1), this.gl.clear(this.gl.COLOR_BUFFER_BIT));
				{
					let e = n._clippingIdCount;
					for (let t = 0; t < e; t++) {
						let e = n._clippingIdList[t];
						this._model.getDrawableDynamicFlagVertexPositionsDidChange(e) && (this.setIsCulling(this._model.getDrawableCulling(e) != 0), this.setClippingContextBufferForMask(n), this.drawMeshWebGL(this._model, e));
					}
				}
				this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, gf), this.setClippingContextBufferForMask(null), this.gl.viewport(Z[0], Z[1], Z[2], Z[3]), this.preDraw();
			}
			this.setClippingContextBufferForDraw(n), this.setIsCulling(this.getModel().getDrawableCulling(e)), this.drawMeshWebGL(this._model, e);
		}
	}
	drawMeshWebGL(e, t) {
		this.isCulling() ? this.gl.enable(this.gl.CULL_FACE) : this.gl.disable(this.gl.CULL_FACE), this.gl.frontFace(this.gl.CCW), this.isGeneratingMask() ? af.getInstance().getShader(this.gl).setupShaderProgramForMask(this, e, t) : af.getInstance().getShader(this.gl).setupShaderProgramForDraw(this, e, t);
		{
			let n = e.getDrawableVertexIndexCount(t);
			this.gl.drawElements(this.gl.TRIANGLES, n, this.gl.UNSIGNED_SHORT, 0);
		}
		this.gl.useProgram(null), this.setClippingContextBufferForDraw(null), this.setClippingContextBufferForMask(null);
	}
	saveProfile() {
		this._rendererProfile.save();
	}
	restoreProfile() {
		this._rendererProfile.restore();
	}
	static doStaticRelease() {
		af.deleteInstance();
	}
	setRenderState(e, t) {
		gf = e, Z = t;
	}
	preDraw() {
		if (this.firstDraw &&= !1, this.gl.disable(this.gl.SCISSOR_TEST), this.gl.disable(this.gl.STENCIL_TEST), this.gl.disable(this.gl.DEPTH_TEST), this.gl.frontFace(this.gl.CW), this.gl.enable(this.gl.BLEND), this.gl.colorMask(!0, !0, !0, !0), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null), this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, null), this.getAnisotropy() > 0 && this._extension) for (let e = 0; e < this._textures.getSize(); ++e) this.gl.bindTexture(this.gl.TEXTURE_2D, this._textures.getValue(e)), this.gl.texParameterf(this.gl.TEXTURE_2D, this._extension.TEXTURE_MAX_ANISOTROPY_EXT, this.getAnisotropy());
	}
	setClippingContextBufferForMask(e) {
		this._clippingContextBufferForMask = e;
	}
	getClippingContextBufferForMask() {
		return this._clippingContextBufferForMask;
	}
	setClippingContextBufferForDraw(e) {
		this._clippingContextBufferForDraw = e;
	}
	getClippingContextBufferForDraw() {
		return this._clippingContextBufferForDraw;
	}
	isGeneratingMask() {
		return this.getClippingContextBufferForMask() != null;
	}
	startUp(e) {
		this.gl = e, this._clippingManager && this._clippingManager.setGL(e), af.getInstance().setGlContext(e), this._rendererProfile.setGl(e), this._extension = this.gl.getExtension("EXT_texture_filter_anisotropic") || this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic") || this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic");
	}
};
tt.staticRelease = () => {
	rp.doStaticRelease();
};
var ip;
{
	let e = ip ||= {};
	e.CubismClippingContext = tp, e.CubismClippingManager_WebGL = _f, e.CubismRenderTextureResource = ep, e.CubismRenderer_WebGL = rp;
}
function ap(e, t) {
	return Math.max(t, Math.ceil(e / t) * t);
}
function op(e) {
	let t = new Uint16Array(ap(e.byteLength, 4) / 2);
	return t.set(e), t;
}
function sp(e, t) {
	return Array.from(e.subarray(0, t)).sort((e, t) => e - t).join(",");
}
var cp = "\nstruct Params {\n  matrix: mat4x4<f32>,\n  multiply: vec4<f32>,\n  screen: vec4<f32>,\n  options: vec4<f32>,\n  tint: vec4<f32>,\n}\n@group(0) @binding(0) var<uniform> params: Params;\n@group(0) @binding(1) var atlasSampler: sampler;\n@group(0) @binding(2) var atlas: texture_2d<f32>;\n@group(0) @binding(3) var maskTexture: texture_2d<f32>;\n@group(0) @binding(4) var maskSampler: sampler;\n\nstruct VertexOut {\n  @builtin(position) position: vec4<f32>,\n  @location(0) uv: vec2<f32>,\n  @location(1) maskUv: vec2<f32>,\n}\n@vertex fn vertexMain(@location(0) position: vec2<f32>, @location(1) uv: vec2<f32>) -> VertexOut {\n  var out: VertexOut;\n  let clip = params.matrix * vec4<f32>(position, 0.0, 1.0);\n  out.position = clip;\n  out.uv = vec2<f32>(uv.x, 1.0 - uv.y);\n  out.maskUv = vec2<f32>(clip.x * 0.5 + 0.5, 0.5 - clip.y * 0.5);\n  return out;\n}\n@fragment fn fragmentMain(in: VertexOut) -> @location(0) vec4<f32> {\n  let tex = textureSample(atlas, atlasSampler, in.uv);\n  let multiplied = tex.rgb * params.multiply.rgb;\n  let screened = multiplied + params.screen.rgb * tex.a - multiplied * params.screen.rgb;\n  var color = vec4<f32>(screened, tex.a) * params.tint * params.options.x;\n  // Sample unconditionally: derivatives must remain in uniform control flow.\n  let inverseCoverage = textureSample(maskTexture, maskSampler, in.maskUv).r;\n  if (params.options.y > 1.5) {\n    color *= inverseCoverage;\n  } else if (params.options.y > 0.5) {\n    color *= 1.0 - inverseCoverage;\n  }\n  return color;\n}\n@fragment fn fragmentMask(in: VertexOut) -> @location(0) vec4<f32> {\n  let alpha = textureSample(atlas, atlasSampler, in.uv).a;\n  return vec4<f32>(alpha);\n}\n", lp = class {
	constructor(e, t, n) {
		y(this, "device"), y(this, "model"), y(this, "layout"), y(this, "pipelineLayout"), y(this, "shader"), y(this, "uniform"), y(this, "uniformData"), y(this, "uniformStride"), y(this, "maskSampler"), y(this, "meshes", []), y(this, "masks", /* @__PURE__ */ new Map()), y(this, "drawableMasks", []), y(this, "atlases", []), y(this, "atlasSamplers", []), y(this, "pipelines", /* @__PURE__ */ new Map()), y(this, "white"), y(this, "whiteView"), y(this, "_destroyed", !1), this.renderer = e, this.meshFrontFace = n;
		let r = e.gpu.device;
		this.device = r, this.model = t, this.uniformStride = ap(128, r.limits.minUniformBufferOffsetAlignment);
		let i = t.getDrawableCount();
		this.uniformData = new Float32Array(i * this.uniformStride / 4), this.uniform = r.createBuffer({
			label: "Live2D per-draw uniform slots",
			size: Math.max(this.uniformStride, this.uniformData.byteLength),
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), this.layout = r.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: {
					type: "uniform",
					hasDynamicOffset: !0,
					minBindingSize: 128
				}
			},
			{
				binding: 1,
				visibility: GPUShaderStage.FRAGMENT,
				sampler: { type: "filtering" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.FRAGMENT,
				texture: { sampleType: "float" }
			},
			{
				binding: 3,
				visibility: GPUShaderStage.FRAGMENT,
				texture: { sampleType: "float" }
			},
			{
				binding: 4,
				visibility: GPUShaderStage.FRAGMENT,
				sampler: { type: "filtering" }
			}
		] }), this.pipelineLayout = r.createPipelineLayout({ bindGroupLayouts: [this.layout] }), this.shader = r.createShaderModule({
			label: "Live2D WGSL",
			code: cp
		}), this.maskSampler = r.createSampler({
			minFilter: "linear",
			magFilter: "linear",
			addressModeU: "clamp-to-edge",
			addressModeV: "clamp-to-edge"
		}), this.white = this.texture(1, 1, "Fallback unmasked texture"), r.queue.writeTexture({ texture: this.white }, new Uint8Array([
			255,
			255,
			255,
			255
		]), {}, [1, 1]);
		let a = t.getDrawableMaskCounts(), o = t.getDrawableMasks();
		for (let e = 0; e < i; e++) {
			if (!a[e]) continue;
			let t = sp(o[e], a[e]), n = this.masks.get(t);
			if (!n) {
				let e = this.texture(512, 512, `Mask ${t}`);
				n = {
					sources: t.split(",").map(Number),
					texture: e,
					view: e.createView()
				}, this.masks.set(t, n);
			}
			this.drawableMasks[e] = n;
		}
		this.whiteView = this.white.createView();
		for (let e = 0; e < i; e++) this.meshes.push({
			positions: this.buffer(t.getDrawableVertices(e), GPUBufferUsage.VERTEX, "Dynamic positions"),
			uvs: this.buffer(t.getDrawableVertexUvs(e), GPUBufferUsage.VERTEX, "Static UVs"),
			indices: this.buffer(op(t.getDrawableVertexIndices(e)), GPUBufferUsage.INDEX, "Static indices"),
			indexCount: t.getDrawableVertexIndexCount(e)
		});
	}
	get destroyed() {
		return this._destroyed;
	}
	texture(e, t, n) {
		return this.device.createTexture({
			label: n,
			size: [e, t],
			format: "rgba8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC
		});
	}
	buffer(e, t, n) {
		let r = this.device.createBuffer({
			label: n,
			size: ap(e.byteLength, 4),
			usage: t | GPUBufferUsage.COPY_DST
		});
		return e.byteLength && this.device.queue.writeBuffer(r, 0, e.buffer, e.byteOffset, e.byteLength), r;
	}
	bind(e, t, n) {
		return this.device.createBindGroup({
			layout: this.layout,
			entries: [
				{
					binding: 0,
					resource: {
						buffer: this.uniform,
						size: 128
					}
				},
				{
					binding: 1,
					resource: n
				},
				{
					binding: 2,
					resource: e
				},
				{
					binding: 3,
					resource: t
				},
				{
					binding: 4,
					resource: this.maskSampler
				}
			]
		});
	}
	pipeline(e, t, n, r = "rgba8unorm", i = 1, a, o = GPUColorWrite.ALL) {
		let s = JSON.stringify([
			e,
			t,
			n,
			r,
			i,
			a,
			o
		]), c = this.pipelines.get(s);
		return c || (c = this.device.createRenderPipeline({
			label: `Live2D ${s}`,
			layout: this.pipelineLayout,
			vertex: {
				module: this.shader,
				entryPoint: "vertexMain",
				buffers: [{
					arrayStride: 8,
					attributes: [{
						shaderLocation: 0,
						offset: 0,
						format: "float32x2"
					}]
				}, {
					arrayStride: 8,
					attributes: [{
						shaderLocation: 1,
						offset: 0,
						format: "float32x2"
					}]
				}]
			},
			fragment: {
				module: this.shader,
				entryPoint: e === "mask" ? "fragmentMask" : "fragmentMain",
				targets: [{
					format: r,
					blend: function(e) {
						switch (e) {
							case "add": return {
								color: {
									srcFactor: "one",
									dstFactor: "one",
									operation: "add"
								},
								alpha: {
									srcFactor: "zero",
									dstFactor: "one",
									operation: "add"
								}
							};
							case "multiply": return {
								color: {
									srcFactor: "dst",
									dstFactor: "one-minus-src-alpha",
									operation: "add"
								},
								alpha: {
									srcFactor: "zero",
									dstFactor: "one",
									operation: "add"
								}
							};
							case "mask": return {
								color: {
									srcFactor: "zero",
									dstFactor: "one-minus-src",
									operation: "add"
								},
								alpha: {
									srcFactor: "zero",
									dstFactor: "one-minus-src-alpha",
									operation: "add"
								}
							};
							default: return {
								color: {
									srcFactor: "one",
									dstFactor: "one-minus-src-alpha",
									operation: "add"
								},
								alpha: {
									srcFactor: "one",
									dstFactor: "one-minus-src-alpha",
									operation: "add"
								}
							};
						}
					}(e),
					writeMask: o
				}]
			},
			depthStencil: a,
			multisample: { count: i },
			primitive: {
				topology: "triangle-list",
				cullMode: t ? "back" : "none",
				frontFace: n ? "cw" : "ccw"
			}
		}), this.pipelines.set(s, c)), c;
	}
	render(e, t, n, r = {
		r: 1,
		g: 1,
		b: 1,
		a: 1
	}) {
		if (this.destroyed) throw Error("Live2D WebGPU renderer has been destroyed.");
		let { renderer: i } = this, a = new Float32Array([
			e.a,
			e.b,
			0,
			0,
			e.c,
			e.d,
			0,
			0,
			0,
			0,
			1,
			0,
			e.tx,
			e.ty,
			0,
			1
		]), o = t.map((e) => i.texture.getGpuSource(e.source)), s = t.map((e) => i.texture.getGpuSampler(e.source.style));
		if (o.some((e, t) => e !== this.atlases[t]) || s.some((e, t) => e !== this.atlasSamplers[t])) {
			this.atlases = o, this.atlasSamplers = s;
			let e = o.map((e) => e.createView());
			for (let t = 0; t < this.meshes.length; t++) {
				let n = this.model.getDrawableTextureIndex(t), r = e[n], i = s[n];
				if (!r) throw Error(`Drawable ${t} references a missing texture.`);
				this.meshes[t].mainBinding = this.bind(r, this.drawableMasks[t]?.view ?? this.whiteView, i), this.meshes[t].maskBinding = this.bind(r, this.whiteView, i);
			}
		}
		let c = i.renderTarget.renderTarget, l = i.renderTarget.getGpuRenderTarget(c);
		if (c.colorTextures.length !== 1) throw Error("Live2D WebGPU requires one color attachment.");
		let u = l.contexts[0] ? l.contexts[0].getCurrentTexture().format : i.texture.getGpuSource(c.colorTexture).format, d = i.pipeline, f = c.depthStencilTexture ? oe(ae({}, d._stencilState), {
			format: "depth24plus-stencil8",
			depthWriteEnabled: !1,
			depthCompare: "always"
		}) : void 0, p = () => {
			i.renderTarget.adaptor.startRenderPass(c, !1, void 0, i.renderTarget.viewport), i.renderTarget.onRenderTargetChange.emit(c);
		};
		i.encoder.endRenderPass();
		let m = i.encoder.commandEncoder, { model: h } = this;
		for (let e = 0; e < this.meshes.length; e++) {
			let t = e * this.uniformStride / 4;
			this.uniformData.set(a, t), this.uniformData.set([
				r.r,
				r.g,
				r.b,
				1
			], t + 28);
			let i = h.getMultiplyColor(e), o = h.getScreenColor(e);
			this.uniformData.set([
				i.r,
				i.g,
				i.b,
				i.a
			], t + 16), this.uniformData.set([
				o.r,
				o.g,
				o.b,
				o.a
			], t + 20), this.uniformData.set([
				h.getDrawableOpacity(e) * n * r.a,
				this.drawableMasks[e] ? h.getDrawableInvertedMaskBit(e) ? 2 : 1 : 0,
				0,
				0
			], t + 24);
		}
		this.upload(m);
		let g = a[0] * a[5] - a[1] * a[4] < 0, _ = (e, t, n) => {
			let r = this.meshes[t];
			if (!r.indexCount) return;
			let i = n ? "mask" : [
				"normal",
				"add",
				"multiply"
			][h.getDrawableBlendMode(t)] ?? "normal";
			e.setPipeline(this.pipeline(i, h.getDrawableCulling(t), n || !this.meshFrontFace ? g : this.meshFrontFace === "cw", n ? "rgba8unorm" : u, n ? 1 : l.msaaSamples, n ? void 0 : f, n ? GPUColorWrite.ALL : d._colorMask)), e.setBindGroup(0, n ? r.maskBinding : r.mainBinding, [t * this.uniformStride]), e.setVertexBuffer(0, r.positions), e.setVertexBuffer(1, r.uvs), e.setIndexBuffer(r.indices, "uint16"), e.drawIndexed(r.indexCount);
		};
		try {
			for (let e of this.masks.values()) {
				let t = m.beginRenderPass({
					label: "Live2D mask",
					colorAttachments: [{
						view: e.view,
						clearValue: {
							r: 1,
							g: 1,
							b: 1,
							a: 1
						},
						loadOp: "clear",
						storeOp: "store"
					}]
				});
				for (let n of e.sources) _(t, n, !0);
				t.end();
			}
			p();
			let e = i.encoder.renderPassEncoder, t = h.getDrawableRenderOrders(), n = this.meshes.map((e, t) => t).sort((e, n) => t[e] - t[n]);
			for (let t of n) h.getDrawableDynamicFlagIsVisible(t) && h.getDrawableOpacity(t) > 0 && _(e, t, !1);
		} finally {
			p();
		}
	}
	upload(e) {
		let t = [{
			buffer: this.uniform,
			data: this.uniformData
		}, ...this.meshes.map((e, t) => ({
			buffer: e.positions,
			data: this.model.getDrawableVertices(t)
		}))].filter(({ data: e }) => e.byteLength > 0), n = t.reduce((e, { data: t }) => e + t.byteLength, 0);
		if (!n) return;
		let r = this.device.createBuffer({
			size: n,
			usage: GPUBufferUsage.COPY_SRC,
			mappedAtCreation: !0
		}), i = new Uint8Array(r.getMappedRange()), a = 0;
		for (let { data: e } of t) i.set(new Uint8Array(e.buffer, e.byteOffset, e.byteLength), a), a += e.byteLength;
		r.unmap(), a = 0;
		for (let { buffer: n, data: i } of t) e.copyBufferToBuffer(r, a, n, 0, i.byteLength), a += i.byteLength;
		this.renderer.encoder.commandFinished.then(() => r.destroy());
	}
	destroy() {
		if (!this.destroyed) {
			this._destroyed = !0;
			for (let e of this.meshes) e.positions.destroy(), e.uvs.destroy(), e.indices.destroy();
			for (let e of this.masks.values()) e.texture.destroy();
			this.uniform.destroy(), this.white.destroy(), this.pipelines.clear();
		}
	}
}, up = new he(), dp = 36, fp = 32, pp = 16, mp = 64, hp = 3, gp = 4096, _p = .5, em = 24, tm = {
	CenterX: "centerX",
	centerX: "centerX",
	center_x: "centerX",
	CenterY: "centerY",
	centerY: "centerY",
	center_y: "centerY",
	X: "x",
	x: "x",
	Y: "y",
	y: "y",
	Width: "width",
	width: "width",
	Height: "height",
	height: "height",
	Top: "top",
	top: "top",
	Bottom: "bottom",
	bottom: "bottom",
	Left: "left",
	left: "left",
	Right: "right",
	right: "right"
}, nm = class extends mi {
	constructor(e, t, n) {
		super(), y(this, "settings"), y(this, "options"), y(this, "coreModel"), y(this, "motionManager"), y(this, "parallelMotionManager"), y(this, "lipSync", !0), y(this, "breath", cd.create()), y(this, "eyeBlink"), y(this, "renderer", new rp()), y(this, "gpuTransform", new o()), y(this, "gpuRenderers", /* @__PURE__ */ new Map()), y(this, "idManager"), y(this, "idParamAngleX"), y(this, "idParamAngleY"), y(this, "idParamAngleZ"), y(this, "idParamEyeBallX"), y(this, "idParamEyeBallY"), y(this, "idParamBodyAngleX"), y(this, "idParamBreath"), y(this, "idParamMouthForm"), y(this, "pixelsPerUnit", 1), y(this, "modelTransform", new o()), this.coreModel = e, this.settings = t, this.options = Object.assign({}, {
			breathDepth: 1,
			lipSyncGain: 1.5,
			lipSyncWeight: .4
		}, n), this.idManager = N.getIdManager(), this.idParamAngleX = this.getIdSafe(X.ParamAngleX), this.idParamAngleY = this.getIdSafe(X.ParamAngleY), this.idParamAngleZ = this.getIdSafe(X.ParamAngleZ), this.idParamEyeBallX = this.getIdSafe(X.ParamEyeBallX), this.idParamEyeBallY = this.getIdSafe(X.ParamEyeBallY), this.idParamBodyAngleX = this.getIdSafe(X.ParamBodyAngleX), this.idParamBreath = this.getIdSafe(X.ParamBreath), this.idParamMouthForm = this.getIdSafe(X.ParamMouthForm), this.motionManager = new fu(this), this.parallelMotionManager = [], this.init();
	}
	init() {
		var e;
		super.init();
		let t = this.settings.getEyeBlinkParameters();
		if (this.options.eyeBlink !== !1 && t.length) {
			let n = new x();
			for (let e of t) n.pushBack(this.idManager.getId(e));
			let r = fd.create();
			(e = r.setParameterIds) == null || e.call(r, n), this.eyeBlink = r;
		}
		let n = new x();
		n.pushBack(new ld(this.idParamAngleX, 0, 15 * this.options.breathDepth, 6.5345, .5)), n.pushBack(new ld(this.idParamAngleY, 0, 8 * this.options.breathDepth, 3.5345, .5)), n.pushBack(new ld(this.idParamAngleZ, 0, 10 * this.options.breathDepth, 5.5345, .5)), n.pushBack(new ld(this.idParamBodyAngleX, 0, 4 * this.options.breathDepth, 15.5345, .5)), n.pushBack(new ld(this.idParamBreath, 0, .5, 3.2345, .5)), this.breath.setParameters(n), this.renderer.initialize(this.coreModel, function(e) {
			if (!e.isUsingMasking()) return 1;
			let t = e.getDrawableMaskCounts(), n = e.getDrawableMasks(), r = /* @__PURE__ */ new Set();
			for (let i = 0; i < e.getDrawableCount(); i++) {
				let e = t[i];
				if (!e || e <= 0) continue;
				let a = Array.from(n[i] ?? []).slice(0, e).sort((e, t) => e - t).join(",");
				r.add(a);
			}
			let i = r.size;
			return i <= dp ? 1 : Math.ceil(i / fp);
		}(this.coreModel)), this.renderer.useHighPrecisionMask(function(e, t) {
			return typeof t == "boolean" ? t : function(e) {
				if (!e.isUsingMasking()) return !1;
				let t = function(e) {
					let t = e.getDrawableMaskCounts(), n = e.getDrawableMasks(), r = /* @__PURE__ */ new Set(), i = e.getDrawableCount(), a = 0, o = 0, s = 0, c = 0;
					for (let l = 0; l < i; l++) {
						let i = e.getDrawableVertexCount(l), u = t[l] ?? 0;
						if (c += i, u <= 0) continue;
						a++, s += i, o = Math.max(o, u);
						let d = Array.from(n[l] ?? []).slice(0, u).sort((e, t) => e - t).join(",");
						r.add(d);
					}
					return {
						maskedDrawableCount: a,
						uniqueMaskSetCount: r.size,
						maxMasksPerDrawable: o,
						maskedVertexCount: s,
						totalVertexCount: c
					};
				}(e), n = t.totalVertexCount > 0 ? t.maskedVertexCount / t.totalVertexCount : 0;
				return t.uniqueMaskSetCount > pp || t.maskedDrawableCount > mp || t.maxMasksPerDrawable >= hp || t.maskedVertexCount > gp || n >= _p && t.maskedDrawableCount > em;
			}(e);
		}(this.coreModel, this.options.useHighPrecisionMask)), this.renderer.setIsPremultipliedAlpha(!0);
	}
	getIdSafe(e) {
		return this.idManager.getId(e ?? "");
	}
	getSize() {
		return [this.coreModel.getModel().canvasinfo.CanvasWidth, this.coreModel.getModel().canvasinfo.CanvasHeight];
	}
	getLayout() {
		let e = {}, t = this.settings.layout;
		if (t) for (let [n, r] of Object.entries(t)) {
			let t = tm[n];
			t && typeof r == "number" && (e[t] = r);
		}
		return e;
	}
	setupLayout() {
		let e = this, t = this.getSize();
		e.originalWidth = t[0], e.originalHeight = t[1], e.pixelsPerUnit = this.coreModel.getModel().canvasinfo.PixelsPerUnit;
		let n = function(e, t, n, r) {
			if (t <= 0 || n <= 0) return e.identity(), {
				width: 0,
				height: 0
			};
			let i = function(e) {
				let t = [];
				for (let [n, r] of Object.entries(e)) typeof r == "number" && t.push([n, r]);
				return t;
			}(r), a = t / n, o = {
				scale: 1,
				x: 0,
				y: 0
			};
			for (let [e, t] of i) e === "width" ? ai(o, a, t) : e === "height" && oi(o, t);
			for (let [e, t] of i) e === "x" ? si(o, t) : e === "y" ? ci(o, t) : e === "centerX" ? li(o, a, t) : e === "centerY" ? ui(o, t) : e === "top" ? ci(o, t) : e === "bottom" ? fi(o, t) : e === "left" ? si(o, t) : e === "right" && di(o, a, t);
			let s = n / 2, c = 2 * a / 2;
			return e.identity(), function(e, t) {
				e.a = t, e.b = 0, e.c = 0, e.d = t;
			}(e, o.scale), e.tx = s * (o.x + c) - t * o.scale / 2, e.ty = s * (1 - o.y) - n * o.scale / 2, {
				width: t * o.scale,
				height: n * o.scale
			};
		}(this.localTransform, this.originalWidth, this.originalHeight, this.getLayout());
		e.width = n.width, e.height = n.height, this.modelTransform.identity().scale(this.pixelsPerUnit, this.pixelsPerUnit).translate(this.originalWidth / 2, this.originalHeight / 2);
	}
	updateWebGLContext(e, t) {
		this.renderer.firstDraw = !0, this.renderer._bufferData = {
			vertex: null,
			uv: null,
			index: null
		}, this.renderer.startUp(e), this.renderer._clippingManager && (this.renderer._clippingManager._currentFrameNo = t), af.getInstance().setGlContext(e);
	}
	bindTexture(e, t) {
		this.renderer.bindTexture(e, t);
	}
	getHitAreaDefs() {
		let e = this.settings.json;
		return function(e, t) {
			if (!Array.isArray(e)) return [];
			let n = [];
			for (let r of e) {
				if (!r || typeof r != "object") continue;
				let e = r, i = typeof e.id == "string" ? e.id : typeof e.Id == "string" ? e.Id : void 0, a = typeof e.name == "string" ? e.name : typeof e.Name == "string" ? e.Name : void 0;
				i && a && n.push({
					id: i,
					name: a,
					index: t(i)
				});
			}
			return n;
		}(this.settings.hitAreas ?? e.HitAreas ?? e.hitAreas ?? e.hit_areas, (e) => this.coreModel.getDrawableIndex(this.idManager.getId(e)));
	}
	getDrawableIDs() {
		let e = this.coreModel.getDrawableCount(), t = [];
		for (let n = 0; n < e; n++) t.push(this.coreModel.getDrawableId(n).getString().s);
		return t;
	}
	getDrawableIndex(e) {
		return this.coreModel.getDrawableIndex(this.idManager.getId(e));
	}
	getDrawableVertices(e) {
		if (typeof e == "string") {
			let t = e;
			if ((e = this.getDrawableIndex(t)) === -1) throw TypeError("Unable to find drawable ID: " + t);
		}
		let t = this.coreModel.getDrawableVertices(e).slice();
		for (let e = 0; e < t.length; e += 2) t[e] = t[e] * this.pixelsPerUnit + this.originalWidth / 2, t[e + 1] = -t[e + 1] * this.pixelsPerUnit + this.originalHeight / 2;
		return t;
	}
	updateTransform(e) {
		this.drawingMatrix.copyFrom(this.modelTransform).prepend(this.localTransform).prepend(e);
	}
	update(e, t) {
		var n, r, i, a, o;
		super.update(e, t), e /= 1e3, t /= 1e3;
		let s = this.coreModel, c = this.updateMotions(s, t);
		if (s.saveParameters(), (n = this.motionManager.expressionManager) == null || n.update(s, t), c || (i = (r = this.eyeBlink)?.updateParameters) == null || i.call(r, s, e), this.updateFocus(), this.updateNaturalMovements(e * 1e3, t * 1e3), this.lipSync && this.motionManager.currentAudio) {
			let e = this.motionManager.mouthSync() * this.options.lipSyncGain;
			e **= 1.15, e = gn(e, e > 0 ? .1 : 0, 1), this.motionManager.lipSyncIds.forEach((t) => {
				s.addParameterValueById(this.getIdSafe(t), e, this.options.lipSyncWeight);
			});
		}
		(a = this.physics) == null || a.evaluate(s, e), (o = this.pose) == null || o.updateParameters(s, e), this.emit("beforeModelUpdate"), s.update(), s.loadParameters();
	}
	updateFocus() {
		this.coreModel.addParameterValueById(this.idParamEyeBallX, this.focusController.x), this.coreModel.addParameterValueById(this.idParamEyeBallY, this.focusController.y), this.coreModel.addParameterValueById(this.idParamAngleX, this.focusController.x * 30), this.coreModel.addParameterValueById(this.idParamAngleY, this.focusController.y * 30), this.coreModel.addParameterValueById(this.idParamAngleZ, this.focusController.x * this.focusController.y * -30), this.coreModel.addParameterValueById(this.idParamBodyAngleX, this.focusController.x * 10);
	}
	updateFacialEmotion(e) {
		this.coreModel.addParameterValueById(this.idParamMouthForm, e);
	}
	updateNaturalMovements(e, t) {
		var n;
		(n = this.breath) == null || n.updateParameters(this.coreModel, e / 1e3);
	}
	draw(e) {
		let t = this.drawingMatrix, n = up.getArray();
		n[0] = t.a, n[1] = t.b, n[4] = -t.c, n[5] = -t.d, n[12] = t.tx, n[13] = t.ty, this.renderer.setMvpMatrix(up);
		let r = e.getParameter(e.FRAMEBUFFER_BINDING), i = e.getParameter(e.CULL_FACE_MODE), a = n[0] * n[5] - n[1] * n[4];
		e.cullFace(a < 0 ? e.FRONT : e.BACK), this.renderer.setRenderState(r, this.viewport);
		try {
			this.renderer.drawModel();
		} finally {
			e.cullFace(i);
		}
	}
	drawWebGPU(e, t, n) {
		let r = this.gpuRenderers.get(e);
		r?.device !== e.gpu.device && (r && (e.runners.destroy.remove(r), r.destroy()), r = new lp(e, this.coreModel), this.gpuRenderers.set(e, r), e.runners.destroy.add(r)), this.gpuTransform.copyFrom(this.drawingMatrix), this.gpuTransform.c *= -1, this.gpuTransform.d *= -1, r.render(this.gpuTransform, t, n, this.renderer.getModelColor());
	}
	extendParallelMotionManager(e) {
		for (; this.parallelMotionManager.length < e;) this.parallelMotionManager.push(new td(this));
	}
	destroy() {
		for (let [e, t] of this.gpuRenderers) t.destroyed || e.runners.destroy.remove(t), t.destroy();
		this.gpuRenderers.clear(), super.destroy(), this.renderer.release(), this.renderer = void 0, this.coreModel = void 0;
	}
}, rm = class {}, im;
{
	let e = im ||= {};
	e.ICubismModelSetting = rm;
}
var am = /* @__PURE__ */ ((e) => (e[e.FrequestNode_Groups = 0] = "FrequestNode_Groups", e[e.FrequestNode_Moc = 1] = "FrequestNode_Moc", e[e.FrequestNode_Motions = 2] = "FrequestNode_Motions", e[e.FrequestNode_Expressions = 3] = "FrequestNode_Expressions", e[e.FrequestNode_Textures = 4] = "FrequestNode_Textures", e[e.FrequestNode_Physics = 5] = "FrequestNode_Physics", e[e.FrequestNode_Pose = 6] = "FrequestNode_Pose", e[e.FrequestNode_HitAreas = 7] = "FrequestNode_HitAreas", e))(am || {}), om = class extends rm {
	constructor(e, t) {
		super(), this.version = "Version", this.fileReferences = "FileReferences", this.groups = "Groups", this.layout = "Layout", this.hitAreas = "HitAreas", this.moc = "Moc", this.textures = "Textures", this.physics = "Physics", this.pose = "Pose", this.expressions = "Expressions", this.motions = "Motions", this.userData = "UserData", this.name = "Name", this.filePath = "File", this.id = "Id", this.ids = "Ids", this.target = "Target", this.idle = "Idle", this.tapBody = "TapBody", this.pinchIn = "PinchIn", this.pinchOut = "PinchOut", this.shake = "Shake", this.flickHead = "FlickHead", this.parameter = "Parameter", this.soundPath = "Sound", this.fadeInTime = "FadeInTime", this.fadeOutTime = "FadeOutTime", this.centerX = "CenterX", this.centerY = "CenterY", this.x = "X", this.y = "Y", this.width = "Width", this.height = "Height", this.lipSync = "LipSync", this.eyeBlink = "EyeBlink", this.initParameter = "init_param", this.initPartsVisible = "init_parts_visible", this.val = "val", this._json = A.create(e, t), this.getJson() && (this._jsonValue = new x(), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.groups)), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.moc)), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.motions)), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.expressions)), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.textures)), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.physics)), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.pose)), this._jsonValue.pushBack(this.getJson().getRoot().getValueByString(this.hitAreas)));
	}
	release() {
		A.delete(this._json), this._jsonValue = null;
	}
	getJson() {
		return this._json;
	}
	getModelFileName() {
		return this.isExistModelFile() ? this._jsonValue.at(1).getRawString() : "";
	}
	getTextureCount() {
		return this.isExistTextureFiles() ? this._jsonValue.at(4).getSize() : 0;
	}
	getTextureDirectory() {
		let e = this._jsonValue.at(4).getValueByIndex(0).getRawString().split("/"), t = e.length - 1, n = "";
		for (let r = 0; r < t; r++) n += e[r], r < t - 1 && (n += "/");
		return n;
	}
	getTextureFileName(e) {
		return this._jsonValue.at(4).getValueByIndex(e).getRawString();
	}
	getHitAreasCount() {
		return this.isExistHitAreas() ? this._jsonValue.at(7).getSize() : 0;
	}
	getHitAreaId(e) {
		return N.getIdManager().getId(this._jsonValue.at(7).getValueByIndex(e).getValueByString(this.id).getRawString());
	}
	getHitAreaName(e) {
		return this._jsonValue.at(7).getValueByIndex(e).getValueByString(this.name).getRawString();
	}
	getPhysicsFileName() {
		return this.isExistPhysicsFile() ? this._jsonValue.at(5).getRawString() : "";
	}
	getPoseFileName() {
		return this.isExistPoseFile() ? this._jsonValue.at(6).getRawString() : "";
	}
	getExpressionCount() {
		return this.isExistExpressionFile() ? this._jsonValue.at(3).getSize() : 0;
	}
	getExpressionName(e) {
		return this._jsonValue.at(3).getValueByIndex(e).getValueByString(this.name).getRawString();
	}
	getExpressionFileName(e) {
		return this._jsonValue.at(3).getValueByIndex(e).getValueByString(this.filePath).getRawString();
	}
	getMotionGroupCount() {
		return this.isExistMotionGroups() ? this._jsonValue.at(2).getKeys().getSize() : 0;
	}
	getMotionGroupName(e) {
		return this.isExistMotionGroups() ? this._jsonValue.at(2).getKeys().at(e) : null;
	}
	getMotionCount(e) {
		return this.isExistMotionGroupName(e) ? this._jsonValue.at(2).getValueByString(e).getSize() : 0;
	}
	getMotionFileName(e, t) {
		return this.isExistMotionGroupName(e) ? this._jsonValue.at(2).getValueByString(e).getValueByIndex(t).getValueByString(this.filePath).getRawString() : "";
	}
	getMotionSoundFileName(e, t) {
		return this.isExistMotionSoundFile(e, t) ? this._jsonValue.at(2).getValueByString(e).getValueByIndex(t).getValueByString(this.soundPath).getRawString() : "";
	}
	getMotionFadeInTimeValue(e, t) {
		return this.isExistMotionFadeIn(e, t) ? this._jsonValue.at(2).getValueByString(e).getValueByIndex(t).getValueByString(this.fadeInTime).toFloat() : -1;
	}
	getMotionFadeOutTimeValue(e, t) {
		return this.isExistMotionFadeOut(e, t) ? this._jsonValue.at(2).getValueByString(e).getValueByIndex(t).getValueByString(this.fadeOutTime).toFloat() : -1;
	}
	getUserDataFile() {
		return this.isExistUserDataFile() ? this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.userData).getRawString() : "";
	}
	getLayoutMap(e) {
		let t = this.getJson().getRoot().getValueByString(this.layout).getMap();
		if (t == null) return !1;
		let n = !1;
		for (let r = t.begin(); r.notEqual(t.end()); r.preIncrement()) e.setValue(r.ptr().first, r.ptr().second.toFloat()), n = !0;
		return n;
	}
	getEyeBlinkParameterCount() {
		if (!this.isExistEyeBlinkParameters()) return 0;
		let e = 0;
		for (let t = 0; t < this._jsonValue.at(0).getSize(); t++) {
			let n = this._jsonValue.at(0).getValueByIndex(t);
			if (!(n.isNull() || n.isError()) && n.getValueByString(this.name).getRawString() == this.eyeBlink) {
				e = n.getValueByString(this.ids).getVector().getSize();
				break;
			}
		}
		return e;
	}
	getEyeBlinkParameterId(e) {
		if (!this.isExistEyeBlinkParameters()) return null;
		for (let t = 0; t < this._jsonValue.at(0).getSize(); t++) {
			let n = this._jsonValue.at(0).getValueByIndex(t);
			if (!(n.isNull() || n.isError()) && n.getValueByString(this.name).getRawString() == this.eyeBlink) return N.getIdManager().getId(n.getValueByString(this.ids).getValueByIndex(e).getRawString());
		}
		return null;
	}
	getLipSyncParameterCount() {
		if (!this.isExistLipSyncParameters()) return 0;
		let e = 0;
		for (let t = 0; t < this._jsonValue.at(0).getSize(); t++) {
			let n = this._jsonValue.at(0).getValueByIndex(t);
			if (!(n.isNull() || n.isError()) && n.getValueByString(this.name).getRawString() == this.lipSync) {
				e = n.getValueByString(this.ids).getVector().getSize();
				break;
			}
		}
		return e;
	}
	getLipSyncParameterId(e) {
		if (!this.isExistLipSyncParameters()) return null;
		for (let t = 0; t < this._jsonValue.at(0).getSize(); t++) {
			let n = this._jsonValue.at(0).getValueByIndex(t);
			if (!(n.isNull() || n.isError()) && n.getValueByString(this.name).getRawString() == this.lipSync) return N.getIdManager().getId(n.getValueByString(this.ids).getValueByIndex(e).getRawString());
		}
		return null;
	}
	isExistModelFile() {
		let e = this._jsonValue.at(1);
		return !e.isNull() && !e.isError();
	}
	isExistTextureFiles() {
		let e = this._jsonValue.at(4);
		return !e.isNull() && !e.isError();
	}
	isExistHitAreas() {
		let e = this._jsonValue.at(7);
		return !e.isNull() && !e.isError();
	}
	isExistPhysicsFile() {
		let e = this._jsonValue.at(5);
		return !e.isNull() && !e.isError();
	}
	isExistPoseFile() {
		let e = this._jsonValue.at(6);
		return !e.isNull() && !e.isError();
	}
	isExistExpressionFile() {
		let e = this._jsonValue.at(3);
		return !e.isNull() && !e.isError();
	}
	isExistMotionGroups() {
		let e = this._jsonValue.at(2);
		return !e.isNull() && !e.isError();
	}
	isExistMotionGroupName(e) {
		let t = this._jsonValue.at(2).getValueByString(e);
		return !t.isNull() && !t.isError();
	}
	isExistMotionSoundFile(e, t) {
		let n = this._jsonValue.at(2).getValueByString(e).getValueByIndex(t).getValueByString(this.soundPath);
		return !n.isNull() && !n.isError();
	}
	isExistMotionFadeIn(e, t) {
		let n = this._jsonValue.at(2).getValueByString(e).getValueByIndex(t).getValueByString(this.fadeInTime);
		return !n.isNull() && !n.isError();
	}
	isExistMotionFadeOut(e, t) {
		let n = this._jsonValue.at(2).getValueByString(e).getValueByIndex(t).getValueByString(this.fadeOutTime);
		return !n.isNull() && !n.isError();
	}
	isExistUserDataFile() {
		let e = this.getJson().getRoot().getValueByString(this.fileReferences).getValueByString(this.userData);
		return !e.isNull() && !e.isError();
	}
	isExistEyeBlinkParameters() {
		if (this._jsonValue.at(0).isNull() || this._jsonValue.at(0).isError()) return !1;
		for (let e = 0; e < this._jsonValue.at(0).getSize(); ++e) if (this._jsonValue.at(0).getValueByIndex(e).getValueByString(this.name).getRawString() == this.eyeBlink) return !0;
		return !1;
	}
	isExistLipSyncParameters() {
		if (this._jsonValue.at(0).isNull() || this._jsonValue.at(0).isError()) return !1;
		for (let e = 0; e < this._jsonValue.at(0).getSize(); ++e) if (this._jsonValue.at(0).getValueByIndex(e).getValueByString(this.name).getRawString() == this.lipSync) return !0;
		return !1;
	}
}, sm;
{
	let e = sm ||= {};
	e.CubismModelSettingJson = om, e.FrequestNode = am;
}
var cm = [X.ParamEyeLOpen, X.ParamEyeROpen], lm = class e extends lr {
	constructor(t) {
		if (super(t), y(this, "moc"), y(this, "textures"), y(this, "layout"), y(this, "hitAreas"), y(this, "expressions"), y(this, "motions"), !e.isValidJSON(t)) throw TypeError("Invalid JSON.");
		let n = new TextEncoder().encode(JSON.stringify(t)).buffer;
		Object.assign(this, new om(n, n.byteLength)), this.moc = t.FileReferences.Moc, this.textures = [...t.FileReferences.Textures], this.pose = t.FileReferences.Pose, this.physics = t.FileReferences.Physics, this.expressions = t.FileReferences.Expressions?.filter((e) => !!e && typeof e.File == "string"), this.motions = t.FileReferences.Motions ?? t.Motions, this.layout = t.Layout, this.hitAreas = t.HitAreas;
		let r = this.getFileStem(this.moc);
		this.setModelName(r, this.name);
	}
	static isValidJSON(e) {
		if (!e || typeof e != "object") return !1;
		let t = e.FileReferences;
		if (!t || typeof t != "object" || typeof t.Moc != "string") return !1;
		let n = t.Textures;
		if (!Array.isArray(n) || n.length === 0 || !n.every((e) => typeof e == "string")) return !1;
		let r = t.Expressions;
		return r === void 0 || !!Array.isArray(r) && !r.some((e) => !(e && typeof e.File == "string"));
	}
	replaceFiles(e) {
		if (super.replaceFiles(e), this.motions) for (let [t, n] of Object.entries(this.motions)) for (let r = 0; r < n.length; r++) {
			let i = n[r];
			i?.File && (i.File = e(i.File, `motions.${t}[${r}].File`), i.Sound &&= e(i.Sound, `motions.${t}[${r}].Sound`));
		}
		if (this.expressions) for (let t = 0; t < this.expressions.length; t++) {
			let n = this.expressions[t];
			n?.File && (n.File = e(n.File, `expressions[${t}].File`));
		}
	}
	getEyeBlinkParameters() {
		let e = [], t = this.getEyeBlinkParameterCount?.call(this) ?? 0;
		if (t > 0) for (let n = 0; n < t; n++) {
			let t = this.getEyeBlinkParameterId?.call(this, n);
			t?.getString && e.push(t.getString().s);
		}
		else {
			let t = !1, n = this.json.Groups;
			if (Array.isArray(n)) {
				for (let r of n) if (r?.Name === "EyeBlink" && (t = !0, Array.isArray(r.Ids))) for (let t of r.Ids) typeof t == "string" ? e.push(t) : t?.Id && e.push(t.Id);
			}
			if (t) return e;
		}
		return e.length ? e : [...cm];
	}
	getLipSyncParameters() {
		let e = [], t = this.getLipSyncParameterCount?.call(this) ?? 0;
		if (t > 0) for (let n = 0; n < t; n++) {
			let t = this.getLipSyncParameterId?.call(this, n);
			t?.getString && e.push(t.getString().s);
		}
		else if (Array.isArray(this.json.Groups)) {
			let t = this.json.Groups;
			for (let n of t) if (n?.Name === "LipSync" && Array.isArray(n.Ids)) for (let t of n.Ids) typeof t == "string" ? e.push(t) : t?.Id && e.push(t.Id);
		}
		return e;
	}
};
{
	let e = lm;
	[om].forEach((t) => {
		Object.getOwnPropertyNames(t.prototype).forEach((n) => {
			n !== "constructor" && Object.defineProperty(e.prototype, n, Object.getOwnPropertyDescriptor(t.prototype, n));
		});
	});
}
var um, dm = 20, fm = 16;
function pm(e = {}) {
	e.memorySizeMB != null && (fm = e.memorySizeMB);
}
function mm(e, t) {
	let n = ae({
		logFunction: console.log,
		loggingLevel: mn.LogLevel_Verbose
	}, e), r = t ?? fm;
	N.startUp(n), N.initialize(r * 1024 * 1024);
}
var hm = .001, gm = .5, _m = "FadeInTime", eh = "Link", th = "Groups", nh = "Id", rh = class e {
	static create(t, n) {
		let r = A.create(t, n);
		if (!r) return null;
		let i = new e(), a = r.getRoot();
		a.getValueByString(_m).isNull() || (i._fadeTimeSeconds = a.getValueByString(_m).toFloat(gm), i._fadeTimeSeconds < 0 && (i._fadeTimeSeconds = gm));
		let o = a.getValueByString(th), s = o.getSize();
		for (let e = 0; e < s; ++e) {
			let t = o.getValueByIndex(e), n = t.getSize(), r = 0;
			for (let e = 0; e < n; ++e) {
				let n = t.getValueByIndex(e), a = new ih();
				if (a.partId = N.getIdManager().getId(n.getValueByString(nh).getRawString()), !n.getValueByString(eh).isNull()) {
					let e = n.getValueByString(eh), t = e.getSize();
					for (let n = 0; n < t; ++n) {
						let t = new ih();
						t.partId = N.getIdManager().getId(e.getValueByIndex(n).getString()), a.link.pushBack(t);
					}
				}
				i._partGroups.pushBack(a.clone()), ++r;
			}
			i._partGroupCounts.pushBack(r);
		}
		return A.delete(r), i;
	}
	static delete(e) {}
	updateParameters(e, t) {
		e != this._lastModel && this.reset(e), this._lastModel = e, t < 0 && (t = 0);
		let n = 0;
		for (let r = 0; r < this._partGroupCounts.getSize(); r++) {
			let i = this._partGroupCounts.at(r);
			this.doFade(e, t, n, i), n += i;
		}
		this.copyPartOpacities(e);
	}
	reset(e) {
		let t = 0;
		for (let n = 0; n < this._partGroupCounts.getSize(); ++n) {
			let r = this._partGroupCounts.at(n);
			for (let n = t; n < t + r; ++n) {
				this._partGroups.at(n).initialize(e);
				let r = this._partGroups.at(n).partIndex, i = this._partGroups.at(n).parameterIndex;
				if (!(r < 0)) {
					e.setPartOpacityByIndex(r, +(n == t)), e.setParameterValueByIndex(i, +(n == t));
					for (let t = 0; t < this._partGroups.at(n).link.getSize(); ++t) this._partGroups.at(n).link.at(t).initialize(e);
				}
			}
			t += r;
		}
	}
	copyPartOpacities(e) {
		for (let t = 0; t < this._partGroups.getSize(); ++t) {
			let n = this._partGroups.at(t);
			if (n.link.getSize() == 0) continue;
			let r = this._partGroups.at(t).partIndex, i = e.getPartOpacityByIndex(r);
			for (let t = 0; t < n.link.getSize(); ++t) {
				let r = n.link.at(t).partIndex;
				r < 0 || e.setPartOpacityByIndex(r, i);
			}
		}
	}
	doFade(e, t, n, r) {
		let i = -1, a = 1;
		for (let o = n; o < n + r; ++o) {
			let n = this._partGroups.at(o).partIndex, r = this._partGroups.at(o).parameterIndex;
			if (e.getParameterValueByIndex(r) > hm) {
				if (i >= 0) break;
				if (i = o, this._fadeTimeSeconds == 0) {
					a = 1;
					continue;
				}
				a = e.getPartOpacityByIndex(n), (a += t / this._fadeTimeSeconds) > 1 && (a = 1);
			}
		}
		i < 0 && (i = 0, a = 1);
		for (let t = n; t < n + r; ++t) {
			let n = this._partGroups.at(t).partIndex;
			if (i == t) e.setPartOpacityByIndex(n, a);
			else {
				let t = e.getPartOpacityByIndex(n), r;
				r = a < .5 ? a * -.5 / .5 + 1 : (1 - a) * .5 / .5, (1 - r) * (1 - a) > .15 && (r = 1 - .15 / (1 - a)), t > r && (t = r), e.setPartOpacityByIndex(n, t);
			}
		}
	}
	constructor() {
		this._fadeTimeSeconds = gm, this._lastModel = null, this._partGroups = new x(), this._partGroupCounts = new x();
	}
}, ih = class e {
	constructor(e) {
		if (this.parameterIndex = 0, this.partIndex = 0, this.link = new x(), e != null) {
			this.partId = e.partId;
			for (let t = e.link.begin(); t.notEqual(e.link.end()); t.preIncrement()) this.link.pushBack(t.ptr().clone());
		}
	}
	assignment(e) {
		this.partId = e.partId;
		for (let t = e.link.begin(); t.notEqual(e.link.end()); t.preIncrement()) this.link.pushBack(t.ptr().clone());
		return this;
	}
	initialize(e) {
		this.parameterIndex = e.getParameterIndex(this.partId), this.partIndex = e.getPartIndex(this.partId), e.setParameterValueByIndex(this.parameterIndex, 1);
	}
	clone() {
		let t = new e();
		t.partId = this.partId, t.parameterIndex = this.parameterIndex, t.partIndex = this.partIndex, t.link = new x();
		for (let e = this.link.begin(); e.notEqual(this.link.end()); e.increment()) t.link.pushBack(e.ptr().clone());
		return t;
	}
}, ah;
{
	let e = ah ||= {};
	e.CubismPose = rh, e.PartData = ih;
}
var oh = class {
	constructor(e = !1, t = !1) {
		this.isOverridden = e, this.isParameterRepeated = t;
	}
}, sh = class {
	constructor(e = !1, t = new w()) {
		this.isOverridden = e, this.color = t;
	}
	get isOverwritten() {
		return this.isOverridden;
	}
}, ch = class {
	constructor(e = !1, t = new w()) {
		this.isOverridden = e, this.color = t;
	}
	get isOverwritten() {
		return this.isOverridden;
	}
}, lh = class {
	constructor(e = !1, t = !1) {
		this.isOverridden = e, this.isCulling = t;
	}
	get isOverwritten() {
		return this.isOverridden;
	}
}, uh = class {
	update() {
		this._model.update(), this._model.drawables.resetDynamicFlags();
	}
	getPixelsPerUnit() {
		return this._model == null ? 0 : this._model.canvasinfo.PixelsPerUnit;
	}
	getCanvasWidth() {
		return this._model == null ? 0 : this._model.canvasinfo.CanvasWidth / this._model.canvasinfo.PixelsPerUnit;
	}
	getCanvasHeight() {
		return this._model == null ? 0 : this._model.canvasinfo.CanvasHeight / this._model.canvasinfo.PixelsPerUnit;
	}
	saveParameters() {
		let e = this._model.parameters.count, t = this._savedParameters.getSize();
		for (let n = 0; n < e; ++n) n < t ? this._savedParameters.set(n, this._parameterValues[n]) : this._savedParameters.pushBack(this._parameterValues[n]);
	}
	getMultiplyColor(e) {
		return this.getOverrideFlagForModelMultiplyColors() || this.getOverrideFlagForDrawableMultiplyColors(e) ? this._userMultiplyColors.at(e).color : this.getDrawableMultiplyColor(e);
	}
	getScreenColor(e) {
		return this.getOverrideFlagForModelScreenColors() || this.getOverrideFlagForDrawableScreenColors(e) ? this._userScreenColors.at(e).color : this.getDrawableScreenColor(e);
	}
	setMultiplyColorByTextureColor(e, t) {
		this.setMultiplyColorByRGBA(e, t.r, t.g, t.b, t.a);
	}
	setMultiplyColorByRGBA(e, t, n, r, i = 1) {
		this._userMultiplyColors.at(e).color.r = t, this._userMultiplyColors.at(e).color.g = n, this._userMultiplyColors.at(e).color.b = r, this._userMultiplyColors.at(e).color.a = i;
	}
	setScreenColorByTextureColor(e, t) {
		this.setScreenColorByRGBA(e, t.r, t.g, t.b, t.a);
	}
	setScreenColorByRGBA(e, t, n, r, i = 1) {
		this._userScreenColors.at(e).color.r = t, this._userScreenColors.at(e).color.g = n, this._userScreenColors.at(e).color.b = r, this._userScreenColors.at(e).color.a = i;
	}
	getPartMultiplyColor(e) {
		return this._userPartMultiplyColors.at(e).color;
	}
	getPartScreenColor(e) {
		return this._userPartScreenColors.at(e).color;
	}
	setPartColor(e, t, n, r, i, a, o) {
		if (a.at(e).color.r = t, a.at(e).color.g = n, a.at(e).color.b = r, a.at(e).color.a = i, a.at(e).isOverridden) for (let a = 0; a < this._partChildDrawables.at(e).getSize(); ++a) {
			let s = this._partChildDrawables.at(e).at(a);
			o.at(s).color.r = t, o.at(s).color.g = n, o.at(s).color.b = r, o.at(s).color.a = i;
		}
	}
	setPartMultiplyColorByTextureColor(e, t) {
		this.setPartMultiplyColorByRGBA(e, t.r, t.g, t.b, t.a);
	}
	setPartMultiplyColorByRGBA(e, t, n, r, i) {
		this.setPartColor(e, t, n, r, i, this._userPartMultiplyColors, this._userMultiplyColors);
	}
	setPartScreenColorByTextureColor(e, t) {
		this.setPartScreenColorByRGBA(e, t.r, t.g, t.b, t.a);
	}
	setPartScreenColorByRGBA(e, t, n, r, i) {
		this.setPartColor(e, t, n, r, i, this._userPartScreenColors, this._userScreenColors);
	}
	getOverrideFlagForModelParameterRepeat() {
		return this._isOverriddenParameterRepeat;
	}
	setOverrideFlagForModelParameterRepeat(e) {
		this._isOverriddenParameterRepeat = e;
	}
	getOverrideFlagForParameterRepeat(e) {
		return this._userParameterRepeatDataList.at(e).isOverridden;
	}
	setOverrideFlagForParameterRepeat(e, t) {
		this._userParameterRepeatDataList.at(e).isOverridden = t;
	}
	getRepeatFlagForParameterRepeat(e) {
		return this._userParameterRepeatDataList.at(e).isParameterRepeated;
	}
	setRepeatFlagForParameterRepeat(e, t) {
		this._userParameterRepeatDataList.at(e).isParameterRepeated = t;
	}
	getOverwriteFlagForModelMultiplyColors() {
		return E("getOverwriteFlagForModelMultiplyColors() is a deprecated function. Please use getOverrideFlagForModelMultiplyColors()."), this.getOverrideFlagForModelMultiplyColors();
	}
	getOverrideFlagForModelMultiplyColors() {
		return this._isOverriddenModelMultiplyColors;
	}
	getOverwriteFlagForModelScreenColors() {
		return E("getOverwriteFlagForModelScreenColors() is a deprecated function. Please use getOverrideFlagForModelScreenColors()."), this.getOverrideFlagForModelScreenColors();
	}
	getOverrideFlagForModelScreenColors() {
		return this._isOverriddenModelScreenColors;
	}
	setOverwriteFlagForModelMultiplyColors(e) {
		E("setOverwriteFlagForModelMultiplyColors(value: boolean) is a deprecated function. Please use setOverrideFlagForModelMultiplyColors(value: boolean)."), this.setOverrideFlagForModelMultiplyColors(e);
	}
	setOverrideFlagForModelMultiplyColors(e) {
		this._isOverriddenModelMultiplyColors = e;
	}
	setOverwriteFlagForModelScreenColors(e) {
		E("setOverwriteFlagForModelScreenColors(value: boolean) is a deprecated function. Please use setOverrideFlagForModelScreenColors(value: boolean)."), this.setOverrideFlagForModelScreenColors(e);
	}
	setOverrideFlagForModelScreenColors(e) {
		this._isOverriddenModelScreenColors = e;
	}
	getOverwriteFlagForDrawableMultiplyColors(e) {
		return E("getOverwriteFlagForDrawableMultiplyColors(drawableindex: number) is a deprecated function. Please use getOverrideFlagForDrawableMultiplyColors(drawableindex: number)."), this.getOverrideFlagForDrawableMultiplyColors(e);
	}
	getOverrideFlagForDrawableMultiplyColors(e) {
		return this._userMultiplyColors.at(e).isOverridden;
	}
	getOverwriteFlagForDrawableScreenColors(e) {
		return E("getOverwriteFlagForDrawableScreenColors(drawableindex: number) is a deprecated function. Please use getOverrideFlagForDrawableScreenColors(drawableindex: number)."), this.getOverrideFlagForDrawableScreenColors(e);
	}
	getOverrideFlagForDrawableScreenColors(e) {
		return this._userScreenColors.at(e).isOverridden;
	}
	setOverwriteFlagForDrawableMultiplyColors(e, t) {
		E("setOverwriteFlagForDrawableMultiplyColors(drawableindex: number, value: boolean) is a deprecated function. Please use setOverrideFlagForDrawableMultiplyColors(drawableindex: number, value: boolean)."), this.setOverrideFlagForDrawableMultiplyColors(e, t);
	}
	setOverrideFlagForDrawableMultiplyColors(e, t) {
		this._userMultiplyColors.at(e).isOverridden = t;
	}
	setOverwriteFlagForDrawableScreenColors(e, t) {
		E("setOverwriteFlagForDrawableScreenColors(drawableindex: number, value: boolean) is a deprecated function. Please use setOverrideFlagForDrawableScreenColors(drawableindex: number, value: boolean)."), this.setOverrideFlagForDrawableScreenColors(e, t);
	}
	setOverrideFlagForDrawableScreenColors(e, t) {
		this._userScreenColors.at(e).isOverridden = t;
	}
	getOverwriteColorForPartMultiplyColors(e) {
		return E("getOverwriteColorForPartMultiplyColors(partIndex: number) is a deprecated function. Please use getOverrideColorForPartMultiplyColors(partIndex: number)."), this.getOverrideColorForPartMultiplyColors(e);
	}
	getOverrideColorForPartMultiplyColors(e) {
		return this._userPartMultiplyColors.at(e).isOverridden;
	}
	getOverwriteColorForPartScreenColors(e) {
		return E("getOverwriteColorForPartScreenColors(partIndex: number) is a deprecated function. Please use getOverrideColorForPartScreenColors(partIndex: number)."), this.getOverrideColorForPartScreenColors(e);
	}
	getOverrideColorForPartScreenColors(e) {
		return this._userPartScreenColors.at(e).isOverridden;
	}
	setOverwriteColorForPartColors(e, t, n, r) {
		E("setOverwriteColorForPartColors(partIndex: number, value: boolean, partColors: csmVector<PartColorData>, drawableColors: csmVector<DrawableColorData>) is a deprecated function. Please use setOverrideColorForPartColors(partIndex: number, value: boolean, partColors: csmVector<PartColorData>, drawableColors: csmVector<DrawableColorData>)."), this.setOverrideColorForPartColors(e, t, n, r);
	}
	setOverrideColorForPartColors(e, t, n, r) {
		n.at(e).isOverridden = t;
		for (let i = 0; i < this._partChildDrawables.at(e).getSize(); ++i) {
			let a = this._partChildDrawables.at(e).at(i);
			r.at(a).isOverridden = t, t && (r.at(a).color.r = n.at(e).color.r, r.at(a).color.g = n.at(e).color.g, r.at(a).color.b = n.at(e).color.b, r.at(a).color.a = n.at(e).color.a);
		}
	}
	setOverwriteColorForPartMultiplyColors(e, t) {
		E("setOverwriteColorForPartMultiplyColors(partIndex: number, value: boolean) is a deprecated function. Please use setOverrideColorForPartMultiplyColors(partIndex: number, value: boolean)."), this.setOverrideColorForPartMultiplyColors(e, t);
	}
	setOverrideColorForPartMultiplyColors(e, t) {
		this._userPartMultiplyColors.at(e).isOverridden = t, this.setOverrideColorForPartColors(e, t, this._userPartMultiplyColors, this._userMultiplyColors);
	}
	setOverwriteColorForPartScreenColors(e, t) {
		E("setOverwriteColorForPartScreenColors(partIndex: number, value: boolean) is a deprecated function. Please use setOverrideColorForPartScreenColors(partIndex: number, value: boolean)."), this.setOverrideColorForPartScreenColors(e, t);
	}
	setOverrideColorForPartScreenColors(e, t) {
		this._userPartScreenColors.at(e).isOverridden = t, this.setOverrideColorForPartColors(e, t, this._userPartScreenColors, this._userScreenColors);
	}
	getDrawableCulling(e) {
		if (this.getOverrideFlagForModelCullings() || this.getOverrideFlagForDrawableCullings(e)) return this._userCullings.at(e).isCulling;
		let t = this._model.drawables.constantFlags;
		return !Live2DCubismCore.Utils.hasIsDoubleSidedBit(t[e]);
	}
	setDrawableCulling(e, t) {
		this._userCullings.at(e).isCulling = t;
	}
	getOverwriteFlagForModelCullings() {
		return E("getOverwriteFlagForModelCullings() is a deprecated function. Please use getOverrideFlagForModelCullings()."), this.getOverrideFlagForModelCullings();
	}
	getOverrideFlagForModelCullings() {
		return this._isOverriddenCullings;
	}
	setOverwriteFlagForModelCullings(e) {
		E("setOverwriteFlagForModelCullings(isOverriddenCullings: boolean) is a deprecated function. Please use setOverrideFlagForModelCullings(isOverriddenCullings: boolean)."), this.setOverrideFlagForModelCullings(e);
	}
	setOverrideFlagForModelCullings(e) {
		this._isOverriddenCullings = e;
	}
	getOverwriteFlagForDrawableCullings(e) {
		return E("getOverwriteFlagForDrawableCullings(drawableIndex: number) is a deprecated function. Please use getOverrideFlagForDrawableCullings(drawableIndex: number)."), this.getOverrideFlagForDrawableCullings(e);
	}
	getOverrideFlagForDrawableCullings(e) {
		return this._userCullings.at(e).isOverridden;
	}
	setOverwriteFlagForDrawableCullings(e, t) {
		E("setOverwriteFlagForDrawableCullings(drawableIndex: number, isOverriddenCullings: boolean) is a deprecated function. Please use setOverrideFlagForDrawableCullings(drawableIndex: number, isOverriddenCullings: boolean)."), this.setOverrideFlagForDrawableCullings(e, t);
	}
	setOverrideFlagForDrawableCullings(e, t) {
		this._userCullings.at(e).isOverridden = t;
	}
	getModelOapcity() {
		return this._modelOpacity;
	}
	setModelOapcity(e) {
		this._modelOpacity = e;
	}
	getModel() {
		return this._model;
	}
	getPartIndex(e) {
		let t, n = this._model.parts.count;
		for (t = 0; t < n; ++t) if (e == this._partIds.at(t)) return t;
		return this._notExistPartId.isExist(e) ? this._notExistPartId.getValue(e) : (t = n + this._notExistPartId.getSize(), this._notExistPartId.setValue(e, t), this._notExistPartOpacities.appendKey(t), t);
	}
	getPartId(e) {
		let t = this._model.parts.ids[e];
		return N.getIdManager().getId(t);
	}
	getPartCount() {
		return this._model.parts.count;
	}
	getPartParentPartIndices() {
		return this._model.parts.parentIndices;
	}
	setPartOpacityByIndex(e, t) {
		this._notExistPartOpacities.isExist(e) ? this._notExistPartOpacities.setValue(e, t) : (T(0 <= e && e < this.getPartCount()), this._partOpacities[e] = t);
	}
	setPartOpacityById(e, t) {
		let n = this.getPartIndex(e);
		n < 0 || this.setPartOpacityByIndex(n, t);
	}
	getPartOpacityByIndex(e) {
		return this._notExistPartOpacities.isExist(e) ? this._notExistPartOpacities.getValue(e) : (T(0 <= e && e < this.getPartCount()), this._partOpacities[e]);
	}
	getPartOpacityById(e) {
		let t = this.getPartIndex(e);
		return t < 0 ? 0 : this.getPartOpacityByIndex(t);
	}
	getParameterIndex(e) {
		let t, n = this._model.parameters.count;
		for (t = 0; t < n; ++t) if (e == this._parameterIds.at(t)) return t;
		return this._notExistParameterId.isExist(e) ? this._notExistParameterId.getValue(e) : (t = this._model.parameters.count + this._notExistParameterId.getSize(), this._notExistParameterId.setValue(e, t), this._notExistParameterValues.appendKey(t), t);
	}
	getParameterCount() {
		return this._model.parameters.count;
	}
	getParameterType(e) {
		return this._model.parameters.types[e];
	}
	getParameterMaximumValue(e) {
		return this._model.parameters.maximumValues[e];
	}
	getParameterMinimumValue(e) {
		return this._model.parameters.minimumValues[e];
	}
	getParameterDefaultValue(e) {
		return this._model.parameters.defaultValues[e];
	}
	getParameterId(e) {
		return N.getIdManager().getId(this._model.parameters.ids[e]);
	}
	getParameterValueByIndex(e) {
		return this._notExistParameterValues.isExist(e) ? this._notExistParameterValues.getValue(e) : (T(0 <= e && e < this.getParameterCount()), this._parameterValues[e]);
	}
	getParameterValueById(e) {
		let t = this.getParameterIndex(e);
		return this.getParameterValueByIndex(t);
	}
	setParameterValueByIndex(e, t, n = 1) {
		this._notExistParameterValues.isExist(e) ? this._notExistParameterValues.setValue(e, n == 1 ? t : this._notExistParameterValues.getValue(e) * (1 - n) + t * n) : (T(0 <= e && e < this.getParameterCount()), t = this.isRepeat(e) ? this.getParameterRepeatValue(e, t) : this.getParameterClampValue(e, t), this._parameterValues[e] = n == 1 ? t : this._parameterValues[e] = this._parameterValues[e] * (1 - n) + t * n);
	}
	setParameterValueById(e, t, n = 1) {
		let r = this.getParameterIndex(e);
		this.setParameterValueByIndex(r, t, n);
	}
	addParameterValueByIndex(e, t, n = 1) {
		this.setParameterValueByIndex(e, this.getParameterValueByIndex(e) + t * n);
	}
	addParameterValueById(e, t, n = 1) {
		let r = this.getParameterIndex(e);
		this.addParameterValueByIndex(r, t, n);
	}
	isRepeat(e) {
		return !this._notExistParameterValues.isExist(e) && (T(0 <= e && e < this.getParameterCount()), this._isOverriddenParameterRepeat || this._userParameterRepeatDataList.at(e).isOverridden ? this._userParameterRepeatDataList.at(e).isParameterRepeated : this._model.parameters.repeats[e] != 0);
	}
	getParameterRepeatValue(e, t) {
		if (this._notExistParameterValues.isExist(e)) return t;
		T(0 <= e && e < this.getParameterCount());
		let n = this._model.parameters.maximumValues[e], r = this._model.parameters.minimumValues[e], i = n - r;
		if (n < t) {
			let e = W.mod(t - n, i);
			t = Number.isNaN(e) ? n : r + e;
		}
		if (t < r) {
			let e = W.mod(r - t, i);
			t = Number.isNaN(e) ? r : n - e;
		}
		return t;
	}
	getParameterClampValue(e, t) {
		if (this._notExistParameterValues.isExist(e)) return t;
		T(0 <= e && e < this.getParameterCount());
		let n = this._model.parameters.maximumValues[e], r = this._model.parameters.minimumValues[e];
		return W.clamp(t, r, n);
	}
	getParameterRepeats(e) {
		return this._model.parameters.repeats[e] != 0;
	}
	multiplyParameterValueById(e, t, n = 1) {
		let r = this.getParameterIndex(e);
		this.multiplyParameterValueByIndex(r, t, n);
	}
	multiplyParameterValueByIndex(e, t, n = 1) {
		this.setParameterValueByIndex(e, this.getParameterValueByIndex(e) * (1 + (t - 1) * n));
	}
	getDrawableIndex(e) {
		let t = this._model.drawables.count;
		for (let n = 0; n < t; ++n) if (this._drawableIds.at(n) == e) return n;
		return -1;
	}
	getDrawableCount() {
		return this._model.drawables.count;
	}
	getDrawableId(e) {
		let t = this._model.drawables.ids;
		return N.getIdManager().getId(t[e]);
	}
	getDrawableRenderOrders() {
		return this._model.drawables.renderOrders;
	}
	getDrawableTextureIndices(e) {
		return this.getDrawableTextureIndex(e);
	}
	getDrawableTextureIndex(e) {
		return this._model.drawables.textureIndices[e];
	}
	getDrawableDynamicFlagVertexPositionsDidChange(e) {
		let t = this._model.drawables.dynamicFlags;
		return Live2DCubismCore.Utils.hasVertexPositionsDidChangeBit(t[e]);
	}
	getDrawableVertexIndexCount(e) {
		return this._model.drawables.indexCounts[e];
	}
	getDrawableVertexCount(e) {
		return this._model.drawables.vertexCounts[e];
	}
	getDrawableVertices(e) {
		return this.getDrawableVertexPositions(e);
	}
	getDrawableVertexIndices(e) {
		return this._model.drawables.indices[e];
	}
	getDrawableVertexPositions(e) {
		return this._model.drawables.vertexPositions[e];
	}
	getDrawableVertexUvs(e) {
		return this._model.drawables.vertexUvs[e];
	}
	getDrawableOpacity(e) {
		return this._model.drawables.opacities[e];
	}
	getDrawableMultiplyColor(e) {
		let t = this._model.drawables.multiplyColors, n = e * 4, r = new w();
		return r.r = t[n], r.g = t[n + 1], r.b = t[n + 2], r.a = t[n + 3], r;
	}
	getDrawableScreenColor(e) {
		let t = this._model.drawables.screenColors, n = e * 4, r = new w();
		return r.r = t[n], r.g = t[n + 1], r.b = t[n + 2], r.a = t[n + 3], r;
	}
	getDrawableParentPartIndex(e) {
		return this._model.drawables.parentPartIndices[e];
	}
	getDrawableBlendMode(e) {
		let t = this._model.drawables.constantFlags;
		return Live2DCubismCore.Utils.hasBlendAdditiveBit(t[e]) ? C.CubismBlendMode_Additive : Live2DCubismCore.Utils.hasBlendMultiplicativeBit(t[e]) ? C.CubismBlendMode_Multiplicative : C.CubismBlendMode_Normal;
	}
	getDrawableInvertedMaskBit(e) {
		let t = this._model.drawables.constantFlags;
		return Live2DCubismCore.Utils.hasIsInvertedMaskBit(t[e]);
	}
	getDrawableMasks() {
		return this._model.drawables.masks;
	}
	getDrawableMaskCounts() {
		return this._model.drawables.maskCounts;
	}
	isUsingMasking() {
		for (let e = 0; e < this._model.drawables.count; ++e) if (!(this._model.drawables.maskCounts[e] <= 0)) return !0;
		return !1;
	}
	getDrawableDynamicFlagIsVisible(e) {
		let t = this._model.drawables.dynamicFlags;
		return Live2DCubismCore.Utils.hasIsVisibleBit(t[e]);
	}
	getDrawableDynamicFlagVisibilityDidChange(e) {
		let t = this._model.drawables.dynamicFlags;
		return Live2DCubismCore.Utils.hasVisibilityDidChangeBit(t[e]);
	}
	getDrawableDynamicFlagOpacityDidChange(e) {
		let t = this._model.drawables.dynamicFlags;
		return Live2DCubismCore.Utils.hasOpacityDidChangeBit(t[e]);
	}
	getDrawableDynamicFlagRenderOrderDidChange(e) {
		let t = this._model.drawables.dynamicFlags;
		return Live2DCubismCore.Utils.hasRenderOrderDidChangeBit(t[e]);
	}
	getDrawableDynamicFlagBlendColorDidChange(e) {
		let t = this._model.drawables.dynamicFlags;
		return Live2DCubismCore.Utils.hasBlendColorDidChangeBit(t[e]);
	}
	loadParameters() {
		let e = this._model.parameters.count, t = this._savedParameters.getSize();
		e > t && (e = t);
		for (let t = 0; t < e; ++t) this._parameterValues[t] = this._savedParameters.at(t);
	}
	initialize() {
		T(this._model), this._parameterValues = this._model.parameters.values, this._partOpacities = this._model.parts.opacities, this._parameterMaximumValues = this._model.parameters.maximumValues, this._parameterMinimumValues = this._model.parameters.minimumValues;
		{
			let e = this._model.parameters.ids, t = this._model.parameters.count;
			this._parameterIds.prepareCapacity(t), this._userParameterRepeatDataList.prepareCapacity(t);
			for (let n = 0; n < t; ++n) this._parameterIds.pushBack(N.getIdManager().getId(e[n])), this._userParameterRepeatDataList.pushBack(new oh(!1, !1));
		}
		let e = this._model.parts.count;
		{
			let t = this._model.parts.ids;
			this._partIds.prepareCapacity(e);
			for (let n = 0; n < e; ++n) this._partIds.pushBack(N.getIdManager().getId(t[n]));
			this._userPartMultiplyColors.prepareCapacity(e), this._userPartScreenColors.prepareCapacity(e), this._partChildDrawables.prepareCapacity(e);
		}
		{
			let t = this._model.drawables.ids, n = this._model.drawables.count;
			this._userMultiplyColors.prepareCapacity(n), this._userScreenColors.prepareCapacity(n), this._userCullings.prepareCapacity(n);
			let r = new lh(!1, !1);
			for (let t = 0; t < e; ++t) {
				let e = new w(1, 1, 1, 1), r = new w(0, 0, 0, 1), i = new ch(!1, e), a = new ch(!1, r);
				this._userPartMultiplyColors.pushBack(i), this._userPartScreenColors.pushBack(a), this._partChildDrawables.pushBack(new x()), this._partChildDrawables.at(t).prepareCapacity(n);
			}
			for (let e = 0; e < n; ++e) {
				let n = new w(1, 1, 1, 1), i = new w(0, 0, 0, 1), a = new sh(!1, n), o = new sh(!1, i);
				this._drawableIds.pushBack(N.getIdManager().getId(t[e])), this._userMultiplyColors.pushBack(a), this._userScreenColors.pushBack(o), this._userCullings.pushBack(r);
				let s = this.getDrawableParentPartIndex(e);
				s >= 0 && this._partChildDrawables.at(s).pushBack(e);
			}
		}
	}
	constructor(e) {
		this._model = e, this._parameterValues = null, this._parameterMaximumValues = null, this._parameterMinimumValues = null, this._partOpacities = null, this._savedParameters = new x(), this._parameterIds = new x(), this._drawableIds = new x(), this._partIds = new x(), this._isOverriddenParameterRepeat = !0, this._isOverriddenModelMultiplyColors = !1, this._isOverriddenModelScreenColors = !1, this._isOverriddenCullings = !1, this._modelOpacity = 1, this._userParameterRepeatDataList = new x(), this._userMultiplyColors = new x(), this._userScreenColors = new x(), this._userCullings = new x(), this._userPartMultiplyColors = new x(), this._userPartScreenColors = new x(), this._partChildDrawables = new x(), this._notExistPartId = new O(), this._notExistParameterId = new O(), this._notExistParameterValues = new O(), this._notExistPartOpacities = new O();
	}
	release() {
		this._model.release(), this._model = null;
	}
}, dh;
{
	let e = dh ||= {};
	e.CubismModel = uh;
}
var fh = class e {
	static create(t, n) {
		let r = null;
		if (n && !this.hasMocConsistency(t)) return D("Inconsistent MOC3."), r;
		let i = Live2DCubismCore.Moc.fromArrayBuffer(t);
		return i && (r = new e(i), r._mocVersion = Live2DCubismCore.Version.csmGetMocVersion(i, t)), r;
	}
	static delete(e) {
		e._moc._release(), e._moc = null, e = null;
	}
	createModel() {
		let e = null, t = Live2DCubismCore.Model.fromMoc(this._moc);
		return t && ((e = new uh(t)).initialize(), ++this._modelCount), e;
	}
	deleteModel(e) {
		e != null && (e.release(), e = null, --this._modelCount);
	}
	constructor(e) {
		this._moc = e, this._modelCount = 0, this._mocVersion = 0;
	}
	release() {
		T(this._modelCount == 0), this._moc._release(), this._moc = null;
	}
	getLatestMocVersion() {
		return Live2DCubismCore.Version.csmGetLatestMocVersion();
	}
	getMocVersion() {
		return this._mocVersion;
	}
	static hasMocConsistency(e) {
		return Live2DCubismCore.Moc.prototype.hasMocConsistency(e) === 1;
	}
}, ph;
{
	let e = ph ||= {};
	e.CubismMoc = fh;
}
var mh = /* @__PURE__ */ ((e) => (e[e.CubismPhysicsTargetType_Parameter = 0] = "CubismPhysicsTargetType_Parameter", e))(mh || {}), hh = /* @__PURE__ */ ((e) => (e[e.CubismPhysicsSource_X = 0] = "CubismPhysicsSource_X", e[e.CubismPhysicsSource_Y = 1] = "CubismPhysicsSource_Y", e[e.CubismPhysicsSource_Angle = 2] = "CubismPhysicsSource_Angle", e))(hh || {}), gh = class {
	constructor() {
		this.gravity = new U(0, 0), this.wind = new U(0, 0);
	}
}, _h = class {}, eg = class {}, tg = class {
	constructor() {
		this.initialPosition = new U(0, 0), this.position = new U(0, 0), this.lastPosition = new U(0, 0), this.lastGravity = new U(0, 0), this.force = new U(0, 0), this.velocity = new U(0, 0);
	}
}, ng = class {
	constructor() {
		this.normalizationPosition = new eg(), this.normalizationAngle = new eg();
	}
}, rg = class {
	constructor() {
		this.source = new _h();
	}
}, ig = class {
	constructor() {
		this.destination = new _h(), this.translationScale = new U(0, 0);
	}
}, ag = class {
	constructor() {
		this.settings = new x(), this.inputs = new x(), this.outputs = new x(), this.particles = new x(), this.gravity = new U(0, 0), this.wind = new U(0, 0), this.fps = 0;
	}
}, og;
{
	let e = og ||= {};
	e.CubismPhysicsInput = rg, e.CubismPhysicsNormalization = eg, e.CubismPhysicsOutput = ig, e.CubismPhysicsParameter = _h, e.CubismPhysicsParticle = tg, e.CubismPhysicsRig = ag, e.CubismPhysicsSource = hh, e.CubismPhysicsSubRig = ng, e.CubismPhysicsTargetType = mh, e.PhysicsJsonEffectiveForces = gh;
}
var sg = "Position", cg = "X", lg = "Y", ug = "Angle", dg = "Type", fg = "Id", Q = "Meta", pg = "EffectiveForces", mg = "TotalInputCount", hg = "TotalOutputCount", gg = "PhysicsSettingCount", _g = "Gravity", e_ = "Wind", t_ = "VertexCount", n_ = "Fps", $ = "PhysicsSettings", r_ = "Normalization", i_ = "Minimum", a_ = "Maximum", o_ = "Default", s_ = "Reflect", c_ = "Weight", l_ = "Input", u_ = "Source", d_ = "Output", f_ = "Scale", p_ = "VertexIndex", m_ = "Destination", h_ = "Vertices", g_ = "Mobility", __ = "Delay", e1 = "Radius", t1 = "Acceleration", n1 = class {
	constructor(e, t) {
		this._json = A.create(e, t);
	}
	release() {
		A.delete(this._json);
	}
	getGravity() {
		let e = new U(0, 0);
		return e.x = this._json.getRoot().getValueByString(Q).getValueByString(pg).getValueByString(_g).getValueByString(cg).toFloat(), e.y = this._json.getRoot().getValueByString(Q).getValueByString(pg).getValueByString(_g).getValueByString(lg).toFloat(), e;
	}
	getWind() {
		let e = new U(0, 0);
		return e.x = this._json.getRoot().getValueByString(Q).getValueByString(pg).getValueByString(e_).getValueByString(cg).toFloat(), e.y = this._json.getRoot().getValueByString(Q).getValueByString(pg).getValueByString(e_).getValueByString(lg).toFloat(), e;
	}
	getFps() {
		return this._json.getRoot().getValueByString(Q).getValueByString(n_).toFloat(0);
	}
	getSubRigCount() {
		return this._json.getRoot().getValueByString(Q).getValueByString(gg).toInt();
	}
	getTotalInputCount() {
		return this._json.getRoot().getValueByString(Q).getValueByString(mg).toInt();
	}
	getTotalOutputCount() {
		return this._json.getRoot().getValueByString(Q).getValueByString(hg).toInt();
	}
	getVertexCount() {
		return this._json.getRoot().getValueByString(Q).getValueByString(t_).toInt();
	}
	getNormalizationPositionMinimumValue(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(r_).getValueByString(sg).getValueByString(i_).toFloat();
	}
	getNormalizationPositionMaximumValue(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(r_).getValueByString(sg).getValueByString(a_).toFloat();
	}
	getNormalizationPositionDefaultValue(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(r_).getValueByString(sg).getValueByString(o_).toFloat();
	}
	getNormalizationAngleMinimumValue(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(r_).getValueByString(ug).getValueByString(i_).toFloat();
	}
	getNormalizationAngleMaximumValue(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(r_).getValueByString(ug).getValueByString(a_).toFloat();
	}
	getNormalizationAngleDefaultValue(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(r_).getValueByString(ug).getValueByString(o_).toFloat();
	}
	getInputCount(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(l_).getVector().getSize();
	}
	getInputWeight(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(l_).getValueByIndex(t).getValueByString(c_).toFloat();
	}
	getInputReflect(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(l_).getValueByIndex(t).getValueByString(s_).toBoolean();
	}
	getInputType(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(l_).getValueByIndex(t).getValueByString(dg).getRawString();
	}
	getInputSourceId(e, t) {
		return N.getIdManager().getId(this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(l_).getValueByIndex(t).getValueByString(u_).getValueByString(fg).getRawString());
	}
	getOutputCount(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(d_).getVector().getSize();
	}
	getOutputVertexIndex(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(d_).getValueByIndex(t).getValueByString(p_).toInt();
	}
	getOutputAngleScale(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(d_).getValueByIndex(t).getValueByString(f_).toFloat();
	}
	getOutputWeight(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(d_).getValueByIndex(t).getValueByString(c_).toFloat();
	}
	getOutputDestinationId(e, t) {
		return N.getIdManager().getId(this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(d_).getValueByIndex(t).getValueByString(m_).getValueByString(fg).getRawString());
	}
	getOutputType(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(d_).getValueByIndex(t).getValueByString(dg).getRawString();
	}
	getOutputReflect(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(d_).getValueByIndex(t).getValueByString(s_).toBoolean();
	}
	getParticleCount(e) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(h_).getVector().getSize();
	}
	getParticleMobility(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(h_).getValueByIndex(t).getValueByString(g_).toFloat();
	}
	getParticleDelay(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(h_).getValueByIndex(t).getValueByString(__).toFloat();
	}
	getParticleAcceleration(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(h_).getValueByIndex(t).getValueByString(t1).toFloat();
	}
	getParticleRadius(e, t) {
		return this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(h_).getValueByIndex(t).getValueByString(e1).toFloat();
	}
	getParticlePosition(e, t) {
		let n = new U(0, 0);
		return n.x = this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(h_).getValueByIndex(t).getValueByString(sg).getValueByString(cg).toFloat(), n.y = this._json.getRoot().getValueByString($).getValueByIndex(e).getValueByString(h_).getValueByIndex(t).getValueByString(sg).getValueByString(lg).toFloat(), n;
	}
}, r1;
{
	let e = r1 ||= {};
	e.CubismPhysicsJson = n1;
}
var i1 = "X", a1 = "Y", o1 = "Angle", s1 = 5, c1 = 100, l1 = .001, u1 = 5, d1 = class e {
	static create(t, n) {
		let r = new e();
		return r.parse(t, n), r._physicsRig.gravity.y = 0, r;
	}
	static delete(e) {
		e != null && (e.release(), e = null);
	}
	parse(e, t) {
		this._physicsRig = new ag();
		let n = new n1(e, t);
		this._physicsRig.gravity = n.getGravity(), this._physicsRig.wind = n.getWind(), this._physicsRig.subRigCount = n.getSubRigCount(), this._physicsRig.fps = n.getFps(), this._physicsRig.settings.updateSize(this._physicsRig.subRigCount, ng, !0), this._physicsRig.inputs.updateSize(n.getTotalInputCount(), rg, !0), this._physicsRig.outputs.updateSize(n.getTotalOutputCount(), ig, !0), this._physicsRig.particles.updateSize(n.getVertexCount(), tg, !0), this._currentRigOutputs.clear(), this._previousRigOutputs.clear();
		let r = 0, i = 0, a = 0;
		for (let e = 0; e < this._physicsRig.settings.getSize(); ++e) {
			this._physicsRig.settings.at(e).normalizationPosition.minimum = n.getNormalizationPositionMinimumValue(e), this._physicsRig.settings.at(e).normalizationPosition.maximum = n.getNormalizationPositionMaximumValue(e), this._physicsRig.settings.at(e).normalizationPosition.defalut = n.getNormalizationPositionDefaultValue(e), this._physicsRig.settings.at(e).normalizationAngle.minimum = n.getNormalizationAngleMinimumValue(e), this._physicsRig.settings.at(e).normalizationAngle.maximum = n.getNormalizationAngleMaximumValue(e), this._physicsRig.settings.at(e).normalizationAngle.defalut = n.getNormalizationAngleDefaultValue(e), this._physicsRig.settings.at(e).inputCount = n.getInputCount(e), this._physicsRig.settings.at(e).baseInputIndex = r;
			for (let t = 0; t < this._physicsRig.settings.at(e).inputCount; ++t) this._physicsRig.inputs.at(r + t).sourceParameterIndex = -1, this._physicsRig.inputs.at(r + t).weight = n.getInputWeight(e, t), this._physicsRig.inputs.at(r + t).reflect = n.getInputReflect(e, t), n.getInputType(e, t) == i1 ? (this._physicsRig.inputs.at(r + t).type = hh.CubismPhysicsSource_X, this._physicsRig.inputs.at(r + t).getNormalizedParameterValue = m1) : n.getInputType(e, t) == a1 ? (this._physicsRig.inputs.at(r + t).type = hh.CubismPhysicsSource_Y, this._physicsRig.inputs.at(r + t).getNormalizedParameterValue = h1) : n.getInputType(e, t) == o1 && (this._physicsRig.inputs.at(r + t).type = hh.CubismPhysicsSource_Angle, this._physicsRig.inputs.at(r + t).getNormalizedParameterValue = g1), this._physicsRig.inputs.at(r + t).source.targetType = mh.CubismPhysicsTargetType_Parameter, this._physicsRig.inputs.at(r + t).source.id = n.getInputSourceId(e, t);
			r += this._physicsRig.settings.at(e).inputCount, this._physicsRig.settings.at(e).outputCount = n.getOutputCount(e), this._physicsRig.settings.at(e).baseOutputIndex = i;
			let t = new p1();
			t.outputs.resize(this._physicsRig.settings.at(e).outputCount);
			let o = new p1();
			o.outputs.resize(this._physicsRig.settings.at(e).outputCount);
			for (let r = 0; r < this._physicsRig.settings.at(e).outputCount; ++r) t.outputs.set(r, 0), o.outputs.set(r, 0), this._physicsRig.outputs.at(i + r).destinationParameterIndex = -1, this._physicsRig.outputs.at(i + r).vertexIndex = n.getOutputVertexIndex(e, r), this._physicsRig.outputs.at(i + r).angleScale = n.getOutputAngleScale(e, r), this._physicsRig.outputs.at(i + r).weight = n.getOutputWeight(e, r), this._physicsRig.outputs.at(i + r).destination.targetType = mh.CubismPhysicsTargetType_Parameter, this._physicsRig.outputs.at(i + r).destination.id = n.getOutputDestinationId(e, r), n.getOutputType(e, r) == i1 ? (this._physicsRig.outputs.at(i + r).type = hh.CubismPhysicsSource_X, this._physicsRig.outputs.at(i + r).getValue = _1, this._physicsRig.outputs.at(i + r).getScale = n0) : n.getOutputType(e, r) == a1 ? (this._physicsRig.outputs.at(i + r).type = hh.CubismPhysicsSource_Y, this._physicsRig.outputs.at(i + r).getValue = e0, this._physicsRig.outputs.at(i + r).getScale = r0) : n.getOutputType(e, r) == o1 && (this._physicsRig.outputs.at(i + r).type = hh.CubismPhysicsSource_Angle, this._physicsRig.outputs.at(i + r).getValue = t0, this._physicsRig.outputs.at(i + r).getScale = i0), this._physicsRig.outputs.at(i + r).reflect = n.getOutputReflect(e, r);
			this._currentRigOutputs.pushBack(t), this._previousRigOutputs.pushBack(o), i += this._physicsRig.settings.at(e).outputCount, this._physicsRig.settings.at(e).particleCount = n.getParticleCount(e), this._physicsRig.settings.at(e).baseParticleIndex = a;
			for (let t = 0; t < this._physicsRig.settings.at(e).particleCount; ++t) this._physicsRig.particles.at(a + t).mobility = n.getParticleMobility(e, t), this._physicsRig.particles.at(a + t).delay = n.getParticleDelay(e, t), this._physicsRig.particles.at(a + t).acceleration = n.getParticleAcceleration(e, t), this._physicsRig.particles.at(a + t).radius = n.getParticleRadius(e, t), this._physicsRig.particles.at(a + t).position = n.getParticlePosition(e, t);
			a += this._physicsRig.settings.at(e).particleCount;
		}
		this.initialize(), n.release(), n = void 0, n = null;
	}
	stabilization(e) {
		let t, n, r, i, a = new U(), o, s, c, l, u = e.getModel().parameters.values, d = e.getModel().parameters.maximumValues, f = e.getModel().parameters.minimumValues, p = e.getModel().parameters.defaultValues;
		(this._parameterCaches?.length ?? 0) < e.getParameterCount() && (this._parameterCaches = new Float32Array(e.getParameterCount())), (this._parameterInputCaches?.length ?? 0) < e.getParameterCount() && (this._parameterInputCaches = new Float32Array(e.getParameterCount()));
		for (let t = 0; t < e.getParameterCount(); ++t) this._parameterCaches[t] = u[t], this._parameterInputCaches[t] = u[t];
		for (let m = 0; m < this._physicsRig.subRigCount; ++m) {
			t = { angle: 0 }, a.x = 0, a.y = 0, o = this._physicsRig.settings.at(m), s = this._physicsRig.inputs.get(o.baseInputIndex), c = this._physicsRig.outputs.get(o.baseOutputIndex), l = this._physicsRig.particles.get(o.baseParticleIndex);
			for (let r = 0; r < o.inputCount; ++r) n = s[r].weight / c1, s[r].sourceParameterIndex == -1 && (s[r].sourceParameterIndex = e.getParameterIndex(s[r].source.id)), s[r].getNormalizedParameterValue(a, t, u[s[r].sourceParameterIndex], f[s[r].sourceParameterIndex], d[s[r].sourceParameterIndex], p[s[r].sourceParameterIndex], o.normalizationPosition, o.normalizationAngle, s[r].reflect, n), this._parameterCaches[s[r].sourceParameterIndex] = u[s[r].sourceParameterIndex];
			r = W.degreesToRadian(-t.angle), a.x = a.x * W.cos(r) - a.y * W.sin(r), a.y = a.x * W.sin(r) + a.y * W.cos(r), o0(l, o.particleCount, a, t.angle, this._options.wind, l1 * o.normalizationPosition.maximum);
			for (let t = 0; t < o.outputCount; ++t) {
				let n = c[t].vertexIndex;
				if (c[t].destinationParameterIndex == -1 && (c[t].destinationParameterIndex = e.getParameterIndex(c[t].destination.id)), n < 1 || n >= o.particleCount) continue;
				let r = new U();
				r = l[n].position.substract(l[n - 1].position), i = c[t].getValue(r, l, n, c[t].reflect, this._options.gravity), this._currentRigOutputs.at(m).outputs.set(t, i), this._previousRigOutputs.at(m).outputs.set(t, i);
				let a = c[t].destinationParameterIndex, s = !Float32Array.prototype.slice && "subarray" in Float32Array.prototype ? JSON.parse(JSON.stringify(u.subarray(a))) : u.slice(a);
				s0(s, f[a], d[a], i, c[t]);
				for (let e = a, t = 0; e < this._parameterCaches.length; e++, t++) u[e] = this._parameterCaches[e] = s[t];
			}
		}
	}
	evaluate(e, t) {
		let n, r, i, a, o = new U(), s, c, l, u;
		if (0 >= t) return;
		let d = e.getModel().parameters.values, f = e.getModel().parameters.maximumValues, p = e.getModel().parameters.minimumValues, m = e.getModel().parameters.defaultValues, h;
		if (this._currentRemainTime += t, this._currentRemainTime > u1 && (this._currentRemainTime = 0), (this._parameterCaches?.length ?? 0) < e.getParameterCount() && (this._parameterCaches = new Float32Array(e.getParameterCount())), (this._parameterInputCaches?.length ?? 0) < e.getParameterCount()) {
			this._parameterInputCaches = new Float32Array(e.getParameterCount());
			for (let t = 0; t < e.getParameterCount(); ++t) this._parameterInputCaches[t] = d[t];
		}
		for (h = this._physicsRig.fps > 0 ? 1 / this._physicsRig.fps : t; this._currentRemainTime >= h;) {
			for (let e = 0; e < this._physicsRig.subRigCount; ++e) {
				s = this._physicsRig.settings.at(e), l = this._physicsRig.outputs.get(s.baseOutputIndex);
				for (let t = 0; t < s.outputCount; ++t) this._previousRigOutputs.at(e).outputs.set(t, this._currentRigOutputs.at(e).outputs.at(t));
			}
			let t = h / this._currentRemainTime;
			for (let n = 0; n < e.getParameterCount(); ++n) this._parameterCaches[n] = this._parameterInputCaches[n] * (1 - t) + d[n] * t, this._parameterInputCaches[n] = this._parameterCaches[n];
			for (let t = 0; t < this._physicsRig.subRigCount; ++t) {
				n = { angle: 0 }, o.x = 0, o.y = 0, s = this._physicsRig.settings.at(t), c = this._physicsRig.inputs.get(s.baseInputIndex), l = this._physicsRig.outputs.get(s.baseOutputIndex), u = this._physicsRig.particles.get(s.baseParticleIndex);
				for (let t = 0; t < s.inputCount; ++t) r = c[t].weight / c1, c[t].sourceParameterIndex == -1 && (c[t].sourceParameterIndex = e.getParameterIndex(c[t].source.id)), c[t].getNormalizedParameterValue(o, n, this._parameterCaches[c[t].sourceParameterIndex], p[c[t].sourceParameterIndex], f[c[t].sourceParameterIndex], m[c[t].sourceParameterIndex], s.normalizationPosition, s.normalizationAngle, c[t].reflect, r);
				i = W.degreesToRadian(-n.angle), o.x = o.x * W.cos(i) - o.y * W.sin(i), o.y = o.x * W.sin(i) + o.y * W.cos(i), a0(u, s.particleCount, o, n.angle, this._options.wind, l1 * s.normalizationPosition.maximum, h, s1);
				for (let n = 0; n < s.outputCount; ++n) {
					let r = l[n].vertexIndex;
					if (l[n].destinationParameterIndex == -1 && (l[n].destinationParameterIndex = e.getParameterIndex(l[n].destination.id)), r < 1 || r >= s.particleCount) continue;
					let i = new U();
					i.x = u[r].position.x - u[r - 1].position.x, i.y = u[r].position.y - u[r - 1].position.y, a = l[n].getValue(i, u, r, l[n].reflect, this._options.gravity), this._currentRigOutputs.at(t).outputs.set(n, a);
					let o = l[n].destinationParameterIndex, c = !Float32Array.prototype.slice && "subarray" in Float32Array.prototype ? JSON.parse(JSON.stringify(this._parameterCaches.subarray(o))) : this._parameterCaches.slice(o);
					s0(c, p[o], f[o], a, l[n]);
					for (let e = o, t = 0; e < this._parameterCaches.length; e++, t++) this._parameterCaches[e] = c[t];
				}
			}
			this._currentRemainTime -= h;
		}
		let g = this._currentRemainTime / h;
		this.interpolate(e, g);
	}
	interpolate(e, t) {
		let n, r, i = e.getModel().parameters.values, a = e.getModel().parameters.maximumValues, o = e.getModel().parameters.minimumValues;
		for (let e = 0; e < this._physicsRig.subRigCount; ++e) {
			r = this._physicsRig.settings.at(e), n = this._physicsRig.outputs.get(r.baseOutputIndex);
			for (let s = 0; s < r.outputCount; ++s) {
				if (n[s].destinationParameterIndex == -1) continue;
				let r = n[s].destinationParameterIndex, c = !Float32Array.prototype.slice && "subarray" in Float32Array.prototype ? JSON.parse(JSON.stringify(i.subarray(r))) : i.slice(r);
				s0(c, o[r], a[r], this._previousRigOutputs.at(e).outputs.at(s) * (1 - t) + this._currentRigOutputs.at(e).outputs.at(s) * t, n[s]);
				for (let e = r, t = 0; e < i.length; e++, t++) i[e] = c[t];
			}
		}
	}
	setOptions(e) {
		this._options = e;
	}
	getOption() {
		return this._options;
	}
	constructor() {
		this._physicsRig = null, this._options = new f1(), this._options.gravity.y = -1, this._options.gravity.x = 0, this._options.wind.x = 0, this._options.wind.y = 0, this._currentRigOutputs = new x(), this._previousRigOutputs = new x(), this._currentRemainTime = 0, this._parameterCaches = null, this._parameterInputCaches = null;
	}
	release() {
		this._physicsRig = void 0, this._physicsRig = null;
	}
	initialize() {
		let e, t, n;
		for (let r = 0; r < this._physicsRig.subRigCount; ++r) {
			t = this._physicsRig.settings.at(r), e = this._physicsRig.particles.get(t.baseParticleIndex), e[0].initialPosition = new U(0, 0), e[0].lastPosition = new U(e[0].initialPosition.x, e[0].initialPosition.y), e[0].lastGravity = new U(0, -1), e[0].lastGravity.y *= -1, e[0].velocity = new U(0, 0), e[0].force = new U(0, 0);
			for (let r = 1; r < t.particleCount; ++r) n = new U(0, 0), n.y = e[r].radius, e[r].initialPosition = new U(e[r - 1].initialPosition.x + n.x, e[r - 1].initialPosition.y + n.y), e[r].position = new U(e[r].initialPosition.x, e[r].initialPosition.y), e[r].lastPosition = new U(e[r].initialPosition.x, e[r].initialPosition.y), e[r].lastGravity = new U(0, -1), e[r].lastGravity.y *= -1, e[r].velocity = new U(0, 0), e[r].force = new U(0, 0);
		}
	}
}, f1 = class {
	constructor() {
		this.gravity = new U(0, 0), this.wind = new U(0, 0);
	}
}, p1 = class {
	constructor() {
		this.outputs = new x(0);
	}
};
function m1(e, t, n, r, i, a, o, s, c, l) {
	e.x += c0(n, r, i, a, o.minimum, o.maximum, o.defalut, c) * l;
}
function h1(e, t, n, r, i, a, o, s, c, l) {
	e.y += c0(n, r, i, a, o.minimum, o.maximum, o.defalut, c) * l;
}
function g1(e, t, n, r, i, a, o, s, c, l) {
	t.angle += c0(n, r, i, a, s.minimum, s.maximum, s.defalut, c) * l;
}
function _1(e, t, n, r, i) {
	let a = e.x;
	return r && (a *= -1), a;
}
function e0(e, t, n, r, i) {
	let a = e.y;
	return r && (a *= -1), a;
}
function t0(e, t, n, r, i) {
	let a;
	return i = n >= 2 ? t[n - 1].position.substract(t[n - 2].position) : i.multiplyByScaler(-1), a = W.directionToRadian(i, e), r && (a *= -1), a;
}
function n0(e, t) {
	return JSON.parse(JSON.stringify(e.x));
}
function r0(e, t) {
	return JSON.parse(JSON.stringify(e.y));
}
function i0(e, t) {
	return JSON.parse(JSON.stringify(t));
}
function a0(e, t, n, r, i, a, o, s) {
	let c, l, u = new U(0, 0), d = new U(0, 0), f = new U(0, 0), p = new U(0, 0);
	e[0].position = new U(n.x, n.y);
	let m = W.degreesToRadian(r), h = W.radianToDirection(m);
	h.normalize();
	for (let n = 1; n < t; ++n) e[n].force = h.multiplyByScaler(e[n].acceleration).add(i), e[n].lastPosition = new U(e[n].position.x, e[n].position.y), c = e[n].delay * o * 30, u = e[n].position.substract(e[n - 1].position), l = W.directionToRadian(e[n].lastGravity, h) / s, u.x = W.cos(l) * u.x - u.y * W.sin(l), u.y = W.sin(l) * u.x + u.y * W.cos(l), e[n].position = e[n - 1].position.add(u), d = e[n].velocity.multiplyByScaler(c), f = e[n].force.multiplyByScaler(c).multiplyByScaler(c), e[n].position = e[n].position.add(d).add(f), (p = e[n].position.substract(e[n - 1].position)).normalize(), e[n].position = e[n - 1].position.add(p.multiplyByScaler(e[n].radius)), W.abs(e[n].position.x) < a && (e[n].position.x = 0), c != 0 && (e[n].velocity = e[n].position.substract(e[n].lastPosition), e[n].velocity = e[n].velocity.divisionByScalar(c), e[n].velocity = e[n].velocity.multiplyByScaler(e[n].mobility)), e[n].force = new U(0, 0), e[n].lastGravity = new U(h.x, h.y);
}
function o0(e, t, n, r, i, a) {
	let o = new U(0, 0);
	e[0].position = new U(n.x, n.y);
	let s = W.degreesToRadian(r), c = W.radianToDirection(s);
	c.normalize();
	for (let n = 1; n < t; ++n) e[n].force = c.multiplyByScaler(e[n].acceleration).add(i), e[n].lastPosition = new U(e[n].position.x, e[n].position.y), e[n].velocity = new U(0, 0), (o = e[n].force).normalize(), o = o.multiplyByScaler(e[n].radius), e[n].position = e[n - 1].position.add(o), W.abs(e[n].position.x) < a && (e[n].position.x = 0), e[n].force = new U(0, 0), e[n].lastGravity = new U(c.x, c.y);
}
function s0(e, t, n, r, i) {
	let a;
	(a = r * i.getScale(i.translationScale, i.angleScale)) < t ? (a < i.valueBelowMinimum && (i.valueBelowMinimum = a), a = t) : a > n && (a > i.valueExceededMaximum && (i.valueExceededMaximum = a), a = n);
	let o = i.weight / c1;
	o >= 1 || (a = e[0] * (1 - o) + a * o), e[0] = a;
}
function c0(e, t, n, r, i, a, o, s) {
	var c;
	let l = 0, u = W.max(n, t);
	u < e && (e = u);
	let d = W.min(n, t);
	d > e && (e = d);
	let f = W.min(i, a), p = W.max(i, a), m = W.min(d, u) + function(e, t) {
		let n = W.max(e, t), r = W.min(e, t);
		return W.abs(n - r);
	}(d, u) / 2, h = e - m;
	switch (c = 0, h > 0 ? c = 1 : h < 0 && (c = -1), c) {
		case 1: {
			let e = p - o, t = u - m;
			t != 0 && (l = e / t * h, l += o);
			break;
		}
		case -1: {
			let e = f - o, t = d - m;
			t != 0 && (l = e / t * h, l += o);
			break;
		}
		case 0: l = o;
	}
	return s ? l : l * -1;
}
var l0;
{
	let e = l0 ||= {};
	e.CubismPhysics = d1, e.Options = f1;
}
V.registerRuntime({
	version: 4,
	ready: function() {
		return N.isStarted() ? Promise.resolve() : um ??= new Promise((e, t) => {
			function n() {
				try {
					mm(), e();
				} catch (e) {
					if (--dm < 0) {
						t(Error("Failed to start up Cubism framework.", { cause: e }));
						return;
					}
					F.log("Cubism", "Startup failed, retrying 10ms later..."), setTimeout(n, 10);
				}
			}
			n();
		});
	},
	test(e) {
		return e instanceof lm || lm.isValidJSON(e);
	},
	isValidMoc(e) {
		if (e.byteLength < 4) return !1;
		let t = new Int8Array(e, 0, 4);
		return String.fromCharCode(...t) === "MOC3";
	},
	createModelSettings(e) {
		return new lm(e);
	},
	createCoreModel(e, t) {
		let n = fh.create(e, !!t?.checkMocConsistency);
		try {
			let e = n.createModel();
			return e.__moc = n, e;
		} catch (e) {
			try {
				n.release();
			} catch (e) {
				F.warn("CubismFactory", "Failed to release moc after core model creation failed.", e);
			}
			throw e;
		}
	},
	createInternalModel(e, t, n) {
		let r = new nm(e, t, n);
		return e.__moc && (r.__moc = e.__moc, delete e.__moc, r.once("destroy", u0)), r;
	},
	createPhysics(e, t) {
		if (!(t instanceof ArrayBuffer)) throw TypeError("Cubism physics data must be an ArrayBuffer.");
		return d1.create(t, t.byteLength);
	},
	createPose(e, t) {
		if (!(t instanceof ArrayBuffer)) throw TypeError("Cubism pose data must be an ArrayBuffer.");
		return rh.create(t, t.byteLength);
	}
});
function u0() {
	let e = this.__moc;
	e?.deleteModel(this.coreModel), e?.release();
}
export { go as Live2DModel, mo as Live2DPlugin, pm as configureCubismSDK };
