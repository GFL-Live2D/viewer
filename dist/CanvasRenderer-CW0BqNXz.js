import { n as e } from "./rolldown-runtime-DKYsOz5J.js";
import { B as t, M, N, T as i, a, d as o, i as s, o as c, p as l, t as m, u as d, w as f, z as n } from "./adapter-D7RgPSWs.js";
import { A as r, I, L as g, N as _, Y, a as y, j, k, t as S, z } from "./RenderTargetSystem-Doc5Ilyl.js";
import { n as w, t as T } from "./canvasUtils-BMUwmcYm.js";
import { i as ee, o as te, v as ne } from "./Ticker-phgpgLKk.js";
import { A, M as D, O, R, W as re, a as ie, j as ae, t as E } from "./GraphicsContext-CduP6iSS.js";
import { t as b } from "./GCManagedHash-BfEfN8F0.js";
import { r as p } from "./Filter-Df4v6HWl.js";
import { u } from "./CanvasPool-D1jCDNDS.js";
// node_modules/pixi.js/lib/scene/graphics/canvas/CanvasGraphicsContextSystem.mjs
var P = class {
	constructor() {
		this.isBatchable = !1;
	}
	reset() {
		this.isBatchable = !1, this.context = null, this.graphicsData &&= (this.graphicsData.destroy(), null);
	}
	destroy() {
		this.reset();
	}
}, F = class {
	constructor() {
		this.instructions = new s();
	}
	init() {
		this.instructions.reset();
	}
	destroy() {
		this.instructions.destroy(), this.instructions = null;
	}
}, h = class e {
	constructor(e) {
		this._renderer = e, this._managedContexts = new b({
			renderer: e,
			type: "resource",
			name: "graphicsContext"
		});
	}
	init(t) {
		e.defaultOptions.bezierSmoothness = t?.bezierSmoothness ?? e.defaultOptions.bezierSmoothness;
	}
	getContextRenderData(e) {
		return this.getGpuContext(e).graphicsData || this._initContextRenderData(e);
	}
	updateGpuContext(e) {
		let t = e._gpuData, n = !!t[this._renderer.uid], r = t[this._renderer.uid] || this._initContext(e);
		return (e.dirty || !n) && (n && r.reset(), r.isBatchable = !1, e.dirty = !1), r;
	}
	getGpuContext(e) {
		return e._gpuData[this._renderer.uid] || this._initContext(e);
	}
	_initContextRenderData(e) {
		let t = new F(), n = this.getGpuContext(e);
		return n.graphicsData = t, t.init(), t;
	}
	_initContext(e) {
		let t = new P();
		return t.context = e, e._gpuData[this._renderer.uid] = t, this._managedContexts.add(e), t;
	}
	destroy() {
		this._managedContexts.destroy(), this._renderer = null;
	}
};
h.extension = {
	type: [n.CanvasSystem],
	name: "graphicsContext"
}, h.defaultOptions = { bezierSmoothness: .5 };
var L = h, 
// node_modules/pixi.js/lib/scene/graphics/canvas/CanvasGraphicsPipe.mjs
x = class {
	constructor(e, t) {
		this.state = p.for2d(), this.renderer = e, this._adaptor = t, this.renderer.runners.contextChange.add(this), this._managedGraphics = new b({
			renderer: e,
			type: "renderable",
			priority: -1,
			name: "graphics"
		});
	}
	contextChange() {
		this._adaptor.contextChange(this.renderer);
	}
	validateRenderable(e) {
		return !1;
	}
	addRenderable(e, t) {
		this._managedGraphics.add(e), this.renderer.renderPipes.batch.break(t), t.add(e);
	}
	updateRenderable(e) {}
	execute(e) {
		e.isRenderable && this._adaptor.execute(this, e);
	}
	destroy() {
		this._managedGraphics.destroy(), this.renderer = null, this._adaptor.destroy(), this._adaptor = null;
	}
};
x.extension = {
	type: [n.CanvasPipes],
	name: "graphics"
};
// node_modules/pixi.js/lib/scene/graphics/shared/AbstractGraphicsPipe.mjs
var C = class {
	constructor() {
		this.batches = [], this.batched = !1;
	}
	destroy() {
		this.batches.forEach((e) => {
			c.return(e);
		}), this.batches.length = 0;
	}
}, B = class {
	constructor(e, t, n) {
		this.state = p.for2d(), this.renderer = e, this._adaptor = t, this.renderer.runners.contextChange.add(this), this._managedGraphics = new b({
			renderer: e,
			type: "renderable",
			priority: -1,
			name: n
		});
	}
	contextChange() {
		this._adaptor.contextChange(this.renderer);
	}
	validateRenderable(e) {
		let t = e.context, n = !!e._gpuData, r = this._contextSystem.updateGpuContext(t);
		return !!(r.isBatchable || n !== r.isBatchable);
	}
	addRenderable(e, t) {
		let n = this._contextSystem.updateGpuContext(e.context);
		(e.didViewUpdate || !e._gpuData[this.renderer.uid]) && this._rebuild(e), n.isBatchable ? this._addToBatcher(e, t) : (this.renderer.renderPipes.batch.break(t), t.add(e));
	}
	updateRenderable(e) {
		let t = this._getGpuDataForRenderable(e).batches;
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			n._batcher.updateElement(n);
		}
	}
	execute(e) {
		if (!e.isRenderable) return;
		let t = this.renderer, n = e.context;
		if (!this._contextSystem.getGpuContext(n).batches.length) return;
		let r = n.customShader || this._adaptor.shader;
		this.state.blendMode = e.groupBlendMode;
		let i = r.resources.localUniforms.uniforms;
		i.uTransformMatrix = e.groupTransform, i.uRound = t._roundPixels | e._roundPixels, z(e.groupColorAlpha, i.uColor, 0), this._adaptor.execute(this, e);
	}
	_rebuild(e) {
		let t = this._getGpuDataForRenderable(e), n = this._contextSystem.updateGpuContext(e.context);
		t.destroy(), n.isBatchable && this._updateBatchesForRenderable(e, t);
	}
	_addToBatcher(e, t) {
		let n = this.renderer.renderPipes.batch, r = this._getGpuDataForRenderable(e).batches;
		for (let e = 0; e < r.length; e++) {
			let i = r[e];
			n.addToBatch(i, t);
		}
	}
	_getGpuDataForRenderable(e) {
		return e._gpuData[this.renderer.uid] || this._initGpuDataForRenderable(e);
	}
	_initGpuDataForRenderable(e) {
		let t = new C();
		return e._gpuData[this.renderer.uid] = t, this._managedGraphics.add(e), t;
	}
	_updateBatchesForRenderable(e, t) {
		let n = this._contextSystem.getGpuContext(e.context), r = this.renderer._roundPixels | e._roundPixels;
		t.batches = n.batches.map((t) => {
			let n = c.get(this._batchableClass);
			return t.copyTo(n), n.renderable = e, n.roundPixels = r, n;
		});
	}
	destroy() {
		this._managedGraphics.destroy(), this.renderer = null, this._adaptor.destroy(), this._adaptor = null, this.state = null;
	}
}, 
// node_modules/pixi.js/lib/scene/graphics/shared/GraphicsPipe.mjs
V = class extends B {
	constructor(e, t) {
		super(e, t, "graphics"), this._batchableClass = re;
	}
	get _contextSystem() {
		return this.renderer.graphicsContext;
	}
};
V.extension = {
	type: [n.WebGLPipes, n.WebGPUPipes],
	name: "graphics"
}, t.add(x), t.add(V), t.add(L), t.add(O);
// node_modules/pixi.js/lib/scene/graphics/shared/Graphics.mjs
var H = class e extends te {
	constructor(e) {
		e instanceof E && (e = { context: e });
		let { context: t, roundPixels: n, ...r } = e || {};
		super({
			label: "Graphics",
			...r
		}), this.renderPipeId = "graphics", t ? this.context = t : (this.context = this._ownedContext = new E(), this.context.autoGarbageCollect = this.autoGarbageCollect), this.didViewUpdate = !0, this.allowChildren = !1, this.roundPixels = n ?? !1;
	}
	set context(e) {
		e !== this._context && (this._context && (this._context.off("update", this.onViewUpdate, this), this._context.off("unload", this.unload, this)), this._context = e, this._context.on("update", this.onViewUpdate, this), this._context.on("unload", this.unload, this), this.onViewUpdate());
	}
	get context() {
		return this._context;
	}
	get bounds() {
		return this._context.bounds;
	}
	updateBounds() {}
	containsPoint(e) {
		return this._context.containsPoint(e);
	}
	destroy(e) {
		let t = typeof e == "object" ? e?.context : void 0;
		e === !0 || t === !0 ? this._context.destroy(e) : t !== !1 && this._ownedContext?.destroy(e), this._context?.off("update", this.onViewUpdate, this), this._context?.off("unload", this.unload, this), this._ownedContext = null, this._context = null, super.destroy(e);
	}
	_onTouch(e) {
		this._gcLastUsed = e, this._context._gcLastUsed = e;
	}
	_callContextMethod(e, t) {
		return this.context[e](...t), this;
	}
	setFillStyle(...e) {
		return this._callContextMethod("setFillStyle", e);
	}
	setStrokeStyle(...e) {
		return this._callContextMethod("setStrokeStyle", e);
	}
	fill(...e) {
		return this._callContextMethod("fill", e);
	}
	stroke(...e) {
		return this._callContextMethod("stroke", e);
	}
	texture(...e) {
		return this._callContextMethod("texture", e);
	}
	beginPath() {
		return this._callContextMethod("beginPath", []);
	}
	cut() {
		return this._callContextMethod("cut", []);
	}
	arc(...e) {
		return this._callContextMethod("arc", e);
	}
	arcTo(...e) {
		return this._callContextMethod("arcTo", e);
	}
	arcToSvg(...e) {
		return this._callContextMethod("arcToSvg", e);
	}
	bezierCurveTo(...e) {
		return this._callContextMethod("bezierCurveTo", e);
	}
	closePath() {
		return this._callContextMethod("closePath", []);
	}
	ellipse(...e) {
		return this._callContextMethod("ellipse", e);
	}
	circle(...e) {
		return this._callContextMethod("circle", e);
	}
	path(...e) {
		return this._callContextMethod("path", e);
	}
	lineTo(...e) {
		return this._callContextMethod("lineTo", e);
	}
	moveTo(...e) {
		return this._callContextMethod("moveTo", e);
	}
	quadraticCurveTo(...e) {
		return this._callContextMethod("quadraticCurveTo", e);
	}
	rect(...e) {
		return this._callContextMethod("rect", e);
	}
	roundRect(...e) {
		return this._callContextMethod("roundRect", e);
	}
	poly(...e) {
		return this._callContextMethod("poly", e);
	}
	regularPoly(...e) {
		return this._callContextMethod("regularPoly", e);
	}
	roundPoly(...e) {
		return this._callContextMethod("roundPoly", e);
	}
	roundShape(...e) {
		return this._callContextMethod("roundShape", e);
	}
	filletRect(...e) {
		return this._callContextMethod("filletRect", e);
	}
	chamferRect(...e) {
		return this._callContextMethod("chamferRect", e);
	}
	star(...e) {
		return this._callContextMethod("star", e);
	}
	svg(...e) {
		return this._callContextMethod("svg", e);
	}
	restore(...e) {
		return this._callContextMethod("restore", e);
	}
	save() {
		return this._callContextMethod("save", []);
	}
	getTransform() {
		return this.context.getTransform();
	}
	resetTransform() {
		return this._callContextMethod("resetTransform", []);
	}
	rotateTransform(...e) {
		return this._callContextMethod("rotate", e);
	}
	scaleTransform(...e) {
		return this._callContextMethod("scale", e);
	}
	setTransform(...e) {
		return this._callContextMethod("setTransform", e);
	}
	transform(...e) {
		return this._callContextMethod("transform", e);
	}
	translateTransform(...e) {
		return this._callContextMethod("translate", e);
	}
	clear() {
		return this._callContextMethod("clear", []);
	}
	get fillStyle() {
		return this._context.fillStyle;
	}
	set fillStyle(e) {
		this._context.fillStyle = e;
	}
	get strokeStyle() {
		return this._context.strokeStyle;
	}
	set strokeStyle(e) {
		this._context.strokeStyle = e;
	}
	clone(t = !1) {
		return t ? new e(this._context.clone()) : (this._ownedContext = null, new e(this._context));
	}
	lineStyle(e, t, n) {
		f(i, "Graphics#lineStyle is no longer needed. Use Graphics#setStrokeStyle to set the stroke style.");
		let r = {};
		return e && (r.width = e), t && (r.color = t), n && (r.alpha = n), this.context.strokeStyle = r, this;
	}
	beginFill(e, t) {
		f(i, "Graphics#beginFill is no longer needed. Use Graphics#fill to fill the shape with the desired style.");
		let n = {};
		return e !== void 0 && (n.color = e), t !== void 0 && (n.alpha = t), this.context.fillStyle = n, this;
	}
	endFill() {
		f(i, "Graphics#endFill is no longer needed. Use Graphics#fill to fill the shape with the desired style."), this.context.fill();
		let e = this.context.strokeStyle;
		return (e.width !== E.defaultStrokeStyle.width || e.color !== E.defaultStrokeStyle.color || e.alpha !== E.defaultStrokeStyle.alpha) && this.context.stroke(), this;
	}
	drawCircle(...e) {
		return f(i, "Graphics#drawCircle has been renamed to Graphics#circle"), this._callContextMethod("circle", e);
	}
	drawEllipse(...e) {
		return f(i, "Graphics#drawEllipse has been renamed to Graphics#ellipse"), this._callContextMethod("ellipse", e);
	}
	drawPolygon(...e) {
		return f(i, "Graphics#drawPolygon has been renamed to Graphics#poly"), this._callContextMethod("poly", e);
	}
	drawRect(...e) {
		return f(i, "Graphics#drawRect has been renamed to Graphics#rect"), this._callContextMethod("rect", e);
	}
	drawRoundedRect(...e) {
		return f(i, "Graphics#drawRoundedRect has been renamed to Graphics#roundRect"), this._callContextMethod("roundRect", e);
	}
	drawStar(...e) {
		return f(i, "Graphics#drawStar has been renamed to Graphics#star"), this._callContextMethod("star", e);
	}
}, 
// node_modules/pixi.js/lib/rendering/batcher/canvas/CanvasBatchAdaptor.mjs
U = class e {
	static _getPatternRepeat(e, t) {
		let n = e && e !== "clamp-to-edge", r = t && t !== "clamp-to-edge";
		return n && r ? "repeat" : n ? "repeat-x" : r ? "repeat-y" : "no-repeat";
	}
	start(e, t, n) {}
	execute(t, n) {
		let r = n.elements;
		if (!r || !r.length) return;
		let i = t.renderer, o = i.canvasContext, s = o.activeContext;
		for (let t = 0; t < r.length; t++) {
			let c = r[t];
			if (!c.packAsQuad) continue;
			let l = c.texture, m = l ? T.getCanvasSource(l) : null;
			if (!m) continue;
			let d = l.source.style, f = o.smoothProperty, N = d.scaleMode !== "nearest";
			s[f] !== N && (s[f] = N), o.setBlendMode(n.blendMode);
			let I = i.globalUniforms.globalUniformData?.worldColor ?? 0xffffffff, g = c.color, _ = (I >>> 24 & 255) / 255, Y = (g >>> 24 & 255) / 255, y = i.filter?.alphaMultiplier ?? 1, j = _ * Y * y;
			if (j <= 0) continue;
			s.globalAlpha = j;
			let k = I & 0xffffff, S = g & 0xffffff, z = ne(a(S, k)), w = l.frame, ee = d.addressModeU ?? d.addressMode, te = d.addressModeV ?? d.addressMode, A = e._getPatternRepeat(ee, te), D = l.source._resolution ?? l.source.resolution ?? 1, O = c.renderable?.renderGroup?.isCachedAsTexture, R = w.x * D, re = w.y * D, ie = w.width * D, ae = w.height * D, E = c.bounds, b = i.renderTarget.renderTarget.isRoot, p = E.minX, u = E.minY, P = E.maxX - E.minX, F = E.maxY - E.minY, h = l.rotate, L = l.uvs, x = Math.min(L.x0, L.x1, L.x2, L.x3, L.y0, L.y1, L.y2, L.y3), C = Math.max(L.x0, L.x1, L.x2, L.x3, L.y0, L.y1, L.y2, L.y3), B = A !== "no-repeat" && (x < 0 || C > 1), V = h && (!!B || z === 0xffffff && !h);
			V ? (e._tempPatternMatrix.copyFrom(c.transform), M.matrixAppendRotationInv(e._tempPatternMatrix, h, p, u, P, F), o.setContextTransform(e._tempPatternMatrix, c.roundPixels === 1, void 0, O && b)) : o.setContextTransform(c.transform, c.roundPixels === 1, void 0, O && b);
			let H = V ? 0 : p, U = V ? 0 : u;
			if (!V && c.roundPixels === 1 && (H |= 0, U |= 0), B) {
				let t = m, n = z !== 0xffffff && !h, r = w.width <= l.source.width && w.height <= l.source.height;
				n && r && (t = T.getTintedCanvas({ texture: l }, z));
				let i = s.createPattern(t, A);
				if (!i || P === 0 || F === 0) continue;
				let a = 1 / P, o = 1 / F, c = (L.x1 - L.x0) * a, d = (L.y1 - L.y0) * a, f = (L.x3 - L.x0) * o, M = (L.y3 - L.y0) * o, N = L.x0 - c * H - f * U, I = L.y0 - d * H - M * U, g = l.source.pixelWidth, _ = l.source.pixelHeight;
				e._tempPatternMatrix.set(c * g, d * _, f * g, M * _, N * g, I * _), T.applyPatternTransform(i, e._tempPatternMatrix), s.fillStyle = i, s.fillRect(H, U, P, F);
			} else {
				let e = z !== 0xffffff || h ? T.getTintedCanvas({ texture: l }, z) : m, t = e !== m;
				s.drawImage(e, t ? 0 : R, t ? 0 : re, t ? e.width : ie, t ? e.height : ae, H, U, P, F);
			}
		}
	}
};
U._tempPatternMatrix = new N(), U.extension = {
	type: [n.CanvasPipesAdaptor],
	name: "batch"
};
var oe = U, 
// node_modules/pixi.js/lib/rendering/mask/color/CanvasColorMaskPipe.mjs
W = class {
	constructor(e) {
		this._colorStack = [], this._colorStackIndex = 0, this._currentColor = 0, this._renderer = e;
	}
	buildStart() {
		this._colorStack[0] = 15, this._colorStackIndex = 1, this._currentColor = 15;
	}
	push(e, t, n) {
		this._renderer.renderPipes.batch.break(n);
		let r = this._colorStack;
		r[this._colorStackIndex] = r[this._colorStackIndex - 1] & e.mask;
		let i = this._colorStack[this._colorStackIndex];
		i !== this._currentColor && (this._currentColor = i, n.add({
			renderPipeId: "colorMask",
			colorMask: i,
			canBundle: !1
		})), this._colorStackIndex++;
	}
	pop(e, t, n) {
		this._renderer.renderPipes.batch.break(n);
		let r = this._colorStack;
		this._colorStackIndex--;
		let i = r[this._colorStackIndex - 1];
		i !== this._currentColor && (this._currentColor = i, n.add({
			renderPipeId: "colorMask",
			colorMask: i,
			canBundle: !1
		}));
	}
	execute(e) {}
	destroy() {
		this._renderer = null, this._colorStack = null;
	}
};
W.extension = {
	type: [n.CanvasPipes],
	name: "colorMask"
};
// node_modules/pixi.js/lib/rendering/mask/stencil/CanvasStencilMaskPipe.mjs
function se(e, t, n, r, i, a) {
	a = Math.max(0, Math.min(a, Math.min(r, i) / 2)), e.moveTo(t + a, n), e.lineTo(t + r - a, n), e.quadraticCurveTo(t + r, n, t + r, n + a), e.lineTo(t + r, n + i - a), e.quadraticCurveTo(t + r, n + i, t + r - a, n + i), e.lineTo(t + a, n + i), e.quadraticCurveTo(t, n + i, t, n + i - a), e.lineTo(t, n + a), e.quadraticCurveTo(t, n, t + a, n);
}
function ce(e, t) {
	switch (t.type) {
		case "rectangle":
			e.rect(t.x, t.y, t.width, t.height);
			break;
		case "roundedRectangle":
			se(e, t.x, t.y, t.width, t.height, t.radius);
			break;
		case "circle":
			e.moveTo(t.x + t.radius, t.y), e.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
			break;
		case "ellipse":
			e.ellipse ? (e.moveTo(t.x + t.halfWidth, t.y), e.ellipse(t.x, t.y, t.halfWidth, t.halfHeight, 0, 0, Math.PI * 2)) : (e.save(), e.translate(t.x, t.y), e.scale(t.halfWidth, t.halfHeight), e.moveTo(1, 0), e.arc(0, 0, 1, 0, Math.PI * 2), e.restore());
			break;
		case "triangle":
			e.moveTo(t.x, t.y), e.lineTo(t.x2, t.y2), e.lineTo(t.x3, t.y3), e.closePath();
			break;
		default: {
			let n = t.points;
			if (!n?.length) break;
			e.moveTo(n[0], n[1]);
			for (let t = 2; t < n.length; t += 2) e.lineTo(n[t], n[t + 1]);
			t.closePath && e.closePath();
		}
	}
}
function le(e, t, n) {
	let r = [], i = [], a = [];
	if (!A[t.type]?.build(t, r)) return !1;
	let o = t.closePath ?? !0;
	R(r, n, !1, o, i, a);
	for (let t = 0; t < a.length; t += 3) {
		let n = a[t] * 2, r = a[t + 1] * 2, o = a[t + 2] * 2;
		e.moveTo(i[n], i[n + 1]), e.lineTo(i[r], i[r + 1]), e.lineTo(i[o], i[o + 1]), e.closePath();
	}
	return !0;
}
function ue(e, t) {
	if (!t?.length) return !1;
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (!r?.shape) continue;
		let i = r.transform, a = i && !i.isIdentity();
		a && (e.save(), e.transform(i.a, i.b, i.c, i.d, i.tx, i.ty)), ce(e, r.shape), a && e.restore();
	}
	return !0;
}
var G = class {
	constructor(e) {
		this._warnedMaskTypes = /* @__PURE__ */ new Set(), this._canvasMaskStack = [], this._renderer = e;
	}
	push(e, t, n) {
		this._renderer.renderPipes.batch.break(n), n.add({
			renderPipeId: "stencilMask",
			action: "pushMaskBegin",
			mask: e,
			inverse: t._maskOptions.inverse,
			canBundle: !1
		});
	}
	pop(e, t, n) {
		this._renderer.renderPipes.batch.break(n), n.add({
			renderPipeId: "stencilMask",
			action: "popMaskEnd",
			mask: e,
			inverse: t._maskOptions.inverse,
			canBundle: !1
		});
	}
	execute(e) {
		if (e.action !== "pushMaskBegin" && e.action !== "popMaskEnd") return;
		let t = this._renderer, n = t.canvasContext, r = n?.activeContext;
		if (!r) return;
		if (e.action === "popMaskEnd") {
			this._canvasMaskStack.pop() && r.restore();
			return;
		}
		e.inverse && this._warnOnce("inverse", "CanvasRenderer: inverse masks are not supported on Canvas2D; ignoring inverse flag.");
		let i = e.mask.mask;
		if (!(i instanceof H)) {
			this._warnOnce("nonGraphics", "CanvasRenderer: only Graphics masks are supported in Canvas2D; skipping mask."), this._canvasMaskStack.push(!1);
			return;
		}
		let a = i.context?.instructions;
		if (!a?.length) {
			this._canvasMaskStack.push(!1);
			return;
		}
		r.save(), n.setContextTransform(i.groupTransform, (t._roundPixels | i._roundPixels) === 1), r.beginPath();
		let o = !1, s = !1;
		for (let e = 0; e < a.length; e++) {
			let t = a[e], n = t.action;
			if (n !== "fill" && n !== "stroke") continue;
			let i = t.data, c = i?.path?.shapePath;
			if (!c?.shapePrimitives?.length) continue;
			let l = n === "stroke", m = c.shapePrimitives;
			for (let e = 0; e < m.length; e++) {
				let t = m[e];
				if (!t?.shape) continue;
				let n = t.transform, a = n && !n.isIdentity();
				a && (r.save(), r.transform(n.a, n.b, n.c, n.d, n.tx, n.ty)), l && i.style ? o = le(r, t.shape, i.style) || o : (ce(r, t.shape), s = ue(r, t.holes) || s, o = !0), a && r.restore();
			}
		}
		o ? (s ? r.clip("evenodd") : r.clip(), this._canvasMaskStack.push(!0)) : (r.restore(), this._canvasMaskStack.push(!1));
	}
	destroy() {
		this._renderer = null, this._warnedMaskTypes = null, this._canvasMaskStack = null;
	}
	_warnOnce(e, t) {
		this._warnedMaskTypes.has(e) || (this._warnedMaskTypes.add(e), d(t));
	}
};
G.extension = {
	type: [n.CanvasPipes],
	name: "stencilMask"
};
// node_modules/pixi.js/lib/rendering/renderers/canvas/utils/mapCanvasBlendModesToPixi.mjs
var K = "source-over";
function de() {
	let e = w(), t = /* @__PURE__ */ Object.create(null);
	return t.inherit = K, t.none = K, t.normal = "source-over", t.add = "lighter", t.multiply = e ? "multiply" : K, t.screen = e ? "screen" : K, t.overlay = e ? "overlay" : K, t.darken = e ? "darken" : K, t.lighten = e ? "lighten" : K, t["color-dodge"] = e ? "color-dodge" : K, t["color-burn"] = e ? "color-burn" : K, t["hard-light"] = e ? "hard-light" : K, t["soft-light"] = e ? "soft-light" : K, t.difference = e ? "difference" : K, t.exclusion = e ? "exclusion" : K, t.saturation = e ? "saturation" : K, t.color = e ? "color" : K, t.luminosity = e ? "luminosity" : K, t["linear-burn"] = e ? "color-burn" : K, t["linear-dodge"] = e ? "color-dodge" : K, t["linear-light"] = e ? "hard-light" : K, t["pin-light"] = e ? "hard-light" : K, t["vivid-light"] = e ? "hard-light" : K, t["hard-mix"] = K, t.negation = e ? "difference" : K, t["normal-npm"] = t.normal, t["add-npm"] = t.add, t["screen-npm"] = t.screen, t.erase = "destination-out", t.subtract = K, t.divide = K, t.min = K, t.max = K, t;
}
// node_modules/pixi.js/lib/rendering/renderers/canvas/CanvasContextSystem.mjs
var et = new N(), q = class {
	constructor(e) {
		this.activeResolution = 1, this.smoothProperty = "imageSmoothingEnabled", this.blendModes = de(), this._activeBlendMode = "normal", this._projTransform = null, this._outerBlend = !1, this._warnedBlendModes = /* @__PURE__ */ new Set(), this._renderer = e;
	}
	resolutionChange(e) {
		this.activeResolution = e;
	}
	init() {
		let e = this._renderer.background.alpha < 1;
		if (this.rootContext = this._renderer.canvas.getContext("2d", { alpha: e }), this.activeContext = this.rootContext, this.activeResolution = this._renderer.resolution, !this.rootContext.imageSmoothingEnabled) {
			let e = this.rootContext;
			e.webkitImageSmoothingEnabled ? this.smoothProperty = "webkitImageSmoothingEnabled" : e.mozImageSmoothingEnabled ? this.smoothProperty = "mozImageSmoothingEnabled" : e.oImageSmoothingEnabled ? this.smoothProperty = "oImageSmoothingEnabled" : e.msImageSmoothingEnabled && (this.smoothProperty = "msImageSmoothingEnabled");
		}
	}
	setContextTransform(e, t, n, r) {
		let i = r ? N.IDENTITY : this._renderer.globalUniforms.globalUniformData?.worldTransformMatrix || N.IDENTITY, a = et;
		a.copyFrom(i), a.append(e);
		let o = this._projTransform, s = this.activeResolution;
		if (n ||= s, o) {
			let e = N.shared;
			e.copyFrom(a), e.prepend(o), a = e;
		}
		t ? this.activeContext.setTransform(a.a * n, a.b * n, a.c * n, a.d * n, a.tx * s | 0, a.ty * s | 0) : this.activeContext.setTransform(a.a * n, a.b * n, a.c * n, a.d * n, a.tx * s, a.ty * s);
	}
	clear(e, t) {
		let n = this.activeContext, r = this._renderer;
		if (n.clearRect(0, 0, r.width, r.height), e) {
			let i = o.shared.setValue(e);
			n.globalAlpha = t ?? i.alpha, n.fillStyle = i.toHex(), n.fillRect(0, 0, r.width, r.height), n.globalAlpha = 1;
		}
	}
	setBlendMode(e) {
		if (this._activeBlendMode === e) return;
		this._activeBlendMode = e, this._outerBlend = !1;
		let t = this.blendModes[e];
		t ? this.activeContext.globalCompositeOperation = t : (this._warnedBlendModes.has(e) || (console.warn(`CanvasRenderer: blend mode "${e}" is not supported in Canvas2D; falling back to "source-over".`), this._warnedBlendModes.add(e)), this.activeContext.globalCompositeOperation = "source-over");
	}
	destroy() {
		this.rootContext = null, this.activeContext = null, this._warnedBlendModes.clear();
	}
};
q.extension = {
	type: [n.CanvasSystem],
	name: "canvasContext"
};
// node_modules/pixi.js/lib/rendering/renderers/canvas/CanvasLimitsSystem.mjs
var J = class {
	constructor() {
		this.maxTextures = 16, this.maxBatchableTextures = 16, this.maxUniformBindings = 0, this.minUniformBufferOffsetAlignment = 0;
	}
	init() {}
};
J.extension = {
	type: [n.CanvasSystem],
	name: "limits"
};
// node_modules/pixi.js/lib/scene/graphics/canvas/CanvasGraphicsAdaptor.mjs
var tt = "#808080", v = new N(), nt = new N(), rt = new N(), X = new N(), it = new N();
function at(e, t, n) {
	e.beginPath();
	for (let r = 0; r < n.length; r += 3) {
		let i = n[r] * 2, a = n[r + 1] * 2, o = n[r + 2] * 2;
		e.moveTo(t[i], t[i + 1]), e.lineTo(t[a], t[a + 1]), e.lineTo(t[o], t[o + 1]), e.closePath();
	}
	e.fill();
}
function ot(e, t, n, r, i, a) {
	a = Math.max(0, Math.min(a, Math.min(r, i) / 2)), e.moveTo(t + a, n), e.lineTo(t + r - a, n), e.quadraticCurveTo(t + r, n, t + r, n + a), e.lineTo(t + r, n + i - a), e.quadraticCurveTo(t + r, n + i, t + r - a, n + i), e.lineTo(t + a, n + i), e.quadraticCurveTo(t, n + i, t, n + i - a), e.lineTo(t, n + a), e.quadraticCurveTo(t, n, t + a, n);
}
function Z(e, t) {
	switch (t.type) {
		case "rectangle":
			e.rect(t.x, t.y, t.width, t.height);
			break;
		case "roundedRectangle":
			ot(e, t.x, t.y, t.width, t.height, t.radius);
			break;
		case "circle":
			e.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
			break;
		case "ellipse":
			e.ellipse ? e.ellipse(t.x, t.y, t.halfWidth, t.halfHeight, 0, 0, Math.PI * 2) : (e.save(), e.translate(t.x, t.y), e.scale(t.halfWidth, t.halfHeight), e.arc(0, 0, 1, 0, Math.PI * 2), e.restore());
			break;
		case "triangle":
			e.moveTo(t.x, t.y), e.lineTo(t.x2, t.y2), e.lineTo(t.x3, t.y3), e.closePath();
			break;
		default: {
			let n = t.points;
			if (!n?.length) break;
			e.moveTo(n[0], n[1]);
			for (let t = 2; t < n.length; t += 2) e.lineTo(n[t], n[t + 1]);
			t.closePath && e.closePath();
		}
	}
}
function st(e, t) {
	if (!t?.length) return !1;
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (!r?.shape) continue;
		let i = r.transform, a = i && !i.isIdentity();
		a && (e.save(), e.transform(i.a, i.b, i.c, i.d, i.tx, i.ty)), Z(e, r.shape), a && e.restore();
	}
	return !0;
}
function ct(e, t, n, r) {
	let i = e.fill;
	if (i instanceof D) {
		i.buildGradient();
		let a = i.texture;
		if (a) {
			let o = T.getTintedPattern(a, t), s = n ? X.copyFrom(n).scale(a.source.pixelWidth, a.source.pixelHeight) : X.copyFrom(i.transform);
			return r && !e.textureSpace && s.append(r), T.applyPatternTransform(o, s), o;
		}
	}
	if (i instanceof ie) {
		let e = T.getTintedPattern(i.texture, t);
		return T.applyPatternTransform(e, i.transform, !1), e;
	}
	let a = e.texture;
	if (a && a !== l.WHITE) {
		if (!a.source.resource) return tt;
		let r = T.getTintedPattern(a, t), i = e.matrix;
		if (n) {
			let { resolution: e } = a.source;
			if (i = X.copyFrom(n), a.rotate) {
				let { uvs: t, orig: n } = a;
				i.prepend(it.set(t.x1 - t.x0, t.y1 - t.y0, t.x3 - t.x0, t.y3 - t.y0, t.x0, t.y0).invert()).scale(n.width * e, n.height * e);
			} else i.scale(a.source.pixelWidth, a.source.pixelHeight).translate(-a.frame.x * e, -a.frame.y * e);
		}
		return T.applyPatternTransform(r, i), r;
	}
	return function(e) {
		return `#${(e & 0xffffff).toString(16).padStart(6, "0")}`;
	}(t);
}
var Q = class {
	constructor() {
		this.shader = null;
	}
	contextChange(e) {}
	execute(e, t) {
		let n = e.renderer, r = n.canvasContext, i = r.activeContext, o = t.groupTransform, s = n.globalUniforms.globalUniformData?.worldColor ?? 0xffffffff, c = t.groupColorAlpha, m = (s >>> 24 & 255) / 255, d = (c >>> 24 & 255) / 255, f = n.filter?.alphaMultiplier ?? 1, N = m * d * f;
		if (N <= 0) return;
		let I = s & 0xffffff, g = c & 0xffffff, _ = ne(a(g, I)), Y = n._roundPixels | t._roundPixels;
		i.save(), r.setContextTransform(o, Y === 1), r.setBlendMode(t.groupBlendMode);
		let y = t.context.instructions;
		for (let e = 0; e < y.length; e++) {
			let t = y[e];
			if (t.action === "texture") {
				let e = t.data, n = e.image, s = n ? T.getCanvasSource(n) : null;
				if (!s) continue;
				let c = e.alpha * N;
				if (c <= 0) continue;
				let l = a(e.style, _);
				i.globalAlpha = c;
				let m = s;
				l !== 0xffffff && (m = T.getTintedCanvas({ texture: n }, l));
				let d = n.frame, f = n.source._resolution ?? n.source.resolution ?? 1, I = d.x * f, g = d.y * f, y = d.width * f, j = d.height * f;
				m !== s && (I = 0, g = 0);
				let k = e.transform, S = k && !k.isIdentity(), z = n.rotate;
				S || z ? (v.copyFrom(o), S && v.append(k), z && M.matrixAppendRotationInv(v, z, e.dx, e.dy, e.dw, e.dh), r.setContextTransform(v, Y === 1)) : r.setContextTransform(o, Y === 1), i.drawImage(m, I, g, m === s ? y : m.width, m === s ? j : m.height, z ? 0 : e.dx, z ? 0 : e.dy, e.dw, e.dh), (S || z) && r.setContextTransform(o, Y === 1);
				continue;
			}
			let n = t.data, s = n?.path?.shapePath;
			if (!s?.shapePrimitives?.length) continue;
			let c = n.style, m = a(c.color, _), d = c.alpha * N;
			if (d <= 0) continue;
			let f = t.action === "stroke";
			i.globalAlpha = d, f && (i.lineWidth = c.width, i.lineCap = c.cap, i.lineJoin = c.join, i.miterLimit = c.miterLimit);
			let I = s.shapePrimitives;
			if (!f && n.hole?.shapePath?.shapePrimitives?.length) {
				let e = I[I.length - 1];
				e.holes = n.hole.shapePath.shapePrimitives;
			}
			for (let e = 0; e < I.length; e++) {
				let t = I[e];
				if (!t?.shape) continue;
				let n = t.transform, r = n && !n.isIdentity(), a = c.texture && c.texture !== l.WHITE, s = c.textureSpace === "global" ? n : null, d = ct(c, m, a ? ae(nt, c, t.shape, s) : null, r ? rt.copyFrom(o).append(n) : o);
				if (r && (i.save(), i.transform(n.a, n.b, n.c, n.d, n.tx, n.ty)), f) {
					if (c.alignment !== .5 && !c.pixelLine) {
						let e = [], n = [], r = [];
						if (A[t.shape.type]?.build(t.shape, e)) {
							let a = t.shape.closePath ?? !0;
							R(e, c, !1, a, n, r), i.fillStyle = d, at(i, n, r);
						} else i.strokeStyle = d, i.beginPath(), Z(i, t.shape), i.stroke();
					} else i.strokeStyle = d, i.beginPath(), Z(i, t.shape), i.stroke();
				} else i.fillStyle = d, i.beginPath(), Z(i, t.shape), st(i, t.holes) ? i.fill("evenodd") : i.fill();
				r && i.restore();
			}
		}
		i.restore();
	}
	destroy() {
		this.shader = null;
	}
};
Q.extension = {
	type: [n.CanvasPipesAdaptor],
	name: "graphics"
};
// node_modules/pixi.js/lib/rendering/renderers/canvas/renderTarget/CanvasRenderTargetAdaptor.mjs
var lt = class {
	init(e, t) {
		this._renderer = e, this._renderTargetSystem = t;
	}
	initGpuRenderTarget(e) {
		let t = e.colorTexture, { canvas: n, context: r } = this._ensureCanvas(t);
		return {
			canvas: n,
			context: r,
			width: n.width,
			height: n.height
		};
	}
	resizeGpuRenderTarget(e) {
		let t = e.colorTexture, { canvas: n } = this._ensureCanvas(t);
		n.width = e.pixelWidth, n.height = e.pixelHeight;
	}
	startRenderPass(e, t, n, r) {
		let i = this._renderTargetSystem.getGpuRenderTarget(e);
		this._renderer.canvasContext.activeContext = i.context, this._renderer.canvasContext.activeResolution = e.resolution, t && this.clear(e, t, n, r);
	}
	clear(e, t, n, r) {
		let i = this._renderTargetSystem.getGpuRenderTarget(e).context, a = r || {
			x: 0,
			y: 0,
			width: e.pixelWidth,
			height: e.pixelHeight
		};
		if (i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(a.x, a.y, a.width, a.height), n) {
			let e = o.shared.setValue(n);
			e.alpha > 0 && (i.globalAlpha = e.alpha, i.fillStyle = e.toHex(), i.fillRect(a.x, a.y, a.width, a.height), i.globalAlpha = 1);
		}
	}
	finishRenderPass() {}
	copyToTexture(e, t, n, r, i) {
		let a = this._renderTargetSystem.getGpuRenderTarget(e).canvas, o = t.source, { context: s } = this._ensureCanvas(o), c = i?.x ?? 0, l = i?.y ?? 0;
		return s.drawImage(a, n.x, n.y, r.width, r.height, c, l, r.width, r.height), o.update(), t;
	}
	copyDepthTexture(e, t, n, r, i) {
		d("[CanvasRenderTargetAdaptor] copyDepthTexture is not supported in the canvas renderer");
	}
	destroyGpuRenderTarget(e) {}
	_ensureCanvas(e) {
		let t = e.resource;
		t && ee.test(t) || (t = m.get().createCanvas(e.pixelWidth, e.pixelHeight), e.resource = t), (t.width !== e.pixelWidth || t.height !== e.pixelHeight) && (t.width = e.pixelWidth, t.height = e.pixelHeight);
		let n = t.getContext("2d");
		return {
			canvas: t,
			context: n
		};
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/canvas/renderTarget/CanvasRenderTargetSystem.mjs
$ = class extends S {
	constructor(e) {
		super(e), this.adaptor = new lt(), this.adaptor.init(e, this);
	}
};
$.extension = {
	type: [n.CanvasSystem],
	name: "renderTarget"
};
// node_modules/pixi.js/lib/rendering/renderers/canvas/texture/CanvasTextureSystem.mjs
var ut = class {
	constructor(e) {}
	init() {}
	initSource(e) {}
	generateCanvas(e) {
		let t = m.get().createCanvas(), n = t.getContext("2d"), r = T.getCanvasSource(e);
		if (!r) return t;
		let i = e.frame, a = e.source._resolution ?? e.source.resolution ?? 1, o = i.x * a, s = i.y * a, c = i.width * a, l = i.height * a;
		return t.width = Math.ceil(c), t.height = Math.ceil(l), n.drawImage(r, o, s, c, l, 0, 0, c, l), t;
	}
	getPixels(e) {
		let t = this.generateCanvas(e);
		return {
			pixels: t.getContext("2d", { willReadFrequently: !0 }).getImageData(0, 0, t.width, t.height).data,
			width: t.width,
			height: t.height
		};
	}
	destroy() {}
};
ut.extension = {
	type: [n.CanvasSystem],
	name: "texture"
};
// node_modules/pixi.js/lib/rendering/renderers/canvas/CanvasRenderer.mjs
var dt = /* @__PURE__ */ e({ CanvasRenderer: () => cn }), en = [
	...y,
	q,
	J,
	ut,
	$
], tn = [
	k,
	g,
	r,
	j,
	I,
	G,
	W,
	_
], nn = [oe, Q], rn = [], an = [], on = [], sn = [];
t.handleByNamedList(n.CanvasSystem, rn), t.handleByNamedList(n.CanvasPipes, an), t.handleByNamedList(n.CanvasPipesAdaptor, on), t.handleByNamedList(n.CanvasLoader, sn), t.add(...en, ...tn, ...nn);
var cn = class extends Y {
	constructor() {
		let e = {
			name: "canvas",
			type: u.CANVAS,
			systems: rn,
			renderPipes: an,
			renderPipeAdaptors: on,
			loaders: sn
		};
		super(e);
	}
};
export { x as _, lt as a, q as c, W as d, oe as f, C as g, B as h, $ as i, de as l, V as m, dt as n, Q as o, H as p, ut as r, J as s, cn as t, G as u, L as v };
