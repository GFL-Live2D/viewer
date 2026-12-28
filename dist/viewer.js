import { r as ll } from "./rolldown-runtime-DKYsOz5J.js";
import { B as du, P as ed, j as rd, p as i } from "./adapter-D7RgPSWs.js";
import { i as a, n as o, o as s, s as c, t as l } from "./lib-BlBIbca6.js";
import { a as u, s as d } from "./Ticker-phgpgLKk.js";
import { S as f } from "./FilterSystem-BzNN-9CG.js";
import { p } from "./CanvasRenderer-CW0BqNXz.js";
// node_modules/svelte/src/constants.js
var m = {}, h = Symbol("uninitialized"), 
// node_modules/svelte/src/internal/shared/utils.js
g = Array.isArray, _ = Array.prototype.indexOf, v = Array.prototype.includes, y = Object.getOwnPropertyDescriptor, ee = Object.prototype, te = Array.prototype, ne = Object.getPrototypeOf, re = Object.isExtensible, ie = Object.prototype.hasOwnProperty, ae = () => {}, b = 2048, x = 4096, oe = 16384, se = 32768, ce = 1 << 25, le = 1 << 21, ue = 1 << 22, S = 1 << 23, C = 1 << 26, de = Symbol("$state"), et = Symbol("component");
globalThis.document?.contentType;
// node_modules/svelte/src/internal/client/reactivity/equality.js
function tt(e) {
	return e === this.v;
}
// node_modules/svelte/src/internal/client/errors.js
function nt(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
// node_modules/svelte/src/internal/client/dom/task.js
var w = [];
function rt() {
	var e = w;
	w = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function it(e) {
	if (w.length === 0 && !tr) {
		var t = w;
		queueMicrotask(() => {
			t === w && rt();
		});
	}
	w.push(e);
}
function at() {
	for (; w.length > 0;) rt();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var ot = ~(b | x);
function T(e, t) {
	e.f = e.f & ot | t;
}
function st(e) {
	e.f & 512 || e.edges === null ? T(e, 0) : T(e, x);
}
// node_modules/svelte/src/internal/client/context.js
var ct = null;
function lt(e) {
	ct = e;
}
function ut() {
	return !0;
}
// node_modules/svelte/src/internal/client/reactivity/async.js
function dt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
function en(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) da(t[n]);
	}
}
function tn(e) {
	var t = U, n = e.parent;
	if (!B && n !== null && e.v !== h && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), st(e), e.v;
	so(n);
	try {
		return en(e), ic(e);
	} finally {
		so(t);
	}
}
function nn(e) {
	if (nc(e)) {
		var t = j?.records, n = t?.get(e), r = n === void 0 ? null : tc(e);
		if (n !== void 0 && us(n.deps, n.dv, r)) {
			if (Z(r)) return;
			t.delete(e), lc(e, n);
		} else tn(e);
	}
}
function rn(e) {
	return e;
}
function an(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && rl(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var E = null, D = null, O = null, on = null, k = null;
function sn(e) {
	k = e;
}
function cn(e) {
	var t = k = {
		reverted_values: new Map(k?.reverted_values),
		derived_cache: null,
		parent: k
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function ln(e, t) {
	for (var n = k; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === un(e)) continue;
			r.set(t, {
				v: t.v,
				wv: cs(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var A = null;
function un(e) {
	return (A?.get(e) ?? e).v;
}
var dn = null, j = null, er = null, tr = !1, M = null, nr = 0, rr = 0;
function ir() {
	return ++rr;
}
var ar = 1, or = null, sr = 0, cr = [], lr = [], ur = class e {
	id = ar++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = null;
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = null;
	#t = null;
	#n = null;
	#r = [];
	#i = null;
	#a = null;
	#o = [];
	#s = null;
	#c = null;
	is_fork = !1;
	merged = null;
	merge_requests = null;
	constructor() {
		D === null ? E = D = this : (D.next = this, this.prev = D), D = this;
	}
	#l() {
		return !1;
	}
	#u(e) {
		if (this.#s?.has(e)) return !0;
		if (this.#c?.has(e)) return !1;
		if (e.f & 268435456) return !0;
		for (var t = this.folded.length - 1; t >= 0; t--) {
			var n = this.folded[t];
			if (n.#s?.has(e)) return !0;
			if (n.#c?.has(e)) return !1;
		}
		return !1;
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		(this.#s ??= /* @__PURE__ */ new Set()).add(e), this.#c?.delete(e);
	}
	unskip_effect(e) {
		(this.#s?.delete(e) || !this.#c?.has(e) && e.f & 268435456) && this.revalidate_branch(e), (this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	get has_skipped_branches() {
		return this.#s !== null && this.#s.size > 0;
	}
	unskip_new_effect(e) {
		(this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, x), this.revalidate_branch(t));
		}
	}
	#d(e) {
		var t = [];
		for (let i of this.#o) if (!(i.f & 24576 || !(i.f & 6144))) {
			for (var n = i, r = !1; n.parent !== null;) if ((n = n.parent).f & 96) {
				if (n.wv === e) {
					r = !0;
					break;
				}
				n.wv = e;
			}
			r || t.push(n);
		}
		return this.#o = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (O = on = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (k?.derived_cache?.clear(), this.started = !0, or = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = [], r = [], i = M = [];
		for (sr + 1; this.#o.length > 0;) {
			nr++ > 1e3 && (this.#C(), ei());
			var a = ++sr, o = this.#d(a);
			cr.push(o), lr.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) T(e, 0);
					for (let e of i) T(e, 0);
				}
				this.#o = [];
				for (let e of o) si(e, 0);
				throw t || this.discard(), e;
			} finally {
				cr.pop(), lr.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (O = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, x);
		}
		if (M = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, dt).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#y(r), this.#y(n);
				for (var l = this, u = e.length; u--;) {
					var d = e[u];
					d !== l && (d.#_(l), l = d);
				}
				return l;
			}
		}
		let f = this.#h();
		if (f) return this.#y(r), this.#y(n), f.#_(this), f;
		this.#S(!0), this.#b(this.#e);
		var p = ti, m = N;
		try {
			ti = !0, ri(n, ri(r));
		} finally {
			ti = p, N = m;
		}
		this.#i?.resolve();
		var h = O;
		if (this.#n?.size || this.#o.length !== 0 && h === null || this.#C(), h !== null && k !== null) for (let [e, t] of k.reverted_values) h.previous.get(e)?.wv !== t.wv && k.reverted_values.delete(e);
		return h;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : nc(i) && rl(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				var c = i.next;
				if (c !== null) {
					i = c;
					break;
				}
				i = i.parent;
			}
		}
	}
	#h() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
		return null;
	}
	#g(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#_(e) {
		if (e.merge_requests !== null) {
			for (let t of e.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(t);
			e.merge_requests.clear();
		}
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a !== null) {
			for (let [t, n] of e.#a) this.#v(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#C();
	}
	#v(e, t) {
		(t === 2048 || this.#a?.get(e) !== 2048) && (this.#a ??= /* @__PURE__ */ new Map()).set(e, t);
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (b | x);
			r !== 0 && (this.#v(n, n.dv === null ? x : r), T(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === h && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & S) !== 0,
			assigned: (e.f & C) !== 0
		}), a !== void 0 && this.previous.set(e, a)), B ? ln(e) : a !== void 0 && (k?.reverted_values.set(e, a), k?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : cs(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ue) !== 0
		};
		this.current.set(e, s), ti && (N ??= /* @__PURE__ */ new Set()).add(e), A?.set(e, s), n && os(), dn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			os(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | S : e.f & ~S, e.f & 2 && (e.f |= C, st(e));
		}(e, s), n || (rr++, this.mark(e, b, i));
	}
	deactivate() {
		O = on = j = null;
	}
	flush() {
		var e = cn(this.previous);
		try {
			this.#f();
		} finally {
			nr = 0, M = er = null, k = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, F?.size ? F : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, F?.size ? F : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (function(e) {
			var t = H;
			try {
				return H = !0, e();
			} finally {
				H = t;
			}
		}(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = cn();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					k = t.parent;
				}
			}
		}), e.clear());
	}
	settled() {
		return (this.#i ??= function() {
			var e, t;
			return {
				promise: new Promise((n, r) => {
					e = n, t = r;
				}),
				resolve: e,
				reject: t
			};
		}()).promise;
	}
	static ensure() {
		if (O === null) {
			let t = O = new e();
			on === null && !tr && it(() => {
				t.started || t.flush();
			});
		}
		return O;
	}
	activate() {
		O = this, j = this, or !== this.id && (or = null);
	}
	with_view(e) {
		return j === this ? e() : function(e) {
			var t = j;
			j = null;
			try {
				return e();
			} finally {
				j = t;
			}
		}(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = ut(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== U) {
				var l = (c & b) === 0;
				if (oa && c & 131072) {
					if (!this.is_fork) {
						l && T(s, t);
						var u = s;
						ii.size === 0 && it(ai), ii.set(u, this);
					}
				} else if (c & 2) {
					l && T(s, t);
					var d = s;
					dn?.delete(d), d.mv !== rr && (d.mv = rr, this.mark(d, x, n));
				} else if (l) {
					var f = s;
					c & 16 && P !== null && (T(f, t), P.add(f)), n === null ? this.schedule(f, t) : (T(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		er = e, on === this || !this.started && !this.is_fork && e === V || !this.started && !this.is_fork && this.prev === null && this.next === null && j === null ? this.#x(e, t) : (e.f & 2097152 || (t = x), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || T(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && lc(n, r), dc(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? E = t : e.next = t, t === null ? D = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function dr(e) {
	var t = tr, n = j === O ? null : j;
	tr = !0;
	try {
		var r;
		for (e && (dr(), r = e());;) {
			if (at(), O === null) return r;
			O.flush();
		}
	} finally {
		tr = t, j = n;
	}
}
function ei() {
	try {
		nt();
	} catch (e) {
		aa(e, er);
	}
}
var ti = !1, N = null, P = null, F = null;
function ni(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ri(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !O?.is_skipped(i) && !ni(i) && nc(i)) {
			P = /* @__PURE__ */ new Set();
			var a = lo;
			if (rl(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && eo(i), P?.size > 0) {
				var o = k;
				t !== null && cn(t);
				var s = F;
				F = new Map(t);
				try {
					for (let e of P) {
						if (e.f & 24576 || O?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) P.has(n) && (P.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || O?.is_skipped(n) || rl(n);
						}
					}
				} finally {
					F = s, P?.clear(), k = o;
				}
			}
			if (lo !== a && O !== null && N !== null) for (let e of N) {
				var c = O.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		N?.clear();
	}
	return P = null, t;
}
var ii = /* @__PURE__ */ new Map();
function ai() {
	(function(e) {
		return dr(e);
	})(() => {
		let e = ii;
		ii = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = oi.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || T(t, x), nc(t) === !1) || ui(e);
		}
	});
}
var oi = /* @__PURE__ */ new WeakMap();
function si(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		T(e, 0);
		for (var n = e.first; n !== null;) si(n, t), n = n.next;
	}
}
/*#__NO_SIDE_EFFECTS__*/
function I(e, t) {
	let n = {
		f: 0,
		v: e,
		reactions: null,
		equals: tt,
		rv: 0,
		wv: 0
	};
	return function(e) {
		V !== null && (V.f & 2097152 || V.f & 2) && (W ??= /* @__PURE__ */ new Set()).add(e);
	}(n), n;
}
function ci(e) {
	if (V !== null) {
		var t = V.f;
		(t & 131072 || !H && t & 4194322) && ut() && (W === null || !W.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function L(e, t, n = !1) {
	return ci(e), R(e, t, n);
}
function R(e, t, n = !1) {
	return li(e, n ? z(t) : t, M);
}
function li(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = A?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = ur.ensure();
		(e.f & 67110914) == 2050 && tn(e), a.capture(e, t, r, !1, n), ut() && U !== null && !(U.f & 6240) && function(e) {
			ao !== null && (K ??= []).push(e);
		}(e);
	} else B && ln(e);
	return t;
}
function ui(e) {
	{
		let t = e.v + 1;
		ci(e), li(e, t, M);
	}
}
function di(e) {
	R(e, e.v + 1);
}
function ea(e) {
	return ((B && e.wv <= no ? k?.reverted_values.get(e) : void 0) ?? A?.get(e) ?? e).v;
}
function z(e) {
	if (typeof e != "object" || !e || de in e || et in e) return e;
	let t = ne(e);
	if (t !== ee && t !== te) return e;
	var n = /* @__PURE__ */ new Map(), r = g(e), i = /* @__PURE__ */ I(0), a = null, o = Y, s = (e) => {
		if (Y === o) return e();
		var t = V, n = Y;
		oo(null), ns(o);
		var r = e();
		return oo(t), ns(n), r;
	};
	r && n.set("length", /* @__PURE__ */ I(e.length, a));
	var c = (e, t) => s(() => {
		var e = t?.writable ? t.value : h, n = /* @__PURE__ */ I(e, a);
		try {
			n.v = z(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), ci(i);
			var o = n.get(t);
			return o === void 0 ? s(() => {
				var e = /* @__PURE__ */ I(r.value, a);
				return n.set(t, e), e;
			}) : R(o, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			ci(i);
			var r = n.get(t);
			if (r === void 0) {
				var a = y(e, t);
				if (a === void 0) return !0;
				r = c(t, a), n.set(t, r);
			} else if (un(r) === h) return B && ln(r, i), !0;
			return R(r, h), di(i), !0;
		},
		get(r, i, o) {
			if (i === de) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? y(r, i) : void 0;
				(!l || u?.writable || !u && V !== null) && (c = s(() => /* @__PURE__ */ I(u ? z(r[i]) : h, a)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = $(c);
				return d === h ? Reflect.get(t, i, o) : d;
			}
			return Reflect.get(r, i, o);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && V !== null && (i = c(t, r), n.set(t, i)), i !== void 0) {
				var a = $(i);
				if (a === h) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, r) {
			if (r === de) return !0;
			var i = n.get(r), o = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (U !== null || V !== null) && (!o || y(e, r)?.writable) ? (i === void 0 && (i = s(() => /* @__PURE__ */ I(o ? z(e[r]) : h, a)), n.set(r, i)), $(i) !== h || r in t) : o;
		},
		set(e, a, o, l) {
			ci(i);
			var u = n.get(a), d = y(e, a), f = u === void 0 ? d !== void 0 : un(u) !== h;
			if (!f && d === void 0 && a in e && (!(y(t, a) ?? y(ee, a))?.writable || !re(e))) return !0;
			if (r && a === "length") for (var p = o; p < un(u); p += 1) {
				var m = n.get(p + "");
				m === void 0 && p in e && (m = c(p + "", y(e, p)), n.set(p + "", m)), m !== void 0 && R(m, h);
			}
			if (u === void 0) (!f || d?.writable) && (u = c(a, d), R(u, z(o)), n.set(a, u));
			else {
				var g = s(() => z(o));
				R(u, g);
			}
			if (d?.set && d.set.call(l, o), !f) {
				if (r && typeof a == "string") {
					var _ = n.get("length"), v = Number(a);
					Number.isInteger(v) && v >= un(_) && R(_, v + 1);
				}
				di(i);
			}
			return !0;
		},
		ownKeys(e) {
			$(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || ea(t) !== h;
			});
			for (var [r, a] of n) ea(a) !== h && !ie.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
// node_modules/svelte/src/internal/client/dom/operations.js
var ta = function(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
};
/*@__NO_SIDE_EFFECTS__*/
function na(e) {
	return ta.call(e);
}
function ra(e) {
	e.remove();
}
// node_modules/svelte/src/internal/client/error-handling.js
function ia(e) {
	var t = U;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	aa(e, t);
}
function aa(e, t) {
	if (e === m) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
var oa = !1;
function sa(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = B, r = no, i = k, a = V;
		ro(!0), oo(null);
		try {
			t.call(null);
		} catch (t) {
			aa(t, e.parent);
		} finally {
			ro(n, r), sn(i), oo(a);
		}
	}
}
function ca(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && eo(r), ua(r)) : da(r, t), r = i;
	}
}
function la(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (eo(t), ua(t)) : t.f & 32 || da(t), t = n;
	}
}
function ua(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = lr.length - 1; t >= 0; t--) e.wv >= lr[t] && cr[t].push(e);
	}(e);
}
function da(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ na(e);
			ra(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= ce, ca(e, t && !n), nl(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	sa(e), e.f ^= ce, e.f |= oe;
	var i = e.parent;
	i !== null && i.first !== null && eo(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function eo(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
// node_modules/svelte/src/internal/client/legacy.js
var to = null, 
// node_modules/svelte/src/internal/client/runtime.js
B = !1, no = 0;
function ro(e, t = lo) {
	B = e, no = t;
}
var io = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, V = null, ao = null, H = !1;
function oo(e) {
	V = e;
}
var U = null;
function so(e) {
	U = e;
}
var W = null, G = null, co = null, K = null, lo = 1, uo = [], q = 1, J = 1;
function es() {
	return J - q - (G === null ? 0 : G.length);
}
var ts = 0, Y = 0;
function ns(e) {
	Y = e;
}
var X = 0, rs = null, is = 0, as = 0;
function os() {
	(X !== 0 || A !== null) && (rs?.clear(), as++, is = ir());
}
function ss() {
	X = 0, rs = null;
}
function cs(e = !1) {
	return e || os(), ++lo;
}
function ls(e) {
	return A === null ? (nn(e), e.wv) : e.f & 2 ? rn(e).wv : (A.get(e) ?? e).wv;
}
function us(e, t, n = null) {
	if (e !== null) {
		X !== 0 && A !== null && (X += t.length) > 1e5 && (rs ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = ls(e[r]);
			if (Z(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ds(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (Z(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (A === null ? nn(a) : o = rn(a), Z(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ds(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (ls(a) > t) return !0;
	}
	return !1;
}
function ec(e) {
	return !!(e.f & 4194320) && j?.get_record(e) || e;
}
function tc(e) {
	var t = e.f & 2 ? e.parent : e;
	return Z(t) ? null : t;
}
function Z(e) {
	return e !== null && !!(e.f & 16384);
}
function nc(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = tc(e);
	if (t & 67108864) {
		if (ds(e.deps, e.wv, n)) return !0;
	} else {
		var r = ec(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (X !== 0 && (t & 514) == 2 && A === null) {
			var o = e, s = is;
			if (o.mv === s) return !1;
			if (!us(i, a, n)) return !0;
			s === is && !Z(n) && (o.mv = s);
		} else if (!us(i, a, n)) return !0;
	}
	return Z(n) || t & 512 && T(e, 0), !1;
}
function rc(e, t, n, r = b) {
	var i = e.reactions;
	if (i !== null && !(W !== null && W.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, rc(s, t, n, x);
		} else t === o && ur.ensure().schedule(t, r);
	}
}
var Q = null;
function ic(e) {
	var t = G, n = q, r = co, i = K, a = V, o = ao, s = W, c = ct, l = H, u = Y, d = e.f, f = e.deps;
	q = J, K = co = G = null, V = d & 96 ? null : e, W = null, ao = e, lt(e.ctx), H = !1, Y = ++ts;
	var p = Q;
	Q = null;
	try {
		e.f |= le;
		var m = (0, e.fn)();
		if (e.f |= se, oc(e, d, m, !1), K !== null && ut() && !H && J > q && !(e.f & 6146)) for (var h = ir(), g = 0; g < K.length; g++) rc(K[g], e, h);
		return K !== null && a !== null && a === o && a !== e && (i === null ? i = K : i.push(...K)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = ia(t);
		} finally {
			oc(e, d, _, _ === t);
		}
		return _;
	} finally {
		Q?.signal, G !== null && ac(G, G.length), f !== null && ac(f, es()), e.f ^= le, J = q, q = n, G = t, co = r, K = i, V = a, ao = o, W = s, lt(c), H = l, Y = u, Q = p;
	}
}
function ac(e, t) {
	if (q === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = uo.pop();
}
function oc(e, t, n, r) {
	var i = e.deps, a = J - q, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && B) (function(e, t, n, r, i) {
			for (var a = 0, o = es(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : G[s - o];
				a = Math.max(a, ol(c));
			}
			io = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & C) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && A === null && E !== null && E.next !== null && cc(e, t), G === null && A === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && sc(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : j !== null && j === O, o = e.deps, s = o, c = es();
			(G !== null || c !== o?.length) && (s = c === 0 ? G : o.slice(0, c).concat(G ?? []));
			var l = (!a && A === null ? e.dv : co) ?? [];
			if (A === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (A.get(d) ?? d).wv;
			}
			if (A !== null && t & 2) {
				var f = e, p = A.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || cc(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || uc(e), h = V !== null && !H && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (G !== null) {
					e.edges = g = g.slice();
					for (d of G) v.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) tl(e, g[u]);
				if (h && G !== null) for (d of G) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var y = E; y !== null; y = y.next) for (d of y.records?.get(e)?.deps ?? []) _.add(d);
				var ee = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || tl(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = ee;
			}
			if (a) {
				var te = j;
				(te.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, te, r, i),
					ac: Q
				} : {
					deps: s,
					dv: l,
					ac: Q
				});
			} else e.deps = s, e.dv = l, t & 2 && (sc(e, r, i), j?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function sc(e, t, n) {
	var r = e.f & ~C;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = cs(!0), r = n ? r | S : r & ~S), e.f = r, st(e);
}
function cc(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = E; i !== null; i = i.next) i !== j && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & S) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function lc(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | S : n.f & ~S) & ~C, st(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function uc(e) {
	for (var t = E; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function dc(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || uc(e))) {
		for (var r of t) n !== null && v.call(n, r) || tl(e, r);
		e.edges = n;
	}
}
function el(e, t) {
	var n = e.reactions ??= [];
	v.call(n, t) || n.push(t);
}
function tl(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = _.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (G === null || !v.call(G, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, dn?.delete(a)), a.v !== h && st(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = ae), nl(t), ca(t));
		}(a), nl(a);
	}
}
function nl(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) tl(e, t[n]);
}
function rl(e) {
	var t = e.f;
	if (!(t & 16384)) {
		T(e, 0);
		var n = U;
		U = e;
		try {
			if (t & 16777232 ? la(e) : ca(e), sa(e), e.f & 16384) return;
			var r = ic(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = lo);
		} finally {
			U = n;
		}
	}
}
function $(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	to?.add(e);
	var i = null, a = !1;
	if (V !== null && !H && !(U !== null && U.f & 16384) && (W === null || !W.has(e))) {
		r = n && !(e.f & 512) && !!(V.f & 512);
		var o = V.deps;
		if (V.f & 2097152) e.rv < q && (q !== 1 && uo.push(e.rv), e.rv = J++, G === null ? (o === null || o[e.rv - q] !== e) && (G = [e]) : G.push(e)), a = !0;
		else {
			i = V;
			var s = V.edges;
			s !== null && v.call(s, e) || (V.edges = s === null ? [e] : [...s, e]), el(e, V);
		}
	}
	if (B) {
		var c = al(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = X === 0;
			f && (X = 1, is = ir());
			try {
				A === null ? nn(u) : l = rn(u);
			} finally {
				f && ss(), r && (an(u), il(u));
			}
		} else A === null ? nn(u) : l = rn(u);
		if (l !== void 0 && a) {
			var p = e.rv - q, m = co ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else A !== null && (l = A.get(e));
	if (i !== null && function(e, t, n) {
		var r = ec(e), i = r.deps;
		r.dv === null || i !== null && v.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function il(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) el(t, e), t.f & 2 && !(t.f & 512) && (an(t), il(t));
}
function al(e) {
	var t = e.wv > no ? void 0 : k?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (k ?? cn()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? A?.get(e), a = i === void 0 ? (e.f & C) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & S) !== 0,
		assigned: (e.f & C) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = ol(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (tn(e), r = io, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function ol(e) {
	return (al(e) ?? A?.get(e) ?? e).wv;
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")], globalThis?.window?.trustedTypes;
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var 
// src/lib/live2d/spring.ts
sl = class {
	current;
	target;
	stiffness;
	damping;
	precision;
	last;
	constructor(e, t = {}) {
		this.current = e, this.target = e, this.last = e, this.stiffness = t.stiffness ?? .15, this.damping = t.damping ?? .8, this.precision = t.precision ?? .01;
	}
	set(e, t) {
		this.target = e, t?.instant && (this.current = e, this.last = e);
	}
	update(e = 1) {
		if (this.current === this.target && this.last === this.current) return;
		let t = Math.min(e, 2), n = this.target - this.current, r = (this.current - this.last) / (t || 1), i = (r + (this.stiffness * n - this.damping * r)) * t;
		this.last = this.current, Math.abs(i) < this.precision && Math.abs(n) < this.precision ? (this.current = this.target, this.last = this.target) : this.current += i;
	}
}, 
// src/lib/live2d/Live2DLayer.svelte.ts
cl = 1.1, e = (function(e) {
	return e.IDLE = "idle", e.LOADING = "loading", e.READY = "ready", e.ERROR = "error", e;
})({});
function ul(e) {
	return new Promise((t) => setTimeout(t, e));
}
function dl(e) {
	let t = Math.random() * e.reduce((e, { weight: t }) => e + t, 0);
	for (let { item: n, weight: r } of e) if ((t -= r) <= 0) return n;
	return e[0].item;
}
var eu = class {
	id;
	container = new d();
	model;
	#e = /* @__PURE__ */ I("");
	get label() {
		return $(this.#e);
	}
	set label(e) {
		L(this.#e, e, !0);
	}
	#t = /* @__PURE__ */ I(z({
		loading: "idle",
		hasModel: !1,
		loadingStep: "Loading model data",
		error: null,
		caption: null,
		motionProgress: 0,
		showProgressBar: !1,
		isMotionPlaying: !1,
		motionGroups: [],
		currentMotionGroup: null,
		currentMotionIndex: 0,
		scaleMultiplier: 0,
		groupAudioState: {},
		parameters: [],
		parts: [],
		overriddenParams: [],
		isFrozen: !1,
		motionsPaused: !1,
		forceLipSync: !1
	}));
	get state() {
		return $(this.#t);
	}
	set state(e) {
		L(this.#t, e, !0);
	}
	host;
	#n = /* @__PURE__ */ I(!0);
	get isVisible() {
		return $(this.#n);
	}
	set isVisible(e) {
		L(this.#n, e, !0);
	}
	destroyed = !1;
	loadId = 0;
	lastRequest = null;
	#r = /* @__PURE__ */ I({});
	get motionMap() {
		return $(this.#r);
	}
	set motionMap(e) {
		L(this.#r, e);
	}
	#i = /* @__PURE__ */ I({});
	get voiceMap() {
		return $(this.#i);
	}
	set voiceMap(e) {
		L(this.#i, e);
	}
	#a = /* @__PURE__ */ I({});
	get normalVoiceMap() {
		return $(this.#a);
	}
	set normalVoiceMap(e) {
		L(this.#a, e);
	}
	fileToMotionId = {};
	motionDurations = {};
	motionGroups = [];
	characterCode = "";
	variant = "";
	renderOverride;
	assetBaseUrl = "/assets";
	highlightedPartId = null;
	paramOverrides = /* @__PURE__ */ new Map();
	partOverrides = /* @__PURE__ */ new Map();
	applyOverrides;
	frozenEffects;
	originalIdleGroup = null;
	hitboxFrames;
	baseScale = .1;
	zoomSpring = new sl(0, {
		stiffness: .1,
		damping: .8
	});
	directZoom = null;
	fitOrigin = {
		x: 0,
		y: 0
	};
	fitDisplacement;
	playId = 0;
	motionStartTime = 0;
	motionDuration = 0;
	currentAudio = null;
	audioProgressInterval = null;
	audioPlayPending = !1;
	voiceOwner = {};
	constructor(e, t) {
		this.host = e, this.id = t;
	}
	get visible() {
		return this.isVisible;
	}
	get request() {
		return this.lastRequest;
	}
	get internal() {
		return this.model?.internalModel;
	}
	async load(e) {
		if (this.destroyed) return !1;
		let t = ++this.loadId, n = () => this.destroyed || this.loadId !== t, { entry: r, variant: i = "normal", assetBaseUrl: a = "/assets", motionData: o, voiceData: s } = e, c;
		this.lastRequest = e, this.cancelPlayback(), this.state.loading = "loading", this.state.loadingStep = "Starting renderer", this.state.error = null;
		try {
			if (await this.host.ready, n()) return !1;
			let { Live2DModel: t } = await import("./cubism.es-fPN6pQnm.js");
			if (n()) return !1;
			this.state.loadingStep = "Loading textures";
			let l = r.directory || r.code, u = `${a}/models/${l}/${i}/${l}.model3.json`;
			try {
				c = await t.from(u, {
					autoHitTest: !1,
					autoFocus: !1,
					lipSyncGain: 1,
					lipSyncWeight: .4
				});
			} catch (e) {
				throw Error(`Failed to load Live2D model: ${e.message}`);
			}
			n() || (this.state.loadingStep = "Loading animations", this.assertLayoutScale(c), this.assertMetadata(r, o, s));
			let d = n() ? null : await this.prepareMotions(c);
			return !d || n() ? (c.destroy({ children: !0 }), !1) : (this.swapModel(c, d, e), !0);
		} catch (e) {
			return c && c !== this.model && c.destroy({ children: !0 }), n() || (this.state.error = e.message, this.state.loading = "error"), !1;
		}
	}
	async reload() {
		return this.lastRequest ? this.load({
			...this.lastRequest,
			resetZoom: !0,
			keepPlacement: !1
		}) : !1;
	}
	cancelLoad() {
		this.loadId++;
	}
	swapModel(e, t, n) {
		let r = n.keepPlacement && this.model ? this.getPlacement() : null;
		this.teardownModel(), this.model = e, this.state.hasModel = !0, this.characterCode = n.entry.code, this.variant = n.variant ?? "normal", this.renderOverride = n.entry.renderOverride, this.assetBaseUrl = n.assetBaseUrl ?? "/assets", this.motionGroups = t.groups, this.motionDurations = t.durations, this.indexMotions(n.motionData ?? {}), this.voiceMap = n.voiceData ?? {}, this.normalVoiceMap = n.normalVoiceData ?? {};
		let i = this.voiceOwner;
		this.voiceOwner = {}, this.state.groupAudioState = {}, this.preloadVoiceLines(e), this.host.voices.release(i), this.state.motionGroups = [...this.motionGroups], this.setForceLipSync(this.isIdleOnly() || this.shouldBorrowNormalVoice()), this.container.addChild(e), n.resetZoom !== !1 && !r && this.resetZoom(), this.fitModelToScreen(r?.displacement ?? n.displacement), r && this.restorePlacement(r), this.setupInteraction(e), this.applyVisibility(), this.toggleHitboxes(this.host.hitboxesVisible), this.refreshParametersState(), this.refreshPartsState(), this.state.loadingStep = "", this.state.loading = "ready";
	}
	assertLayoutScale(e) {
		let t = e.internalModel?.settings;
		if (!t) throw Error("Model internal structure not ready for zoom extraction");
		if (![
			t.json?.FileReferences?.Layout,
			t.json?.layout,
			t.layout
		].some((e) => typeof e?.scale == "number" || typeof e?.Scale == "number")) throw Error("Layout.Scale not found in model metadata (raw JSON check failed)");
	}
	assertMetadata(e, t, n) {
		if (!t) throw Error("Motion data not provided by server");
		if (Object.keys(t).length === 0) throw Error("Motion data is empty for model " + e.id);
		if (!n) throw Error("Voice data not provided by server for model " + e.id);
		if (typeof n != "object") throw Error("Invalid voice data structure: expected object, got " + typeof n);
	}
	async prepareMotions(e) {
		let t = e.internalModel.motionManager;
		if (!t?.definitions) throw Error("Motion manager definitions not available");
		let n = Object.keys(t.definitions);
		await Promise.all(n.flatMap((e) => {
			let n = t.definitions[e], r = Array.isArray(n) ? n.length : +!!n;
			return Array.from({ length: r }, (n, r) => t.loadMotion(e, r).catch((t) => {
				throw Error(`Failed to load motion ${e}[${r}]: ${t.message}`);
			}));
		}));
		let r = {};
		for (let e of n) {
			let n = t.motionGroups?.[e];
			if (!n?.length) throw Error(`No motions loaded for group ${e}`);
			r[e] = Array.from(n, (t, n) => {
				let r = t?._motionData?.duration;
				if (r === void 0) throw Error(`Motion ${e}[${n}] did not load`);
				if (r <= 0) throw Error(`Invalid duration for ${e}[${n}]: ${r}`);
				return r;
			});
		}
		return {
			groups: n,
			durations: r
		};
	}
	indexMotions(e) {
		let t = {};
		this.fileToMotionId = {};
		for (let n of Object.values(e)) {
			if (t[n.id] = n, !n.motion_name) continue;
			let e = n.motion_name.replace(".mtn", ".motion3.json");
			this.fileToMotionId[e] = n.id, this.fileToMotionId[e.split("/").pop() || ""] = n.id;
		}
		this.motionMap = t;
	}
	setupInteraction(e) {
		let t = e.internalModel;
		e.eventMode = "static", this.host.shared.isAlwaysFocus || t.focusController?.focus(0, 0, !0), e.on("hit", (e) => {
			this.state.showProgressBar || this.handleHit(e);
		}), t.coreModel?.setOverrideFlagForModelParameterRepeat?.(!1), t.on("afterMotionUpdate", () => {
			if (!this.state.showProgressBar || !this.motionStartTime || Date.now() - this.motionStartTime < this.motionDuration * 1e3 + 50) return;
			this.motionStartTime = 0;
			let e = this.playId;
			setTimeout(() => {
				this.playId === e && (this.state.showProgressBar = !1, this.state.isMotionPlaying = !1, this.state.motionProgress = 0);
			}, 50);
		});
	}
	tick(e) {
		if (this.zoomSpring.update(e), this.applyModelScale(), this.state.isMotionPlaying) {
			let e = this.motionStartTime ? Date.now() - this.motionStartTime : 0, t = e > 0 ? Math.min(e / (this.motionDuration * 1e3), 1) : 0;
			this.state.motionProgress = t, t >= 1 && (this.state.isMotionPlaying = !1, this.state.motionProgress = 0, this.state.caption = null);
		} else this.state.motionProgress = 0;
		this.isVisible && this.drawHitboxes();
	}
	setVisible(e) {
		this.isVisible !== e && (this.isVisible = e, e || this.stopAllMotions(), this.applyVisibility());
	}
	applyVisibility() {
		if (!this.model) return;
		this.model.visible = this.isVisible;
		let { automator: e } = this.model;
		e.autoUpdate !== this.isVisible && (e.autoUpdate = this.isVisible);
	}
	hitTest(e, t) {
		return !this.model || !this.isVisible ? !1 : this.model.hitTest(e, t).length > 0;
	}
	containsPoint(e, t) {
		return !this.model || !this.isVisible ? !1 : this.model.containsPoint(this.model.toLocal(new ed(e, t)));
	}
	focusAt(e, t) {
		let n = this.internal;
		if (!this.model || !n || !this.isVisible || this.state.isFrozen) return;
		let r = new ed();
		this.model.toModelPosition(new ed(e, t), r);
		let i = this.host.shared.focusWeight, a = (r.x / n.originalWidth * 2 - 1) * i, o = -(r.y / n.originalHeight * 2 - 1) * i, s = Math.hypot(a, o);
		s > 1 && (a /= s, o /= s), n.focusController.focus(a, o);
	}
	resetFocus() {
		this.internal?.focusController?.focus(0, 0);
	}
	isIdleOnly() {
		return this.motionGroups.length === 0 || this.motionGroups.length === 1 && this.motionGroups[0] === "Idle";
	}
	getDefinitions(e) {
		return this.internal?.motionManager.definitions[e] ?? [];
	}
	findGroupsForHitArea(e) {
		let t = this.variant !== "normal", n = new Set(Object.values(this.motionMap).filter((n) => n.touch_area === e && !!n.is_hurt === t).map((e) => (e.motion_name.split("/").pop() || "").replace(".mtn", ".motion3.json")));
		return n.size === 0 ? [] : Object.keys(this.internal?.motionManager.definitions ?? {}).filter((e) => this.getDefinitions(e).some((e) => n.has(e.File.split("/").pop() || "")));
	}
	handleHit(e) {
		let t = new Set(e.flatMap((e) => this.findGroupsForHitArea(e)));
		if (t.size === 0) {
			if (!this.isIdleOnly() && !this.shouldBorrowNormalVoice()) return;
			let e = this.getUnmappedVoicelines();
			if (e.length === 0) return;
			this.playAudioOnly(e[Math.floor(Math.random() * e.length)].motionId);
			return;
		}
		let n = (e) => this.findMotionMetadata(e)?.probability ?? 1, r = dl([...t].map((e) => {
			let t = this.getDefinitions(e);
			return {
				item: e,
				weight: t.reduce((e, t) => e + n(t.File), 0) / t.length
			};
		})), i = dl(this.getDefinitions(r).map((e, t) => ({
			item: t,
			weight: n(e.File)
		})));
		this.startMotion(r, i, !1);
	}
	findMotionId(e) {
		return this.fileToMotionId[e] || this.fileToMotionId[e.split("/").pop() || ""] || this.fileToMotionId[e.replace(".mtn", ".motion3.json")] || void 0;
	}
	findMotionMetadata(e) {
		let t = this.findMotionId(e);
		return t === void 0 ? void 0 : this.motionMap[t];
	}
	getAudioUrl(e, t) {
		let n = (e || this.characterCode.split("_")[0]).toUpperCase();
		return `${this.assetBaseUrl}/audio/${n}/${n}_${t}_JP.ogg`;
	}
	loadAudio(e) {
		return this.host.voices.load(this.voiceOwner, e, this.getFallbackAudioUrl(e));
	}
	getFallbackAudioUrl(e) {
		let t = e.match(/_([A-Z0-9_]+)_JP\.ogg$/i)?.[1];
		if (!t) return;
		let n = this.characterCode.split("_")[0].toUpperCase(), r = n.endsWith("MOD") ? n.slice(0, -3) : n + "MOD";
		return `${this.assetBaseUrl}/audio/${r}/${r}_${t}_JP.ogg`;
	}
	async preloadVoiceLines(e) {
		let t = Object.values(this.voiceMap).filter((e) => e.voice_key).map(async (t) => {
			await this.loadAudio(this.getAudioUrl(t.char_code, t.voice_key)), this.model === e && this.updateGroupAudioState(t.voice_key);
		});
		await Promise.allSettled(t);
	}
	updateGroupAudioState(e) {
		for (let t of this.motionGroups) this.getDefinitions(t).forEach((n, r) => {
			let i = n?.File ? this.findMotionId(n.File) : void 0;
			i && this.voiceMap[i]?.voice_key === e && (this.state.groupAudioState[`${t}:${r}`] = !0);
		});
	}
	stopAudio() {
		this.currentAudio?.pause(), this.currentAudio = null;
		try {
			this.model?.stopSpeaking();
		} catch {}
	}
	resetPlaybackState() {
		this.audioPlayPending = !1, this.audioProgressInterval !== null && (clearInterval(this.audioProgressInterval), this.audioProgressInterval = null), this.state.showProgressBar = !1, this.state.isMotionPlaying = !1, this.state.motionProgress = 0, this.state.caption = null, this.motionStartTime = 0, this.motionDuration = 0;
	}
	cancelPlayback() {
		this.playId++, this.stopAudio(), this.resetPlaybackState();
	}
	async playAudioOnly(e) {
		if (this.audioPlayPending) return;
		let t = this.model, n = this.voiceMap[e] || this.normalVoiceMap[e];
		if (!t || !this.isVisible || !n?.voice_key) return;
		let r = ++this.playId, i = () => {
			this.playId === r && this.resetPlaybackState();
		};
		this.resetPlaybackState(), this.audioPlayPending = !0, this.state.showProgressBar = !0, this.state.isMotionPlaying = !0;
		try {
			let e = await this.loadAudio(this.getAudioUrl(n.char_code, n.voice_key));
			if (this.playId !== r) return;
			this.stopAudio();
			let a = await t.speak(e, {
				volume: this.host.getVolume(),
				onFinish: i,
				onError: (e) => {
					console.error("[gfl] Audio playback error:", e), i();
				}
			});
			if (this.playId !== r) {
				a && this.model === t && !this.audioPlayPending && t.stopSpeaking();
				return;
			}
			if (!a) {
				i();
				return;
			}
			let o = () => this.internal?.motionManager.currentAudio;
			this.state.caption = n.caption, this.motionStartTime = Date.now(), this.motionDuration = o()?.duration ?? 0, this.applyVolume(), this.audioProgressInterval = window.setInterval(() => {
				o()?.isPlaying || i();
			}, 100);
		} catch (e) {
			console.error("[gfl] Failed to play audio-only:", e), i();
		}
	}
	async playVoiceAfter(e, t, n) {
		try {
			let [r] = await Promise.all([this.loadAudio(e), ul(t * 1e3)]);
			if (this.playId !== n) return;
			this.currentAudio?.pause();
			let i = new Audio(r);
			this.currentAudio = i, i.volume = this.host.getVolume(), i.onended = () => {
				this.currentAudio === i && (this.currentAudio = null);
			}, await i.play();
		} catch (e) {
			this.playId === n && console.error("[gfl] Error playing audio:", e);
		}
	}
	async startMotion(e, t, n) {
		let r = this.model, i = this.getDefinitions(e)[t]?.File;
		if (!r || !this.isVisible || !i) return;
		let a = this.getMotionDuration(e, t), o = ++this.playId;
		this.resetPlaybackState(), this.motionDuration = a, this.motionStartTime = Date.now(), this.state.showProgressBar = !0, this.state.isMotionPlaying = !0, this.state.motionsPaused = !1, this.state.currentMotionGroup = e, this.state.currentMotionIndex = t;
		let s = this.findMotionId(i), c = s === void 0 ? void 0 : this.voiceMap[s], l = c?.voice_key ? this.getAudioUrl(c.char_code, c.voice_key) : void 0, u = (this.findMotionMetadata(i)?.delay ?? 0) / 1e3;
		if (this.state.caption = l && c ? c.caption : null, n && this.state.forceLipSync && l) {
			let n = await this.loadAudio(l).catch(() => void 0);
			if (n && u > 0 && await ul(u * 1e3), this.playId !== o) return;
			await r.motion(e, t, 2, {
				sound: n,
				volume: this.host.getVolume(),
				loop: !1
			}), this.playId === o && this.applyVolume();
		} else await r.motion(e, t, 2, { loop: !1 }), l && this.playId === o && this.playVoiceAfter(l, u, o);
	}
	shouldBorrowNormalVoice() {
		return this.variant !== "normal" && !Object.values(this.voiceMap).some((e) => e && e.voice_key);
	}
	getUnmappedVoicelines() {
		let e = /* @__PURE__ */ new Map(), t = [
			"motions/idle.mtn",
			"motions/daiji.mtn",
			"motions/daiji_idle_01.mtn"
		], n = (n, r) => {
			for (let [i, a] of Object.entries(n)) {
				let n = Number(i);
				if (!a?.voice_key || e.has(a.voice_key)) continue;
				let o = this.motionMap[n]?.motion_name;
				r && o && !t.includes(o) || e.set(a.voice_key, {
					motionId: n,
					voice_key: a.voice_key,
					caption: a.caption || a.voice_key
				});
			}
		};
		return n(this.voiceMap, !0), e.size === 0 && this.shouldBorrowNormalVoice() && n(this.normalVoiceMap, !1), [...e.values()];
	}
	getMotionGroups() {
		return this.motionGroups;
	}
	getMotionCountForGroup(e) {
		return this.motionDurations[e]?.length ?? 0;
	}
	getMotionVariants(e) {
		let t = this.getDefinitions(e);
		return Array.from({ length: this.getMotionCountForGroup(e) }, (n, r) => ({
			index: r,
			label: this.getMotionLabel(e, r, t[r]?.File)
		}));
	}
	getMotionLabel(e, t, n) {
		let r = `${e} ${this.getMotionCountForGroup(e) > 1 ? t + 1 : ""}`, i = n ? this.findMotionMetadata(n) : void 0;
		if (!i || !i.touch_area || i.touch_area === "0") return r;
		let a = i.touch_area.charAt(0).toUpperCase() + i.touch_area.slice(1), o = Object.values(this.motionMap).filter((e) => e.touch_area === i.touch_area && !!e.is_hurt == !!i.is_hurt);
		return `${a} ${o.length > 1 ? o.findIndex((e) => e.id === i.id) + 1 : ""}`;
	}
	getMotionDuration(e, t) {
		let n = this.motionDurations[e]?.[t];
		if (n === void 0) throw Error(`[Motion Duration] No metadata found for ${e}[${t}]`);
		return n;
	}
	async playMotionGroup(e, t = 0) {
		this.model && !this.state.showProgressBar && await this.startMotion(e, t, !0);
	}
	setForceLipSync(e) {
		this.state.forceLipSync = e, this.model?.internalModel && (this.model.internalModel.lipSync = e);
	}
	stopAllMotions() {
		this.internal?.motionManager.stopAllMotions?.(), this.cancelPlayback();
	}
	pauseMotions() {
		let e = this.internal?.motionManager;
		e && (this.stopAllMotions(), e.groups.idle !== null && (this.originalIdleGroup = e.groups.idle), e.groups.idle = null, this.state.motionsPaused = !0);
	}
	resumeMotions() {
		let e = this.internal?.motionManager;
		e && (this.originalIdleGroup && (e.groups.idle = this.originalIdleGroup), this.state.motionsPaused = !1);
	}
	applyVolume() {
		let e = this.host.getVolume();
		this.currentAudio && (this.currentAudio.volume = e);
		let t = this.internal?.motionManager.currentAudio;
		t && (t.volume = e);
	}
	applyModelScale() {
		this.model?.scale.set(this.baseScale * cl ** +this.getCurrentZoom());
	}
	setZoom(e, t) {
		this.state.scaleMultiplier = e, this.directZoom = t?.hard ? e : null, this.zoomSpring.set(e, { instant: t?.hard });
	}
	zoomAtPoint(e, t, n) {
		if (this.model) {
			let r = cl ** +(e - this.getCurrentZoom()), { x: i, y: a } = this.model.position;
			this.model.position.set(t + (i - t) * r, n + (a - n) * r);
		}
		this.setZoom(e, { hard: !0 });
	}
	getCurrentZoom() {
		return this.directZoom ?? this.zoomSpring.current;
	}
	resetZoom() {
		this.setZoom(0, { hard: !0 });
	}
	applyPlacement(e) {
		if (!this.model) return;
		let { zoom: t, offsetX: n, offsetY: r, absX: i, absY: a } = e;
		(n !== void 0 || r !== void 0) && this.fitModelToScreen({
			x: n,
			y: r
		}), (i !== void 0 || a !== void 0) && this.model.position.set(i ?? this.model.position.x, a ?? this.model.position.y), t !== void 0 && this.setZoom(t, { hard: !0 });
	}
	fitModelToScreen(e) {
		let t = this.model;
		if (!t) return;
		this.fitDisplacement = e, t.scale.set(1), t.anchor.set(.5, .5);
		let n = t.internalModel.width || t.width, r = t.internalModel.height || t.height;
		if (!n || !r) {
			this.baseScale = 1, this.applyModelScale();
			return;
		}
		let i = this.host.getCanvasSize(), a = Math.min(i.width / n, i.height / r) * .85, o = i.width / 2 + (e?.x ?? 0), s = i.height / 2 + (e?.y ?? 0);
		if (this.host.shared.useCustomInitialPositioning) try {
			let { CanvasOriginX: e, CanvasOriginY: i } = t.internalModel.coreModel.getModel().canvasinfo, c = this.renderOverride;
			typeof c?.scale == "number" && (a *= c.scale), c?.origin !== !1 && typeof e == "number" && typeof i == "number" && (o -= (n / 2 - e) / 2 * a, s -= Math.max(0, (r / 2 - i) / 2) * a), typeof c?.y == "number" && (s -= c.y * a);
		} catch {}
		t.position.set(o, s), this.fitOrigin = {
			x: o,
			y: s
		}, this.baseScale = a, this.applyModelScale();
	}
	refit() {
		if (!this.model) return;
		let e = this.baseScale, t = this.getPlacement();
		this.fitModelToScreen(t.displacement);
		let n = e > 0 ? this.baseScale / e : 1;
		this.model.position.set(this.fitOrigin.x + t.offsetX * n, this.fitOrigin.y + t.offsetY * n);
	}
	getPlacement() {
		return {
			offsetX: this.model ? this.model.position.x - this.fitOrigin.x : 0,
			offsetY: this.model ? this.model.position.y - this.fitOrigin.y : 0,
			zoom: this.state.scaleMultiplier,
			displacement: this.fitDisplacement
		};
	}
	restorePlacement(e) {
		this.model?.position.set(this.fitOrigin.x + e.offsetX, this.fitOrigin.y + e.offsetY), this.setZoom(e.zoom, { hard: !0 });
	}
	getSnapshot() {
		return {
			...this.getPlacement(),
			parameters: this.state.parameters.filter((e) => this.paramOverrides.has(e.index)).map((e) => ({
				name: e.name,
				value: this.paramOverrides.get(e.index)
			})),
			parts: [...this.partOverrides].map(([e, t]) => ({
				id: e,
				opacity: t
			}))
		};
	}
	applySnapshot(e) {
		if (this.model) {
			this.fitModelToScreen(e.displacement), this.restorePlacement(e);
			for (let { name: t, value: n } of e.parameters) this.setParameterValue(t, n);
			for (let { id: t, opacity: n } of e.parts) this.setPartOpacity(t, n);
		}
	}
	toggleHitboxes(e) {
		if (e && !this.hitboxFrames && this.model) {
			let e = new d(), t = new p();
			e.addChild(t);
			let n = Object.keys(this.internal?.hitAreas ?? {}), r = n.map((t) => e.addChild(new o({
				text: t,
				style: {
					fontSize: 24,
					fill: "#ffffff",
					stroke: {
						color: "#000000",
						width: 4
					}
				}
			})));
			this.hitboxFrames = {
				container: e,
				graphics: t,
				names: n,
				labels: r
			}, this.model.addChild(e);
		} else !e && this.hitboxFrames && (this.hitboxFrames.container.destroy({ children: !0 }), this.hitboxFrames = void 0);
	}
	drawHitboxes() {
		let e = this.model, t = this.internal;
		if (!this.hitboxFrames || !e || !t) return;
		let { container: n, graphics: r, names: i, labels: a } = this.hitboxFrames, o = this.host.app.renderer.events.pointer.global, s = new Set(e.hitTest(o.x, o.y)), c = n.worldTransform, l = 1 / Math.sqrt(c.a ** 2 + c.b ** 2), u = 4 * l, d = t.localTransform;
		r.clear(), i.forEach((e, n) => {
			let i = t.hitAreas[e], o = a[n];
			if (o.visible = s.has(e), i.index < 0) {
				let e = t.getDrawableIndex(i.id);
				if (e < 0) return;
				i.index = e;
			}
			let c = t.getDrawableBounds(i.index), f = c.x * d.a + d.tx, p = c.y * d.d + d.ty;
			r.setStrokeStyle({
				width: u,
				color: o.visible ? 2017330 : 0xe31a1a
			}).rect(f, p, c.width * d.a, c.height * d.d).stroke(), o.position.set(f + u, p + u), o.scale.set(l);
		});
	}
	getAvailableParameters() {
		try {
			let e = this.internal?.coreModel?.getModel?.()?.parameters;
			return e ? Array.from({ length: e.count }, (t, n) => ({
				index: n,
				name: e.ids[n] || `Unknown_${n}`,
				value: e.values[n] ?? 0,
				min: e.minimumValues[n] ?? 0,
				max: e.maximumValues[n] ?? 0,
				default: e.defaultValues[n] ?? 0,
				missing: e.values[n] === void 0 || e.minimumValues[n] === void 0 || e.maximumValues[n] === void 0
			})) : [];
		} catch {
			return [];
		}
	}
	setParameterValue(e, t) {
		let n = this.model, r = this.internal?.coreModel;
		if (n && r) try {
			let i = this.state.parameters.find((t) => t.name === e);
			if (!i) return;
			r.setParameterValueByIndex(i.index, t), n.update(0), i.value = t, this.paramOverrides.set(i.index, t), this.state.overriddenParams = [...this.paramOverrides.keys()], this.ensureOverrideHook();
		} catch {}
	}
	ensureOverrideHook() {
		let e = this.model;
		if (!e || this.applyOverrides) return;
		let t = e.internalModel.coreModel;
		this.applyOverrides = () => {
			for (let [e, n] of this.paramOverrides) t.setParameterValueByIndex?.(e, n);
		}, e.internalModel.on("beforeModelUpdate", this.applyOverrides);
	}
	removeOverrideHook() {
		this.applyOverrides &&= (this.model?.internalModel.off("beforeModelUpdate", this.applyOverrides), void 0);
	}
	releaseParameter(e) {
		this.paramOverrides.delete(e), this.state.overriddenParams = [...this.paramOverrides.keys()], this.paramOverrides.size === 0 && this.removeOverrideHook(), this.refreshParametersState();
	}
	releaseAllParameters() {
		this.paramOverrides.clear(), this.state.overriddenParams = [], this.removeOverrideHook(), this.refreshParametersState();
	}
	setFrozen(e) {
		let t = this.internal;
		t && e !== this.state.isFrozen && (e ? (this.pauseMotions(), this.frozenEffects = {
			breath: t.breath,
			physics: t.physics,
			pose: t.pose,
			eyeBlink: t.eyeBlink
		}, t.breath = void 0, t.physics = void 0, t.pose = void 0, t.eyeBlink = void 0, t.focusController?.focus(0, 0, !0)) : this.frozenEffects && (Object.assign(t, this.frozenEffects), this.frozenEffects = void 0, this.resumeMotions()), this.state.isFrozen = e);
	}
	refreshParametersState() {
		this.model && (this.state.parameters = this.getAvailableParameters().map((e) => ({
			...e,
			value: this.paramOverrides.get(e.index) ?? e.value,
			missing: e.missing ?? !1
		})));
	}
	refreshPartsState() {
		let e = this.internal?.coreModel?.getModel?.()?.parts;
		if (!e) return [];
		let t = Array.from(e.ids, (t, n) => ({
			id: t,
			index: n,
			opacity: e.opacities[n] ?? 1
		}));
		return this.state.parts = t, t;
	}
	setPartOpacity(e, t) {
		let n = this.state.parts.find((t) => t.id === e)?.index;
		n !== void 0 && (this.internal?.coreModel.setPartOpacityByIndex?.(n, t), this.partOverrides.set(e, t), this.refreshPartsState());
	}
	resetPartOpacities() {
		for (let e of this.state.parts) this.internal?.coreModel.setPartOpacityByIndex?.(e.index, 1);
		this.partOverrides.clear(), this.refreshPartsState();
	}
	highlightPart(e) {
		if (this.highlightedPartId === e) return;
		let t = this.internal?.coreModel;
		if (!t?.setPartScreenColorByRGBA) return;
		let n = (e, n) => {
			let r = this.state.parts.find((t) => t.id === e)?.index;
			if (r === void 0) return;
			t.setOverrideColorForPartScreenColors?.(r, n);
			let i = +!!n;
			t.setPartScreenColorByRGBA(r, i, i, i, 1);
		};
		this.highlightedPartId && n(this.highlightedPartId, !1), e && n(e, !0), this.highlightedPartId = e;
	}
	teardownModel() {
		this.cancelPlayback(), this.removeOverrideHook(), this.paramOverrides.clear(), this.partOverrides.clear(), this.state.overriddenParams = [], this.frozenEffects = void 0, this.state.isFrozen = !1, this.state.motionsPaused = !1, this.originalIdleGroup = null, this.highlightedPartId = null, this.hitboxFrames = void 0;
		let e = this.model;
		if (this.model = void 0, this.state.hasModel = !1, e) try {
			this.container.removeChild(e), e.destroy({ children: !0 });
		} catch {}
	}
	destroy() {
		this.destroyed || (this.destroyed = !0, this.loadId++, this.teardownModel(), this.host.voices.release(this.voiceOwner), this.container.removeFromParent(), this.container.destroy({ children: !0 }));
	}
}, 
// src/lib/live2d/live2dBackground.ts
tu = 15, nu = 250, ru = "parambganglex", iu = "parambgangley";
function au(e) {
	return /\.model3\.json(?:[?#]|$)/i.test(e);
}
async function ou(e, t) {
	let { Live2DModel: n } = await import("./cubism.es-fPN6pQnm.js"), r = new URL(e, window.location.href).href, i = await fetch(r);
	if (!i.ok) throw Error(`Background model returned ${i.status}`);
	let a = await i.json(), o = function(e) {
		let { "": t, ...n } = e.Motions ?? {};
		return {
			...e,
			Physics: e.Physics ?? void 0,
			Motions: t?.length && !n.Idle ? {
				...n,
				Idle: t
			} : n
		};
	}(a.FileReferences), s = await su(o, r), c = await n.from({
		...a,
		url: r,
		FileReferences: o
	}, {
		autoHitTest: !1,
		autoFocus: !1
	}), { width: l, height: u } = c.internalModel;
	c.position.set(-(t.x + t.width / 2) * l, -(t.y + t.height / 2) * u);
	let f = new d();
	f.eventMode = "none", f.addChild(c);
	let p = function(e) {
		let t = e.internalModel.coreModel, n = Array.from(t.getModel().parameters.ids, (e) => e.toLowerCase()), r = n.indexOf(ru), i = n.indexOf(iu);
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || r < 0 && i < 0) return () => {};
		let a = {
			x: 0,
			y: 0
		}, o = {
			x: 0,
			y: 0
		}, s = performance.now(), c = (e) => {
			a.x = (e.clientX / window.innerWidth * 2 - 1) * tu, a.y = (1 - e.clientY / window.innerHeight * 2) * tu;
		};
		return window.addEventListener("pointermove", c, { passive: !0 }), e.internalModel.on("beforeModelUpdate", () => {
			let e = performance.now(), n = 1 - Math.exp(-(e - s) / nu);
			s = e, o.x += (a.x - o.x) * n, o.y += (a.y - o.y) * n, r >= 0 && t.setParameterValueByIndex(r, o.x), i >= 0 && t.setParameterValueByIndex(i, o.y);
		}), () => window.removeEventListener("pointermove", c);
	}(c);
	return f.once("destroyed", () => {
		p(), s();
	}), {
		node: f,
		width: l * t.width,
		height: u * t.height
	};
}
async function su(e, t) {
	let n = [], r = e.Motions.Idle ?? [];
	return e.Motions.Idle = await Promise.all(r.map(async (e) => {
		let r = await fetch(new URL(e.File, t)).catch(() => null);
		if (!r?.ok) return e;
		let i = await r.json();
		Object.assign(i.Meta, function(e) {
			let t = 0, n = 0;
			for (let { Segments: r } of e.Curves) {
				n += 1;
				for (let e = 2; e < r.length;) {
					let i = r[e] === 1;
					e += i ? 7 : 3, n += i ? 3 : 1, t += 1;
				}
			}
			return {
				CurveCount: e.Curves.length,
				TotalSegmentCount: t,
				TotalPointCount: n,
				UserDataCount: e.UserData?.length ?? 0
			};
		}(i));
		let a = URL.createObjectURL(new Blob([JSON.stringify(i)], { type: "application/json" }));
		return n.push(a), {
			...e,
			File: a
		};
	})), () => n.forEach((e) => URL.revokeObjectURL(e));
}
// src/lib/live2d/videoBackground.ts
function cu(e) {
	return /\.(?:mp4|m4v|webm|ogv|mov)(?:[?#]|$)/i.test(e);
}
// src/lib/live2d/voiceCache.ts
async function lu(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`Failed to fetch audio: ${t.statusText}`);
	return URL.createObjectURL(await t.blob());
}
var uu = class {
	entries = /* @__PURE__ */ new Map();
	load(e, t, n) {
		let r = this.entries.get(t);
		if (r) return r.owners.add(e), r.blobUrl;
		let i = lu(t).catch((e) => {
			if (!n || n === t) throw e;
			return lu(n);
		}), a = {
			blobUrl: i,
			owners: /* @__PURE__ */ new Set([e])
		};
		return this.entries.set(t, a), i.catch(() => {
			this.entries.get(t) === a && this.entries.delete(t);
		}), i;
	}
	release(e) {
		for (let [t, n] of this.entries) !n.owners.delete(e) || n.owners.size > 0 || (this.entries.delete(t), n.blobUrl.then((e) => URL.revokeObjectURL(e)).catch(() => {}));
	}
}, 
// src/lib/live2d/Live2DController.svelte.ts
t = -20, n = 20, td = 1.1, nd = 10, r = class {
	app;
	state;
	onLayerSelected = null;
	canvas;
	modelRoot = new d();
	voices = new uu();
	host;
	#e = /* @__PURE__ */ I([]);
	get layerStack() {
		return $(this.#e);
	}
	set layerStack(e) {
		L(this.#e, e);
	}
	#t = /* @__PURE__ */ I();
	get activeLayer() {
		return $(this.#t);
	}
	set activeLayer(e) {
		L(this.#t, e);
	}
	nextLayerNumber = 1;
	hitboxesVisible = !1;
	#n = /* @__PURE__ */ I(z({
		focusWeight: 3,
		volume: .25,
		muted: !1,
		showHitboxDebug: !1,
		isMoveMode: !1,
		isAlwaysFocus: !1,
		highlightHoveredPart: !0,
		followParameterValues: !1,
		renderCaptionsOnCanvas: !1,
		useCustomInitialPositioning: !0
	}));
	get shared() {
		return $(this.#n);
	}
	set shared(e) {
		L(this.#n, e, !0);
	}
	bgSprite = null;
	bgSize = {
		width: 0,
		height: 0
	};
	bgUrl = null;
	GifSource;
	captionText = null;
	captionInsets = {
		left: 0,
		right: 0,
		bottom: 0
	};
	isCanvasCaptionSuppressed = !1;
	isDragging = !1;
	isForcedDrag = !1;
	dragStart = {
		x: 0,
		y: 0
	};
	modelStart = {
		x: 0,
		y: 0
	};
	resizeObserver = null;
	resizeFrame = null;
	autoFitOnResize = !1;
	pressedPointers = /* @__PURE__ */ new Set();
	pendingTap = null;
	gestureManager = null;
	isPinching = !1;
	pinchZoomEnabled = !0;
	pinchMoveEnabled = !1;
	initialized = !1;
	disposed = !1;
	initPromise;
	constructor(e, t = {}) {
		this.canvas = e, this.app = new s(), this.app.stage.addChild(this.modelRoot), window.PIXI = l;
		let n = Promise.all([this.configureCubism(), this.initPixi()]);
		this.initPromise = n.then(() => {}), this.initPromise.catch(() => {});
		let r = this;
		this.host = {
			app: this.app,
			ready: this.initPromise,
			shared: this.shared,
			voices: this.voices,
			get hitboxesVisible() {
				return r.hitboxesVisible;
			},
			getCanvasSize: () => this.getCanvasSize(),
			getVolume: () => this.getVolume()
		}, this.activeLayer = this.createLayer(t.initialLayerId, 0), this.state = function(e, t) {
			let n = {}, r = (e, t) => Object.defineProperty(n, e, {
				enumerable: !0,
				get: () => t()[e],
				set: (n) => t()[e] = n
			});
			for (let t of Object.keys(e)) r(t, () => e);
			for (let e of Object.keys(t())) r(e, t);
			return n;
		}(this.shared, () => this.activeLayer.state), window.addEventListener("resize", this.handleCanvasResize), window.addEventListener("pointerup", this.handleGlobalPointerUp), window.addEventListener("pointercancel", this.handleGlobalPointerCancel), e.addEventListener("pointerdown", this.handleCanvasPointerDown), this.setupGestureManager();
	}
	async configureCubism() {
		let { configureCubismSDK: e } = await import("./cubism.es-fPN6pQnm.js");
		e({ memorySizeMB: 128 });
	}
	async initPixi() {
		let { Live2DPlugin: e } = await import("./cubism.es-fPN6pQnm.js");
		du.add(e);
		let { GifSource: t } = await import("./init-CXZ1WEPc.js");
		if (this.GifSource = t, !c()) throw Error("WebGL is unavailable, so this model cannot be rendered. Please enable WebGL in your browser and reload.");
		if (this.disposed) return;
		let n = window.devicePixelRatio || 1, { width: r, height: i } = this.getCanvasSize();
		await this.app.init({
			canvas: this.canvas,
			width: r,
			height: i,
			resolution: n * 2,
			autoDensity: !1,
			antialias: !1,
			backgroundAlpha: 0,
			preference: "webgl"
		}), this.initialized = !0, this.disposed ? this.destroyApp() : (this.app.ticker.add(this.tick), this.captionText = new o({
			text: "",
			style: {
				fontFamily: "Inter, system-ui, sans-serif",
				fontSize: 20,
				fill: 0xffffff,
				stroke: {
					color: 0,
					width: 4
				},
				align: "center",
				wordWrap: !0,
				wordWrapWidth: r * .8
			}
		}), this.captionText.anchor.set(.5, 1), this.captionText.visible = !1, this.app.stage.addChild(this.captionText), this.updateCaptionLayout(), typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(this.handleCanvasResize), this.resizeObserver.observe(this.canvas)));
	}
	tick = (e) => {
		for (let t of this.layerStack) t.tick(e.deltaTime);
		if (!this.captionText) return;
		let t = this.shared.renderCaptionsOnCanvas ? this.getCanvasCaption() : "";
		this.captionText.visible = t !== "", t && (this.captionText.text = t);
	};
	getCanvasCaption() {
		let e = this.layerStack.filter((e) => e.visible && e.state.caption && !(this.isCanvasCaptionSuppressed && e === this.activeLayer));
		return e.map((t) => {
			let n = t.state.caption.replace(/<>/g, " ");
			return e.length > 1 && t.label ? `${t.label}: ${n}` : n;
		}).join("\n");
	}
	get layers() {
		return this.layerStack;
	}
	get active() {
		return this.activeLayer;
	}
	get model() {
		return this.activeLayer.model;
	}
	getLayer(e) {
		return this.layerStack.find((t) => t.id === e);
	}
	createLayer(e, t) {
		let n = e;
		for (; !n || this.getLayer(n);) n = `model-${this.nextLayerNumber++}`;
		let r = new eu(this.host, n);
		return this.setLayerStack(this.layerStack.toSpliced(t, 0, r)), r;
	}
	setLayerStack(e) {
		this.layerStack = e, e.forEach((e, t) => this.modelRoot.addChildAt(e.container, t));
	}
	addLayer({ id: e, index: t = this.layerStack.length, activate: n = !1 } = {}) {
		let r = this.createLayer(e, t);
		return n && this.setActiveLayer(r.id), r;
	}
	async duplicateLayer(e, t = {}) {
		let n = this.getLayer(e), r = n?.request;
		if (!n || !r) return null;
		let i = n.getSnapshot(), a = this.addLayer({
			index: this.layerStack.indexOf(n) + 1,
			...t
		});
		return a.label = n.label, await a.load(r) && a.applySnapshot({
			...i,
			offsetX: i.offsetX + 40
		}), a;
	}
	removeLayer(e) {
		let t = this.getLayer(e);
		if (this.disposed || !t || this.layerStack.length <= 1) return !1;
		let n = this.layerStack.indexOf(t), r = this.layerStack.filter((e) => e !== t);
		return this.activeLayer === t && (this.endDrag(), this.activeLayer = r[Math.max(0, n - 1)]), t.destroy(), this.setLayerStack(r), !0;
	}
	moveLayer(e, t) {
		let n = this.getLayer(e);
		if (!n) return;
		let r = this.layerStack.filter((e) => e !== n);
		this.setLayerStack(r.toSpliced(t, 0, n));
	}
	setLayerOrder(e) {
		let t = (t) => {
			let n = e.indexOf(t.id);
			return n < 0 ? e.length : n;
		}, n = this.layerStack.toSorted((e, n) => t(e) - t(n));
		n.some((e, t) => e !== this.layerStack[t]) && this.setLayerStack(n);
	}
	setActiveLayer(e) {
		let t = this.getLayer(e);
		t && t !== this.activeLayer && (this.activeLayer.highlightPart(null), this.endDrag(), this.activeLayer = t);
	}
	setLayerVisible(e, t) {
		this.getLayer(e)?.setVisible(t);
	}
	toCanvasPoint(e, t) {
		let n = this.canvas.getBoundingClientRect();
		return {
			x: e - n.left,
			y: t - n.top
		};
	}
	pickLayer(e, t) {
		let n = this.layerStack.toReversed();
		return n.find((n) => n.hitTest(e, t)) ?? [this.activeLayer, ...n].find((n) => n.containsPoint(e, t));
	}
	selectLayerAt(e, t) {
		let { x: n, y: r } = this.toCanvasPoint(e, t), i = this.pickLayer(n, r);
		i && i !== this.activeLayer && (this.setActiveLayer(i.id), this.onLayerSelected?.(i.id));
	}
	tapAt(e, t) {
		let { x: n, y: r } = this.toCanvasPoint(e, t);
		this.layerStack.toReversed().find((e) => e.hitTest(n, r))?.model?.tap(n, r);
	}
	handleCanvasPointerDown = (e) => {
		this.pressedPointers.add(e.pointerId);
		let t = this.pressedPointers.size === 1 && e.button === 0;
		this.pendingTap = t ? {
			pointerId: e.pointerId,
			x: e.clientX,
			y: e.clientY
		} : null;
	};
	handleGlobalPointerUp = (e) => {
		this.pressedPointers.delete(e.pointerId), this.shared.isAlwaysFocus || this.layerStack.forEach((e) => e.resetFocus());
		let t = this.pendingTap;
		t?.pointerId === e.pointerId && (this.pendingTap = null, Math.hypot(e.clientX - t.x, e.clientY - t.y) > nd || this.tapAt(e.clientX, e.clientY));
	};
	handleGlobalPointerCancel = (e) => {
		this.pressedPointers.delete(e.pointerId), this.pendingTap?.pointerId === e.pointerId && (this.pendingTap = null);
	};
	handleGlobalPointerMove = (e) => {
		this.focusAt(e.clientX, e.clientY);
	};
	handleGlobalTouchMove = (e) => {
		let t = e.touches[0];
		t && this.focusAt(t.clientX, t.clientY);
	};
	focusAt(e, t) {
		if (this.isDragging || this.isPinching) return;
		let { x: n, y: r } = this.toCanvasPoint(e, t);
		for (let e of this.layerStack) e.focusAt(n, r);
	}
	async setupGestureManager() {
		try {
			let e = (await import("./interact.min-BDb3giqf.js").then((e) => /* @__PURE__ */ ll(e.default, 1))).default;
			if (this.disposed) return;
			let t = 1, n = {
				x: 0,
				y: 0
			};
			e(this.canvas).gesturable({}).on("gesturestart", (e) => {
				this.pinchZoomEnabled ? (this.pendingTap = null, this.endDrag(), this.selectLayerAt(e.clientX, e.clientY), this.isPinching = !0, t = td ** +this.getCurrentZoom(), n = {
					x: e.clientX,
					y: e.clientY
				}) : e.preventDefault();
			}).on("gesturemove", (e) => {
				let r = this.model;
				if (!r || !this.pinchZoomEnabled || !this.isPinching) return;
				this.pinchMoveEnabled && (r.position.x += e.clientX - n.x, r.position.y += e.clientY - n.y), n = {
					x: e.clientX,
					y: e.clientY
				};
				let i = Math.log(t * e.scale) / Math.log(td), { x: a, y: o } = this.toCanvasPoint(e.clientX, e.clientY);
				this.zoomAtPoint(i, a, o);
			}).on("gestureend", () => {
				this.isPinching = !1;
			}), this.gestureManager = { destroy: () => e(this.canvas).unset() };
		} catch {}
	}
	getCanvasSize() {
		let e = this.canvas.getBoundingClientRect();
		return {
			width: Math.max(1, e.width || this.canvas.clientWidth),
			height: Math.max(1, e.height || this.canvas.clientHeight)
		};
	}
	handleCanvasResize = () => {
		this.resizeFrame === null && (this.resizeFrame = requestAnimationFrame(() => {
			if (this.resizeFrame = null, !this.app.renderer) return;
			let { width: e, height: t } = this.getCanvasSize();
			(e !== this.app.screen.width || t !== this.app.screen.height) && (this.app.renderer.resize(e, t), this.updateCaptionLayout(), this.placeBackground(), this.applyBackgroundTransform(), this.autoFitOnResize && (this.layerStack.length === 1 ? this.fitModelToScreen() : this.layerStack.forEach((e) => e.refit())), this.app.render());
		}));
	};
	setAutoFitOnResize(e) {
		this.autoFitOnResize = e;
	}
	updateCaptionLayout() {
		if (!this.captionText) return;
		let e = Math.max(0, this.app.screen.width - this.captionInsets.left - this.captionInsets.right);
		this.captionText.style.wordWrapWidth = e * .8, this.captionText.position.set(this.captionInsets.left + e / 2, this.app.screen.height - this.captionInsets.bottom - 40);
	}
	setCaptionInsets(e, t, n = 0) {
		this.captionInsets = {
			left: e,
			right: t,
			bottom: n
		}, this.updateCaptionLayout();
	}
	setCanvasCaptionSuppressed(e) {
		this.isCanvasCaptionSuppressed = e;
	}
	async loadCharacter(e, t = "normal", n, r, i = !0, a = "/assets", o) {
		return this.activeLayer.load({
			entry: e,
			variant: t,
			motionData: n,
			voiceData: r,
			normalVoiceData: o,
			assetBaseUrl: a,
			resetZoom: i
		});
	}
	bgTransform = {
		x: 0,
		y: 0,
		scale: 1
	};
	bgRequest = 0;
	isBgLoading = !1;
	bgUnload = Promise.resolve();
	bgAutoFit = !1;
	bgCover = !1;
	bgPlaced = !1;
	bgPlacement = {};
	async setBackground(e, t = {}) {
		let n = ++this.bgRequest;
		if (this.isBgLoading = !!e, await this.initPromise, await this.bgUnload, this.disposed || n !== this.bgRequest) return !1;
		if (!e) return this.removeBackground(), !0;
		try {
			let r = au(e), i = !r && (t.video || cu(e)), { node: a, width: o, height: s } = r ? await ou(e, t.frame ?? {
				x: 0,
				y: 0,
				width: 1,
				height: 1
			}) : i ? await this.loadVideoBackground(e, t.frame) : await this.loadImageBackground(e, t.frame);
			return n !== this.bgRequest || this.disposed ? (a.destroy({ children: !0 }), !1) : (this.isBgLoading = !1, this.removeBackground(e), this.bgSprite = a, this.bgSize = {
				width: o,
				height: s
			}, this.bgUrl = r || i ? null : e, this.placeBackground(), this.applyBackgroundTransform(), this.app.stage.addChildAt(a, 0), !0);
		} catch (t) {
			return n === this.bgRequest && !this.disposed && (console.warn(`[gfl] Background failed to load: ${e}`, t), this.isBgLoading = !1, this.removeBackground()), !1;
		}
	}
	removeBackground(e) {
		this.bgSprite &&= (this.app.stage.removeChild(this.bgSprite), this.bgSprite.destroy({ children: !0 }), null), this.bgUrl && this.bgUrl !== e && (this.bgUnload = a.unload(this.bgUrl).catch(() => {})), this.bgUrl = null;
	}
	async loadImageBackground(e, t) {
		let n = await a.load(e), { GifSprite: r } = await import("./init-CXZ1WEPc.js"), i;
		return (i = this.GifSource && n instanceof this.GifSource ? new r({ source: n }) : new u(t ? this.cropTexture(n.source, t) : n)).anchor.set(.5), {
			node: i,
			width: i.texture.width,
			height: i.texture.height
		};
	}
	async loadVideoBackground(e, t) {
		let n = await function(e) {
			return new Promise((t, n) => {
				let r = document.createElement("video");
				r.crossOrigin = "anonymous", r.muted = !0, r.loop = !0, r.playsInline = !0, r.preload = "auto", r.onloadedmetadata = () => {
					r.videoWidth && r.videoHeight ? t(r) : n(/* @__PURE__ */ Error("No playable video track"));
				}, r.onerror = () => n(Error(r.error?.message || "Video failed to load")), r.src = e, r.load();
			});
		}(e), r = new f({
			resource: n,
			autoLoad: !1
		});
		await r.load();
		let a = t ? this.cropTexture(r, t) : new i({ source: r }), o = new u(a);
		o.anchor.set(.5);
		let s = function(e) {
			let t = () => {
				e.paused && document.visibilityState === "visible" && e.play().catch(() => {});
			};
			return document.addEventListener("visibilitychange", t), window.addEventListener("pointerdown", t, { passive: !0 }), () => {
				document.removeEventListener("visibilitychange", t), window.removeEventListener("pointerdown", t);
			};
		}(n);
		return o.once("destroyed", () => {
			s(), a.destroy(!0);
		}), {
			node: o,
			width: a.width,
			height: a.height
		};
	}
	cropTexture(e, t) {
		let n = new rd(t.x * e.width, t.y * e.height, t.width * e.width, t.height * e.height);
		return new i({
			source: e,
			frame: n
		});
	}
	updateBackground(e, t, n) {
		this.bgTransform = {
			x: e,
			y: t,
			scale: n
		}, this.applyBackgroundTransform();
	}
	setBackgroundPlacement(e) {
		this.bgAutoFit = e.auto !== !1, this.bgCover = e.cover === !0, this.bgPlacement = e, this.bgPlaced = !0, this.bgSprite && (this.placeBackground(), this.applyBackgroundTransform());
	}
	placeBackground() {
		if (!this.bgSprite || !this.bgPlaced || this.isBgLoading) return;
		let e = this.bgPlacement.scale, t = e !== void 0 && e > 0 ? e : 1;
		this.bgTransform = {
			x: this.bgPlacement.x ?? 0,
			y: this.bgPlacement.y ?? 0,
			scale: this.bgAutoFit ? this.fitScale() * t : t
		};
	}
	fitScale() {
		let { width: e, height: t } = this.bgSize;
		return !e || !t ? 1 : (this.bgCover ? Math.max : Math.min)(this.app.screen.width / e, this.app.screen.height / t);
	}
	applyBackgroundTransform() {
		if (!this.bgSprite || this.isBgLoading) return;
		let { x: e, y: t, scale: n } = this.bgTransform;
		this.bgSprite.position.set(this.app.screen.width / 2 + e, this.app.screen.height / 2 + t), this.bgSprite.scale.set(n);
	}
	setPinchZoomEnabled(e) {
		this.pinchZoomEnabled = e;
	}
	setPinchMoveEnabled(e) {
		this.pinchMoveEnabled = e;
	}
	startDrag(e, t, n = !1) {
		n && this.selectLayerAt(e, t);
		let r = this.model;
		r && this.activeLayer.visible && (this.dragStart = {
			x: e,
			y: t
		}, this.modelStart = {
			x: r.position.x,
			y: r.position.y
		}, n || this.shared.isMoveMode) && (this.isDragging = !0, this.isForcedDrag = n);
	}
	handleDrag(e, t) {
		this.isPinching || (this.isDragging && (this.shared.isMoveMode || this.isForcedDrag) ? this.model?.position.set(this.modelStart.x + e - this.dragStart.x, this.modelStart.y + t - this.dragStart.y) : this.focusAt(e, t));
	}
	endDrag() {
		this.isDragging = !1, this.isForcedDrag = !1;
	}
	get isCurrentlyDragging() {
		return this.isDragging;
	}
	setMoveMode(e) {
		this.shared.isMoveMode = e;
	}
	async toggleHitboxDebug(e) {
		this.hitboxesVisible = e;
		for (let t of this.layerStack) t.toggleHitboxes(e);
	}
	setFollowParameters(e) {
		this.shared.followParameterValues = e;
	}
	setFocusWeight(e) {
		this.shared.focusWeight = e;
	}
	getVolume() {
		return this.shared.muted ? 0 : this.shared.volume;
	}
	setVolume(e) {
		this.shared.volume = Math.max(0, Math.min(1, e)), this.layerStack.forEach((e) => e.applyVolume());
	}
	setMuted(e) {
		this.shared.muted = e, this.layerStack.forEach((e) => e.applyVolume());
	}
	setAlwaysFocus(e) {
		this.shared.isAlwaysFocus = e, e ? (window.addEventListener("pointermove", this.handleGlobalPointerMove), window.addEventListener("touchmove", this.handleGlobalTouchMove, { passive: !0 })) : (this.removeFocusListeners(), this.layerStack.forEach((e) => e.resetFocus()));
	}
	removeFocusListeners() {
		window.removeEventListener("pointermove", this.handleGlobalPointerMove), window.removeEventListener("touchmove", this.handleGlobalTouchMove);
	}
	getMotionGroups() {
		return this.activeLayer.getMotionGroups();
	}
	getMotionCountForGroup(e) {
		return this.activeLayer.getMotionCountForGroup(e);
	}
	getMotionVariants(e) {
		return this.activeLayer.getMotionVariants(e);
	}
	playMotionGroup(e, t) {
		return this.activeLayer.playMotionGroup(e, t);
	}
	stopAllMotions() {
		this.activeLayer.stopAllMotions();
	}
	pauseMotions() {
		this.activeLayer.pauseMotions();
	}
	resumeMotions() {
		this.activeLayer.resumeMotions();
	}
	playAudioOnly(e) {
		return this.activeLayer.playAudioOnly(e);
	}
	getUnmappedVoicelines() {
		return this.activeLayer.getUnmappedVoicelines();
	}
	setForceLipSync(e) {
		this.activeLayer.setForceLipSync(e);
	}
	fitModelToScreen(e) {
		this.activeLayer.fitModelToScreen(e);
	}
	applyPlacement(e) {
		this.activeLayer.applyPlacement(e);
	}
	setZoom(e, t) {
		this.activeLayer.setZoom(e, t);
	}
	zoomAtPoint(e, t, n) {
		this.activeLayer.zoomAtPoint(e, t, n);
	}
	getCurrentZoom() {
		return this.activeLayer.getCurrentZoom();
	}
	resetZoom() {
		this.activeLayer.resetZoom();
	}
	getAvailableParameters() {
		return this.activeLayer.getAvailableParameters();
	}
	refreshParametersState() {
		this.activeLayer.refreshParametersState();
	}
	setParameterValue(e, t) {
		this.activeLayer.setParameterValue(e, t);
	}
	releaseParameter(e) {
		this.activeLayer.releaseParameter(e);
	}
	releaseAllParameters() {
		this.activeLayer.releaseAllParameters();
	}
	setFrozen(e) {
		this.activeLayer.setFrozen(e);
	}
	refreshPartsState() {
		return this.activeLayer.refreshPartsState();
	}
	setPartOpacity(e, t) {
		this.activeLayer.setPartOpacity(e, t);
	}
	resetPartOpacities() {
		this.activeLayer.resetPartOpacities();
	}
	highlightPart(e) {
		this.activeLayer.highlightPart(e);
	}
	clearPartHighlight() {
		this.activeLayer.highlightPart(null);
	}
	destroyApp() {
		try {
			this.app.destroy(!1, { children: !0 });
		} catch {}
	}
	cleanup() {
		if (!this.disposed) {
			this.disposed = !0, window.removeEventListener("resize", this.handleCanvasResize), window.removeEventListener("pointerup", this.handleGlobalPointerUp), window.removeEventListener("pointercancel", this.handleGlobalPointerCancel), this.canvas.removeEventListener("pointerdown", this.handleCanvasPointerDown), this.removeFocusListeners(), this.resizeObserver?.disconnect(), this.resizeObserver = null, this.resizeFrame !== null && cancelAnimationFrame(this.resizeFrame), this.resizeFrame = null, this.gestureManager?.destroy(), this.gestureManager = null, this.onLayerSelected = null;
			for (let e of this.layerStack) e.destroy();
			this.initialized && this.destroyApp();
		}
	}
};
export { r as Live2DController, eu as Live2DLayer, e as ModelLoadingState, n as ZOOM_MAX, t as ZOOM_MIN };
