import { r as ol } from "./rolldown-runtime-DKYsOz5J.js";
import { B as sl, P as ll } from "./adapter-D7RgPSWs.js";
import { i as ul, n as i, o as a, s as o, t as s } from "./lib-BlBIbca6.js";
import { a as c, s as l } from "./Ticker-phgpgLKk.js";
import { p as u } from "./CanvasRenderer-CW0BqNXz.js";
// node_modules/svelte/src/constants.js
var d = {}, f = Symbol("uninitialized"), 
// node_modules/svelte/src/internal/shared/utils.js
p = Array.isArray, m = Array.prototype.indexOf, h = Array.prototype.includes, g = Object.getOwnPropertyDescriptor, _ = Object.prototype, v = Array.prototype, y = Object.getPrototypeOf, ee = Object.isExtensible, b = Object.prototype.hasOwnProperty, te = () => {}, ne = 2048, x = 4096, re = 16384, ie = 32768, ae = 1 << 25, oe = 1 << 21, se = 1 << 22, S = 1 << 23, C = 1 << 26, ce = Symbol("$state"), le = Symbol("component");
globalThis.document?.contentType;
// node_modules/svelte/src/internal/client/reactivity/equality.js
function ue(e) {
	return e === this.v;
}
// node_modules/svelte/src/internal/client/errors.js
function de(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
// node_modules/svelte/src/internal/client/dom/task.js
var w = [];
function et() {
	var e = w;
	w = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function tt(e) {
	if (w.length === 0 && !M) {
		var t = w;
		queueMicrotask(() => {
			t === w && et();
		});
	}
	w.push(e);
}
function nt() {
	for (; w.length > 0;) et();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var rt = ~(ne | x);
function T(e, t) {
	e.f = e.f & rt | t;
}
function it(e) {
	e.f & 512 || e.edges === null ? T(e, 0) : T(e, x);
}
// node_modules/svelte/src/internal/client/context.js
var at = null;
function ot(e) {
	at = e;
}
function st() {
	return !0;
}
// node_modules/svelte/src/internal/client/reactivity/async.js
function ct(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
function lt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) sa(t[n]);
	}
}
function ut(e) {
	var t = W, n = e.parent;
	if (!V && n !== null && e.v !== f && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), it(e), e.v;
	ro(n);
	try {
		return lt(e), ec(e);
	} finally {
		ro(t);
	}
}
function dt(e) {
	if (us(e)) {
		var t = j?.records, n = t?.get(e), r = n === void 0 ? null : ls(e);
		if (n !== void 0 && os(n.deps, n.dv, r)) {
			if (Q(r)) return;
			t.delete(e), ac(e, n);
		} else ut(e);
	}
}
function en(e) {
	return e;
}
function tn(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && dc(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var E = null, D = null, O = null, nn = null, k = null;
function rn(e) {
	k = e;
}
function an(e) {
	var t = k = {
		reverted_values: new Map(k?.reverted_values),
		derived_cache: null,
		parent: k
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function on(e, t) {
	for (var n = k; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === sn(e)) continue;
			r.set(t, {
				v: t.v,
				wv: is(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var A = null;
function sn(e) {
	return (A?.get(e) ?? e).v;
}
var cn = null, j = null, ln = null, M = !1, N = null, un = 0, dn = 0;
function er() {
	return ++dn;
}
var tr = 1, nr = null, rr = 0, ir = [], ar = [], or = class e {
	id = tr++;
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
		if (O = nn = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (k?.derived_cache?.clear(), this.started = !0, nr = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = [], r = [], i = N = [];
		for (rr + 1; this.#o.length > 0;) {
			un++ > 1e3 && (this.#C(), cr());
			var a = ++rr, o = this.#d(a);
			ir.push(o), ar.push(a);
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
				for (let e of o) ri(e, 0);
				throw t || this.discard(), e;
			} finally {
				ir.pop(), ar.pop();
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
		if (N = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, ct).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
		var p = lr, m = P;
		try {
			lr = !0, dr(n, dr(r));
		} finally {
			lr = p, P = m;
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
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : us(i) && dc(i);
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
			var n = e[t], r = n.f & (ne | x);
			r !== 0 && (this.#v(n, n.dv === null ? x : r), T(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === f && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & S) !== 0,
			assigned: (e.f & C) !== 0
		}), a !== void 0 && this.previous.set(e, a)), V ? on(e) : a !== void 0 && (k?.reverted_values.set(e, a), k?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : is(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & se) !== 0
		};
		this.current.set(e, s), lr && (P ??= /* @__PURE__ */ new Set()).add(e), A?.set(e, s), n && ns(), cn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			ns(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | S : e.f & ~S, e.f & 2 && (e.f |= C, it(e));
		}(e, s), n || (dn++, this.mark(e, ne, i));
	}
	deactivate() {
		O = nn = j = null;
	}
	flush() {
		var e = an(this.previous);
		try {
			this.#f();
		} finally {
			un = 0, N = ln = null, k = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, I?.size ? I : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, I?.size ? I : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (function(e) {
			var t = U;
			try {
				return U = !0, e();
			} finally {
				U = t;
			}
		}(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = an();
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
			nn === null && !M && tt(() => {
				t.started || t.flush();
			});
		}
		return O;
	}
	activate() {
		O = this, j = this, nr !== this.id && (nr = null);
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
		if (r !== null) for (var i = st(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== W) {
				var l = (c & ne) === 0;
				if (na && c & 131072) {
					if (!this.is_fork) {
						l && T(s, t);
						var u = s;
						ei.size === 0 && tt(ti), ei.set(u, this);
					}
				} else if (c & 2) {
					l && T(s, t);
					var d = s;
					cn?.delete(d), d.mv !== dn && (d.mv = dn, this.mark(d, x, n));
				} else if (l) {
					var f = s;
					c & 16 && F !== null && (T(f, t), F.add(f)), n === null ? this.schedule(f, t) : (T(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		ln = e, nn === this || !this.started && !this.is_fork && e === H || !this.started && !this.is_fork && this.prev === null && this.next === null && j === null ? this.#x(e, t) : (e.f & 2097152 || (t = x), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || T(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && ac(n, r), sc(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? E = t : e.next = t, t === null ? D = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function sr(e) {
	var t = M, n = j === O ? null : j;
	M = !0;
	try {
		var r;
		for (e && (sr(), r = e());;) {
			if (nt(), O === null) return r;
			O.flush();
		}
	} finally {
		M = t, j = n;
	}
}
function cr() {
	try {
		de();
	} catch (e) {
		ta(e, ln);
	}
}
var lr = !1, P = null, F = null, I = null;
function ur(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function dr(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !O?.is_skipped(i) && !ur(i) && us(i)) {
			F = /* @__PURE__ */ new Set();
			var a = ao;
			if (dc(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ca(i), F?.size > 0) {
				var o = k;
				t !== null && an(t);
				var s = I;
				I = new Map(t);
				try {
					for (let e of F) {
						if (e.f & 24576 || O?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) F.has(n) && (F.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || O?.is_skipped(n) || dc(n);
						}
					}
				} finally {
					I = s, F?.clear(), k = o;
				}
			}
			if (ao !== a && O !== null && P !== null) for (let e of P) {
				var c = O.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		P?.clear();
	}
	return F = null, t;
}
var ei = /* @__PURE__ */ new Map();
function ti() {
	(function(e) {
		return sr(e);
	})(() => {
		let e = ei;
		ei = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = ni.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || T(t, x), us(t) === !1) || oi(e);
		}
	});
}
var ni = /* @__PURE__ */ new WeakMap();
function ri(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		T(e, 0);
		for (var n = e.first; n !== null;) ri(n, t), n = n.next;
	}
}
/*#__NO_SIDE_EFFECTS__*/
function L(e, t) {
	let n = {
		f: 0,
		v: e,
		reactions: null,
		equals: ue,
		rv: 0,
		wv: 0
	};
	return function(e) {
		H !== null && (H.f & 2097152 || H.f & 2) && (G ??= /* @__PURE__ */ new Set()).add(e);
	}(n), n;
}
function R(e) {
	if (H !== null) {
		var t = H.f;
		(t & 131072 || !U && t & 4194322) && st() && (G === null || !G.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function ii(e, t, n = !1) {
	return R(e), z(e, t, n);
}
function z(e, t, n = !1) {
	return ai(e, n ? B(t) : t, N);
}
function ai(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = A?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = or.ensure();
		(e.f & 67110914) == 2050 && ut(e), a.capture(e, t, r, !1, n), st() && W !== null && !(W.f & 6240) && function(e) {
			to !== null && (q ??= []).push(e);
		}(e);
	} else V && on(e);
	return t;
}
function oi(e) {
	{
		let t = e.v + 1;
		R(e), ai(e, t, N);
	}
}
function si(e) {
	z(e, e.v + 1);
}
function ci(e) {
	return ((V && e.wv <= ua ? k?.reverted_values.get(e) : void 0) ?? A?.get(e) ?? e).v;
}
function B(e) {
	if (typeof e != "object" || !e || ce in e || le in e) return e;
	let t = y(e);
	if (t !== _ && t !== v) return e;
	var n = /* @__PURE__ */ new Map(), r = p(e), i = /* @__PURE__ */ L(0), a = null, o = X, s = (e) => {
		if (X === o) return e();
		var t = H, n = X;
		no(null), lo(o);
		var r = e();
		return no(t), lo(n), r;
	};
	r && n.set("length", /* @__PURE__ */ L(e.length, a));
	var c = (e, t) => s(() => {
		var e = t?.writable ? t.value : f, n = /* @__PURE__ */ L(e, a);
		try {
			n.v = B(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), R(i);
			var o = n.get(t);
			return o === void 0 ? s(() => {
				var e = /* @__PURE__ */ L(r.value, a);
				return n.set(t, e), e;
			}) : z(o, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			R(i);
			var r = n.get(t);
			if (r === void 0) {
				var a = g(e, t);
				if (a === void 0) return !0;
				r = c(t, a), n.set(t, r);
			} else if (sn(r) === f) return V && on(r, i), !0;
			return z(r, f), si(i), !0;
		},
		get(r, i, o) {
			if (i === ce) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? g(r, i) : void 0;
				(!l || u?.writable || !u && H !== null) && (c = s(() => /* @__PURE__ */ L(u ? B(r[i]) : f, a)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = el(c);
				return d === f ? Reflect.get(t, i, o) : d;
			}
			return Reflect.get(r, i, o);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && H !== null && (i = c(t, r), n.set(t, i)), i !== void 0) {
				var a = el(i);
				if (a === f) return;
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
			if (r === ce) return !0;
			var i = n.get(r), o = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (W !== null || H !== null) && (!o || g(e, r)?.writable) ? (i === void 0 && (i = s(() => /* @__PURE__ */ L(o ? B(e[r]) : f, a)), n.set(r, i)), el(i) !== f || r in t) : o;
		},
		set(e, a, o, l) {
			R(i);
			var u = n.get(a), d = g(e, a), p = u === void 0 ? d !== void 0 : sn(u) !== f;
			if (!p && d === void 0 && a in e && (!(g(t, a) ?? g(_, a))?.writable || !ee(e))) return !0;
			if (r && a === "length") for (var m = o; m < sn(u); m += 1) {
				var h = n.get(m + "");
				h === void 0 && m in e && (h = c(m + "", g(e, m)), n.set(m + "", h)), h !== void 0 && z(h, f);
			}
			if (u === void 0) (!p || d?.writable) && (u = c(a, d), z(u, B(o)), n.set(a, u));
			else {
				var v = s(() => B(o));
				z(u, v);
			}
			if (d?.set && d.set.call(l, o), !p) {
				if (r && typeof a == "string") {
					var y = n.get("length"), b = Number(a);
					Number.isInteger(b) && b >= sn(y) && z(y, b + 1);
				}
				si(i);
			}
			return !0;
		},
		ownKeys(e) {
			el(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || ci(t) !== f;
			});
			for (var [r, a] of n) ci(a) !== f && !b.call(e, r) && t.push(r);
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
var li = function(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
};
/*@__NO_SIDE_EFFECTS__*/
function ui(e) {
	return li.call(e);
}
function di(e) {
	e.remove();
}
// node_modules/svelte/src/internal/client/error-handling.js
function ea(e) {
	var t = W;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ta(e, t);
}
function ta(e, t) {
	if (e === d) throw e;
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
var na = !1;
function ra(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = V, r = ua, i = k, a = H;
		da(!0), no(null);
		try {
			t.call(null);
		} catch (t) {
			ta(t, e.parent);
		} finally {
			da(n, r), rn(i), no(a);
		}
	}
}
function ia(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && ca(r), oa(r)) : sa(r, t), r = i;
	}
}
function aa(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (ca(t), oa(t)) : t.f & 32 || sa(t), t = n;
	}
}
function oa(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = ar.length - 1; t >= 0; t--) e.wv >= ar[t] && ir[t].push(e);
	}(e);
}
function sa(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ ui(e);
			di(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= ae, ia(e, t && !n), uc(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	ra(e), e.f ^= ae, e.f |= re;
	var i = e.parent;
	i !== null && i.first !== null && ca(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ca(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
// node_modules/svelte/src/internal/client/legacy.js
var la = null, 
// node_modules/svelte/src/internal/client/runtime.js
V = !1, ua = 0;
function da(e, t = ao) {
	V = e, ua = t;
}
var eo = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, H = null, to = null, U = !1;
function no(e) {
	H = e;
}
var W = null;
function ro(e) {
	W = e;
}
var G = null, K = null, io = null, q = null, ao = 1, oo = [], J = 1, Y = 1;
function so() {
	return Y - J - (K === null ? 0 : K.length);
}
var co = 0, X = 0;
function lo(e) {
	X = e;
}
var Z = 0, uo = null, es = 0, ts = 0;
function ns() {
	(Z !== 0 || A !== null) && (uo?.clear(), ts++, es = er());
}
function rs() {
	Z = 0, uo = null;
}
function is(e = !1) {
	return e || ns(), ++ao;
}
function as(e) {
	return A === null ? (dt(e), e.wv) : e.f & 2 ? en(e).wv : (A.get(e) ?? e).wv;
}
function os(e, t, n = null) {
	if (e !== null) {
		Z !== 0 && A !== null && (Z += t.length) > 1e5 && (uo ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = as(e[r]);
			if (Q(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ss(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (Q(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (A === null ? dt(a) : o = en(a), Q(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ss(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (as(a) > t) return !0;
	}
	return !1;
}
function cs(e) {
	return !!(e.f & 4194320) && j?.get_record(e) || e;
}
function ls(e) {
	var t = e.f & 2 ? e.parent : e;
	return Q(t) ? null : t;
}
function Q(e) {
	return e !== null && !!(e.f & 16384);
}
function us(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = ls(e);
	if (t & 67108864) {
		if (ss(e.deps, e.wv, n)) return !0;
	} else {
		var r = cs(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (Z !== 0 && (t & 514) == 2 && A === null) {
			var o = e, s = es;
			if (o.mv === s) return !1;
			if (!os(i, a, n)) return !0;
			s === es && !Q(n) && (o.mv = s);
		} else if (!os(i, a, n)) return !0;
	}
	return Q(n) || t & 512 && T(e, 0), !1;
}
function ds(e, t, n, r = ne) {
	var i = e.reactions;
	if (i !== null && !(G !== null && G.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, ds(s, t, n, x);
		} else t === o && or.ensure().schedule(t, r);
	}
}
var $ = null;
function ec(e) {
	var t = K, n = J, r = io, i = q, a = H, o = to, s = G, c = at, l = U, u = X, d = e.f, f = e.deps;
	J = Y, q = io = K = null, H = d & 96 ? null : e, G = null, to = e, ot(e.ctx), U = !1, X = ++co;
	var p = $;
	$ = null;
	try {
		e.f |= oe;
		var m = (0, e.fn)();
		if (e.f |= ie, nc(e, d, m, !1), q !== null && st() && !U && Y > J && !(e.f & 6146)) for (var h = er(), g = 0; g < q.length; g++) ds(q[g], e, h);
		return q !== null && a !== null && a === o && a !== e && (i === null ? i = q : i.push(...q)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = ea(t);
		} finally {
			nc(e, d, _, _ === t);
		}
		return _;
	} finally {
		$?.signal, K !== null && tc(K, K.length), f !== null && tc(f, so()), e.f ^= oe, Y = J, J = n, K = t, io = r, q = i, H = a, to = o, G = s, ot(c), U = l, X = u, $ = p;
	}
}
function tc(e, t) {
	if (J === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = oo.pop();
}
function nc(e, t, n, r) {
	var i = e.deps, a = Y - J, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && V) (function(e, t, n, r, i) {
			for (var a = 0, o = so(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : K[s - o];
				a = Math.max(a, rl(c));
			}
			eo = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & C) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && A === null && E !== null && E.next !== null && ic(e, t), K === null && A === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && rc(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : j !== null && j === O, o = e.deps, s = o, c = so();
			(K !== null || c !== o?.length) && (s = c === 0 ? K : o.slice(0, c).concat(K ?? []));
			var l = (!a && A === null ? e.dv : io) ?? [];
			if (A === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (A.get(d) ?? d).wv;
			}
			if (A !== null && t & 2) {
				var f = e, p = A.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || ic(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || oc(e), g = H !== null && !U && !!(e.f & 512), _ = e.edges;
			if (a && _ !== null) {
				if (K !== null) {
					e.edges = _ = _.slice();
					for (d of K) h.call(_, d) || (_.push(d), g && (d.reactions ??= []).push(e));
				}
			} else if (!m && _ === o) {
				if (_ !== null) for (u = c; u < _.length; u++) lc(e, _[u]);
				if (g && K !== null) for (d of K) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var v = new Set(s);
				if (m) for (var y = E; y !== null; y = y.next) for (d of y.records?.get(e)?.deps ?? []) v.add(d);
				var ee = m ? Array.from(v) : s;
				for (d of _ ?? []) v.delete(d) || lc(e, d);
				if (g) for (d of v) (d.reactions ??= []).push(e);
				e.edges = ee;
			}
			if (a) {
				var b = j;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: $
				} : {
					deps: s,
					dv: l,
					ac: $
				});
			} else e.deps = s, e.dv = l, t & 2 && (rc(e, r, i), j?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function rc(e, t, n) {
	var r = e.f & ~C;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = is(!0), r = n ? r | S : r & ~S), e.f = r, it(e);
}
function ic(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = E; i !== null; i = i.next) i !== j && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & S) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function ac(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | S : n.f & ~S) & ~C, it(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function oc(e) {
	for (var t = E; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function sc(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || oc(e))) {
		for (var r of t) n !== null && h.call(n, r) || lc(e, r);
		e.edges = n;
	}
}
function cc(e, t) {
	var n = e.reactions ??= [];
	h.call(n, t) || n.push(t);
}
function lc(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = m.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (K === null || !h.call(K, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, cn?.delete(a)), a.v !== f && it(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = te), uc(t), ia(t));
		}(a), uc(a);
	}
}
function uc(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) lc(e, t[n]);
}
function dc(e) {
	var t = e.f;
	if (!(t & 16384)) {
		T(e, 0);
		var n = W;
		W = e;
		try {
			if (t & 16777232 ? aa(e) : ia(e), ra(e), e.f & 16384) return;
			var r = ec(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = ao);
		} finally {
			W = n;
		}
	}
}
function el(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	la?.add(e);
	var i = null, a = !1;
	if (H !== null && !U && !(W !== null && W.f & 16384) && (G === null || !G.has(e))) {
		r = n && !(e.f & 512) && !!(H.f & 512);
		var o = H.deps;
		if (H.f & 2097152) e.rv < J && (J !== 1 && oo.push(e.rv), e.rv = Y++, K === null ? (o === null || o[e.rv - J] !== e) && (K = [e]) : K.push(e)), a = !0;
		else {
			i = H;
			var s = H.edges;
			s !== null && h.call(s, e) || (H.edges = s === null ? [e] : [...s, e]), cc(e, H);
		}
	}
	if (V) {
		var c = nl(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = Z === 0;
			f && (Z = 1, es = er());
			try {
				A === null ? dt(u) : l = en(u);
			} finally {
				f && rs(), r && (tn(u), tl(u));
			}
		} else A === null ? dt(u) : l = en(u);
		if (l !== void 0 && a) {
			var p = e.rv - J, m = io ??= Array(p + 1), g = m[p];
			g === void 0 ? m[p] = l.wv : g !== l.wv && (m[p] = -1);
		}
	} else A !== null && (l = A.get(e));
	if (i !== null && function(e, t, n) {
		var r = cs(e), i = r.deps;
		r.dv === null || i !== null && h.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function tl(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) cc(t, e), t.f & 2 && !(t.f & 512) && (tn(t), tl(t));
}
function nl(e) {
	var t = e.wv > ua ? void 0 : k?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (k ?? an()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? A?.get(e), a = i === void 0 ? (e.f & C) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & S) !== 0,
		assigned: (e.f & C) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = rl(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (ut(e), r = eo, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function rl(e) {
	return (nl(e) ?? A?.get(e) ?? e).wv;
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")], globalThis?.window?.trustedTypes;
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var 
// src/lib/live2d/spring.ts
il = class {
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
}, al = {
	M950AMod_4302: { destroy: { y: 500 } },
	M950A_4302: { destroy: { y: 500 } },
	AKAlfa_4601: { normal: { y: 600 } },
	AUG_4802: { destroy: { y: 500 } },
	G36C_5201: { destroy: { y: 500 } },
	"56-1type_7706": {
		normal: { scale: 1.4 },
		destroy: {
			y: -400,
			scale: 1.2
		}
	},
	Stevens520_10407: {
		normal: {
			y: -150,
			scale: 1.4
		},
		destroy: {
			y: -150,
			scale: 1.4
		}
	},
	Saiga12_5402: { destroy: { y: 300 } },
	UMP45_584: {
		normal: { origin: !1 },
		destroy: { origin: !1 }
	},
	UMP45Mod_584: {
		normal: { origin: !1 },
		destroy: { origin: !1 }
	},
	G41_7406: { destroy: { scale: 1.6 } }
}, 
// src/lib/live2d/Live2DController.svelte.ts
e = -20, t = 20, cl = 1.1, n = (function(e) {
	return e.IDLE = "idle", e.LOADING = "loading", e.READY = "ready", e.ERROR = "error", e;
})({}), r = class {
	app;
	model;
	canvas;
	bgSprite = null;
	bgUrl = null;
	modelUrl = null;
	highlightedPartId = null;
	paramOverrides = /* @__PURE__ */ new Map();
	applyOverrides;
	frozenEffects;
	GifSource;
	captionText = null;
	captionInsets = {
		left: 0,
		right: 0,
		bottom: 0
	};
	isCanvasCaptionSuppressed = !1;
	#e = /* @__PURE__ */ L(B({
		loading: "idle",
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
		focusWeight: 3,
		volume: .25,
		muted: !1,
		showHitboxDebug: !1,
		groupAudioState: {},
		isMoveMode: !1,
		isAlwaysFocus: !1,
		parameters: [],
		parts: [],
		highlightHoveredPart: !0,
		overriddenParams: [],
		isFrozen: !1,
		motionsPaused: !1,
		followParameterValues: !1,
		forceLipSync: !1,
		renderCaptionsOnCanvas: !1,
		useCustomInitialPositioning: !0
	}));
	get state() {
		return el(this.#e);
	}
	set state(e) {
		ii(this.#e, e, !0);
	}
	motionMap = {};
	voiceMap = {};
	normalVoiceMap = {};
	currentCharacterCode = "";
	currentVariant = "";
	currentRenderOverride;
	assetBaseUrl = "/assets";
	fileToMotionId = {};
	motionMetadata = {};
	motionGroups = [];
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
	baseScale = .1;
	defaultZoom = 1;
	zoomSpring;
	resizeObserver = null;
	resizeFrame = null;
	autoFitOnResize = !1;
	gestureManager = null;
	pinchZoomEnabled = !0;
	directZoom = null;
	loadId = 0;
	cubism4Promise;
	hitAreaFrames;
	motionStartTime = 0;
	motionDuration = 0;
	currentAudio = null;
	audioPromiseCache = /* @__PURE__ */ new Map();
	audioProgressInterval = null;
	audioPlayPending = !1;
	initPromise;
	constructor(e) {
		this.canvas = e, this.app = new a(), this.zoomSpring = new il(0, {
			stiffness: .1,
			damping: .8
		}), window.PIXI = s, this.cubism4Promise = this.initializeCubism4(), window.addEventListener("resize", this.handleCanvasResize), this.initPromise = this.initPixi(), this.initPromise.catch(() => {});
	}
	async initPixi() {
		let { Live2DPlugin: e } = await import("./cubism.es-fPN6pQnm.js");
		sl.add(e);
		let { GifSource: t } = await import("./init-CXZ1WEPc.js");
		if (this.GifSource = t, !o()) throw Error("WebGL is unavailable, so this model cannot be rendered. Please enable WebGL in your browser and reload.");
		let n = window.devicePixelRatio || 1, { width: r, height: a } = this.getCanvasSize();
		await this.app.init({
			canvas: this.canvas,
			width: r,
			height: a,
			resolution: n * 2,
			autoDensity: !1,
			antialias: !1,
			backgroundAlpha: 0,
			preference: "webgl"
		}), this.startRendering(), this.captionText = new i({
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
		}), this.captionText.anchor.set(.5, 1), this.captionText.visible = !1, this.app.stage.addChild(this.captionText), this.updateCaptionLayout(), typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(this.handleCanvasResize), this.resizeObserver.observe(this.canvas));
	}
	async initializeCubism4() {
		try {
			let { configureCubismSDK: e } = await import("./cubism.es-fPN6pQnm.js");
			e({ memorySizeMB: 128 });
		} catch (e) {
			throw e;
		}
	}
	getCanvasSize() {
		let e = this.canvas.getBoundingClientRect();
		return {
			width: Math.max(1, e.width || this.canvas.clientWidth),
			height: Math.max(1, e.height || this.canvas.clientHeight)
		};
	}
	handleResize = () => {
		if (!this.app.renderer) return !1;
		let { width: e, height: t } = this.getCanvasSize();
		return e !== this.app.screen.width || t !== this.app.screen.height ? (this.app.renderer.resize(e, t), this.updateCaptionLayout(), !0) : !1;
	};
	handleCanvasResize = () => {
		this.resizeFrame === null && (this.resizeFrame = requestAnimationFrame(() => {
			this.resizeFrame = null, this.app.renderer && this.handleResize() && (this.autoFitOnResize && this.model && this.fitModelToScreen(), this.app.render());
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
	startRendering() {
		this.app.ticker.add((e) => {
			if (this.zoomSpring.update(e.deltaTime), this.applyModelScale(), this.captionText && (this.state.renderCaptionsOnCanvas && !this.isCanvasCaptionSuppressed && this.state.caption ? (this.captionText.text = this.state.caption.replace(/<>/g, " "), this.captionText.visible = !0) : this.captionText.visible = !1), this.state.isMotionPlaying) {
				let e = this.motionDuration, t = Date.now() - this.motionStartTime, n = Math.max(0, Math.min(t / (e * 1e3), 1));
				this.state.motionProgress = n, n >= 1 && (this.state.isMotionPlaying = !1, this.state.motionProgress = 0, this.state.caption = null);
			} else this.state.motionProgress = 0;
		});
	}
	applyModelScale() {
		if (!this.model) return;
		let e = cl ** +(this.directZoom === null ? this.zoomSpring.current : this.directZoom), t = this.baseScale * this.defaultZoom * e;
		this.model.scale.set(t, t);
	}
	async loadCharacter(e, t = "normal", n, r, i = !0, a = "/assets", o) {
		let s = ++this.loadId;
		this.state.loading === "ready" && (this.state.loading = "idle");
		try {
			if (this.state.loadingStep = "Starting renderer", await this.initPromise, this.loadId !== s || (this.stopAudio(), this.state.loadingStep = "Preparing viewer", await this.cubism4Promise, this.loadId !== s)) return !1;
			this.state.loading = "loading", this.state.error = null, this.state.motionGroups = [], i && this.resetZoom(), this.state.showProgressBar = !1, this.state.isMotionPlaying = !1, this.state.motionProgress = 0, this.state.caption = null, this.state.groupAudioState = {}, this.motionStartTime = 0, this.motionDuration = 0, this.audioPromiseCache.forEach(async (e) => {
				try {
					let t = await e;
					URL.revokeObjectURL(t);
				} catch {}
			}), this.audioPromiseCache.clear();
			let c = e.directory || e.code;
			this.currentCharacterCode = e.code, this.assetBaseUrl = a;
			let l = `${a}/models/${c}/${t}/${c}.model3.json`;
			this.state.loadingStep = "Loading textures";
			let { Live2DModel: u } = await import("./cubism.es-fPN6pQnm.js"), d;
			if (this.loadId !== s) return !1;
			try {
				d = await u.from(l, {
					autoHitTest: !1,
					autoFocus: !1,
					lipSyncGain: 1,
					lipSyncWeight: .4
				});
			} catch (e) {
				throw Error(`Failed to load Live2D model: ${e.message}`);
			}
			if (this.loadId !== s) return d.destroy({ children: !0 }), !1;
			this.state.loadingStep = "Loading animations", this.cleanupModel(), this.model = d, this.modelUrl = l, this.currentCharacterCode = e.code, this.currentVariant = t, this.currentRenderOverride = e.renderOverride, this.extractDefaultZoom(), this.extractMotionGroupsFromModel();
			let f = this.model;
			if (!f) throw Error("Model not initialized during setup");
			let p = f.internalModel.motionManager, m = [];
			for (let e of this.motionGroups) {
				let t = p.definitions[e];
				if (t) {
					let n = Array.isArray(t) ? t : [t];
					for (let t = 0; t < n.length; t++) m.push(p.loadMotion(e, t).catch((n) => {
						throw Error(`Failed to load motion ${e}[${t}]: ${n.message}`);
					}));
				}
			}
			if (await Promise.all(m), this.loadId !== s) return !1;
			await Promise.all([
				this.extractMotionDurationsFromModel(),
				this.loadMotionData(e, n),
				this.loadVoiceData(String(e.id), r, o)
			]), this.preloadAllVoiceLines(), this.state.loadingStep = "Setting up", this.state.motionGroups = [...this.motionGroups];
			let h = this.motionGroups.length === 0 || this.motionGroups.length === 1 && this.motionGroups[0] === "Idle";
			return this.setForceLipSync(h || this.shouldBorrowNormalVoice()), this.app.stage.addChild(this.model), this.captionText && this.app.stage.addChild(this.captionText), this.fitModelToScreen(), this.setupInteraction(), this.setupGestureManager(), this.state.loadingStep = "", this.state.loading = "ready", this.refreshParametersState(), this.refreshPartsState(), !0;
		} catch (e) {
			return this.loadId === s && (this.state.error = e.message, this.state.loading = "error"), !1;
		}
	}
	extractDefaultZoom() {
		let e = this.model;
		if (!e) return;
		let t = e.internalModel;
		if (!t || !t.settings) throw Error("Model internal structure not ready for zoom extraction");
		let n = t.settings, r, i = n.json;
		if (i) {
			if (i.FileReferences && i.FileReferences.Layout) {
				let e = i.FileReferences.Layout;
				typeof e.Scale == "number" && (r = e.Scale);
			}
			r === void 0 && i.layout && (typeof i.layout.scale == "number" ? r = i.layout.scale : typeof i.layout.Scale == "number" && (r = i.layout.Scale));
		}
		if (r === void 0 && n.layout && (typeof n.layout.scale == "number" ? r = n.layout.scale : typeof n.layout.Scale == "number" && (r = n.layout.Scale)), typeof r != "number") throw Error("Layout.Scale not found in model metadata (raw JSON check failed)");
		this.defaultZoom = r;
	}
	extractMotionGroupsFromModel() {
		let e = this.model;
		if (!e) return;
		let t = e.internalModel;
		if (!t) throw Error("Model internal structure not ready");
		if (!t.motionManager || !t.motionManager.definitions) throw Error("Motion manager definitions not available");
		this.motionGroups = Object.keys(t.motionManager.definitions);
	}
	async extractMotionDurationsFromModel() {
		let e = this.model;
		if (!e) return;
		let t = e.internalModel;
		if (!t || !t.motionManager) throw Error("Motion manager not available on model");
		let n = t.motionManager;
		if (!n.motionGroups) throw Error("motionGroups not available on motion manager");
		for (let e of this.motionGroups) {
			let t = n.motionGroups[e];
			if (!t) throw Error(`No loaded motions found for group: ${e}`);
			if (t.length === 0) throw Error(`No motions loaded for group ${e}. motionGroups content: ${JSON.stringify(Object.keys(n.motionGroups || {}))}`);
			this.motionMetadata[e] = [];
			for (let n = 0; n < t.length; n++) {
				let r = t[n];
				if (!r) throw Error(`Motion ${e}[${n}] is ${r === null ? "null (failed to load)" : "undefined (not loaded)"}`);
				if (!r._motionData || r._motionData.duration === void 0) throw Error(`Motion ${e}[${n}] has no _motionData.duration. Keys: ${Object.keys(r || {}).join(", ")}`);
				let i = r._motionData.duration;
				if (i <= 0) throw Error(`Invalid duration for ${e}[${n}]: ${i}`);
				this.motionMetadata[e].push({
					duration: i,
					fps: 30
				});
			}
		}
	}
	async loadMotionData(e, t) {
		if (!t) throw Error("Motion data not provided by server");
		if (Object.keys(t).length === 0) throw Error("Motion data is empty for model " + e.id);
		this.motionMap = {}, this.fileToMotionId = {};
		for (let e of Object.values(t)) {
			let t = e;
			if (this.motionMap[t.id] = t, t.motion_name) {
				let e = t.motion_name.replace(".mtn", ".motion3.json");
				this.fileToMotionId[e] = t.id;
				let n = (t.motion_name.split("/").pop() || "").replace(".mtn", ".motion3.json");
				this.fileToMotionId[n] = t.id;
			}
		}
	}
	async loadVoiceData(e, t, n) {
		if (!t) throw Error("Voice data not provided by server for model " + e);
		if (typeof t != "object") throw Error("Invalid voice data structure: expected object, got " + typeof t);
		this.voiceMap = t, this.normalVoiceMap = typeof n == "object" && n ? n : {};
	}
	bgTransform = {
		x: 0,
		y: 0,
		scale: 1
	};
	bgRequest = 0;
	bgAutoFit = !1;
	bgPlaced = !1;
	bgPlacement = {};
	async setBackground(e) {
		await this.initPromise;
		let t = ++this.bgRequest;
		if (this.bgSprite &&= (this.app.stage.removeChild(this.bgSprite), this.bgSprite.destroy({ children: !0 }), null), this.bgUrl && this.bgUrl !== e && await ul.unload(this.bgUrl).catch(() => {}), this.bgUrl = null, e && t === this.bgRequest) try {
			let n = await ul.load(e), { GifSprite: r } = await import("./init-CXZ1WEPc.js");
			if (t !== this.bgRequest) return;
			this.bgSprite = this.GifSource && n instanceof this.GifSource ? new r({ source: n }) : new c(n), this.bgUrl = e, this.bgSprite.anchor.set(.5), this.placeBackground(), this.applyBackgroundTransform(), this.app.stage.addChildAt(this.bgSprite, 0);
		} catch {}
	}
	updateBackground(e, t, n) {
		this.bgTransform = {
			x: e,
			y: t,
			scale: n
		}, this.applyBackgroundTransform();
	}
	setBackgroundPlacement(e) {
		this.bgAutoFit = e.auto !== !1, this.bgPlacement = e, this.bgPlaced = !0, this.bgSprite && (this.placeBackground(), this.applyBackgroundTransform());
	}
	placeBackground() {
		if (!this.bgSprite || !this.bgPlaced) return;
		let e = this.bgPlacement.scale, t = e !== void 0 && e > 0 ? e : 1;
		this.bgTransform = {
			x: this.bgPlacement.x ?? 0,
			y: this.bgPlacement.y ?? 0,
			scale: this.bgAutoFit ? this.fitScale() * t : t
		};
	}
	fitScale() {
		let e = this.bgSprite?.texture;
		return !e?.width || !e?.height ? 1 : Math.min(this.app.screen.width / e.width, this.app.screen.height / e.height);
	}
	applyBackgroundTransform() {
		if (!this.bgSprite) return;
		let e = this.app.screen.width, t = this.app.screen.height, n = e / 2, r = t / 2, { x: i, y: a, scale: o } = this.bgTransform;
		this.bgSprite.position.set(n + i, r + a), this.bgSprite.scale.set(o);
	}
	setupRepeatParameters(e) {
		e.internalModel.coreModel?.setOverrideFlagForModelParameterRepeat?.(!1);
	}
	removeWindowInteractionListeners() {
		typeof window < "u" && (window.removeEventListener("pointermove", this.handleGlobalPointerMove), window.removeEventListener("touchmove", this.handleGlobalTouchMove), window.removeEventListener("pointerup", this.handleGlobalPointerUp));
	}
	setupInteraction() {
		let e = this.model;
		e && (e.eventMode = "static", e.automator.autoHitTest = !0, this.removeWindowInteractionListeners(), window.addEventListener("pointerup", this.handleGlobalPointerUp), this.state.isAlwaysFocus ? (window.addEventListener("pointermove", this.handleGlobalPointerMove), window.addEventListener("touchmove", this.handleGlobalTouchMove, { passive: !1 })) : e.internalModel?.focusController?.focus(0, 0, !0), e.on("pointerup", this.handleGlobalPointerUp), e.on("hit", (e) => {
			this.state.showProgressBar || (this.state.showProgressBar = !0, this.state.isMotionPlaying = !0, this.motionStartTime = Date.now(), this.handleTap(e));
		}), this.setupRepeatParameters(e), e.internalModel.on("afterMotionUpdate", () => {
			this.state.showProgressBar && this.motionStartTime && Date.now() - this.motionStartTime >= this.motionDuration * 1e3 + 50 && (this.motionStartTime = 0, setTimeout(() => {
				this.state.showProgressBar = !1, this.state.isMotionPlaying = !1, this.state.motionProgress = 0;
			}, 50));
		}));
	}
	async setupGestureManager() {
		if (this.model && typeof window < "u" && !this.gestureManager) try {
			let e = (await import("./interact.min-BDb3giqf.js").then((e) => /* @__PURE__ */ ol(e.default, 1))).default, t = !1, n = this.canvas, r = 0;
			e(n).gesturable({}).on("gesturestart", (e) => {
				!this.model || !this.pinchZoomEnabled ? e.preventDefault() : (t = !0, r = this.getCurrentZoom());
			}).on("gesturemove", (e) => {
				if (!this.model || !this.pinchZoomEnabled || !t) return;
				let n = cl ** +r * e.scale, i = Math.log(n) / Math.log(cl), a = this.canvas.getBoundingClientRect();
				this.zoomAtPoint(i, e.clientX - a.left, e.clientY - a.top);
			}).on("gestureend", (e) => {
				t && (t = !1, r = 0, this.directZoom = null);
			}), this.gestureManager = { destroy: () => e(n).unset() };
		} catch {}
	}
	findGroupsForHitArea(e) {
		let t = this.model;
		if (!t) return [];
		let n = t.internalModel.motionManager.definitions, r = this.currentVariant !== "normal", i = new Set(Object.values(this.motionMap).filter((t) => t.touch_area === e && !!t.is_hurt === r).map((e) => (e.motion_name.split("/").pop() || "").replace(".mtn", ".motion3.json")));
		if (i.size === 0) return [];
		let a = [];
		for (let [e, t] of Object.entries(n)) t.map((e) => e.File.split("/").pop() || "").some((e) => i.has(e)) && a.push(e);
		return a;
	}
	handleTap(e) {
		let t = this.model;
		if (e.length === 0 || !t) {
			this.stopAudioProgress();
			return;
		}
		let n = this.motionGroups.length === 0 || this.motionGroups.length === 1 && this.motionGroups[0] === "Idle", r = e.some((e) => this.findGroupsForHitArea(e).length > 0);
		if ((n || this.shouldBorrowNormalVoice()) && !r) {
			let e = this.getUnmappedVoicelines();
			if (e.length > 0) {
				let t = e[Math.floor(Math.random() * e.length)];
				this.playAudioOnly(t.motionId);
				return;
			}
		}
		let i = {};
		for (let n of e) {
			let e = this.findGroupsForHitArea(n);
			for (let n of e) {
				let e = t.internalModel.motionManager.definitions[n];
				if (!e || e.length === 0) continue;
				let r = e.map((e) => this.findMotionMetadata(e.File)?.probability ?? 1);
				i[n] = r.reduce((e, t) => e + t, 0) / r.length;
			}
		}
		let a = Object.keys(i);
		if (a.length === 0) {
			this.stopAudioProgress();
			return;
		}
		let o = Object.values(i).reduce((e, t) => e + t, 0), s = Math.random() * o, c = a[0];
		for (let e of a) if ((s -= i[e]) <= 0) {
			c = e;
			break;
		}
		let l = t.internalModel.motionManager.definitions[c], u = 0, d = l.map((e, t) => {
			let n = e.File;
			return {
				index: t,
				prob: this.findMotionMetadata(n)?.probability ?? 1
			};
		}), f = d.reduce((e, t) => e + t.prob, 0), p = Math.random() * f;
		for (let e of d) if ((p -= e.prob) <= 0) {
			u = e.index;
			break;
		}
		this.state.currentMotionGroup = c, this.state.currentMotionIndex = u, this.motionDuration = this.getMotionDuration(c, u);
		let m, h = l[u];
		if (h && h.File) {
			let e = this.findMotionId(h.File);
			if (e !== void 0 && this.voiceMap[e]?.voice_key) {
				let t = this.voiceMap[e];
				this.state.caption = t.caption, m = this.getAudioUrl(t.char_code, t.voice_key);
			} else this.state.caption = null;
		}
		t.motion(c, u, 2, { loop: !1 }).then(() => {
			let e = this.resolveAudioDelay(h?.File);
			m && (async () => {
				e > 0 && await new Promise((t) => setTimeout(t, e * 1e3));
				try {
					this.currentAudio &&= (this.currentAudio.pause(), null);
					let e = await this.loadAudio(m), t = new Audio(e);
					this.currentAudio = t, t.volume = this.getVolume(), await t.play(), t.onended = () => {
						this.currentAudio === t && (this.currentAudio = null);
					};
				} catch {}
			})();
		});
	}
	findMotionId(e) {
		if (this.fileToMotionId[e]) return this.fileToMotionId[e];
		let t = e.split("/").pop() || "";
		if (this.fileToMotionId[t]) return this.fileToMotionId[t];
		let n = e.replace(".mtn", ".motion3.json");
		if (this.fileToMotionId[n]) return this.fileToMotionId[n];
	}
	getAudioUrl(e, t) {
		let n = (e || this.currentCharacterCode.split("_")[0]).toUpperCase();
		return `${this.assetBaseUrl}/audio/${n}/${n}_${t}_JP.ogg`;
	}
	async loadAudio(e) {
		if (this.audioPromiseCache.has(e)) return this.audioPromiseCache.get(e);
		let t = (async () => {
			try {
				let t = await fetch(e);
				if (!t.ok) throw Error(`Failed to fetch audio: ${t.statusText}`);
				let n = await t.blob();
				return URL.createObjectURL(n);
			} catch (t) {
				let n = this.getFallbackAudioUrl(e);
				if (n && n !== e) try {
					let e = await fetch(n);
					if (!e.ok) throw Error(`Failed to fetch audio: ${e.statusText}`);
					let t = await e.blob();
					return URL.createObjectURL(t);
				} catch (t) {
					throw this.audioPromiseCache.delete(e), t;
				}
				throw this.audioPromiseCache.delete(e), t;
			}
		})();
		return this.audioPromiseCache.set(e, t), t;
	}
	getFallbackAudioUrl(e) {
		let t = e.match(/_([A-Z0-9_]+)_JP\.ogg$/i);
		if (!t) return e;
		let n = t[1], r = this.currentCharacterCode.split("_")[0].toUpperCase(), i;
		return i = r.toUpperCase().endsWith("MOD") ? r.slice(0, -3) : r + "MOD", `${this.assetBaseUrl}/audio/${i}/${i}_${n}_JP.ogg`;
	}
	async preloadAllVoiceLines() {
		let e = Object.values(this.voiceMap).filter((e) => e.voice_key).map(async (e) => {
			let t = this.getAudioUrl(e.char_code, e.voice_key);
			await this.loadAudio(t), this.updateGroupAudioState(e.voice_key);
		});
		await Promise.allSettled(e);
	}
	updateGroupAudioState(e) {
		let t = this.model;
		if (t) for (let n of this.motionGroups) {
			let r = t.internalModel.motionManager.definitions[n];
			if (r) for (let t = 0; t < r.length; t++) {
				let i = `${n}:${t}`;
				if (this.state.groupAudioState[i]) continue;
				let a = r[t]?.File;
				if (!a) continue;
				let o = this.findMotionId(a);
				o && this.voiceMap[o]?.voice_key === e && (this.state.groupAudioState[i] = !0);
			}
		}
	}
	stopAudio() {
		this.currentAudio &&= (this.currentAudio.pause(), null), this.model?.stopSpeaking();
	}
	async playAudioOnly(e) {
		if (this.audioPlayPending) return;
		this.audioPlayPending = !0, this.state.showProgressBar = !0, this.state.isMotionPlaying = !0;
		let t = this.voiceMap[e] || this.normalVoiceMap[e];
		if (!t || !t.voice_key) {
			this.stopAudioProgress();
			return;
		}
		let n = this.model;
		if (!n) this.stopAudioProgress();
		else try {
			let e = this.getAudioUrl(t.char_code, t.voice_key), r = await this.loadAudio(e);
			if (this.stopAudio(), !await n.speak(r, {
				volume: this.getVolume(),
				onFinish: () => this.stopAudioProgress(),
				onError: (e) => {
					console.error("[Controller] Audio playback error:", e), this.stopAudioProgress();
				}
			})) {
				this.stopAudioProgress();
				return;
			}
			let i = (n.internalModel?.motionManager)?.currentAudio?.duration ?? 0;
			this.state.showProgressBar = !0, this.state.isMotionPlaying = !0, this.state.caption = t.caption, this.motionStartTime = Date.now(), this.motionDuration = i, this.audioProgressInterval !== null && clearInterval(this.audioProgressInterval), this.audioProgressInterval = window.setInterval(() => {
				let e = n.internalModel?.motionManager?.currentAudio;
				if (!e || !e.isPlaying) {
					this.stopAudioProgress();
					return;
				}
				let t = Date.now() - this.motionStartTime, r = i > 0 ? Math.min(t / (i * 1e3), 1) : 0;
				this.state.motionProgress = r, r >= 1 && this.stopAudioProgress();
			}, 100);
		} catch (e) {
			console.error("[Controller] Failed to play audio-only:", e), this.stopAudioProgress();
		}
	}
	stopAudioProgress() {
		this.audioPlayPending = !1, this.audioProgressInterval !== null && (clearInterval(this.audioProgressInterval), this.audioProgressInterval = null);
		let e = this.model?.internalModel?.motionManager;
		e && (e.currentAudio = null), this.state.showProgressBar = !1, this.state.isMotionPlaying = !1, this.state.motionProgress = 0, this.state.caption = null, this.motionStartTime = 0, this.motionDuration = 0;
	}
	shouldBorrowNormalVoice() {
		return this.currentVariant !== "normal" && !Object.values(this.voiceMap).some((e) => e && e.voice_key);
	}
	getUnmappedVoicelines() {
		let e = /* @__PURE__ */ new Map();
		for (let [t, n] of Object.entries(this.voiceMap)) {
			let r = Number(t), i = this.motionMap[r];
			n && n.voice_key && (i && i.motion_name && i.motion_name !== "motions/idle.mtn" && i.motion_name !== "motions/daiji.mtn" && i.motion_name !== "motions/daiji_idle_01.mtn" || e.has(n.voice_key) || e.set(n.voice_key, {
				motionId: r,
				voice_key: n.voice_key,
				caption: n.caption || n.voice_key
			}));
		}
		if (e.size === 0 && this.shouldBorrowNormalVoice()) for (let [t, n] of Object.entries(this.normalVoiceMap)) {
			let r = Number(t);
			n && n.voice_key && (e.has(n.voice_key) || e.set(n.voice_key, {
				motionId: r,
				voice_key: n.voice_key,
				caption: n.caption || n.voice_key
			}));
		}
		return Array.from(e.values());
	}
	findMotionMetadata(e) {
		let t = this.fileToMotionId[e] || this.fileToMotionId[e.split("/").pop() || ""];
		if (t) return this.motionMap[t];
	}
	resolveAudioDelay(e) {
		let t = e ? this.findMotionMetadata(e) : void 0;
		return t ? t.delay / 1e3 : 0;
	}
	getMotionGroups() {
		return this.motionGroups;
	}
	getMotionCountForGroup(e) {
		return this.motionMetadata[e]?.length ?? 0;
	}
	getMotionVariants(e) {
		let t = this.getMotionCountForGroup(e), n = this.model?.internalModel.motionManager.definitions?.[e], r = [];
		for (let i = 0; i < t; i++) r.push({
			index: i,
			label: this.getMotionLabel(e, i, n?.[i]?.File)
		});
		return r;
	}
	getMotionLabel(e, t, n) {
		let r = `${e} ${this.getMotionCountForGroup(e) > 1 ? t + 1 : ""}`;
		if (!n) return r;
		let i = this.findMotionMetadata(n);
		if (!i || !i.touch_area || i.touch_area === "0") return r;
		let a = i.touch_area.charAt(0).toUpperCase() + i.touch_area.slice(1), o = Object.values(this.motionMap).filter((e) => e.touch_area === i.touch_area && !!e.is_hurt == !!i.is_hurt).length, s = Object.values(this.motionMap).filter((e) => e.touch_area === i.touch_area && !!e.is_hurt == !!i.is_hurt).findIndex((e) => e.id === i.id);
		return `${a} ${o > 1 ? s + 1 : ""}`;
	}
	getMotionDuration(e, t) {
		let n = this.motionMetadata[e];
		if (!n || !n[t]) throw Error(`[Motion Duration] No metadata found for ${e}[${t}]`);
		let r = n[t].duration;
		if (r <= 0) throw Error(`[Motion Duration] Invalid duration for ${e}[${t}]: ${r}`);
		return r;
	}
	async playMotionWithAudio(e, t) {
		if (!this.model) return;
		let n = this.model.internalModel.motionManager.definitions[e];
		if (!n || !n[t]) return;
		let r = n[t];
		if (!r.File) return;
		let i = this.findMotionId(r.File), a;
		if (i !== void 0 && this.voiceMap[i]?.voice_key) {
			let e = this.voiceMap[i];
			this.state.caption = e.caption, a = this.getAudioUrl(e.char_code, e.voice_key);
		} else this.state.caption = null;
		let o = this.resolveAudioDelay(r.File);
		if (this.model?.internalModel && (this.model.internalModel.lipSync = this.state.forceLipSync), this.state.forceLipSync && a) {
			let n = await this.loadAudio(a);
			o > 0 && await new Promise((e) => setTimeout(e, o * 1e3)), await this.model.motion(e, t, 2, {
				sound: n,
				volume: this.getVolume(),
				loop: !1
			});
		} else await this.model.motion(e, t, 2, { loop: !1 }), a && (async () => {
			try {
				let e = await this.loadAudio(a);
				o > 0 && await new Promise((e) => setTimeout(e, o * 1e3)), this.currentAudio &&= (this.currentAudio.pause(), null);
				let t = new Audio(e);
				this.currentAudio = t, t.volume = this.getVolume(), await t.play(), t.onended = () => {
					this.currentAudio === t && (this.currentAudio = null);
				};
			} catch (e) {
				console.error("[Live2D] Error playing audio:", e);
			}
		})();
	}
	async playMotionGroup(e, t) {
		if (!this.model || this.state.showProgressBar) return;
		let n = t ?? 0;
		this.motionDuration = this.getMotionDuration(e, n), this.state.showProgressBar = !0, this.state.isMotionPlaying = !0, this.state.motionsPaused = !1, this.state.currentMotionGroup = e, this.state.currentMotionIndex = n, this.motionStartTime = Date.now(), await this.playMotionWithAudio(e, n);
	}
	setForceLipSync(e) {
		this.state.forceLipSync = e, this.model?.internalModel && (this.model.internalModel.lipSync = e);
	}
	setZoom(e, t) {
		this.state.scaleMultiplier = e, t?.hard ? (this.directZoom = e, this.zoomSpring.set(e, { instant: !0 })) : (this.directZoom = null, this.zoomSpring.set(e));
	}
	zoomAtPoint(e, t, n) {
		if (!this.model) {
			this.setZoom(e, { hard: !0 });
			return;
		}
		let r = cl ** +(e - this.getCurrentZoom());
		this.model.position.set(t + (this.model.position.x - t) * r, n + (this.model.position.y - n) * r), this.setZoom(e, { hard: !0 });
	}
	getCurrentZoom() {
		return this.directZoom ?? this.zoomSpring.current;
	}
	applyPlacement(e) {
		if (!this.model) return;
		let { zoom: t, offsetX: n, offsetY: r, absX: i, absY: a } = e;
		(n !== void 0 || r !== void 0) && this.fitModelToScreen({
			x: n,
			y: r
		}), (i !== void 0 || a !== void 0) && this.model.position.set(i ?? this.model.position.x, a ?? this.model.position.y), t !== void 0 && this.setZoom(t, { hard: !0 });
	}
	setPinchZoomEnabled(e) {
		this.pinchZoomEnabled = e;
	}
	resetZoom() {
		this.setZoom(0, { hard: !0 });
	}
	startDrag(e, t, n = !1) {
		this.model && (this.dragStart = {
			x: e,
			y: t
		}, this.modelStart = {
			x: this.model.position.x,
			y: this.model.position.y
		}, n || this.state.isMoveMode) && (this.isDragging = !0, this.isForcedDrag = n);
	}
	handleDrag(e, t) {
		if (this.model) {
			if (this.isDragging && (this.state.isMoveMode || this.isForcedDrag)) {
				let n = e - this.dragStart.x, r = t - this.dragStart.y;
				this.model.position.set(this.modelStart.x + n, this.modelStart.y + r);
			} else this.processMove(e, t);
		}
	}
	endDrag() {
		this.isDragging = !1, this.isForcedDrag = !1;
	}
	async toggleHitboxDebug(e) {
		let t = this.model;
		if (t) {
			if (e && !this.hitAreaFrames) {
				let e = new l(), n = new u();
				e.addChild(n);
				let r = t.internalModel, a = Object.keys(r.hitAreas ?? {}), o = a.map((t) => {
					let n = new i({
						text: t,
						style: {
							fontSize: 24,
							fill: "#ffffff",
							stroke: {
								color: "#000000",
								width: 4
							}
						}
					});
					return e.addChild(n), n;
				}), s = () => {
					let i = new Set(t.hitTest(this.app.renderer.events.pointer.global.x, this.app.renderer.events.pointer.global.y)), s = e.worldTransform, c = 1 / Math.sqrt(s.a ** 2 + s.b ** 2), l = r.localTransform;
					n.clear(), a.forEach((e, t) => {
						let a = r.hitAreas[e], s = o[t];
						s.visible = i.has(e);
						let u = a.index;
						if (u < 0) {
							if ((u = r.getDrawableIndex(a.id)) < 0) return;
							a.index = u;
						}
						let d = r.getDrawableBounds(u), f = d.x * l.a + l.tx, p = d.y * l.d + l.ty, m = d.width * l.a, h = d.height * l.d;
						n.setStrokeStyle({
							width: 4 * c,
							color: s.visible ? 2017330 : 0xe31a1a
						}).rect(f, p, m, h).stroke(), s.x = f + 4 * c, s.y = p + 4 * c, s.scale.set(c);
					});
				};
				this.app.ticker.add(s), e.__tickerCallback = s, this.hitAreaFrames = e, t.addChild(e);
			} else if (!e && this.hitAreaFrames) {
				let e = this.hitAreaFrames.__tickerCallback;
				e && this.app.ticker.remove(e);
				try {
					t.removeChild(this.hitAreaFrames);
				} catch {}
				this.hitAreaFrames.destroy({ children: !0 }), this.hitAreaFrames = void 0;
			}
		}
	}
	fitModelToScreen(e) {
		let t = this.model;
		if (!t) return;
		t.scale.set(1), t.anchor.set(.5, .5);
		let n = t.internalModel.width || t.width, r = t.internalModel.height || t.height;
		if (!n || !r) {
			this.baseScale = 1, this.defaultZoom = 1, this.applyModelScale();
			return;
		}
		let { width: i, height: a } = this.getCanvasSize(), o = i / n, s = a / r, c = Math.min(o, s) * .85, l = i / 2, u = a / 2;
		if (e && (l += e.x ?? 0, u += e.y ?? 0), this.state.useCustomInitialPositioning) try {
			let e = this.model.internalModel.coreModel.getModel().canvasinfo, t = e.CanvasOriginX, i = e.CanvasOriginY, a = this.currentRenderOverride ?? al[this.currentCharacterCode]?.[this.currentVariant];
			if (a && typeof a.scale == "number" && (c *= a.scale), a?.origin !== !1 && typeof t == "number" && typeof i == "number") {
				let e = (n / 2 - t) / 2, a = (r / 2 - i) / 2;
				a < 0 && (a = 0), l -= e * c, u -= a * c;
			}
			if (a && typeof a.y == "number") {
				let e = a.y * c;
				u -= e;
			}
		} catch {}
		t.position.set(l, u), this.baseScale = c, this.defaultZoom = 1, this.applyModelScale();
	}
	cleanup() {
		typeof window < "u" && window.removeEventListener("resize", this.handleCanvasResize), this.removeWindowInteractionListeners(), this.resizeObserver?.disconnect(), this.resizeObserver = null, this.resizeFrame !== null && cancelAnimationFrame(this.resizeFrame), this.resizeFrame = null, this.gestureManager &&= (this.gestureManager.destroy(), null), this.stopAudio(), this.cleanupModel();
		try {
			this.app.destroy(!1, { children: !0 });
		} catch {}
	}
	getAvailableParameters() {
		try {
			let e = (this.model?.internalModel?.coreModel)?.getModel?.();
			if (!e?.parameters) return [];
			let t = [], n = e.parameters.count;
			for (let r = 0; r < n; r++) {
				let n = e.parameters.values[r] === void 0 || e.parameters.minimumValues[r] === void 0 || e.parameters.maximumValues[r] === void 0;
				t.push({
					index: r,
					name: e.parameters.ids[r] || `Unknown_${r}`,
					value: e.parameters.values[r] ?? 0,
					min: e.parameters.minimumValues[r] ?? 0,
					max: e.parameters.maximumValues[r] ?? 0,
					default: e.parameters.defaultValues[r] ?? 0,
					missing: n
				});
			}
			return t;
		} catch {
			return [];
		}
	}
	originalIdleGroup = null;
	stopAllMotions() {
		let e = this.model;
		if (!e?.internalModel?.motionManager) return;
		let t = e.internalModel.motionManager;
		typeof t.stopAllMotions == "function" && t.stopAllMotions();
	}
	pauseMotions() {
		let e = this.model;
		if (!e?.internalModel?.motionManager) return;
		let t = e.internalModel.motionManager;
		typeof t.stopAllMotions == "function" && t.stopAllMotions(), this.originalIdleGroup = t.groups.idle, t.groups.idle = null, this.state.showProgressBar = !1, this.state.motionProgress = 0, this.motionStartTime = 0, this.state.motionsPaused = !0;
	}
	resumeMotions() {
		let e = this.model;
		if (!e?.internalModel?.motionManager) return;
		let t = e.internalModel.motionManager;
		this.originalIdleGroup && (t.groups.idle = this.originalIdleGroup), this.state.motionsPaused = !1;
	}
	setParameterValue(e, t) {
		let n = this.model;
		if (n?.internalModel?.coreModel) try {
			let r = n.internalModel.coreModel, i = this.state.parameters.find((t) => t.name === e);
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
		let t = this.model?.internalModel;
		t && (e ? (this.pauseMotions(), this.frozenEffects = {
			breath: t.breath,
			physics: t.physics,
			pose: t.pose,
			eyeBlink: t.eyeBlink
		}, t.breath = void 0, t.physics = void 0, t.pose = void 0, t.eyeBlink = void 0, t.focusController?.focus(0, 0, !0)) : this.frozenEffects && (t.breath = this.frozenEffects.breath, t.physics = this.frozenEffects.physics, t.pose = this.frozenEffects.pose, t.eyeBlink = this.frozenEffects.eyeBlink, this.frozenEffects = void 0, this.resumeMotions()), this.state.isFrozen = e);
	}
	setMoveMode(e) {
		this.state.isMoveMode = e;
	}
	get isCurrentlyDragging() {
		return this.isDragging;
	}
	refreshParametersState() {
		if (!this.model) return;
		let e = this.getAvailableParameters();
		this.state.parameters = e.map((e) => ({
			...e,
			value: this.paramOverrides.get(e.index) ?? e.value,
			missing: e.missing ?? !1
		}));
	}
	refreshPartsState() {
		if (!this.model) return [];
		let e = this.model.internalModel.coreModel?.getModel?.();
		if (!e?.parts) return [];
		let t = [], n = e.parts.ids;
		for (let r = 0; r < n.length; r++) t.push({
			id: n[r],
			index: r,
			opacity: e.parts.opacities[r] ?? 1
		});
		return this.state.parts = t, t;
	}
	setPartOpacity(e, t) {
		if (!this.model) return;
		let n = this.model.internalModel.coreModel, r = this.state.parts.find((t) => t.id === e)?.index;
		r !== void 0 && (n.setPartOpacityByIndex?.(r, t), this.refreshPartsState());
	}
	resetPartOpacities() {
		if (!this.model) return;
		let e = this.model.internalModel.coreModel;
		for (let t of this.state.parts) e.setPartOpacityByIndex?.(t.index, 1);
		this.refreshPartsState();
	}
	highlightPart(e) {
		if (!this.model || this.highlightedPartId === e) return;
		let t = this.model.internalModel.coreModel;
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
	clearPartHighlight() {
		this.highlightPart(null);
	}
	setFollowParameters(e) {
		this.state.followParameterValues = e;
	}
	setFocusWeight(e) {
		this.state.focusWeight = e;
	}
	getVolume() {
		return this.state.muted ? 0 : this.state.volume;
	}
	setVolume(e) {
		this.state.volume = Math.max(0, Math.min(1, e)), this.applyVolume();
	}
	setMuted(e) {
		this.state.muted = e, this.applyVolume();
	}
	applyVolume() {
		this.currentAudio && (this.currentAudio.volume = this.getVolume());
	}
	setAlwaysFocus(e) {
		this.state.isAlwaysFocus = e, this.model && (e ? window.addEventListener("pointermove", this.handleGlobalPointerMove) : (window.removeEventListener("pointermove", this.handleGlobalPointerMove), this.model.internalModel.focusController.focus(0, 0)));
	}
	handleGlobalPointerMove = (e) => {
		this.model && this.processMove(e.clientX, e.clientY);
	};
	cleanupModel() {
		if (this.hitAreaFrames) {
			try {
				this.model?.removeChild(this.hitAreaFrames);
			} catch {}
			this.hitAreaFrames = void 0;
		}
		if (this.removeOverrideHook(), this.paramOverrides.clear(), this.state.overriddenParams = [], this.frozenEffects = void 0, this.state.isFrozen = !1, this.state.motionsPaused = !1, this.originalIdleGroup = null, this.model) {
			try {
				this.app.stage.removeChild(this.model);
			} catch {}
			try {
				this.model.destroy({ children: !0 });
			} catch {}
			this.model = void 0, this.modelUrl = null;
		}
		this.motionMap = {}, this.voiceMap = {}, this.fileToMotionId = {}, this.currentCharacterCode = "", this.currentRenderOverride = void 0, this.highlightedPartId = null;
	}
	handleGlobalTouchMove = (e) => {
		if (this.model && e.touches.length > 0) {
			let t = e.touches[0];
			this.processMove(t.clientX, t.clientY);
		}
	};
	handleGlobalPointerUp = () => {
		this.model && !this.state.isAlwaysFocus && this.model.internalModel?.focusController && this.model.internalModel.focusController.focus(0, 0);
	};
	handleGlobalTouchEnd = () => {
		this.removeTouchListeners(), this.model && !this.state.isAlwaysFocus && !this.state.isMoveMode && this.model.internalModel.focusController.focus(0, 0);
	};
	removeTouchListeners() {
		typeof window < "u" && (window.removeEventListener("touchmove", this.handleGlobalTouchMove), window.removeEventListener("touchend", this.handleGlobalTouchEnd));
	}
	processMove(e, t) {
		if (!this.model || this.isDragging) return;
		let n = this.canvas.getBoundingClientRect(), r = e - n.left, i = t - n.top, a = new ll(r, i), o = new ll();
		this.model.toModelPosition(a, o);
		let s = this.model.internalModel, c = s.originalWidth, l = s.originalHeight, u = o.x / c * 2 - 1, d = o.y / l * 2 - 1, f = this.state.focusWeight, p = u * f, m = -d * f, h = Math.sqrt(p * p + m * m);
		h > 1 && (p /= h, m /= h), s.focusController.focus(p, m);
	}
};
export { r as Live2DController, n as ModelLoadingState, t as ZOOM_MAX, e as ZOOM_MIN };
