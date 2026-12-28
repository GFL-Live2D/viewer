import { t as e } from "./adapter-D7RgPSWs.js";
// node_modules/pixi.js/lib/utils/path.mjs
function t(e) {
	if (typeof e != "string") throw TypeError(`Path must be a string. Received ${JSON.stringify(e)}`);
}
function n(e) {
	return e.split("?")[0].split("#")[0];
}
var r = /^[^/:]+:(?=\/\/)/;
function i(t, n) {
	if (!/^\/\/[^/]/.test(t)) return t;
	let i = r.exec(n ?? "") ?? r.exec(e.get().getBaseUrl());
	return i ? i[0] + t : t;
}
var a = {
	toPosix(e) {
		return e.replace(RegExp("\\".replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), "/");
	},
	isUrl(e) {
		return /^https?:/.test(this.toPosix(e));
	},
	isDataUrl(e) {
		return /^data:([a-z]+\/[a-z0-9-+.]+(;[a-z0-9-.!#$%*+.{}|~`]+=[a-z0-9-.!#$%*+.{}()_|~`]+)*)?(;base64)?,([a-z0-9!$&',()*+;=\-._~:@\/?%\s<>]*?)$/i.test(e);
	},
	isBlobUrl(e) {
		return e.startsWith("blob:");
	},
	hasProtocol(e) {
		return /^[^/:]+:/.test(this.toPosix(e));
	},
	getProtocol(e) {
		t(e), e = this.toPosix(e);
		let n = /^file:\/\/\//.exec(e);
		if (n) return n[0];
		let r = /^[^/:]+:\/{0,2}/.exec(e);
		return r ? r[0] : "";
	},
	toAbsolute(r, o, s) {
		if (t(r), this.isDataUrl(r) || this.isBlobUrl(r)) return r;
		let c = n(this.toPosix(o ?? e.get().getBaseUrl()));
		if ((r = i(this.toPosix(r), c)).startsWith("/")) {
			let e = n(this.toPosix(s ?? this.rootname(i(c))));
			return a.join(i(e, c), r.slice(1));
		}
		return this.isAbsolute(r) ? r : this.join(i(c), r);
	},
	normalize(e) {
		if (t(e), e.length === 0) return ".";
		if (this.isDataUrl(e) || this.isBlobUrl(e)) return e;
		e = this.toPosix(e);
		let n = "", r = e.startsWith("/");
		this.hasProtocol(e) && (n = this.rootname(e), e = e.slice(n.length));
		let i = e.endsWith("/");
		return (e = function(e, t) {
			let n = "", r = 0, i = -1, a = 0, o = -1;
			for (let t = 0; t <= e.length; ++t) {
				if (t < e.length) o = e.charCodeAt(t);
				else if (o === 47) break;
				else o = 47;
				if (o === 47) {
					if (i !== t - 1 && a !== 1) {
						if (i !== t - 1 && a === 2) {
							if (n.length < 2 || r !== 2 || n.charCodeAt(n.length - 1) !== 46 || n.charCodeAt(n.length - 2) !== 46) {
								if (n.length > 2) {
									let e = n.lastIndexOf("/");
									if (e !== n.length - 1) {
										e === -1 ? (n = "", r = 0) : (n = n.slice(0, e), r = n.length - 1 - n.lastIndexOf("/")), i = t, a = 0;
										continue;
									}
								} else if (n.length === 2 || n.length === 1) {
									n = "", r = 0, i = t, a = 0;
									continue;
								}
							}
						} else n.length > 0 ? n += `/${e.slice(i + 1, t)}` : n = e.slice(i + 1, t), r = t - i - 1;
					}
					i = t, a = 0;
				} else o === 46 && a !== -1 ? ++a : a = -1;
			}
			return n;
		}(e, !1)).length > 0 && i && (e += "/"), r ? `/${e}` : n + e;
	},
	isAbsolute(e) {
		return t(e), e = this.toPosix(e), this.hasProtocol(e) ? !0 : e.startsWith("/");
	},
	join(...e) {
		if (e.length === 0) return ".";
		let n;
		for (let r = 0; r < e.length; ++r) {
			let i = e[r];
			if (t(i), i.length > 0) {
				if (n === void 0) n = i;
				else {
					let t = e[r - 1] ?? "";
					this.joinExtensions.includes(this.extname(t).toLowerCase()) ? n += `/../${i}` : n += `/${i}`;
				}
			}
		}
		return n === void 0 ? "." : this.normalize(n);
	},
	dirname(e) {
		if (t(e), e.length === 0) return ".";
		e = this.toPosix(e);
		let n = e.charCodeAt(0), r = n === 47, i = -1, a = !0, o = this.getProtocol(e), s = e;
		e = e.slice(o.length);
		for (let t = e.length - 1; t >= 1; --t) if ((n = e.charCodeAt(t)) === 47) {
			if (!a) {
				i = t;
				break;
			}
		} else a = !1;
		return i === -1 ? r ? "/" : this.isUrl(s) ? o + e : o : r && i === 1 ? "//" : o + e.slice(0, i);
	},
	rootname(e) {
		t(e), e = this.toPosix(e);
		let n = "";
		if (n = e.startsWith("/") ? "/" : this.getProtocol(e), this.isUrl(e)) {
			let t = e.indexOf("/", n.length);
			(n = t === -1 ? e : e.slice(0, t)).endsWith("/") || (n += "/");
		}
		return n;
	},
	basename(e, r) {
		t(e), r && t(r), e = n(this.toPosix(e));
		let i = 0, a = -1, o = !0, s;
		if (r !== void 0 && r.length > 0 && r.length <= e.length) {
			if (r.length === e.length && r === e) return "";
			let t = r.length - 1, n = -1;
			for (s = e.length - 1; s >= 0; --s) {
				let c = e.charCodeAt(s);
				if (c === 47) {
					if (!o) {
						i = s + 1;
						break;
					}
				} else n === -1 && (o = !1, n = s + 1), t >= 0 && (c === r.charCodeAt(t) ? --t === -1 && (a = s) : (t = -1, a = n));
			}
			return i === a ? a = n : a === -1 && (a = e.length), e.slice(i, a);
		}
		for (s = e.length - 1; s >= 0; --s) if (e.charCodeAt(s) === 47) {
			if (!o) {
				i = s + 1;
				break;
			}
		} else a === -1 && (o = !1, a = s + 1);
		return a === -1 ? "" : e.slice(i, a);
	},
	extname(e) {
		t(e), e = n(this.toPosix(e));
		let r = -1, i = 0, a = -1, o = !0, s = 0;
		for (let t = e.length - 1; t >= 0; --t) {
			let n = e.charCodeAt(t);
			if (n === 47) {
				if (!o) {
					i = t + 1;
					break;
				}
			} else a === -1 && (o = !1, a = t + 1), n === 46 ? r === -1 ? r = t : s !== 1 && (s = 1) : r !== -1 && (s = -1);
		}
		return r === -1 || a === -1 || s === 0 || s === 1 && r === a - 1 && r === i + 1 ? "" : e.slice(r, a);
	},
	parse(e) {
		t(e);
		let r = {
			root: "",
			dir: "",
			base: "",
			ext: "",
			name: ""
		};
		if (e.length === 0) return r;
		e = n(this.toPosix(e));
		let i = e.charCodeAt(0), a = this.isAbsolute(e), o;
		r.root = this.rootname(e), o = a || this.hasProtocol(e) ? 1 : 0;
		let s = -1, c = 0, l = -1, u = !0, d = e.length - 1, f = 0;
		for (; d >= o; --d) if ((i = e.charCodeAt(d)) === 47) {
			if (!u) {
				c = d + 1;
				break;
			}
		} else l === -1 && (u = !1, l = d + 1), i === 46 ? s === -1 ? s = d : f !== 1 && (f = 1) : s !== -1 && (f = -1);
		return s === -1 || l === -1 || f === 0 || f === 1 && s === l - 1 && s === c + 1 ? l !== -1 && (r.base = r.name = c === 0 && a ? e.slice(1, l) : e.slice(c, l)) : (c === 0 && a ? (r.name = e.slice(1, s), r.base = e.slice(1, l)) : (r.name = e.slice(c, s), r.base = e.slice(c, l)), r.ext = e.slice(s, l)), r.dir = this.dirname(e), r;
	},
	sep: "/",
	delimiter: ":",
	joinExtensions: [".html"]
};
export { a as t };
