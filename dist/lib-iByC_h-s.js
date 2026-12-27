import { B as e, R as t, t as n, z as r } from "./adapter-D7RgPSWs.js";
import "./lib-BlBIbca6.js";
import { t as i } from "./Ticker-phgpgLKk.js";
import { v as a } from "./FilterSystem-BzNN-9CG.js";
import { t as o } from "./Cache-C81op_wE.js";
import { t as s } from "./path-G7HQmWq_.js";
// node_modules/@pixi/sound/lib/instance.mjs
var c;
function l() {
	return c;
}
// node_modules/@pixi/sound/lib/filters/Filter.mjs
var u = class {
	constructor(e, t) {
		this.init(e, t);
	}
	init(e, t) {
		this.destination = e, this.source = t || e;
	}
	connect(e) {
		this.source?.connect(e);
	}
	disconnect() {
		this.source?.disconnect();
	}
	destroy() {
		this.disconnect(), this.destination = null, this.source = null;
	}
}, 
// node_modules/@pixi/sound/lib/webaudio/WebAudioUtils.mjs
d = class {
	static setParamValue(e, t) {
		if (e.setValueAtTime) {
			let n = l().context;
			e.setValueAtTime(t, n.audioContext.currentTime);
		} else e.value = t;
		return t;
	}
}, 
// node_modules/@pixi/sound/lib/filters/EqualizerFilter.mjs
f = class e extends u {
	constructor(t = 0, n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, u = 0, f = 0) {
		let p = [], m = [
			{
				f: e.F32,
				type: "lowshelf",
				gain: t
			},
			{
				f: e.F64,
				type: "peaking",
				gain: n
			},
			{
				f: e.F125,
				type: "peaking",
				gain: r
			},
			{
				f: e.F250,
				type: "peaking",
				gain: i
			},
			{
				f: e.F500,
				type: "peaking",
				gain: a
			},
			{
				f: e.F1K,
				type: "peaking",
				gain: o
			},
			{
				f: e.F2K,
				type: "peaking",
				gain: s
			},
			{
				f: e.F4K,
				type: "peaking",
				gain: c
			},
			{
				f: e.F8K,
				type: "peaking",
				gain: u
			},
			{
				f: e.F16K,
				type: "highshelf",
				gain: f
			}
		];
		l().useLegacy || (p = m.map((e) => {
			let t = l().context.audioContext.createBiquadFilter();
			return t.type = e.type, d.setParamValue(t.Q, 1), t.frequency.value = e.f, d.setParamValue(t.gain, e.gain), t;
		})), super(p[0], p[p.length - 1]), this.bands = p, this.bandsMap = {};
		for (let e = 0; e < this.bands.length; e++) {
			let t = this.bands[e];
			e > 0 && this.bands[e - 1].connect(t), this.bandsMap[t.frequency.value] = t;
		}
	}
	setGain(e, t = 0) {
		if (!this.bandsMap[e]) throw Error(`No band found for frequency ${e}`);
		d.setParamValue(this.bandsMap[e].gain, t);
	}
	getGain(e) {
		if (!this.bandsMap[e]) throw Error(`No band found for frequency ${e}`);
		return this.bandsMap[e].gain.value;
	}
	set f32(t) {
		this.setGain(e.F32, t);
	}
	get f32() {
		return this.getGain(e.F32);
	}
	set f64(t) {
		this.setGain(e.F64, t);
	}
	get f64() {
		return this.getGain(e.F64);
	}
	set f125(t) {
		this.setGain(e.F125, t);
	}
	get f125() {
		return this.getGain(e.F125);
	}
	set f250(t) {
		this.setGain(e.F250, t);
	}
	get f250() {
		return this.getGain(e.F250);
	}
	set f500(t) {
		this.setGain(e.F500, t);
	}
	get f500() {
		return this.getGain(e.F500);
	}
	set f1k(t) {
		this.setGain(e.F1K, t);
	}
	get f1k() {
		return this.getGain(e.F1K);
	}
	set f2k(t) {
		this.setGain(e.F2K, t);
	}
	get f2k() {
		return this.getGain(e.F2K);
	}
	set f4k(t) {
		this.setGain(e.F4K, t);
	}
	get f4k() {
		return this.getGain(e.F4K);
	}
	set f8k(t) {
		this.setGain(e.F8K, t);
	}
	get f8k() {
		return this.getGain(e.F8K);
	}
	set f16k(t) {
		this.setGain(e.F16K, t);
	}
	get f16k() {
		return this.getGain(e.F16K);
	}
	reset() {
		this.bands.forEach((e) => {
			d.setParamValue(e.gain, 0);
		});
	}
	destroy() {
		this.bands.forEach((e) => {
			e.disconnect();
		}), this.bands = null, this.bandsMap = null;
	}
};
f.F32 = 32, f.F64 = 64, f.F125 = 125, f.F250 = 250, f.F500 = 500, f.F1K = 1e3, f.F2K = 2e3, f.F4K = 4e3, f.F8K = 8e3, f.F16K = 16e3;
// node_modules/@pixi/sound/lib/htmlaudio/HTMLAudioContext.mjs
var p = class extends t {
	constructor() {
		super(...arguments), this.speed = 1, this.muted = !1, this.volume = 1, this._paused = !1;
	}
	refresh() {
		this.emit("refresh");
	}
	refreshPaused() {
		this.emit("refreshPaused");
	}
	set paused(e) {
		this._paused = e, this.refreshPaused();
	}
	get paused() {
		return this._paused;
	}
	get filters() {
		return console.warn("HTML Audio does not support filters"), null;
	}
	set filters(e) {
		console.warn("HTML Audio does not support filters");
	}
	get audioContext() {
		return console.warn("HTML Audio does not support audioContext"), null;
	}
	toggleMute() {
		return this.muted = !this.muted, this.refresh(), this.muted;
	}
	togglePause() {
		return this.paused = !this.paused, this.paused;
	}
	destroy() {
		this.removeAllListeners();
	}
}, 
// node_modules/@pixi/sound/lib/htmlaudio/HTMLAudioInstance.mjs
m = 0, h = class e extends t {
	constructor(e) {
		super(), this.id = m++, this._pausedReal = !1, this.init(e);
	}
	set(e, t) {
		if (this[e] === void 0) throw Error(`Property with name ${e} does not exist.`);
		switch (e) {
			case "speed":
				this.speed = t;
				break;
			case "volume":
				this.volume = t;
				break;
			case "paused":
				this.paused = t;
				break;
			case "loop":
				this.loop = t;
				break;
			case "muted": this.muted = t;
		}
		return this;
	}
	get progress() {
		let { currentTime: e } = this._source;
		return e / this._duration;
	}
	get paused() {
		return this._paused;
	}
	set paused(e) {
		this._paused = e, this.refreshPaused();
	}
	init(e) {
		this._duration = e.source.duration;
		let t = this._source = e.source.cloneNode(!1);
		t.src = e.parent.url, e.context.on("refresh", this.refresh, this), e.context.on("refreshPaused", this.refreshPaused, this), this._media = e;
	}
	_internalStop() {
		this._source && (this._source.onended = null, this._source.pause());
	}
	stop() {
		this._internalStop(), this._source && this.emit("stop");
	}
	get speed() {
		return this._speed;
	}
	set speed(e) {
		this._speed = e, this.refresh();
	}
	get volume() {
		return this._volume;
	}
	set volume(e) {
		this._volume = e, this.refresh();
	}
	get loop() {
		return this._loop;
	}
	set loop(e) {
		this._loop = e, this.refresh();
	}
	get muted() {
		return this._muted;
	}
	set muted(e) {
		this._muted = e, this.refresh();
	}
	get filters() {
		return console.warn("HTML Audio does not support filters"), null;
	}
	set filters(e) {
		console.warn("HTML Audio does not support filters");
	}
	refresh() {
		let e = this._media.context, t = this._media.parent;
		this._source.loop = this._loop || t.loop;
		let n = e.volume * +!e.muted, r = t.volume * +!t.muted, i = t.channel, a = i ? i.volume * +!i.muted : 1, o = this._volume * +!this._muted;
		this._source.volume = o * r * a * n, this._source.playbackRate = this._speed * e.speed * t.speed;
	}
	refreshPaused() {
		let e = this._media.context, t = this._media.parent, n = !!(this._paused || t.paused || t.channel?.paused || e.paused);
		if (n !== this._pausedReal) {
			if (this._pausedReal = n, n) this._internalStop(), this.emit("paused");
			else {
				this.emit("resumed");
				let e = this._end;
				this._loop && (e = null), this.play({
					start: this._source.currentTime,
					end: e,
					volume: this._volume,
					speed: this._speed,
					loop: this._loop,
					muted: this._muted
				}), this._end = e ?? this._end;
			}
			this.emit("pause", n);
		}
	}
	play(t) {
		let { start: n, end: r, speed: a, loop: o, volume: s, muted: c } = t;
		r && console.assert(r > n, "End time is before start time"), this._speed = a, this._volume = s, this._loop = !!o, this._muted = c, this.refresh(), this.loop && r !== null && (console.warn("Looping not support when specifying an \"end\" time"), this.loop = !1), this._start = n, this._end = r || this._duration, this._start = Math.max(0, this._start - e.PADDING), this._end = Math.min(this._end + e.PADDING, this._duration), this._source.currentTime !== n && (this._source.currentTime = n), this._source.onloadeddata = () => {
			this._source && (this._source.currentTime = n, this._source.onloadeddata = null, i.shared.add(this._onUpdate, this), this.emit("progress", n / this._duration, this._duration));
		}, this._source.onended = this._onComplete.bind(this), this._source.play()?.catch((e) => {
			if (e.name !== "AbortError") throw e;
		});
		let l = this._media.parent;
		(this._media.context.paused || l.paused || l.channel?.paused) && (this._pausedReal = !0, this._internalStop()), this.emit("start");
	}
	_onUpdate() {
		this.emit("progress", this.progress, this._duration), this._source && this._source.currentTime >= this._end && !this._source.loop && this._onComplete();
	}
	_onComplete() {
		i.shared.remove(this._onUpdate, this), this._internalStop(), this.emit("progress", 1, this._duration), this.emit("end", this);
	}
	destroy() {
		i.shared.remove(this._onUpdate, this), this.removeAllListeners();
		let e = this._source;
		e && (e.onended = null, e.onloadeddata = null, this._internalStop()), this._source = null, this._speed = 1, this._volume = 1, this._loop = !1, this._end = null, this._start = 0, this._duration = 0, this._pausedReal = !1, this._paused = !1, this._muted = !1, this._media &&= (this._media.context?.off("refresh", this.refresh, this), this._media.context?.off("refreshPaused", this.refreshPaused, this), null);
	}
	toString() {
		return `[HTMLAudioInstance id=${this.id}]`;
	}
};
h.PADDING = .1;
var g = h, 
// node_modules/@pixi/sound/lib/htmlaudio/HTMLAudioMedia.mjs
_ = class extends t {
	init(e) {
		this.parent = e, this._source = e.options.source || new Audio(), e.url && (this._source.src = e.url);
	}
	create() {
		return new g(this);
	}
	get isPlayable() {
		return !!this._source && this._source.readyState === 4;
	}
	get duration() {
		return this._source.duration;
	}
	get context() {
		return this.parent.context;
	}
	get filters() {
		return null;
	}
	set filters(e) {
		console.warn("HTML Audio does not support filters");
	}
	destroy() {
		this.removeAllListeners(), this.parent = null, this._source &&= (this._source.src = "", this._source.load(), null);
	}
	get source() {
		return this._source;
	}
	load(e) {
		let t = this._source, n = this.parent;
		if (t.readyState === 4) {
			n.isLoaded = !0;
			let t = n.autoPlayStart();
			e && setTimeout(() => {
				e(null, n, t);
			}, 0);
			return;
		}
		if (!n.url) {
			e(/* @__PURE__ */ Error("sound.url or sound.source must be set"));
			return;
		}
		t.src = n.url;
		let r = () => {
			o(), n.isLoaded = !0;
			let t = n.autoPlayStart();
			e && e(null, n, t);
		}, i = () => {
			o(), e && e(/* @__PURE__ */ Error("Sound loading has been aborted"));
		}, a = () => {
			o();
			let n = `Failed to load audio element (code: ${t.error.code})`;
			e ? e(Error(n)) : console.error(n);
		}, o = () => {
			t.removeEventListener("canplaythrough", r), t.removeEventListener("load", r), t.removeEventListener("abort", i), t.removeEventListener("error", a);
		};
		t.addEventListener("canplaythrough", r, !1), t.addEventListener("load", r, !1), t.addEventListener("abort", i, !1), t.addEventListener("error", a, !1), t.load();
	}
}, 
// node_modules/@pixi/sound/lib/SoundSprite.mjs
v = class {
	constructor(e, t) {
		this.parent = e, Object.assign(this, t), this.duration = this.end - this.start, console.assert(this.duration > 0, "End time must be after start time");
	}
	play(e) {
		return this.parent.play({
			complete: e,
			speed: this.speed || 1,
			end: this.end,
			start: this.start,
			loop: this.loop
		});
	}
	destroy() {
		this.parent = null;
	}
}, 
// node_modules/@pixi/sound/lib/utils/supported.mjs
y = [
	"ogg",
	"oga",
	"opus",
	"m4a",
	"mp3",
	"mpeg",
	"wav",
	"aiff",
	"wma",
	"mid",
	"caf"
], b = ["audio/mpeg", "audio/ogg"], x = {};
(function(e) {
	let t = {
		m4a: "audio/mp4",
		oga: "audio/ogg",
		opus: "audio/ogg; codecs=\"opus\"",
		caf: "audio/x-caf; codecs=\"opus\""
	}, n = document.createElement("audio"), r = {}, i = /^no$/;
	y.forEach((e) => {
		let a = n.canPlayType(`audio/${e}`).replace(i, ""), o = t[e] ? n.canPlayType(t[e]).replace(i, "") : "";
		r[e] = !!a || !!o;
	}), Object.assign(x, r);
})();
// node_modules/@pixi/sound/lib/utils/withoutUndefined.mjs
function S(e) {
	let t = {};
	for (let n of Object.keys(e || {})) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
// node_modules/@pixi/sound/lib/webaudio/WebAudioInstance.mjs
var C = 0, w = class extends t {
	constructor(e) {
		super(), this._loopRegionStart = null, this.id = C++, this._media = null, this._paused = !1, this._pausedReal = !1, this._muted = !1, this._elapsed = 0, this.init(e);
	}
	set(e, t) {
		if (this[e] === void 0) throw Error(`Property with name ${e} does not exist.`);
		switch (e) {
			case "speed":
				this.speed = t;
				break;
			case "volume":
				this.volume = t;
				break;
			case "muted":
				this.muted = t;
				break;
			case "loop":
				this.loop = t;
				break;
			case "paused": this.paused = t;
		}
		return this;
	}
	stop() {
		(this._source || this._pausedReal) && (this._internalStop(), this.emit("stop"));
	}
	get speed() {
		return this._speed;
	}
	set speed(e) {
		this._speed = e, this.refresh(), this._update(!0);
	}
	get volume() {
		return this._volume;
	}
	set volume(e) {
		this._volume = e, this.refresh();
	}
	get muted() {
		return this._muted;
	}
	set muted(e) {
		this._muted = e, this.refresh();
	}
	get loop() {
		return this._loop;
	}
	set loop(e) {
		this._loop = e, this.refresh();
	}
	get filters() {
		return this._filters;
	}
	set filters(e) {
		this._filters && (this._filters?.filter((e) => e).forEach((e) => e.disconnect()), this._filters = null, this._source && (this._source.disconnect(), this._source.connect(this._gain))), this._filters = e?.length ? e.slice(0) : null, this.refresh();
	}
	refresh() {
		if (!this._source) return;
		let e = this._media.context, t = this._media.parent;
		this._source.loop = this._loop || t.loop;
		let n = e.volume * +!e.muted, r = t.volume * +!t.muted, i = t.channel, a = i ? i.volume * +!i.muted : 1, o = this._volume * +!this._muted;
		d.setParamValue(this._gain.gain, o * r * a * n), d.setParamValue(this._source.playbackRate, this._speed * t.speed * e.speed), this.applyFilters();
	}
	applyFilters() {
		if (this._filters?.length) {
			this._source.disconnect();
			let e = this._source;
			this._filters.forEach((t) => {
				e.connect(t.destination), e = t;
			}), e.connect(this._gain);
		}
	}
	refreshPaused() {
		let e = this._media.context, t = this._media.parent, n = !!(this._paused || t.paused || t.channel?.paused || e.paused);
		if (n !== this._pausedReal) {
			if (this._pausedReal = n, n) this._internalStop(), this.emit("paused");
			else {
				this.emit("resumed");
				let e = !this._loop && !!this._end && this._elapsed >= this._end;
				this.play({
					start: e ? this._end : this._elapsed % this._duration,
					end: this._end,
					speed: this._speed,
					loop: this._loop,
					volume: this._volume,
					muted: this._muted,
					filters: this._filters
				});
			}
			this.emit("pause", n);
		}
	}
	play(e) {
		let { end: t, speed: n, loop: r, volume: i, muted: a, filters: o } = e, { start: s } = e;
		if (this._source && (this._loopRegionStart = null), r && this._loopRegionStart !== null) {
			let e = (t ?? this._duration) - this._loopRegionStart;
			e > 0 && (s = this._loopRegionStart + function(e, t) {
				return (e % t + t) % t;
			}(this._elapsed - this._loopRegionStart, e));
		}
		t && console.assert(t >= s, "End time is before start time"), this._paused = !1, this._internalStop(), this._gain?.disconnect();
		let { source: c, gain: l } = this._media.nodes.cloneBufferSource();
		this._source = c, this._gain = l, this._speed = n, this._volume = i, this._loop = !!r, this._muted = a, this._filters = o, this.refresh();
		let u = this._source.buffer.duration;
		this._duration = u, this._end = t, this._lastUpdate = this._now(), this._elapsed = s, this._source.onended = this._onComplete.bind(this), this._loopRegionStart === null && (this._loopRegionStart = s ?? 0), this._loop ? (this._source.loopEnd = t, this._source.loopStart = this._loopRegionStart, this._source.start(0, s)) : t ? (this._source.start(0, s, t - s), t === s && this._source.stop(0)) : this._source.start(0, s), this.enableTicker(!0);
		let d = this._media.parent;
		(d.paused || d.channel?.paused) && (this._progress = s / u, this._pausedReal = !0, this._internalStop()), this.emit("start"), this._update(!0);
	}
	enableTicker(e) {
		i.shared.remove(this._updateListener, this), e && i.shared.add(this._updateListener, this);
	}
	get progress() {
		return this._progress;
	}
	get paused() {
		return this._paused;
	}
	set paused(e) {
		this._paused = e, this.refreshPaused();
	}
	destroy() {
		this.removeAllListeners(), this._internalStop(), this._gain &&= (this._gain.disconnect(), null), this._media &&= (this._media.context?.events.off("refresh", this.refresh, this), this._media.context?.events.off("refreshPaused", this.refreshPaused, this), null), this._filters?.forEach((e) => e.disconnect()), this._filters = null, this._end = null, this._speed = 1, this._volume = 1, this._loop = !1, this._elapsed = 0, this._duration = 0, this._paused = !1, this._muted = !1, this._pausedReal = !1, this._loopRegionStart = null;
	}
	toString() {
		return `[WebAudioInstance id=${this.id}]`;
	}
	_now() {
		return this._media.context.audioContext.currentTime;
	}
	_updateListener() {
		this._update();
	}
	_update(e = !1) {
		if (this._source) {
			let t = this._now(), n = t - this._lastUpdate;
			if (n > 0 || e) {
				let e = this._source.playbackRate.value;
				this._elapsed += n * e, this._lastUpdate = t;
				let r = this._duration, i;
				if (this._source.loopStart) {
					let e = this._source.loopEnd - this._source.loopStart;
					i = (this._source.loopStart + this._elapsed % e) / r;
				} else i = this._elapsed % r / r;
				this._progress = i, this.emit("progress", this._progress, r);
			}
		}
	}
	init(e) {
		this._media = e, e.context.events.on("refresh", this.refresh, this), e.context.events.on("refreshPaused", this.refreshPaused, this);
	}
	_internalStop() {
		if (this._source) {
			this.enableTicker(!1), this._source.onended = null;
			try {
				this._source.stop(0);
			} catch (e) {
				if (e.name !== "InvalidStateError") throw e;
			}
			this._source.disconnect();
			try {
				this._source.buffer = null;
			} catch (e) {
				console.warn("Failed to set AudioBufferSourceNode.buffer to null:", e);
			}
			this._source = null;
		}
	}
	_onComplete() {
		if (this._source) {
			this.enableTicker(!1), this._source.onended = null, this._source.disconnect();
			try {
				this._source.buffer = null;
			} catch (e) {
				console.warn("Failed to set AudioBufferSourceNode.buffer to null:", e);
			}
		}
		this._source = null, this._progress = 1, this.emit("progress", 1, this._duration), this.emit("end", this);
	}
}, 
// node_modules/@pixi/sound/lib/Filterable.mjs
T = class {
	constructor(e, t) {
		this._output = t, this._input = e;
	}
	get destination() {
		return this._input;
	}
	get filters() {
		return this._filters;
	}
	set filters(e) {
		if (this._filters && (this._filters.forEach((e) => {
			e && e.disconnect();
		}), this._filters = null, this._input.disconnect(), this._input.connect(this._output)), e && e.length) {
			this._filters = e.slice(0), this._input.disconnect();
			let t = null;
			e.forEach((e) => {
				t === null ? this._input.connect(e.destination) : t.connect(e.destination), t = e;
			}), t.connect(this._output);
		}
	}
	destroy() {
		this.filters = null, this._input = null, this._output = null;
	}
}, 
// node_modules/@pixi/sound/lib/webaudio/WebAudioNodes.mjs
E = class e extends T {
	constructor(e, t = e.destination) {
		let n = e.audioContext, r = n.createBufferSource(), i = n.createGain(), a = n.createAnalyser();
		r.connect(a), a.connect(i), i.connect(t), super(a, i), this.context = e, this.bufferSource = r, this.gain = i, this.analyser = a;
	}
	get script() {
		return this._script || (this._script = this.context.audioContext.createScriptProcessor(e.BUFFER_SIZE), this._script.connect(this.context.destination)), this._script;
	}
	destroy() {
		super.destroy(), this.bufferSource.disconnect(), this._script && this._script.disconnect(), this.gain.disconnect(), this.analyser.disconnect(), this.bufferSource = null, this._script = null, this.gain = null, this.analyser = null, this.context = null;
	}
	cloneBufferSource() {
		let e = this.bufferSource, t = this.context.audioContext.createBufferSource();
		t.buffer = e.buffer, d.setParamValue(t.playbackRate, e.playbackRate.value), t.loop = e.loop;
		let n = this.context.audioContext.createGain();
		return t.connect(n), n.connect(this.destination), {
			source: t,
			gain: n
		};
	}
	get bufferSize() {
		return this.script.bufferSize;
	}
};
E.BUFFER_SIZE = 0;
var D = E, 
// node_modules/@pixi/sound/lib/webaudio/WebAudioMedia.mjs
O = "Sound was destroyed before it finished loading", k = class {
	init(e) {
		this.parent = e, this._nodes = new D(this.context, e.channel?.destination), this._source = this._nodes.bufferSource, this.source = e.options.source;
	}
	destroy() {
		this.parent = null, this._nodes.destroy(), this._nodes = null;
		try {
			this._source.buffer = null;
		} catch (e) {
			console.warn("Failed to set AudioBufferSourceNode.buffer to null:", e);
		}
		this._source = null, this.source = null;
	}
	create() {
		return new w(this);
	}
	get context() {
		return this.parent.context;
	}
	get isPlayable() {
		return !!this._source && !!this._source.buffer;
	}
	get filters() {
		return this._nodes.filters;
	}
	set filters(e) {
		this._nodes.filters = e;
	}
	get duration() {
		return this._source.buffer?.duration ?? NaN;
	}
	get buffer() {
		return this._source.buffer;
	}
	set buffer(e) {
		this._source.buffer = e;
	}
	get nodes() {
		return this._nodes;
	}
	load(e) {
		this.source ? this._decode(this.source, e) : this.parent.url ? this._loadUrl(e) : e ? e(/* @__PURE__ */ Error("sound.url or sound.source must be set")) : console.error("sound.url or sound.source must be set");
	}
	async _loadUrl(e) {
		try {
			let t = await this._fetch(this.parent.url);
			if (!this.parent) throw Error(O);
			this._decode(t, e);
		} catch (t) {
			e ? e(t) : console.error(t);
		}
	}
	async _fetch(e) {
		let t;
		try {
			if ((t = await n.get().fetch(e)).ok) return await t.arrayBuffer();
		} catch (t) {
			throw Object.assign(/* @__PURE__ */ Error(`Failed to load sound from ${e}: ${t.message}`), { cause: t });
		}
		throw Error(`Failed to load sound from ${e}: HTTP ${t.status}`);
	}
	_decode(e, t) {
		let n = (e, n) => {
			if (this.parent || (e = /* @__PURE__ */ Error(O)), e) t ? t(e) : console.error(e);
			else {
				this.parent.isLoaded = !0, this.buffer = n;
				let e = this.parent.autoPlayStart();
				t && t(null, this.parent, e);
			}
		};
		if (e instanceof AudioBuffer) n(null, e);
		else {
			let t = this.parent.context, r = this.parent.url;
			t.decode(e, (e, t) => {
				n(e ? function(e, t) {
					let n = "";
					if (t) {
						let e = t;
						t.startsWith("data:") && (e = `${t.slice(0, t.indexOf(",") + 1)}…`), n = ` from ${e}`;
					}
					return Object.assign(/* @__PURE__ */ Error(`Failed to decode sound${n}: ${e.message}`), { cause: e });
				}(e, r) : null, t);
			});
		}
	}
}, 
// node_modules/@pixi/sound/lib/webaudio/WebAudioStreamInstance.mjs
A = 0, j = .0625, M = 16, N = [
	"mousedown",
	"touchend",
	"keydown"
], P = class extends t {
	constructor(e) {
		super(), this._onStateChange = (e) => {
			this._media.context?.audioContext === e.target && this.refreshPaused();
		}, this._onGesture = () => {
			this._stopWaiting(), this._play();
		}, this._onEnded = () => {
			this._internalStop(), this.emit("progress", 1, this._media.duration), this.emit("end", this);
		}, this.id = A++, this._media = null, this._paused = !1, this._pausedReal = !1, this._volume = 1, this._muted = !1, this._speed = 1, this._loop = !1, this.init(e);
	}
	init(e) {
		this._media = e, e.context.events.on("refresh", this.refresh, this), e.context.events.on("refreshPaused", this.refreshPaused, this), e.gain.context.addEventListener("statechange", this._onStateChange);
	}
	set(e, t) {
		if (this[e] === void 0) throw Error(`Property with name ${e} does not exist.`);
		switch (e) {
			case "speed":
				this.speed = t;
				break;
			case "volume":
				this.volume = t;
				break;
			case "muted":
				this.muted = t;
				break;
			case "loop":
				this.loop = t;
				break;
			case "paused": this.paused = t;
		}
		return this;
	}
	stop() {
		this._media && (this._internalStop(), this.emit("stop"));
	}
	get speed() {
		return this._speed;
	}
	set speed(e) {
		this._speed = e, this.refresh();
	}
	get volume() {
		return this._volume;
	}
	set volume(e) {
		this._volume = e, this.refresh();
	}
	get muted() {
		return this._muted;
	}
	set muted(e) {
		this._muted = e, this.refresh();
	}
	get loop() {
		return this._loop;
	}
	set loop(e) {
		this._loop = e, this.refresh();
	}
	get progress() {
		let e = this._media?.source;
		return e && e.currentTime / e.duration || 0;
	}
	get paused() {
		return this._paused;
	}
	set paused(e) {
		this._paused = e, this.refreshPaused();
	}
	refresh() {
		if (!this._media) return;
		let e = this._media.context, t = this._media.parent, n = this._media.source;
		n.loop = this._loop || t.loop;
		let r = e.volume * +!e.muted, i = t.volume * +!t.muted, a = t.channel, o = a ? a.volume * +!a.muted : 1, s = this._volume * +!this._muted;
		d.setParamValue(this._media.gain.gain, s * i * o * r), n.playbackRate = Math.min(Math.max(this._speed * t.speed * e.speed, j), M);
	}
	refreshPaused() {
		let e = this._media;
		if (!e) return;
		let t = e.parent, n = !!(this._paused || t.paused || t.channel?.paused || e.context.paused);
		n !== this._pausedReal && (this._pausedReal = n, n ? (this._internalPause(), this.emit("paused")) : (this._play(), this.emit("resumed")), this.emit("pause", n));
	}
	play(e) {
		let t = this._media, n = t.parent, r = t.source;
		(e.end || e.filters?.length) && console.warn("A streaming sound plays to the end of the file: end and play filters are ignored"), this._paused = !1, this._speed = e.speed, this._loop = !!e.loop, this._volume = e.volume, this._muted = e.muted, this.refresh(), r.currentTime = e.start ?? 0, r.addEventListener("ended", this._onEnded), this._pausedReal = !!(n.paused || n.channel?.paused || t.context.paused), this._pausedReal || this._play(), this.emit("start");
	}
	_play() {
		i.shared.remove(this._onUpdate, this), i.shared.add(this._onUpdate, this), this._media.source.play().catch((e) => {
			e.name === "NotAllowedError" ? this._media && !this._pausedReal && this._waitForGesture() : e.name !== "AbortError" && console.error(e);
		});
	}
	_waitForGesture() {
		N.forEach((e) => document.addEventListener(e, this._onGesture, !0));
	}
	_stopWaiting() {
		N.forEach((e) => document.removeEventListener(e, this._onGesture, !0));
	}
	_internalPause() {
		i.shared.remove(this._onUpdate, this), this._stopWaiting(), this._media.source.pause();
	}
	_internalStop() {
		this._internalPause(), this._media.source.removeEventListener("ended", this._onEnded);
	}
	_onUpdate() {
		this.emit("progress", this.progress, this._media.duration);
	}
	destroy() {
		this._media && (this._internalStop(), this._media.gain.context.removeEventListener("statechange", this._onStateChange), this._media.context?.events.off("refresh", this.refresh, this), this._media.context?.events.off("refreshPaused", this.refreshPaused, this)), this.removeAllListeners(), this._media = null, this._paused = !1, this._pausedReal = !1, this._volume = 1, this._muted = !1, this._speed = 1, this._loop = !1;
	}
	toString() {
		return `[WebAudioStreamInstance id=${this.id}]`;
	}
}, 
// node_modules/@pixi/sound/lib/webaudio/WebAudioStreamMedia.mjs
F = class {
	init(e) {
		this.parent = e, this._html = new _(), this._html.init(e);
		let t = this._html.source, n = this.context.audioContext;
		e.options.source || (t.crossOrigin = "anonymous"), t.preservesPitch = !1, this._nodes = new D(this.context, e.channel?.destination), this._gain = n.createGain(), this._node = n.createMediaElementSource(t), this._node.connect(this._gain), this._gain.connect(this._nodes.destination);
	}
	destroy() {
		this._node.disconnect(), this._gain.disconnect(), this._nodes.destroy(), this._html.destroy(), this.parent = null, this._html = null, this._nodes = null, this._node = null, this._gain = null;
	}
	create() {
		return new P(this);
	}
	get context() {
		return this.parent.context;
	}
	get isPlayable() {
		return !!this._html;
	}
	get filters() {
		return this._nodes.filters;
	}
	set filters(e) {
		this._nodes.filters = e;
	}
	get duration() {
		return this._html.duration;
	}
	get source() {
		return this._html.source;
	}
	get gain() {
		return this._gain;
	}
	get nodes() {
		return this._nodes;
	}
	load(e) {
		this._html.load(e);
	}
}, 
// node_modules/@pixi/sound/lib/Sound.mjs
I = class e {
	static from(t) {
		let n = {}, r;
		if (typeof t == "string" ? n.url = t : t instanceof ArrayBuffer || t instanceof AudioBuffer || t instanceof HTMLAudioElement ? n.source = t : Array.isArray(t) ? n.url = t : n = t, n = {
			autoPlay: !1,
			singleInstance: !1,
			streaming: !1,
			url: null,
			source: null,
			preload: !1,
			volume: 1,
			speed: 1,
			complete: null,
			loaded: null,
			loop: !1,
			...S(n)
		}, Object.freeze(n), l().useLegacy) r = new _();
		else {
			let e = n.streaming && (!n.source || n.source instanceof HTMLAudioElement);
			n.streaming && !e && console.warn("streaming can't use an ArrayBuffer or AudioBuffer source, so this sound plays without it"), r = e ? new F() : new k();
		}
		return new e(r, n);
	}
	constructor(e, t) {
		this.media = e, this.options = t, this.channel = t.channel ? l().channel(t.channel) : void 0, this._instances = [], this._sprites = {}, this.media.init(this), this._autoPlayOptions = null, this._loadedCallback = t.loaded, this.isLoaded = !1, this._preloadQueue = null, this._loadCallbacks = null, this.isPlaying = !1, this.autoPlay = t.autoPlay, this.singleInstance = t.singleInstance, this.preload = t.preload || this.autoPlay, this.url = Array.isArray(t.url) ? this.preferUrl(t.url) : t.url, this.speed = t.speed, this.volume = t.volume, this.loop = t.loop, t.sprites && this.addSprites(t.sprites), this.preload && this._preload();
	}
	preferUrl(e) {
		let [t] = e.map((e) => ({
			url: e,
			ext: s.extname(e).slice(1)
		})).filter(({ ext: e }) => x[e]).sort((e, t) => y.indexOf(e.ext) - y.indexOf(t.ext));
		if (!t) throw Error("No supported file type found");
		return t.url;
	}
	get context() {
		return l().context;
	}
	pause() {
		return this.paused = !0, this;
	}
	resume() {
		return this.paused = !1, this;
	}
	get paused() {
		return this._paused;
	}
	set paused(e) {
		this._paused = e, this.isPlaying = !e && this._instances.length > 0, this.refreshPaused();
	}
	get speed() {
		return this._speed;
	}
	set speed(e) {
		this._speed = e, this.refresh();
	}
	get filters() {
		return this.media.filters;
	}
	set filters(e) {
		this.media.filters = e;
	}
	addSprites(e, t) {
		if (typeof e == "object") {
			let t = {};
			for (let n in e) t[n] = this.addSprites(n, e[n]);
			return t;
		}
		console.assert(!this._sprites[e], `Alias ${e} is already taken`);
		let n = new v(this, t);
		return this._sprites[e] = n, n;
	}
	destroy() {
		this.channel?.sounds.delete(this), this._removeInstances(), this.isPlaying = !1, this.removeSprites(), this.media.destroy(), this.media = null, this._sprites = null, this._instances = null, this._preloadQueue = null, this._loadCallbacks = null, this.onDestroy?.();
	}
	removeSprites(e) {
		if (e) {
			let t = this._sprites[e];
			t !== void 0 && (t.destroy(), delete this._sprites[e]);
		} else for (let e in this._sprites) this.removeSprites(e);
		return this;
	}
	get isPlayable() {
		return this.isLoaded && this.media && this.media.isPlayable;
	}
	stop() {
		if (!this.isPlayable) return this.autoPlay = !1, this._autoPlayOptions = null, this;
		this.isPlaying = !1;
		for (let e = this._instances.length - 1; e >= 0; e--) this._instances?.[e]?.stop();
		return this;
	}
	play(e, t) {
		let n;
		typeof e == "string" ? n = {
			sprite: e,
			loop: this.loop,
			complete: t
		} : typeof e == "function" ? (n = {}, n.complete = e) : n = e;
		let r = S(n);
		if ((n = {
			complete: this.options.complete,
			loaded: null,
			sprite: null,
			end: null,
			start: 0,
			volume: 1,
			speed: 1,
			muted: !1,
			loop: !1,
			...r
		}).sprite) {
			let e = n.sprite;
			console.assert(!!this._sprites[e], `Alias ${e} is not available`);
			let t = this._sprites[e];
			if (!t) return null;
			n.start = t.start + (n.start || 0), n.end = t.end, n.speed = r.speed ?? (t.speed || 1), n.loop = t.loop || n.loop, delete n.sprite;
		}
		if (n.offset && (n.start = n.offset), !this.isLoaded) return new Promise((e, t) => {
			if (this._preloadQueue) {
				this._preloadQueue.push({
					options: n,
					resolve: e,
					reject: t
				});
				return;
			}
			let r = [];
			this._preloadQueue = r, this.autoPlay = !0, this._autoPlayOptions = n, this._preload((i, a, o) => {
				if (this._preloadQueue = null, i) t(i), r.forEach((e) => e.reject(i));
				else {
					n.loaded?.(null, a, o), e(o);
					for (let e of r) {
						if (!this.media) {
							e.reject(/* @__PURE__ */ Error("Sound was destroyed when it finished loading"));
							continue;
						}
						let t = this.play(e.options);
						e.options.loaded?.(null, a, t), e.resolve(t);
					}
				}
			});
		});
		(this.singleInstance || n.singleInstance || this.media instanceof F) && this._removeInstances();
		let i = this._createInstance();
		return this._instances.push(i), this.channel?.sounds.add(this), this.isPlaying = !this._paused, i.once("end", () => {
			n.complete && n.complete(this), this._onComplete(i);
		}), i.once("stop", () => {
			this._onComplete(i);
		}), i.play(n), i;
	}
	refresh() {
		let e = this._instances.length;
		for (let t = 0; t < e; t++) this._instances[t].refresh();
	}
	refreshPaused() {
		let e = this._instances.length;
		for (let t = 0; t < e; t++) this._instances[t].refreshPaused();
	}
	get volume() {
		return this._volume;
	}
	set volume(e) {
		this._volume = e, this.refresh();
	}
	get muted() {
		return this._muted;
	}
	set muted(e) {
		this._muted = e, this.refresh();
	}
	get loop() {
		return this._loop;
	}
	set loop(e) {
		this._loop = e, this.refresh();
	}
	_preload(e) {
		if (this._loadCallbacks) {
			e && this._loadCallbacks.push(e);
			return;
		}
		let t = [this._loadedCallback, e].filter((e) => !!e);
		this._loadedCallback = null, this._loadCallbacks = t, this.media.load((e, n, r) => {
			this._loadCallbacks = null, e && t.length === 0 && console.error(e), t.forEach((t) => t(e, n, r));
		});
	}
	get instances() {
		return this._instances;
	}
	get sprites() {
		return this._sprites;
	}
	get duration() {
		return this.media?.duration ?? NaN;
	}
	autoPlayStart() {
		let e;
		return this.autoPlay && (e = this.play(this._autoPlayOptions)), e;
	}
	_removeInstances() {
		for (let e = this._instances.length - 1; e >= 0; e--) this._poolInstance(this._instances[e]);
		this._instances.length = 0;
	}
	_onComplete(e) {
		if (this._instances) {
			let t = this._instances.indexOf(e);
			t > -1 && this._instances.splice(t, 1), this.isPlaying = !this._paused && this._instances.length > 0, this._instances.length || this.channel?.sounds.delete(this);
		}
		this._poolInstance(e);
	}
	_createInstance() {
		if (!(this.media instanceof F) && e._pool.length > 0) {
			let t = e._pool.pop();
			return t.init(this.media), t;
		}
		return this.media.create();
	}
	_poolInstance(t) {
		t.destroy(), !(t instanceof P) && e._pool.indexOf(t) < 0 && e._pool.push(t);
	}
};
I._pool = [];
var L = I, 
// node_modules/@pixi/sound/lib/SoundChannel.mjs
R = class {
	constructor(e) {
		if (this._volume = 1, this._muted = !1, this._paused = !1, this.sounds = /* @__PURE__ */ new Set(), e) {
			let t = e.audioContext.createGain();
			t.connect(e.destination), this._nodes = new T(t, e.destination);
		}
	}
	get destination() {
		return this._nodes?.destination;
	}
	get filters() {
		return l().useLegacy ? [] : this._nodes.filters;
	}
	set filters(e) {
		l().useLegacy ? console.warn("HTML Audio does not support filters") : this._nodes.filters = e;
	}
	get volume() {
		return this._volume;
	}
	set volume(e) {
		this._volume = e, l().context.refresh();
	}
	get muted() {
		return this._muted;
	}
	set muted(e) {
		this._muted = e, l().context.refresh();
	}
	get paused() {
		return this._paused;
	}
	set paused(e) {
		this._paused = e, l().context.refreshPaused();
	}
	get isPlaying() {
		return [...this.sounds].some((e) => e.isPlaying);
	}
	stop() {
		for (let e of [...this.sounds]) e.stop();
		return this;
	}
}, 
// node_modules/@pixi/sound/lib/webaudio/WebAudioContext.mjs
z = () => {}, B = .005, V = .02, H = .06, U = .006, W = 1e3, G = 1e3, K = class e extends T {
	constructor() {
		let n = window, r = new e.AudioContext(), i = r.createDynamicsCompressor(), a = r.createAnalyser(), o = r.createGain();
		a.connect(i), i.connect(o), o.connect(r.destination), super(a, i), this._reconnectId = 0, this.autoPause = !0, this._gate = o, this._ctx = r, this._offlineCtx = new e.OfflineAudioContext(1, 2, n.OfflineAudioContext ? Math.max(8e3, Math.min(96e3, r.sampleRate)) : 44100), this.compressor = i, this.analyser = a, this.events = new t(), this.volume = 1, this.speed = 1, this.muted = !1, this.paused = !1, this._locked = r.state === "suspended" && ("ontouchstart" in globalThis || "onclick" in globalThis), this._unlock = this._unlock.bind(this), this._checkUnlocked = this._checkUnlocked.bind(this), this._checkClock = this._checkClock.bind(this), this._watchTimer = setInterval(this._checkClock, W), document.addEventListener("mousedown", this._unlock, !0), document.addEventListener("touchstart", this._unlock, !0), document.addEventListener("touchend", this._unlock, !0), this._locked && (r.addEventListener("statechange", this._checkUnlocked), this._unlock()), this.onFocus = this.onFocus.bind(this), this.onBlur = this.onBlur.bind(this), globalThis.addEventListener("focus", this.onFocus), globalThis.addEventListener("blur", this.onBlur);
	}
	onFocus() {
		let e = this._pausedOnBlur;
		e === void 0 ? this.autoPause && !this._paused && this._resume() : (this.paused = e, this.refreshPaused());
	}
	onBlur() {
		if (this.autoPause && !this._locked && this._pausedOnBlur === void 0) {
			let e = this._ctx, t = this._paused, n = () => {
				this.paused = !0, this._pausedOnBlur = t, this.refreshPaused();
			};
			if (this._pausedOnBlur = t, this._paused || e.state !== "running") {
				n();
				return;
			}
			this._paused = !0, this._fade(0, V), this._blurTimer = setTimeout(n, (.06 + (e.baseLatency || 0) + H) * 1e3);
		}
	}
	_fade(e, t) {
		let { gain: n } = this._gate, r = this._ctx.currentTime + t;
		n.cancelScheduledValues(r), n.setTargetAtTime(e, r, B);
	}
	_unlock() {
		this._locked ? (this.playEmptySound(), this._checkUnlocked()) : this._recover();
	}
	_checkUnlocked() {
		this._locked && this._ctx.state === "running" && (this._locked = !1, this._ctx.removeEventListener("statechange", this._checkUnlocked));
	}
	_recover() {
		if (this._pausedOnBlur !== void 0 && (this.onFocus(), !this._isStalled()) || this._paused) return;
		let e = this._ctx.state;
		e === "interrupted" ? this._resume() : (e === "suspended" || this._isStalled()) && this._reconnect();
	}
	_reconnect() {
		if (this._reconnectTimer !== void 0) return;
		let e = this._ctx, t = ++this._reconnectId, n = () => {
			t === this._reconnectId && (clearTimeout(this._reconnectTimer), this._reconnectTimer = void 0);
		};
		this._reconnectTimer = setTimeout(() => {
			this._reconnectTimer = void 0, this._reconnectId++;
		}, G), Promise.resolve(e.suspend()).then(() => {
			if (!(this._ctx !== e || this._paused || document.hidden)) return this._resume();
		}).catch(z).then(n);
	}
	_removeUnlockListeners() {
		this._ctx.removeEventListener("statechange", this._checkUnlocked), document.removeEventListener("mousedown", this._unlock, !0), document.removeEventListener("touchend", this._unlock, !0), document.removeEventListener("touchstart", this._unlock, !0);
	}
	_resume() {
		let e = this._ctx;
		return e.resume()?.then(() => {
			this._ctx === e && (this._checkUnlocked(), this._paused && this._blurTimer === void 0 && e.state === "running" && e.suspend()?.catch(z));
		}).catch(z);
	}
	_checkClock() {
		let e = this._ctx;
		if (e.state !== "running" || this._paused || this._locked || document.hidden) {
			this._stalledTime = void 0, this._watchTime = void 0;
			return;
		}
		let t = e.currentTime;
		this._stalledTime = t === this._watchTime ? t : void 0, this._watchTime = t;
	}
	_isStalled() {
		return this._stalledTime !== void 0 && this._ctx.currentTime === this._stalledTime;
	}
	playEmptySound() {
		let e = this._ctx.createBufferSource();
		e.buffer = this._ctx.createBuffer(1, 1, 22050), e.connect(this._ctx.destination), e.start(0, 0, 0);
		let t = e.context.state;
		(t === "suspended" || t === "interrupted") && this._resume();
	}
	static get AudioContext() {
		let e = window;
		return e.AudioContext || e.webkitAudioContext || null;
	}
	static get OfflineAudioContext() {
		let e = window;
		return e.OfflineAudioContext || e.webkitOfflineAudioContext || null;
	}
	destroy() {
		super.destroy();
		let e = this._ctx;
		e.close !== void 0 && e.close(), this._removeUnlockListeners(), clearTimeout(this._blurTimer), clearInterval(this._watchTimer), clearTimeout(this._reconnectTimer), this._reconnectTimer = void 0, this._reconnectId++, this._gate.disconnect(), globalThis.removeEventListener("focus", this.onFocus), globalThis.removeEventListener("blur", this.onBlur), this.events.removeAllListeners(), this.analyser.disconnect(), this.compressor.disconnect(), this.analyser = null, this.compressor = null, this.events = null, this._gate = null, this._offlineCtx = null, this._ctx = null;
	}
	get audioContext() {
		return this._ctx;
	}
	get offlineContext() {
		return this._offlineCtx;
	}
	set paused(e) {
		clearTimeout(this._blurTimer), this._blurTimer = void 0, this._pausedOnBlur = void 0, this._paused = e;
		let t = this._ctx;
		if (t.state !== "closed") {
			if (e) {
				try {
					this.compressor.disconnect(this._gate);
					let e = t.createGain();
					e.gain.value = 0, this.compressor.connect(e), e.connect(t.destination), this._gate = e;
				} catch {}
				t.suspend()?.catch(z);
			} else this._fade(1, U), this._resume();
		}
	}
	get paused() {
		return this._paused;
	}
	refresh() {
		this.events.emit("refresh");
	}
	refreshPaused() {
		this.events.emit("refreshPaused");
	}
	toggleMute() {
		return this.muted = !this.muted, this.refresh(), this.muted;
	}
	togglePause() {
		return this.paused = !this.paused, this.refreshPaused(), this._paused;
	}
	decode(e, t) {
		let n = !1, r = (e, r) => {
			n || (n = !0, t(e, r));
		}, i = (e) => {
			r(e?.message ? e : /* @__PURE__ */ Error("Unable to decode file"));
		}, a = this._offlineCtx.decodeAudioData(e, (e) => {
			r(null, e);
		}, i);
		a && a.catch(i);
	}
}, 
// node_modules/@pixi/sound/lib/SoundLibrary.mjs
q = class {
	constructor() {
		this.init();
	}
	init() {
		return this.supported && (this._webAudioContext = new K()), this._htmlAudioContext = new p(), this._sounds = {}, this._channels = /* @__PURE__ */ Object.create(null), this.useLegacy = !this.supported, this;
	}
	channel(e) {
		var t;
		return (t = this._channels)[e] ?? (t[e] = new R(this._webAudioContext)), this._channels[e];
	}
	get context() {
		return this._context;
	}
	get filtersAll() {
		return this.useLegacy ? [] : this._context.filters;
	}
	set filtersAll(e) {
		this.useLegacy || (this._context.filters = e);
	}
	get supported() {
		return K.AudioContext !== null;
	}
	add(e, t) {
		if (typeof e == "object") {
			let n = {};
			for (let r in e) {
				let i = this._getOptions(e[r], t);
				n[r] = this.add(r, i);
			}
			return n;
		}
		if (console.assert(!this._sounds[e], `Sound with alias ${e} already exists.`), t instanceof L) return this._sounds[e] = t, t;
		let n = this._getOptions(t), r = L.from(n);
		return this._sounds[e] = r, r;
	}
	_getOptions(e, t) {
		let n;
		return n = typeof e == "string" || Array.isArray(e) ? { url: e } : e instanceof ArrayBuffer || e instanceof AudioBuffer || e instanceof HTMLAudioElement ? { source: e } : e, n = {
			...n,
			...S(t)
		};
	}
	get useLegacy() {
		return this._useLegacy;
	}
	set useLegacy(e) {
		this._useLegacy = e, this._context = !e && this.supported ? this._webAudioContext : this._htmlAudioContext;
	}
	get disableAutoPause() {
		return !this._webAudioContext?.autoPause;
	}
	set disableAutoPause(e) {
		this._webAudioContext && (this._webAudioContext.autoPause = !e);
	}
	remove(e) {
		let t = this.find(e);
		if (!t) return this;
		for (let e in this._sounds) this._sounds[e] === t && delete this._sounds[e];
		return t.destroy(), this;
	}
	get volumeAll() {
		return this._context.volume;
	}
	set volumeAll(e) {
		this._context.volume = e, this._context.refresh();
	}
	get speedAll() {
		return this._context.speed;
	}
	set speedAll(e) {
		this._context.speed = e, this._context.refresh();
	}
	togglePauseAll() {
		return this._context.togglePause();
	}
	pauseAll() {
		return this._context.paused = !0, this._context.refreshPaused(), this;
	}
	resumeAll() {
		return this._context.paused = !1, this._context.refreshPaused(), this;
	}
	toggleMuteAll() {
		return this._context.toggleMute();
	}
	muteAll() {
		return this._context.muted = !0, this._context.refresh(), this;
	}
	unmuteAll() {
		return this._context.muted = !1, this._context.refresh(), this;
	}
	removeAll() {
		if (!this._sounds) return this;
		for (let e of new Set(Object.values(this._sounds))) e.destroy();
		return this._sounds = {}, this;
	}
	stopAll() {
		if (!this._sounds) return this;
		for (let e of new Set(Object.values(this._sounds))) e.stop();
		return this;
	}
	exists(e, t = !1) {
		let n = !!this._sounds[e];
		return t && console.assert(n, `No sound matching alias '${e}'.`), n;
	}
	isPlaying() {
		for (let e in this._sounds) if (this._sounds[e].isPlaying) return !0;
		return !1;
	}
	find(e) {
		return this.exists(e, !0), this._sounds[e];
	}
	play(e, t) {
		return this.find(e)?.play(t) ?? null;
	}
	stop(e) {
		return this.find(e)?.stop();
	}
	pause(e) {
		return this.find(e)?.pause();
	}
	resume(e) {
		return this.find(e)?.resume();
	}
	volume(e, t) {
		let n = this.find(e);
		return n && t !== void 0 && (n.volume = t), n?.volume ?? NaN;
	}
	speed(e, t) {
		let n = this.find(e);
		return n && t !== void 0 && (n.speed = t), n?.speed ?? NaN;
	}
	duration(e) {
		return this.find(e)?.duration ?? NaN;
	}
	close() {
		return this.removeAll(), this._context && this.pauseAll(), this._sounds = null, this._webAudioContext &&= (this._webAudioContext.destroy(), null), this._htmlAudioContext &&= (this._htmlAudioContext.destroy(), null), this._context = null, this;
	}
}, 
// node_modules/@pixi/sound/lib/soundAsset.mjs
J = (e) => {
	let t = e.src, n = e?.alias?.[0];
	return n && e.src !== n || (n = s.basename(t, s.extname(t))), [.../* @__PURE__ */ new Set([n, ...(e.alias || []).filter((e) => e && e !== t)])];
}, Y = {
	extension: r.Asset,
	detection: {
		test: async () => !0,
		add: async (e) => [...e, ...y.filter((e) => x[e])],
		remove: async (e) => e.filter((t) => e.includes(t))
	},
	loader: {
		name: "sound",
		extension: {
			type: [r.LoadParser],
			priority: a.High
		},
		test(e) {
			return !!x[s.extname(e).slice(1)] || b.some((t) => e.startsWith(`data:${t}`));
		},
		async load(e, t, n) {
			let r = await new Promise((n, r) => L.from({
				...t.data,
				url: e,
				preload: !0,
				loaded(e, i) {
					e ? r(e) : n(i), t.data?.loaded?.(e, i);
				}
			}));
			r.onDestroy = () => {
				delete n.promiseCache[e], o.has(t.src) && o.remove(t.src);
			};
			for (let e of J(t)) l().add(e, r);
			return r;
		},
		async unload(e, t) {
			let n = l(), r = J(t).find((t) => n.exists(t) && n.find(t) === e);
			r === void 0 ? e.media && e.destroy() : n.remove(r);
		}
	}
};
e.add(Y);
// node_modules/@pixi/sound/lib/index.mjs
var X = function(e) {
	return c = e, e;
}(new q());
export { X as sound };
