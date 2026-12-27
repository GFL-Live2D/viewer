import { B as e, N as i, f as l, g, h as t, j as a, p as o, t as s, u as c, z as n } from "./adapter-D7RgPSWs.js";
import { T as u, _, a as f, i as r, s as m, t as h, u as p, w, x as ee } from "./Ticker-phgpgLKk.js";
import { r as te, t as ne } from "./canvasUtils-BMUwmcYm.js";
import { n as v, t as y } from "./Cache-C81op_wE.js";
import { t as b } from "./path-G7HQmWq_.js";
import { T as re, d as ie, f as ae, g as oe, r as se, t as ce, u as le } from "./CanvasPool-D1jCDNDS.js";
import { t as ue } from "./Filter-Df4v6HWl.js";
// node_modules/pixi.js/lib/rendering/mask/utils/addMaskBounds.mjs
var de = new l();
function x(e, t, n) {
	let r = de;
	e.measurable = !0, ee(e, n, r), t.addBoundsMask(r), e.measurable = !1;
}
// node_modules/pixi.js/lib/rendering/mask/utils/addMaskLocalBounds.mjs
function S(e, t, n) {
	let r = w.get();
	e.measurable = !0;
	let i = u.get().identity(), a = C(e, n, i);
	_(e, r, a), e.measurable = !1, t.addBoundsMask(r), u.return(i), w.return(r);
}
function C(e, t, n) {
	return e ? e !== t && (C(e.parent, t, n), e.updateLocalTransform(), n.append(e.localTransform)) : c("Mask bounds, renderable is not inside the root container"), n;
}
// node_modules/pixi.js/lib/rendering/mask/alpha/AlphaMask.mjs
var d = class {
	constructor(e) {
		this.priority = 0, this.inverse = !1, this.channel = "red", this.pipe = "alphaMask", e?.mask && this.init(e.mask);
	}
	init(e) {
		this.mask = e, this.renderMaskToTexture = !(e instanceof f), this.mask.renderable = this.renderMaskToTexture, this.mask.includeInBuild = !this.renderMaskToTexture, this.mask.measurable = !1;
	}
	reset() {
		this.mask !== null && (this.mask.measurable = !0, this.mask = null);
	}
	addBounds(e, t) {
		this.inverse || x(this.mask, e, t);
	}
	addLocalBounds(e, t) {
		S(this.mask, e, t);
	}
	containsPoint(e, t) {
		return t(this.mask, e);
	}
	destroy() {
		this.reset();
	}
	static test(e) {
		return e instanceof f;
	}
};
d.extension = n.MaskEffect;
// node_modules/pixi.js/lib/rendering/mask/color/ColorMask.mjs
var T = class {
	constructor(e) {
		this.priority = 0, this.pipe = "colorMask", e?.mask && this.init(e.mask);
	}
	init(e) {
		this.mask = e;
	}
	destroy() {}
	static test(e) {
		return typeof e == "number";
	}
};
T.extension = n.MaskEffect;
// node_modules/pixi.js/lib/rendering/mask/stencil/StencilMask.mjs
var E = class {
	constructor(e) {
		this.priority = 0, this.pipe = "stencilMask", e?.mask && this.init(e.mask);
	}
	init(e) {
		this.mask = e, this.mask.includeInBuild = !1, this.mask.measurable = !1;
	}
	reset() {
		this.mask !== null && (this.mask.measurable = !0, this.mask.includeInBuild = !0, this.mask = null);
	}
	addBounds(e, t) {
		x(this.mask, e, t);
	}
	addLocalBounds(e, t) {
		S(this.mask, e, t);
	}
	containsPoint(e, t) {
		return t(this.mask, e);
	}
	destroy() {
		this.reset();
	}
	static test(e) {
		return e instanceof m;
	}
};
E.extension = n.MaskEffect;
// node_modules/pixi.js/lib/utils/browser/detectVideoAlphaMode.mjs
var et;
async function D() {
	return et ??= (async () => {
		let e = s.get().createCanvas(1, 1).getContext("webgl");
		if (!e) return "premultiply-alpha-on-upload";
		let t = await new Promise((e) => {
			let t = document.createElement("video");
			t.onloadeddata = () => e(t), t.onerror = () => e(null), t.autoplay = !1, t.crossOrigin = "anonymous", t.preload = "auto", t.src = "data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAHTEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHGTbuMU6uEElTDZ1OsggEXTbuMU6uEHFO7a1OsggG97AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmoCrXsYMPQkBNgIRMYXZmV0GETGF2ZkSJiEBEAAAAAAAAFlSua8yuAQAAAAAAAEPXgQFzxYgAAAAAAAAAAZyBACK1nIN1bmSIgQCGhVZfVlA5g4EBI+ODhAJiWgDglLCBArqBApqBAlPAgQFVsIRVuYEBElTDZ9Vzc9JjwItjxYgAAAAAAAAAAWfInEWjh0VOQ09ERVJEh49MYXZjIGxpYnZweC12cDlnyKJFo4hEVVJBVElPTkSHlDAwOjAwOjAwLjA0MDAwMDAwMAAAH0O2dcfngQCgwqGggQAAAIJJg0IAABAAFgA4JBwYSgAAICAAEb///4r+AAB1oZ2mm+6BAaWWgkmDQgAAEAAWADgkHBhKAAAgIABIQBxTu2uRu4+zgQC3iveBAfGCAXHwgQM=", t.load();
		});
		if (!t) return "premultiply-alpha-on-upload";
		let n = e.createTexture();
		e.bindTexture(e.TEXTURE_2D, n);
		let r = e.createFramebuffer();
		e.bindFramebuffer(e.FRAMEBUFFER, r), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, n, 0), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, t);
		let i = /* @__PURE__ */ new Uint8Array(4);
		return e.readPixels(0, 0, 1, 1, e.RGBA, e.UNSIGNED_BYTE, i), e.deleteFramebuffer(r), e.deleteTexture(n), e.getExtension("WEBGL_lose_context")?.loseContext(), i[0] <= i[3] ? "premultiplied-alpha" : "premultiply-alpha-on-upload";
	})();
}
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/sources/VideoSource.mjs
var O = class e extends g {
	constructor(t) {
		super(t), this.isReady = !1, this.uploadMethodId = "video", t = {
			...e.defaultOptions,
			...t
		}, this._autoUpdate = t.autoUpdate !== !1, this._isConnectedToTicker = !1, this._updateFPS = t.updateFPS || 0, this._msToNextUpdate = 0, this.autoPlay = t.autoPlay !== !1, this.alphaMode = t.alphaMode ?? "premultiply-alpha-on-upload", this._videoFrameRequestCallback = this._videoFrameRequestCallback.bind(this), this._videoFrameRequestCallbackHandle = null, this._load = null, this._resolve = null, this._reject = null, this._onCanPlay = this._onCanPlay.bind(this), this._onCanPlayThrough = this._onCanPlayThrough.bind(this), this._onError = this._onError.bind(this), this._onPlayStart = this._onPlayStart.bind(this), this._onPlayStop = this._onPlayStop.bind(this), this._onSeeked = this._onSeeked.bind(this), this._onLoadedMetadata = this._onLoadedMetadata.bind(this), t.autoLoad !== !1 && this.load();
	}
	updateFrame() {
		if (!this.destroyed) {
			if (this._updateFPS) {
				let e = h.shared.elapsedMS * this.resource.playbackRate;
				this._msToNextUpdate = Math.floor(this._msToNextUpdate - e);
			}
			(!this._updateFPS || this._msToNextUpdate <= 0) && (this._msToNextUpdate = this._updateFPS ? Math.floor(1e3 / this._updateFPS) : 0), this.isValid && this.update();
		}
	}
	_videoFrameRequestCallback() {
		this.updateFrame(), this._videoFrameRequestCallbackHandle = this.destroyed ? null : this.resource.requestVideoFrameCallback(this._videoFrameRequestCallback);
	}
	get isValid() {
		return !!this.resource.videoWidth && !!this.resource.videoHeight;
	}
	async load() {
		if (this._load) return this._load;
		let e = this.resource, t = this.options;
		return (e.readyState === e.HAVE_ENOUGH_DATA || e.readyState === e.HAVE_FUTURE_DATA) && e.width && e.height && (e.complete = !0), e.addEventListener("play", this._onPlayStart), e.addEventListener("pause", this._onPlayStop), e.addEventListener("seeked", this._onSeeked), this._isSourceReady() ? this._mediaReady() : (t.preload || e.addEventListener("canplay", this._onCanPlay), e.addEventListener("canplaythrough", this._onCanPlayThrough), e.addEventListener("error", this._onError, !0)), this.isValid || e.addEventListener("loadedmetadata", this._onLoadedMetadata), this.alphaMode = await D(), this._load = new Promise((n, r) => {
			this.isValid ? n(this) : (this._resolve = n, this._reject = r, t.preloadTimeoutMs !== void 0 && (this._preloadTimeout = setTimeout(() => {
				this._onError(new ErrorEvent(`Preload exceeded timeout of ${t.preloadTimeoutMs}ms`));
			})), e.load());
		}), this._load;
	}
	_onError(e) {
		this.resource.removeEventListener("error", this._onError, !0), this.emit("error", e), this._reject && (this._reject(e), this._reject = null, this._resolve = null);
	}
	_isSourcePlaying() {
		let e = this.resource;
		return !e.paused && !e.ended;
	}
	_isSourceReady() {
		return this.resource.readyState > 2;
	}
	_onPlayStart() {
		this._configureAutoUpdate();
	}
	_onPlayStop() {
		this._configureAutoUpdate();
	}
	_onSeeked() {
		this._autoUpdate && !this._isSourcePlaying() && (this._msToNextUpdate = 0, this.updateFrame(), this._msToNextUpdate = 0);
	}
	_onLoadedMetadata() {
		this.isValid && this._mediaReady();
	}
	_onCanPlay() {
		this.resource.removeEventListener("canplay", this._onCanPlay), this._mediaReady();
	}
	_onCanPlayThrough() {
		this.resource.removeEventListener("canplaythrough", this._onCanPlayThrough), this._preloadTimeout &&= (clearTimeout(this._preloadTimeout), void 0), this._mediaReady();
	}
	_mediaReady() {
		let e = this.resource;
		this.isValid && (this.isReady = !0, this.resize(e.videoWidth, e.videoHeight)), this._msToNextUpdate = 0, this.updateFrame(), this._msToNextUpdate = 0, this._resolve && this.isValid && (this._resolve(this), this._resolve = null, this._reject = null), this._isSourcePlaying() ? this._onPlayStart() : this.autoPlay && this.resource.play();
	}
	destroy() {
		this._configureAutoUpdate();
		let e = this.resource;
		e && (e.removeEventListener("play", this._onPlayStart), e.removeEventListener("pause", this._onPlayStop), e.removeEventListener("seeked", this._onSeeked), e.removeEventListener("canplay", this._onCanPlay), e.removeEventListener("canplaythrough", this._onCanPlayThrough), e.removeEventListener("loadedmetadata", this._onLoadedMetadata), e.removeEventListener("error", this._onError, !0), e.pause(), e.src = "", e.load()), super.destroy();
	}
	get autoUpdate() {
		return this._autoUpdate;
	}
	set autoUpdate(e) {
		e !== this._autoUpdate && (this._autoUpdate = e, this._configureAutoUpdate());
	}
	get updateFPS() {
		return this._updateFPS;
	}
	set updateFPS(e) {
		e !== this._updateFPS && (this._updateFPS = e, this._configureAutoUpdate());
	}
	_configureAutoUpdate() {
		this._autoUpdate && this._isSourcePlaying() ? !this._updateFPS && this.resource.requestVideoFrameCallback ? (this._isConnectedToTicker && (h.shared.remove(this.updateFrame, this), this._isConnectedToTicker = !1, this._msToNextUpdate = 0), this._videoFrameRequestCallbackHandle === null && (this._videoFrameRequestCallbackHandle = this.resource.requestVideoFrameCallback(this._videoFrameRequestCallback))) : (this._videoFrameRequestCallbackHandle !== null && (this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle), this._videoFrameRequestCallbackHandle = null), this._isConnectedToTicker || (h.shared.add(this.updateFrame, this), this._isConnectedToTicker = !0, this._msToNextUpdate = 0)) : (this._videoFrameRequestCallbackHandle !== null && (this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle), this._videoFrameRequestCallbackHandle = null), this._isConnectedToTicker && (h.shared.remove(this.updateFrame, this), this._isConnectedToTicker = !1, this._msToNextUpdate = 0));
	}
	static test(e) {
		return globalThis.HTMLVideoElement && e instanceof HTMLVideoElement;
	}
};
O.extension = n.TextureSource, O.defaultOptions = {
	...g.defaultOptions,
	autoLoad: !0,
	autoPlay: !0,
	autoUpdate: !0,
	updateFPS: 0,
	crossorigin: !0,
	loop: !1,
	muted: !0,
	playsinline: !0,
	preload: !1
}, O.MIME_TYPES = {
	ogv: "video/ogg",
	mov: "video/quicktime",
	m4v: "video/mp4"
};
var k = O, 
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/utils/textureFrom.mjs
A = [];
function tt(e = {}) {
	return j(e);
}
function j(e = {}) {
	let t = e && e.resource, n = t ? e.resource : e, r = t ? e : { resource: e };
	for (let e = 0; e < A.length; e++) {
		let t = A[e];
		if (t.test(n)) return new t(r);
	}
	throw Error(`Could not find a source type for resource: ${r.resource}`);
}
function M(e = {}, t = !1) {
	let n = e && e.resource, r = n ? e.resource : e, i = n ? e : { resource: e };
	if (!t && y.has(r)) return y.get(r);
	let a = new o({ source: j(i) });
	return a.on("destroy", () => {
		y.has(r) && y.remove(r);
	}), t || y.set(r, a), a;
}
function N(e, t = !1) {
	return typeof e == "string" ? y.get(e) : e instanceof g ? new o({ source: e }) : M(e, t);
}
// node_modules/pixi.js/lib/rendering/init.mjs
e.handleByList(n.TextureSource, A), o.from = N, g.from = j, e.add(d, T, E, k, te, r, t);
// node_modules/pixi.js/lib/assets/loader/parsers/LoaderParser.mjs
var P = /* @__PURE__ */ ((e) => (e[e.Low = 0] = "Low", e[e.Normal = 1] = "Normal", e[e.High = 2] = "High", e))(P || {});
// node_modules/pixi.js/lib/assets/utils/createStringVariations.mjs
function F(e, t, n, r, i) {
	let a = t[n];
	for (let o = 0; o < a.length; o++) {
		let s = a[o];
		n < t.length - 1 ? F(e.replace(r[n], s), t, n + 1, r, i) : i.push(e.replace(r[n], s));
	}
}
function I(e) {
	let t = e.match(/\{(.*?)\}/g), n = [];
	if (t) {
		let r = [];
		t.forEach((e) => {
			let t = e.substring(1, e.length - 1).split(",");
			r.push(t);
		}), F(e, r, 0, t, n);
	} else n.push(e);
	return n;
}
// node_modules/pixi.js/lib/assets/utils/isSingleItem.mjs
var L = (e) => !Array.isArray(e), 
// node_modules/pixi.js/lib/assets/resolver/Resolver.mjs
R = class {
	constructor() {
		this._defaultBundleIdentifierOptions = {
			connector: "-",
			createBundleAssetId: (e, t) => `${e}${this._bundleIdConnector}${t}`,
			extractAssetIdFromBundle: (e, t) => t.replace(`${e}${this._bundleIdConnector}`, "")
		}, this._bundleIdConnector = this._defaultBundleIdentifierOptions.connector, this._createBundleAssetId = this._defaultBundleIdentifierOptions.createBundleAssetId, this._extractAssetIdFromBundle = this._defaultBundleIdentifierOptions.extractAssetIdFromBundle, this._assetMap = {}, this._preferredOrder = [], this._parsers = [], this._resolverHash = {}, this._bundles = {};
	}
	setBundleIdentifier(e) {
		if (this._bundleIdConnector = e.connector ?? this._bundleIdConnector, this._createBundleAssetId = e.createBundleAssetId ?? this._createBundleAssetId, this._extractAssetIdFromBundle = e.extractAssetIdFromBundle ?? this._extractAssetIdFromBundle, this._extractAssetIdFromBundle("foo", this._createBundleAssetId("foo", "bar")) !== "bar") throw Error("[Resolver] GenerateBundleAssetId are not working correctly");
	}
	prefer(...e) {
		e.forEach((e) => {
			this._preferredOrder.push(e), e.priority ||= Object.keys(e.params);
		}), this._resolverHash = {};
	}
	set basePath(e) {
		this._basePath = e;
	}
	get basePath() {
		return this._basePath;
	}
	set rootPath(e) {
		this._rootPath = e;
	}
	get rootPath() {
		return this._rootPath;
	}
	get parsers() {
		return this._parsers;
	}
	reset() {
		this.setBundleIdentifier(this._defaultBundleIdentifierOptions), this._assetMap = {}, this._preferredOrder = [], this._resolverHash = {}, this._rootPath = null, this._basePath = null, this._manifest = null, this._bundles = {}, this._defaultSearchParams = null;
	}
	setDefaultSearchParams(e) {
		if (typeof e == "string") this._defaultSearchParams = e;
		else {
			let t = e;
			this._defaultSearchParams = Object.keys(t).map((e) => `${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`).join("&");
		}
	}
	getAlias(e) {
		let { alias: t, src: n } = e;
		return v(t || n, (e) => typeof e == "string" ? e : Array.isArray(e) ? e.map((e) => e?.src ?? e) : e?.src ? e.src : e, !0);
	}
	removeAlias(e, t) {
		this._assetMap[e] && (t && t !== this._resolverHash[e] || (delete this._resolverHash[e], delete this._assetMap[e]));
	}
	addManifest(e) {
		this._manifest && c("[Resolver] Manifest already exists, this will be overwritten"), this._manifest = e, e.bundles.forEach((e) => {
			this.addBundle(e.name, e.assets);
		});
	}
	addBundle(e, t) {
		let n = [], r = t;
		Array.isArray(t) || (r = Object.entries(t).map(([e, t]) => typeof t == "string" || Array.isArray(t) ? {
			alias: e,
			src: t
		} : {
			alias: e,
			...t
		})), r.forEach((t) => {
			let r = t.src, i = t.alias, a;
			if (typeof i == "string") {
				let t = this._createBundleAssetId(e, i);
				n.push(t), a = [i, t];
			} else {
				let t = i.map((t) => this._createBundleAssetId(e, t));
				n.push(...t), a = [...i, ...t];
			}
			this.add({
				...t,
				alias: a,
				src: r
			});
		}), this._bundles[e] = n;
	}
	add(e) {
		let t = [];
		Array.isArray(e) ? t.push(...e) : t.push(e);
		let n = (e) => {
			this.hasKey(e) && c(`[Resolver] already has key: ${e} overwriting`);
		};
		v(t).forEach((e) => {
			let { src: t } = e, { data: r, format: i, loadParser: a, parser: o } = e, s = v(t).map((e) => typeof e == "string" ? I(e) : Array.isArray(e) ? e : [e]), c = this.getAlias(e);
			Array.isArray(c) ? c.forEach(n) : n(c);
			let l = [], u = (e) => ({
				src: e,
				...this._parsers.find((t) => t.test(e))?.parse(e)
			});
			s.forEach((t) => {
				t.forEach((t) => {
					let n = {};
					if (typeof t == "object" ? (r = t.data ?? r, i = t.format ?? i, (t.loadParser || t.parser) && (a = t.loadParser ?? a, o = t.parser ?? o), n = {
						...u(t.src),
						...t
					}) : n = u(t), !c) throw Error(`[Resolver] alias is undefined for this asset: ${n.src}`);
					n = this._buildResolvedAsset(n, {
						aliases: c,
						data: r,
						format: i,
						loadParser: a,
						parser: o,
						progressSize: e.progressSize
					}), l.push(n);
				});
			}), c.forEach((e) => {
				this._assetMap[e] = l, delete this._resolverHash[e];
			});
		});
	}
	resolveBundle(e) {
		let t = L(e);
		e = v(e);
		let n = {};
		return e.forEach((e) => {
			let t = this._bundles[e];
			if (t) {
				let r = this.resolve(t), i = {};
				for (let t in r) {
					let n = r[t];
					i[this._extractAssetIdFromBundle(e, t)] = n;
				}
				n[e] = i;
			}
		}), t ? n[e[0]] : n;
	}
	resolveUrl(e) {
		let t = this.resolve(e);
		if (typeof e != "string") {
			let e = {};
			for (let n in t) e[n] = t[n].src;
			return e;
		}
		return t.src;
	}
	resolve(e) {
		let t = L(e);
		e = v(e);
		let n = {};
		return e.forEach((e) => {
			if (!this._resolverHash[e]) {
				if (this._assetMap[e]) {
					let t = this._assetMap[e], n = this._getPreferredOrder(t);
					n?.priority.forEach((e) => {
						n.params[e].forEach((n) => {
							let r = t.filter((t) => t[e] ? t[e] === n : !1);
							r.length && (t = r);
						});
					}), this._resolverHash[e] = t[0];
				} else this._resolverHash[e] = this._buildResolvedAsset({
					alias: [e],
					src: e
				}, {});
			}
			n[e] = this._resolverHash[e];
		}), t ? n[e[0]] : n;
	}
	hasKey(e) {
		return !!this._assetMap[e];
	}
	hasBundle(e) {
		return !!this._bundles[e];
	}
	_getPreferredOrder(e) {
		for (let t = 0; t < e.length; t++) {
			let n = e[t], r = this._preferredOrder.find((e) => e.params.format.includes(n.format));
			if (r) return r;
		}
		return this._preferredOrder[0];
	}
	_appendDefaultSearchParams(e) {
		return !this._defaultSearchParams || /^(data|blob):/i.test(e) ? e : `${e}${/\?/.test(e) ? "&" : "?"}${this._defaultSearchParams}`;
	}
	_buildResolvedAsset(e, t) {
		let { aliases: n, data: r, loadParser: i, parser: a, format: o, progressSize: s } = t;
		return (this._basePath || this._rootPath) && (e.src = b.toAbsolute(e.src, this._basePath, this._rootPath)), e.alias = n ?? e.alias ?? [e.src], e.src = this._appendDefaultSearchParams(e.src), e.data = {
			...r || {},
			...e.data
		}, e.loadParser = i ?? e.loadParser, e.parser = a ?? e.parser, e.format = o ?? e.format ?? z(e.src), s !== void 0 && (e.progressSize = s), e;
	}
};
R.RETINA_PREFIX = /@([0-9\.]+)x/;
function z(e) {
	return e.split(".").pop().split("?").shift().split("#").shift();
}
// node_modules/pixi.js/lib/assets/utils/copySearchParams.mjs
var B = (e, t) => {
	let n = t.split("?")[1];
	return n && (e += `?${n}`), e;
}, 
// node_modules/pixi.js/lib/spritesheet/Spritesheet.mjs
V = class e {
	constructor(e, t) {
		this.linkedSheets = [];
		let n = e;
		e?.source instanceof g && (n = {
			texture: e,
			data: t
		});
		let { texture: r, data: i, cachePrefix: a = "" } = n;
		this.cachePrefix = a, this._texture = r instanceof o ? r : null, this.textureSource = r.source, this.textures = {}, this.animations = {}, this.data = i;
		let s = parseFloat(i.meta.scale);
		s ? (this.resolution = s, r.source.resolution = this.resolution) : this.resolution = r.source._resolution, this._frames = this.data.frames, this._frameKeys = Object.keys(this._frames), this._batchIndex = 0, this._callback = null;
	}
	parse() {
		return new Promise((t) => {
			this._callback = t, this._batchIndex = 0, this._frameKeys.length <= e.BATCH_SIZE ? (this._processFrames(0), this._processAnimations(), this._parseComplete()) : this._nextBatch();
		});
	}
	parseSync() {
		return this._processFrames(0, !0), this._processAnimations(), this.textures;
	}
	_processFrames(t, n = !1) {
		let r = t, i = n ? 1e400 : e.BATCH_SIZE;
		for (; r - t < i && r < this._frameKeys.length;) {
			let e = this._frameKeys[r], t = this._frames[e], n = t.frame;
			if (n) {
				let r = null, i = null, s = t.trimmed !== !1 && t.sourceSize ? t.sourceSize : t.frame, c = new a(0, 0, Math.floor(s.w) / this.resolution, Math.floor(s.h) / this.resolution);
				r = t.rotated ? new a(Math.floor(n.x) / this.resolution, Math.floor(n.y) / this.resolution, Math.floor(n.h) / this.resolution, Math.floor(n.w) / this.resolution) : new a(Math.floor(n.x) / this.resolution, Math.floor(n.y) / this.resolution, Math.floor(n.w) / this.resolution, Math.floor(n.h) / this.resolution), t.trimmed !== !1 && t.spriteSourceSize && (i = new a(Math.floor(t.spriteSourceSize.x) / this.resolution, Math.floor(t.spriteSourceSize.y) / this.resolution, Math.floor(n.w) / this.resolution, Math.floor(n.h) / this.resolution)), this.textures[e] = new o({
					source: this.textureSource,
					frame: r,
					orig: c,
					trim: i,
					rotate: t.rotated ? 2 : 0,
					defaultAnchor: t.anchor,
					defaultBorders: t.borders,
					label: e.toString()
				});
			}
			r++;
		}
	}
	_processAnimations() {
		let e = this.data.animations || {};
		for (let t in e) {
			this.animations[t] = [];
			for (let n = 0; n < e[t].length; n++) {
				let r = e[t][n];
				this.animations[t].push(this.textures[r]);
			}
		}
	}
	_parseComplete() {
		let e = this._callback;
		this._callback = null, this._batchIndex = 0, e.call(this, this.textures);
	}
	_nextBatch() {
		this._processFrames(this._batchIndex * e.BATCH_SIZE), this._batchIndex++, setTimeout(() => {
			this._batchIndex * e.BATCH_SIZE < this._frameKeys.length ? this._nextBatch() : (this._processAnimations(), this._parseComplete());
		}, 0);
	}
	destroy(e = !1) {
		for (let e in this.textures) this.textures[e].destroy();
		this._frames = null, this._frameKeys = null, this.data = null, this.textures = null, e && (this._texture?.destroy(), this.textureSource.destroy()), this._texture = null, this.textureSource = null, this.linkedSheets = [];
	}
};
V.BATCH_SIZE = 1e3;
var H = V, 
// node_modules/pixi.js/lib/spritesheet/spritesheetAsset.mjs
nt = [
	"jpg",
	"png",
	"jpeg",
	"avif",
	"webp",
	"basis",
	"etc2",
	"bc7",
	"bc6h",
	"bc5",
	"bc4",
	"bc3",
	"bc2",
	"bc1",
	"eac",
	"astc"
];
function U(e, t, n) {
	let r = {};
	if (e.forEach((e) => {
		r[e] = t;
	}), Object.keys(t.textures).forEach((e) => {
		r[`${t.cachePrefix}${e}`] = t.textures[e];
	}), !n) {
		let n = b.dirname(e[0]);
		t.linkedSheets.forEach((e, i) => {
			let a = U([`${n}/${t.data.meta.related_multi_packs[i]}`], e, !0);
			Object.assign(r, a);
		});
	}
	return r;
}
var W = {
	extension: n.Asset,
	cache: {
		test: (e) => e instanceof H,
		getCacheableAssets: (e, t) => U(e, t, !1)
	},
	resolver: {
		extension: {
			type: n.ResolveParser,
			name: "resolveSpritesheet"
		},
		test: (e) => {
			let t = e.split("?")[0].split("."), n = t.pop(), r = t.pop();
			return n === "json" && nt.includes(r);
		},
		parse: (e) => {
			let t = e.split(".");
			return {
				resolution: parseFloat(R.RETINA_PREFIX.exec(e)?.[1] ?? "1"),
				format: t[t.length - 2],
				src: e
			};
		}
	},
	loader: {
		name: "spritesheetLoader",
		id: "spritesheet",
		extension: {
			type: n.LoadParser,
			priority: P.Normal,
			name: "spritesheetLoader"
		},
		async testParse(e, t) {
			return b.extname(t.src).toLowerCase() === ".json" && !!e.frames;
		},
		async parse(e, t, n) {
			let { texture: r, imageFilename: i, textureOptions: a, cachePrefix: s } = t?.data ?? {}, c = b.dirname(t.src), l;
			if (c && c.lastIndexOf("/") !== c.length - 1 && (c += "/"), r instanceof o) l = r;
			else {
				let r = B(c + (i ?? e.meta.image), t.src);
				l = (await n.load([{
					src: r,
					data: a
				}]))[r];
			}
			let u = new H({
				texture: l.source,
				data: e,
				cachePrefix: s
			});
			await u.parse();
			let _ = e?.meta?.related_multi_packs;
			if (Array.isArray(_)) {
				let e = [];
				for (let r of _) {
					if (typeof r != "string") continue;
					let i = c + r;
					t.data?.ignoreMultiPack || (i = B(i, t.src), e.push(n.load({
						src: i,
						data: {
							textureOptions: a,
							ignoreMultiPack: !0
						}
					})));
				}
				let r = await Promise.all(e);
				u.linkedSheets = r, r.forEach((e) => {
					e.linkedSheets = [u].concat(u.linkedSheets.filter((t) => t !== e));
				});
			}
			return u;
		},
		async unload(e, t, n) {
			await n.unload(e.textureSource._sourceOrigin), e.destroy(!1);
		}
	}
};
// node_modules/pixi.js/lib/spritesheet/init.mjs
e.add(W);
// node_modules/pixi.js/lib/scene/container/bounds/getRenderableBounds.mjs
var G = new i();
function K(e, t) {
	t.clear();
	let n = t.matrix;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r.globalDisplayStatus < 7) continue;
		let i = r.renderGroup ?? r.parentRenderGroup;
		t.matrix = i?.isCachedAsTexture ? G.copyFrom(i.textureOffsetInverseTransform).append(r.worldTransform) : i?._parentCacheAsTextureRenderGroup ? G.copyFrom(i._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(r.groupTransform) : r.worldTransform, t.addBounds(r.bounds);
	}
	return t.matrix = n, t;
}
// node_modules/pixi.js/lib/scene/text/utils/getPo2TextureFromSource.mjs
var rt = new l();
function q(e, t, n, r, i = !1, a) {
	let o = rt;
	o.minX = 0, o.minY = 0, o.maxX = e.width / r, o.maxY = e.height / r;
	let s = p.getOptimalTexture({
		width: o.width,
		height: o.height,
		resolution: r,
		autoGenerateMipmaps: i,
		scaleMode: a
	});
	return s.source.uploadMethodId = "image", s.source.resource = e, s.source.alphaMode = "premultiply-alpha-on-upload", s.frame.width = t / r, s.frame.height = n / r, s.source.emit("update", s.source), s.updateUvs(), s;
}
// node_modules/pixi.js/lib/filters/CanvasFilterSystem.mjs
function J(e) {
	return typeof e.getCanvasFilterString == "function";
}
var it = class {
	constructor() {
		this.skip = !1, this.useClip = !1, this.filters = null, this.container = null, this.bounds = new l(), this.cssFilterString = "";
	}
}, Y = class {
	constructor(e) {
		this._filterStack = [], this._filterStackIndex = 0, this._savedStates = [], this._alphaMultiplier = 1, this._warnedFilterTypes = /* @__PURE__ */ new Set(), this.renderer = e;
	}
	push(e) {
		let t = this._pushFilterFrame(), n = e.filterEffect.filters;
		if (t.skip = !1, t.useClip = !1, t.filters = n, t.container = e.container, t.cssFilterString = "", n.every((e) => !e.enabled)) {
			t.skip = !0;
			return;
		}
		let r = [];
		for (let e of n) {
			if (!e.enabled) continue;
			if (!J(e)) {
				this._warnUnsupportedFilter(e);
				continue;
			}
			let t = e.getCanvasFilterString();
			t === null ? this._warnUnsupportedFilter(e) : t && r.push(t);
		}
		if (r.length === 0) {
			t.skip = !0;
			return;
		}
		t.cssFilterString = r.join(" "), this._calculateFilterArea(e, t.bounds), t.useClip = !!e.filterEffect.filterArea;
		let i = this.renderer.canvasContext.activeContext, a = i.filter || "none";
		if (this._savedStates.push({
			filter: a,
			alphaMultiplier: this._alphaMultiplier
		}), t.useClip && Number.isFinite(t.bounds.width) && Number.isFinite(t.bounds.height) && t.bounds.width > 0 && t.bounds.height > 0) {
			let e = this.renderer.canvasContext.activeResolution || 1;
			i.save(), i.setTransform(1, 0, 0, 1, 0, 0), i.beginPath(), i.rect(t.bounds.x * e, t.bounds.y * e, t.bounds.width * e, t.bounds.height * e), i.clip();
		} else t.useClip = !1;
		t.cssFilterString && (i.filter = a === "none" ? t.cssFilterString : `${a} ${t.cssFilterString}`);
	}
	pop() {
		let e = this._popFilterFrame();
		if (e.skip) return;
		let t = this._savedStates.pop();
		if (!t) return;
		let n = this.renderer.canvasContext.activeContext;
		e.useClip ? n.restore() : n.filter = t.filter, this._alphaMultiplier = t.alphaMultiplier;
	}
	generateFilteredTexture({ texture: e, filters: t }) {
		if (!t?.length || t.every((e) => !e.enabled)) return e;
		let n = [];
		for (let e of t) {
			if (!e.enabled) continue;
			if (!J(e)) {
				this._warnUnsupportedFilter(e);
				continue;
			}
			let t = e.getCanvasFilterString();
			t === null ? this._warnUnsupportedFilter(e) : t && n.push(t);
		}
		if (n.length === 0) return e;
		let r = ne.getCanvasSource(e);
		if (!r) return e;
		let i = e.frame, a = e.source._resolution ?? e.source.resolution ?? 1, o = i.width, s = i.height, { canvas: c, context: l } = ce.getOptimalCanvasAndContext(o, s, a);
		l.setTransform(1, 0, 0, 1, 0, 0), l.clearRect(0, 0, c.width, c.height), n.length && (l.filter = n.join(" "));
		let u = i.x * a, _ = i.y * a, f = o * a, g = s * a;
		return l.drawImage(r, u, _, f, g, 0, 0, f, g), l.filter = "none", l.globalAlpha = 1, q(c, o, s, a);
	}
	_calculateFilterArea(e, t) {
		if (e.renderables ? K(e.renderables, t) : e.filterEffect.filterArea ? (t.clear(), t.addRect(e.filterEffect.filterArea), t.applyMatrix(e.container.worldTransform)) : e.container.getFastGlobalBounds(!0, t), e.container) {
			let n = (e.container.renderGroup || e.container.parentRenderGroup)?.cacheToLocalTransform;
			n && t.applyMatrix(n);
		}
	}
	_warnUnsupportedFilter(e) {
		let t = e?.constructor?.name || "Filter";
		this._warnedFilterTypes.has(t) || (this._warnedFilterTypes.add(t), console.warn(`CanvasRenderer: filter "${t}" is not supported in Canvas2D and will be skipped.`));
	}
	get alphaMultiplier() {
		return this._alphaMultiplier;
	}
	_pushFilterFrame() {
		let e = this._filterStack[this._filterStackIndex];
		return e ||= this._filterStack[this._filterStackIndex] = new it(), this._filterStackIndex++, e;
	}
	_popFilterFrame() {
		return this._filterStackIndex <= 0 ? this._filterStack[0] : (this._filterStackIndex--, this._filterStack[this._filterStackIndex]);
	}
	destroy() {
		this._filterStack = null, this._savedStates = null, this._warnedFilterTypes = null, this._alphaMultiplier = 1;
	}
};
Y.extension = {
	type: [n.CanvasSystem],
	name: "filter"
};
// node_modules/pixi.js/lib/filters/defaults/defaultFilter.vert.mjs
var X = "in vec2 aPosition;\nout vec2 vTextureCoord;\n\nuniform vec4 uInputSize;\nuniform vec4 uOutputFrame;\nuniform vec4 uOutputTexture;\n\nvec4 filterVertexPosition( void )\n{\n    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;\n    \n    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;\n    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;\n\n    return vec4(position, 0.0, 1.0);\n}\n\nvec2 filterTextureCoord( void )\n{\n    return aPosition * (uOutputFrame.zw * uInputSize.zw);\n}\n\nvoid main(void)\n{\n    gl_Position = filterVertexPosition();\n    vTextureCoord = filterTextureCoord();\n}\n", 
// node_modules/pixi.js/lib/filters/defaults/passthrough/passthrough.frag.mjs
Z = "in vec2 vTextureCoord;\nout vec4 finalColor;\nuniform sampler2D uTexture;\nvoid main() {\n    finalColor = texture(uTexture, vTextureCoord);\n}\n", 
// node_modules/pixi.js/lib/filters/defaults/passthrough/passthrough.wgsl.mjs
Q = "struct GlobalFilterUniforms {\n  uInputSize: vec4<f32>,\n  uInputPixel: vec4<f32>,\n  uInputClamp: vec4<f32>,\n  uOutputFrame: vec4<f32>,\n  uGlobalFrame: vec4<f32>,\n  uOutputTexture: vec4<f32>,\n};\n\n@group(0) @binding(0) var <uniform> gfu: GlobalFilterUniforms;\n@group(0) @binding(1) var uTexture: texture_2d<f32>;\n@group(0) @binding(2) var uSampler: sampler;\n\nstruct VSOutput {\n  @builtin(position) position: vec4<f32>,\n  @location(0) uv: vec2<f32>\n};\n\nfn filterVertexPosition(aPosition: vec2<f32>) -> vec4<f32>\n{\n    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;\n\n    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;\n    position.y = position.y * (2.0 * gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;\n\n    return vec4(position, 0.0, 1.0);\n}\n\nfn filterTextureCoord(aPosition: vec2<f32>) -> vec2<f32>\n{\n    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);\n}\n\n@vertex\nfn mainVertex(\n  @location(0) aPosition: vec2<f32>,\n) -> VSOutput {\n  return VSOutput(\n   filterVertexPosition(aPosition),\n   filterTextureCoord(aPosition)\n  );\n}\n\n@fragment\nfn mainFragment(\n  @location(0) uv: vec2<f32>,\n) -> @location(0) vec4<f32> {\n    return textureSample(uTexture, uSampler, uv);\n}\n", 
// node_modules/pixi.js/lib/filters/defaults/passthrough/PassthroughFilter.mjs
at = class extends ue {
	constructor() {
		let e = oe.from({
			vertex: {
				source: Q,
				entryPoint: "mainVertex"
			},
			fragment: {
				source: Q,
				entryPoint: "mainFragment"
			},
			name: "passthrough-filter"
		}), t = re.from({
			vertex: X,
			fragment: Z,
			name: "passthrough-filter"
		});
		super({
			gpuProgram: e,
			glProgram: t
		});
	}
}, 
// node_modules/pixi.js/lib/filters/FilterPipe.mjs
ot = class {
	constructor(e) {
		this._renderer = e;
	}
	push(e, t, n) {
		this._renderer.renderPipes.batch.break(n), n.add({
			renderPipeId: "filter",
			canBundle: !1,
			action: "pushFilter",
			container: t,
			filterEffect: e
		});
	}
	pop(e, t, n) {
		this._renderer.renderPipes.batch.break(n), n.add({
			renderPipeId: "filter",
			action: "popFilter",
			canBundle: !1
		});
	}
	execute(e) {
		e.action === "pushFilter" ? this._renderer.filter.push(e) : e.action === "popFilter" && this._renderer.filter.pop();
	}
	destroy() {
		this._renderer = null;
	}
};
ot.extension = {
	type: [
		n.WebGLPipes,
		n.WebGPUPipes,
		n.CanvasPipes
	],
	name: "filter"
};
// node_modules/pixi.js/lib/filters/FilterSystem.mjs
var st = new se({
	attributes: { aPosition: {
		buffer: new Float32Array([
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1
		]),
		format: "float32x2",
		stride: 8,
		offset: 0
	} },
	indexBuffer: new Uint32Array([
		0,
		1,
		2,
		0,
		2,
		3
	])
}), ct = class {
	constructor() {
		this.skip = !1, this.inputTexture = null, this.backTexture = null, this.filters = null, this.bounds = new l(), this.container = null, this.blendRequired = !1, this.outputRenderSurface = null, this.firstEnabledIndex = -1, this.lastEnabledIndex = -1;
	}
}, $ = class {
	constructor(e) {
		this._filterStackIndex = 0, this._filterStack = [], this._filterGlobalUniforms = new ae({
			uInputSize: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			},
			uInputPixel: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			},
			uInputClamp: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			},
			uOutputFrame: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			},
			uGlobalFrame: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			},
			uOutputTexture: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			}
		}), this._globalFilterBindGroup = new ie({}), this.renderer = e;
	}
	init() {
		p.on("evict", this._unbindPassTextures, this);
	}
	get activeBackTexture() {
		return this._activeFilterData?.backTexture;
	}
	push(e) {
		let t = this.renderer, n = e.filterEffect.filters, r = this._pushFilterData();
		r.skip = !1, r.filters = n, r.container = e.container, r.outputRenderSurface = t.renderTarget.renderSurface;
		let i = t.renderTarget.renderTarget.colorTexture.source, a = i.resolution, o = i.antialias;
		if (n.every((e) => !e.enabled)) {
			r.skip = !0;
			return;
		}
		let s = r.bounds;
		if (this._calculateFilterArea(e, s), this._calculateFilterBounds(r, t.renderTarget.rootViewPort, o, a, 1), r.skip) return;
		let c = this._getPreviousFilterData();
		this._setupFilterTextures(r, s, t, c);
	}
	generateFilteredTexture({ texture: e, filters: t }) {
		if (t.every((e) => !e.enabled)) return e;
		let n = this._pushFilterData();
		this._activeFilterData = n, n.skip = !1, n.filters = t;
		let r = e.source, i = r.resolution, a = r.antialias, s = n.bounds;
		if (s.clear(), s.addRect(e.frame), this._calculateFilterBounds(n, s.rectangle, a, i, 0), n.skip) return this._popFilterData(), e;
		n.outputRenderSurface = p.getOptimalTexture({
			width: s.width,
			height: s.height,
			resolution: n.resolution,
			antialias: n.antialias
		}), n.backTexture = o.EMPTY, n.inputTexture = e, this.renderer.renderTarget.finishRenderPass(), this._applyFiltersToTexture(n, !0), this._unbindPassTextures();
		let c = n.outputRenderSurface;
		return c.source.alphaMode = "premultiplied-alpha", this._popFilterData(), c;
	}
	pop() {
		let e = this.renderer, t = this._popFilterData();
		t.skip || (e.globalUniforms.pop(), e.renderTarget.finishRenderPass(), this._activeFilterData = t, this._applyFiltersToTexture(t, !1), t.blendRequired && p.returnTexture(t.backTexture), p.returnTexture(t.inputTexture));
	}
	getBackTexture(e, t, n) {
		let { _resolution: r, format: i } = e.colorTexture.source, a = p.getOptimalTexture({
			width: t.width,
			height: t.height,
			resolution: r,
			format: i
		});
		return this._copyBackTexture(e, a, t, n);
	}
	_copyBackTexture(e, t, n, r) {
		let i = t.source._resolution, a = n.minX, o = n.minY;
		r && (a -= r.minX, o -= r.minY), a = Math.floor(a * i + 1e-6), o = Math.floor(o * i + 1e-6);
		let s = Math.min(Math.ceil(n.width * i), t.source.pixelWidth), c = Math.min(Math.ceil(n.height * i), t.source.pixelHeight);
		return this.renderer.renderTarget.copyToTexture(e, t, {
			x: a,
			y: o
		}, {
			width: s,
			height: c
		}, {
			x: 0,
			y: 0
		}), t;
	}
	applyFilter(e, t, n, r) {
		let i = this.renderer, a = this._activeFilterData, o = a.outputRenderSurface === n, s = this._findClosestFilterData(), c = s ? s.inputTexture.source._resolution : i.renderTarget.rootRenderTarget.colorTexture.source._resolution, l = 0, u = 0;
		o && s && (l = s.bounds.minX, u = s.bounds.minY), this._updateFilterUniforms(t, n, a, l, u, c, o, r);
		let _ = e.enabled ? e : this._getPassthroughFilter();
		this._setupBindGroupsAndRender(_, t, i);
	}
	calculateSpriteMatrix(e, t) {
		let n = this._activeFilterData, r = e.set(n.inputTexture._source.width, 0, 0, n.inputTexture._source.height, n.bounds.minX, n.bounds.minY), a = t.worldTransform.copyTo(i.shared), o = t.renderGroup || t.parentRenderGroup;
		return o && o.cacheToLocalTransform && a.prepend(o.cacheToLocalTransform), a.invert(), r.prepend(a), r.scale(1 / t.texture.orig.width, 1 / t.texture.orig.height), r.translate(t.anchor.x, t.anchor.y), r;
	}
	destroy() {
		this._passthroughFilter?.destroy(!0), this._passthroughFilter = null, p.off("evict", this._unbindPassTextures, this), this._globalFilterBindGroup.destroy();
	}
	_unbindPassTextures() {
		let e = this._globalFilterBindGroup;
		e.setResourceUnwatched(o.EMPTY.source, 1), e.setResourceUnwatched(o.EMPTY.source.style, 2), e.setResourceUnwatched(o.EMPTY.source, 3);
	}
	_getPassthroughFilter() {
		return this._passthroughFilter ??= new at(), this._passthroughFilter;
	}
	_setupBindGroupsAndRender(e, t, n) {
		if (n.renderPipes.uniformBatch) {
			let e = n.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);
			this._globalFilterBindGroup.setResourceUnwatched(e, 0);
		} else this._globalFilterBindGroup.setResourceUnwatched(this._filterGlobalUniforms, 0);
		this._globalFilterBindGroup.setResourceUnwatched(t.source, 1), this._globalFilterBindGroup.setResourceUnwatched(t.source.style, 2), e.groups[0] = this._globalFilterBindGroup, n.encoder.draw({
			geometry: st,
			shader: e,
			state: e._state,
			topology: "triangle-list"
		}), n.type === le.WEBGL && n.renderTarget.finishRenderPass();
	}
	_setupFilterTextures(e, t, n, r) {
		if (e.backTexture = o.EMPTY, e.inputTexture = p.getOptimalTexture({
			width: t.width,
			height: t.height,
			resolution: e.resolution,
			antialias: e.antialias
		}), e.blendRequired) {
			n.renderTarget.finishRenderPass();
			let i = n.renderTarget.getRenderTarget(e.outputRenderSurface), a = i.colorTexture.source, o = p.getAlignedTexture(e.inputTexture, a._resolution, a.format);
			e.backTexture = this._copyBackTexture(i, o, t, r?.bounds);
		}
		n.renderTarget.bind({
			target: e.inputTexture,
			clear: !0
		}), n.globalUniforms.push({ offset: t });
	}
	_updateFilterUniforms(e, t, n, r, i, a, s, c) {
		let l = this._filterGlobalUniforms.uniforms, u = l.uOutputFrame, _ = l.uInputSize, f = l.uInputPixel, g = l.uInputClamp, m = l.uGlobalFrame, h = l.uOutputTexture;
		s ? (u[0] = n.bounds.minX - r, u[1] = n.bounds.minY - i) : (u[0] = 0, u[1] = 0), u[2] = e.frame.width, u[3] = e.frame.height, _[0] = e.source.width, _[1] = e.source.height, _[2] = 1 / _[0], _[3] = 1 / _[1], f[0] = e.source.pixelWidth, f[1] = e.source.pixelHeight, f[2] = 1 / f[0], f[3] = 1 / f[1], g[0] = .5 * f[2], g[1] = .5 * f[3], g[2] = e.frame.width * _[2] - .5 * f[2], g[3] = e.frame.height * _[3] - .5 * f[3];
		let p = this.renderer.renderTarget.rootRenderTarget.colorTexture;
		m[0] = r * a, m[1] = i * a, m[2] = p.source.width * a, m[3] = p.source.height * a, t instanceof o && (t.source.resource = null);
		let w = this.renderer.renderTarget.getRenderTarget(t);
		this.renderer.renderTarget.bind({
			target: t,
			clear: !!c
		}), t instanceof o ? (h[0] = t.frame.width, h[1] = t.frame.height) : (h[0] = w.width, h[1] = w.height), h[2] = w.isRoot ? -1 : 1, this._filterGlobalUniforms.update();
	}
	_findClosestFilterData() {
		for (let e = this._filterStackIndex - 1; e >= 0; e--) {
			let t = this._filterStack[e];
			if (!t.skip) return t;
		}
		return null;
	}
	_calculateFilterArea(e, t) {
		if (e.renderables ? K(e.renderables, t) : e.filterEffect.filterArea ? (t.clear(), t.addRect(e.filterEffect.filterArea), t.applyMatrix(e.container.worldTransform)) : e.container.getFastGlobalBounds(!0, t), e.container) {
			let n = (e.container.renderGroup || e.container.parentRenderGroup).cacheToLocalTransform;
			n && t.applyMatrix(n);
		}
	}
	_applyFiltersToTexture(e, t) {
		let n = e.inputTexture, r = e.bounds, i = e.filters, a = e.firstEnabledIndex, o = e.lastEnabledIndex;
		if (this._globalFilterBindGroup.setResourceUnwatched(n.source.style, 2), this._globalFilterBindGroup.setResourceUnwatched(e.backTexture.source, 3), a === o) i[a].apply(this, n, e.outputRenderSurface, t);
		else {
			let n = e.inputTexture, s = p.getOptimalTexture({
				width: r.width,
				height: r.height,
				resolution: n.source._resolution
			}), c = s;
			for (let e = a; e < o; e++) {
				let t = i[e];
				if (!t.enabled) continue;
				t.apply(this, n, c, !0);
				let r = n;
				n = c, c = r;
			}
			i[o].apply(this, n, e.outputRenderSurface, t), p.returnTexture(s);
		}
	}
	_calculateFilterBounds(e, t, n, r, i) {
		let a = this.renderer, o = e.bounds, s = e.filters, l = 1e400, u = 0, _ = !0, f = !1, g = !1, m = !0, h = -1, p = -1;
		for (let e = 0; e < s.length; e++) {
			let t = s[e];
			if (t.enabled) {
				if (h === -1 && (h = e), p = e, l = Math.min(l, t.resolution === "inherit" ? r : t.resolution), u += t.padding, t.antialias === "off" ? _ = !1 : t.antialias === "inherit" && (_ &&= n), t.clipToViewport || (m = !1), !(t.compatibleRenderers & a.type)) {
					g = !1;
					break;
				}
				if (t.blendRequired && !(a.backBuffer?.useBackBuffer ?? !0)) {
					c("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."), g = !1;
					break;
				}
				g = !0, f ||= t.blendRequired;
			}
		}
		g ? (m && o.fitBounds(0, t.width / r, 0, t.height / r), o.scale(l).ceil().scale(1 / l).pad((u | 0) * i), o.isPositive ? (e.antialias = _, e.resolution = l, e.blendRequired = f, e.firstEnabledIndex = h, e.lastEnabledIndex = p) : e.skip = !0) : e.skip = !0;
	}
	_popFilterData() {
		return this._filterStackIndex--, this._filterStack[this._filterStackIndex];
	}
	_getPreviousFilterData() {
		for (let e = this._filterStackIndex - 2; e >= 0; e--) {
			let t = this._filterStack[e];
			if (!t.skip) return t;
		}
		return null;
	}
	_pushFilterData() {
		let e = this._filterStack[this._filterStackIndex];
		return e ||= this._filterStack[this._filterStackIndex] = new ct(), this._filterStackIndex++, e;
	}
};
$.extension = {
	type: [n.WebGLSystem, n.WebGPUSystem],
	name: "filter"
};
export { D as C, S as D, d as E, x as O, k as S, T, I as _, Z as a, M as b, J as c, W as d, H as f, L as g, z as h, Q as i, q as l, R as m, ot as n, X as o, B as p, at as r, Y as s, $ as t, K as u, P as v, E as w, N as x, tt as y };
