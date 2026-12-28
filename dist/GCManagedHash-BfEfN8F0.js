import { A as i, l as e, u, w as ne, z as t } from "./adapter-D7RgPSWs.js";
import { M as a, T as o, c as s, f, g, o as l, r as d, s as c } from "./CanvasPool-D1jCDNDS.js";
// node_modules/pixi.js/lib/utils/data/ViewableBuffer.mjs
var p = class {
	constructor(e) {
		this.rawBinaryData = typeof e == "number" ? new ArrayBuffer(e) : e instanceof Uint8Array ? e.buffer : e, this.uint32View = new Uint32Array(this.rawBinaryData), this.float32View = new Float32Array(this.rawBinaryData), this.size = this.rawBinaryData.byteLength;
	}
	get int8View() {
		return this._int8View ||= new Int8Array(this.rawBinaryData), this._int8View;
	}
	get uint8View() {
		return this._uint8View ||= new Uint8Array(this.rawBinaryData), this._uint8View;
	}
	get int16View() {
		return this._int16View ||= new Int16Array(this.rawBinaryData), this._int16View;
	}
	get int32View() {
		return this._int32View ||= new Int32Array(this.rawBinaryData), this._int32View;
	}
	get float64View() {
		return this._float64Array ||= new Float64Array(this.rawBinaryData), this._float64Array;
	}
	get bigUint64View() {
		return this._bigUint64Array ||= new BigUint64Array(this.rawBinaryData), this._bigUint64Array;
	}
	view(e) {
		return this[`${e}View`];
	}
	destroy() {
		this.rawBinaryData = null, this.uint32View = null, this.float32View = null, this.uint16View = null, this._int8View = null, this._uint8View = null, this._int16View = null, this._int32View = null, this._float64Array = null, this._bigUint64Array = null;
	}
	static sizeOf(e) {
		switch (e) {
			case "int8":
			case "uint8": return 1;
			case "int16":
			case "uint16": return 2;
			case "int32":
			case "uint32":
			case "float32": return 4;
			default: throw Error(`${e} isn't a valid view type`);
		}
	}
};
// node_modules/pixi.js/lib/rendering/renderers/shared/buffer/utils/fastCopy.mjs
function m(e, t, n, r) {
	if (n ??= 0, r ??= Math.min(e.byteLength - n, t.byteLength), !(n & 7) && !(r & 7)) {
		let i = r / 8;
		new Float64Array(t, 0, i).set(new Float64Array(e, n, i));
	} else if (!(n & 3) && !(r & 3)) {
		let i = r / 4;
		new Float32Array(t, 0, i).set(new Float32Array(e, n, i));
	} else new Uint8Array(t).set(new Uint8Array(e, n, r));
}
// node_modules/pixi.js/lib/rendering/renderers/shared/state/const.mjs
var h = {
	normal: "normal-npm",
	add: "add-npm",
	screen: "screen-npm"
}, n = /* @__PURE__ */ ((e) => (e[e.DISABLED = 0] = "DISABLED", e[e.RENDERING_MASK_ADD = 1] = "RENDERING_MASK_ADD", e[e.MASK_ACTIVE = 2] = "MASK_ACTIVE", e[e.INVERSE_MASK_ACTIVE = 3] = "INVERSE_MASK_ACTIVE", e[e.RENDERING_MASK_REMOVE = 4] = "RENDERING_MASK_REMOVE", e[e.NONE = 5] = "NONE", e))(n || {});
// node_modules/pixi.js/lib/rendering/renderers/shared/state/getAdjustedBlendModeBlend.mjs
function _(e, t) {
	return t.alphaMode === "no-premultiply-alpha" && h[e] || e;
}
// node_modules/pixi.js/lib/rendering/batcher/gl/utils/checkMaxIfStatementsInShader.mjs
var v = "precision mediump float;\nvoid main(void){\nfloat test = 0.1;\n%forloop%\ngl_FragColor = vec4(0.0);\n}";
function y(e) {
	let t = "";
	for (let n = 0; n < e; ++n) n > 0 && (t += "\nelse "), n < e - 1 && (t += `if(test == ${n}.0){}`);
	return t;
}
function b(e, t) {
	if (e === 0) throw Error("Invalid value of `0` passed to `checkMaxIfStatementsInShader`");
	let n = t.createShader(t.FRAGMENT_SHADER);
	try {
		for (;;) {
			let r = v.replace(/%forloop%/gi, y(e));
			if (t.shaderSource(n, r), t.compileShader(n), !t.getShaderParameter(n, t.COMPILE_STATUS)) e = e / 2 | 0;
			else break;
		}
	} finally {
		t.deleteShader(n);
	}
	return e;
}
// node_modules/pixi.js/lib/rendering/batcher/gl/utils/maxRecommendedTextures.mjs
var x = null;
function S() {
	if (x) return x;
	let e = a();
	return x = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), x = b(x, e), e.getExtension("WEBGL_lose_context")?.loseContext(), x;
}
// node_modules/pixi.js/lib/rendering/batcher/shared/BatchTextureArray.mjs
var ee = class {
	constructor() {
		this.ids = /* @__PURE__ */ Object.create(null), this.textures = [], this.count = 0;
	}
	clear() {
		for (let e = 0; e < this.count; e++) {
			let t = this.textures[e];
			this.textures[e] = null, this.ids[t.uid] = null;
		}
		this.count = 0;
	}
}, 
// node_modules/pixi.js/lib/rendering/batcher/shared/Batcher.mjs
C = class {
	constructor() {
		this.renderPipeId = "batch", this.action = "startBatch", this.start = 0, this.size = 0, this.textures = new ee(), this.blendMode = "normal", this.topology = "triangle-strip", this.canBundle = !0;
	}
	destroy() {
		this.textures = null, this.gpuBindGroup = null, this.bindGroup = null, this.batcher = null, this.elements = null;
	}
}, w = [], T = 0;
e.register({ clear: () => {
	if (w.length > 0) for (let e of w) e && e.destroy();
	w.length = 0, T = 0;
} });
function te() {
	return T > 0 ? w[--T] : new C();
}
function E(e) {
	e.elements = null, w[T++] = e;
}
var D = 0, r = class e {
	constructor(t) {
		this.uid = i("batcher"), this.dirty = !0, this.batchIndex = 0, this.batches = [], this._elements = [], (t = {
			...e.defaultOptions,
			...t
		}).maxTextures || (ne("v8.8.0", "maxTextures is a required option for Batcher now, please pass it in the options"), t.maxTextures = S());
		let { maxTextures: n, attributesInitialSize: r, indicesInitialSize: a } = t;
		this.attributeBuffer = new p(r * 4), this.indexBuffer = new Uint16Array(a), this.maxTextures = n;
	}
	begin() {
		this.elementSize = 0, this.elementStart = 0, this.indexSize = 0, this.attributeSize = 0;
		for (let e = 0; e < this.batchIndex; e++) E(this.batches[e]);
		this.batchIndex = 0, this._batchIndexStart = 0, this._batchIndexSize = 0, this.dirty = !0;
	}
	add(e) {
		this._elements[this.elementSize++] = e, e._indexStart = this.indexSize, e._attributeStart = this.attributeSize, e._batcher = this, this.indexSize += e.indexSize, this.attributeSize += e.attributeSize * this.vertexSize;
	}
	checkAndUpdateTexture(e, t) {
		let n = e._batch.textures.ids[t._source.uid];
		return !n && n !== 0 ? !1 : (e._textureId = n, e.texture = t, !0);
	}
	updateElement(e) {
		this.dirty = !0;
		let t = this.attributeBuffer;
		e.packAsQuad ? this.packQuadAttributes(e, t.float32View, t.uint32View, e._attributeStart, e._textureId) : this.packAttributes(e, t.float32View, t.uint32View, e._attributeStart, e._textureId);
	}
	break(e) {
		let t = this._elements;
		if (!t[this.elementStart]) return;
		let n = te(), r = n.textures;
		r.clear();
		let i = t[this.elementStart], a = _(i.blendMode, i.texture._source), o = i.topology;
		this.attributeSize * 4 > this.attributeBuffer.size && this._resizeAttributeBuffer(this.attributeSize * 4), this.indexSize > this.indexBuffer.length && this._resizeIndexBuffer(this.indexSize);
		let s = this.attributeBuffer.float32View, f = this.attributeBuffer.uint32View, g = this.indexBuffer, l = this._batchIndexSize, d = this._batchIndexStart, c = "startBatch", p = [], m = this.maxTextures;
		for (let i = this.elementStart; i < this.elementSize; ++i) {
			let h = t[i];
			t[i] = null;
			let u = h.texture._source, v = _(h.blendMode, u), y = a !== v || o !== h.topology;
			u._batchTick === D && !y ? (h._textureId = u._textureBindLocation, l += h.indexSize, h.packAsQuad ? (this.packQuadAttributes(h, s, f, h._attributeStart, h._textureId), this.packQuadIndex(g, h._indexStart, h._attributeStart / this.vertexSize)) : (this.packAttributes(h, s, f, h._attributeStart, h._textureId), this.packIndex(h, g, h._indexStart, h._attributeStart / this.vertexSize)), h._batch = n, p.push(h)) : ((r.count >= m || y) && (this._finishBatch(n, d, l - d, r, a, o, e, c, p), c = "renderBatch", d = l, a = v, o = h.topology, n = te(), (r = n.textures).clear(), p = [], ++D), u._batchTick = D, h._textureId = u._textureBindLocation = r.count, r.ids[u.uid] = r.count, r.textures[r.count++] = u, h._batch = n, p.push(h), l += h.indexSize, h.packAsQuad ? (this.packQuadAttributes(h, s, f, h._attributeStart, h._textureId), this.packQuadIndex(g, h._indexStart, h._attributeStart / this.vertexSize)) : (this.packAttributes(h, s, f, h._attributeStart, h._textureId), this.packIndex(h, g, h._indexStart, h._attributeStart / this.vertexSize)));
		}
		r.count > 0 && (this._finishBatch(n, d, l - d, r, a, o, e, c, p), d = l, ++D), this.elementStart = this.elementSize, this._batchIndexStart = d, this._batchIndexSize = l;
	}
	_finishBatch(e, t, n, r, i, a, o, s, f) {
		e.gpuBindGroup = null, e.bindGroup = null, e.action = s, e.batcher = this, e.textures = r, e.blendMode = i, e.topology = a, e.start = t, e.size = n, e.elements = f, ++D, this.batches[this.batchIndex++] = e, o.add(e);
	}
	finish(e) {
		this.break(e);
	}
	ensureAttributeBuffer(e) {
		e * 4 <= this.attributeBuffer.size || this._resizeAttributeBuffer(e * 4);
	}
	ensureIndexBuffer(e) {
		e <= this.indexBuffer.length || this._resizeIndexBuffer(e);
	}
	_resizeAttributeBuffer(e) {
		let t = new p(Math.max(e, this.attributeBuffer.size * 2));
		m(this.attributeBuffer.rawBinaryData, t.rawBinaryData), this.attributeBuffer = t;
	}
	_resizeIndexBuffer(e) {
		let t = this.indexBuffer, n = Math.max(e, t.length * 1.5);
		n += n % 2;
		let r = n > 65535 ? new Uint32Array(n) : new Uint16Array(n);
		if (r.BYTES_PER_ELEMENT !== t.BYTES_PER_ELEMENT) for (let e = 0; e < t.length; e++) r[e] = t[e];
		else m(t.buffer, r.buffer);
		this.indexBuffer = r;
	}
	packQuadIndex(e, t, n) {
		e[t] = n + 0, e[t + 1] = n + 1, e[t + 2] = n + 2, e[t + 3] = n + 0, e[t + 4] = n + 2, e[t + 5] = n + 3;
	}
	packIndex(e, t, n, r) {
		let i = e.indices, a = e.indexSize, o = e.indexOffset, s = e.attributeOffset;
		for (let e = 0; e < a; e++) t[n++] = r + i[e + o] - s;
	}
	destroy(e = {}) {
		if (this.batches !== null) {
			for (let e = 0; e < this.batchIndex; e++) E(this.batches[e]);
			this.batches = null, this.geometry.destroy(!0), this.geometry = null, e.shader && (this.shader?.destroy(), this.shader = null);
			for (let e = 0; e < this._elements.length; e++) this._elements[e] && (this._elements[e]._batch = null);
			this._elements = null, this.indexBuffer = null, this.attributeBuffer.destroy(), this.attributeBuffer = null;
		}
	}
};
r.defaultOptions = {
	maxTextures: null,
	attributesInitialSize: 4,
	indicesInitialSize: 6
};
var O = r, 
// node_modules/pixi.js/lib/rendering/batcher/shared/BatchGeometry.mjs
re = /* @__PURE__ */ new Float32Array(1), ie = /* @__PURE__ */ new Uint32Array(1), k = class extends d {
	constructor() {
		let e = new l({
			data: re,
			label: "attribute-batch-buffer",
			usage: c.VERTEX | c.COPY_DST,
			shrinkToFit: !1
		}), t = new l({
			data: ie,
			label: "index-batch-buffer",
			usage: c.INDEX | c.COPY_DST,
			shrinkToFit: !1
		});
		super({
			attributes: {
				aPosition: {
					buffer: e,
					format: "float32x2",
					stride: 24,
					offset: 0
				},
				aUV: {
					buffer: e,
					format: "float32x2",
					stride: 24,
					offset: 8
				},
				aColor: {
					buffer: e,
					format: "unorm8x4",
					stride: 24,
					offset: 16
				},
				aTextureIdAndRound: {
					buffer: e,
					format: "uint16x2",
					stride: 24,
					offset: 20
				}
			},
			indexBuffer: t
		});
	}
};
// node_modules/pixi.js/lib/rendering/high-shader/compiler/utils/addBits.mjs
function A(e, t, n) {
	if (e) for (let r in e) {
		let i = t[r.toLocaleLowerCase()];
		if (i) {
			let t = e[r];
			r === "header" && (t = t.replace(/@in\s+[^;]+;\s*/g, "").replace(/@out\s+[^;]+;\s*/g, "")), n && i.push(`//----${n}----//`), i.push(t);
		} else u(`${r} placement hook does not exist in shader`);
	}
}
// node_modules/pixi.js/lib/rendering/high-shader/compiler/utils/compileHooks.mjs
var ae = /\{\{(.*?)\}\}/g;
function j(e) {
	let t = {};
	return (e.match(ae)?.map((e) => e.replace(/[{()}]/g, "")) ?? []).forEach((e) => {
		t[e] = [];
	}), t;
}
// node_modules/pixi.js/lib/rendering/high-shader/compiler/utils/compileInputs.mjs
function M(e, t) {
	let n, r = /@in\s+([^;]+);/g;
	for (; (n = r.exec(e)) !== null;) t.push(n[1]);
}
function N(e, t, n = !1) {
	let r = [];
	M(t, r), e.forEach((e) => {
		e.header && M(e.header, r);
	}), n && r.sort();
	let i = r.map((e, t) => `       @location(${t}) ${e},`).join("\n"), a = t.replace(/@in\s+[^;]+;\s*/g, "");
	return a = a.replace("{{in}}", `
${i}
`);
}
// node_modules/pixi.js/lib/rendering/high-shader/compiler/utils/compileOutputs.mjs
function P(e, t) {
	let n, r = /@out\s+([^;]+);/g;
	for (; (n = r.exec(e)) !== null;) t.push(n[1]);
}
function F(e, t) {
	let n = [];
	P(t, n), e.forEach((e) => {
		e.header && P(e.header, n);
	});
	let r = 0, i = n.sort().map((e) => e.indexOf("builtin") > -1 ? e : `@location(${r++}) ${e}`).join(",\n"), a = n.sort().map((e) => `       var ${e.replace(/@.*?\s+/g, "")};`).join("\n"), o = `return VSOutput(
            ${n.sort().map((e) => ` ${function(e) {
		let t = /\b(\w+)\s*:/g.exec(e);
		return t ? t[1] : "";
	}(e)}`).join(",\n")});`, s = t.replace(/@out\s+[^;]+;\s*/g, "");
	return s = s.replace("{{struct}}", `
${i}
`), s = s.replace("{{start}}", `
${a}
`), s = s.replace("{{return}}", `
${o}
`);
}
// node_modules/pixi.js/lib/rendering/high-shader/compiler/utils/injectBits.mjs
function I(e, t) {
	let n = e;
	for (let e in t) {
		let r = t[e];
		n = r.join("\n").length ? n.replace(`{{${e}}}`, `//-----${e} START-----//
${r.join("\n")}
//----${e} FINISH----//`) : n.replace(`{{${e}}}`, "");
	}
	return n;
}
// node_modules/pixi.js/lib/rendering/high-shader/compiler/compileHighShader.mjs
var L = /* @__PURE__ */ Object.create(null), R = /* @__PURE__ */ new Map(), oe = 0;
function z({ template: e, bits: t }) {
	let n = V(e, t);
	if (L[n]) return L[n];
	let { vertex: r, fragment: i } = function(e, t) {
		let n = t.map((e) => e.vertex).filter((e) => !!e), r = t.map((e) => e.fragment).filter((e) => !!e), i = N(n, e.vertex, !0);
		i = F(n, i);
		let a = N(r, e.fragment, !0);
		return {
			vertex: i,
			fragment: a
		};
	}(e, t);
	return L[n] = H(r, i, t), L[n];
}
function B({ template: e, bits: t }) {
	let n = V(e, t);
	return L[n] || (L[n] = H(e.vertex, e.fragment, t)), L[n];
}
function V(e, t) {
	return t.map((e) => (R.has(e) || R.set(e, oe++), R.get(e))).sort((e, t) => e - t).join("-") + e.vertex + e.fragment;
}
function H(e, t, n) {
	let r = j(e), i = j(t);
	return n.forEach((e) => {
		A(e.vertex, r, e.name), A(e.fragment, i, e.name);
	}), {
		vertex: I(e, r),
		fragment: I(t, i)
	};
}
// node_modules/pixi.js/lib/rendering/high-shader/defaultProgramTemplate.mjs
var U = "\n    @in aPosition: vec2<f32>;\n    @in aUV: vec2<f32>;\n\n    @out @builtin(position) vPosition: vec4<f32>;\n    @out vUV : vec2<f32>;\n    @out vColor : vec4<f32>;\n\n    {{header}}\n\n    struct VSOutput {\n        {{struct}}\n    };\n\n    @vertex\n    fn main( {{in}} ) -> VSOutput {\n\n        var worldTransformMatrix = globalUniforms.uWorldTransformMatrix;\n        var modelMatrix = mat3x3<f32>(\n            1.0, 0.0, 0.0,\n            0.0, 1.0, 0.0,\n            0.0, 0.0, 1.0\n          );\n        var position = aPosition;\n        var uv = aUV;\n\n        {{start}}\n\n        vColor = vec4<f32>(1., 1., 1., 1.);\n\n        {{main}}\n\n        vUV = uv;\n\n        var modelViewProjectionMatrix = globalUniforms.uProjectionMatrix * worldTransformMatrix * modelMatrix;\n\n        vPosition =  vec4<f32>((modelViewProjectionMatrix *  vec3<f32>(position, 1.0)).xy, 0.0, 1.0);\n\n        vColor *= globalUniforms.uWorldColorAlpha;\n\n        {{end}}\n\n        {{return}}\n    };\n", W = "\n    @in vUV : vec2<f32>;\n    @in vColor : vec4<f32>;\n\n    {{header}}\n\n    @fragment\n    fn main(\n        {{in}}\n      ) -> @location(0) vec4<f32> {\n\n        {{start}}\n\n        var outColor:vec4<f32>;\n\n        {{main}}\n\n        var finalColor:vec4<f32> = outColor * vColor;\n\n        {{end}}\n\n        return finalColor;\n      };\n", se = "\n    in vec2 aPosition;\n    in vec2 aUV;\n\n    out vec4 vColor;\n    out vec2 vUV;\n\n    {{header}}\n\n    void main(void){\n\n        mat3 worldTransformMatrix = uWorldTransformMatrix;\n        mat3 modelMatrix = mat3(\n            1.0, 0.0, 0.0,\n            0.0, 1.0, 0.0,\n            0.0, 0.0, 1.0\n          );\n        vec2 position = aPosition;\n        vec2 uv = aUV;\n\n        {{start}}\n\n        vColor = vec4(1.);\n\n        {{main}}\n\n        vUV = uv;\n\n        mat3 modelViewProjectionMatrix = uProjectionMatrix * worldTransformMatrix * modelMatrix;\n\n        gl_Position = vec4((modelViewProjectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n\n        vColor *= uWorldColorAlpha;\n\n        {{end}}\n    }\n", G = "\n\n    in vec4 vColor;\n    in vec2 vUV;\n\n    out vec4 finalColor;\n\n    {{header}}\n\n    void main(void) {\n\n        {{start}}\n\n        vec4 outColor;\n\n        {{main}}\n\n        finalColor = outColor * vColor;\n\n        {{end}}\n    }\n", 
// node_modules/pixi.js/lib/rendering/high-shader/shader-bits/globalUniformsBit.mjs
K = {
	name: "global-uniforms-bit",
	vertex: { header: "\n        struct GlobalUniforms {\n            uProjectionMatrix:mat3x3<f32>,\n            uWorldTransformMatrix:mat3x3<f32>,\n            uWorldColorAlpha: vec4<f32>,\n            uResolution: vec2<f32>,\n        }\n\n        @group(0) @binding(0) var<uniform> globalUniforms : GlobalUniforms;\n        " }
}, ce = {
	name: "global-uniforms-ubo-bit",
	vertex: { header: "\n          uniform globalUniforms {\n            mat3 uProjectionMatrix;\n            mat3 uWorldTransformMatrix;\n            vec4 uWorldColorAlpha;\n            vec2 uResolution;\n          };\n        " }
}, q = {
	name: "global-uniforms-bit",
	vertex: { header: "\n          uniform mat3 uProjectionMatrix;\n          uniform mat3 uWorldTransformMatrix;\n          uniform vec4 uWorldColorAlpha;\n          uniform vec2 uResolution;\n        " }
};
// node_modules/pixi.js/lib/rendering/high-shader/compileHighShaderToProgram.mjs
function J({ bits: e, name: t }) {
	let n = z({
		template: {
			fragment: W,
			vertex: U
		},
		bits: [K, ...e]
	});
	return g.from({
		name: t,
		vertex: {
			source: n.vertex,
			entryPoint: "main"
		},
		fragment: {
			source: n.fragment,
			entryPoint: "main"
		}
	});
}
function Y({ bits: e, name: t }) {
	return new o({
		name: t,
		...B({
			template: {
				vertex: se,
				fragment: G
			},
			bits: [q, ...e]
		})
	});
}
// node_modules/pixi.js/lib/rendering/high-shader/shader-bits/colorBit.mjs
var le = {
	name: "color-bit",
	vertex: {
		header: "\n            @in aColor: vec4<f32>;\n        ",
		main: "\n            vColor *= vec4<f32>(aColor.rgb * aColor.a, aColor.a);\n        "
	}
}, ue = {
	name: "color-bit",
	vertex: {
		header: "\n            in vec4 aColor;\n        ",
		main: "\n            vColor *= vec4(aColor.rgb * aColor.a, aColor.a);\n        "
	}
}, 
// node_modules/pixi.js/lib/rendering/high-shader/shader-bits/generateTextureBatchBit.mjs
X = {};
function de(e) {
	return X[e] || (X[e] = {
		name: "texture-batch-bit",
		vertex: {
			header: "\n                @in aTextureIdAndRound: vec2<u32>;\n                @out @interpolate(flat) vTextureId : u32;\n            ",
			main: "\n                vTextureId = aTextureIdAndRound.y;\n            ",
			end: "\n                if(aTextureIdAndRound.x == 1)\n                {\n                    vPosition = vec4<f32>(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);\n                }\n            "
		},
		fragment: {
			header: `
                @in @interpolate(flat) vTextureId: u32;

                ${function(e) {
				let t = [];
				if (e === 1) t.push("@group(1) @binding(0) var textureSource1: texture_2d<f32>;"), t.push("@group(1) @binding(1) var textureSampler1: sampler;");
				else {
					let n = 0;
					for (let r = 0; r < e; r++) t.push(`@group(1) @binding(${n++}) var textureSource${r + 1}: texture_2d<f32>;`), t.push(`@group(1) @binding(${n++}) var textureSampler${r + 1}: sampler;`);
				}
				return t.join("\n");
			}(e)}
            `,
			main: `
                var uvDx = dpdx(vUV);
                var uvDy = dpdy(vUV);

                ${function(e) {
				let t = [];
				if (e === 1) t.push("outColor = textureSampleGrad(textureSource1, textureSampler1, vUV, uvDx, uvDy);");
				else {
					t.push("switch vTextureId {");
					for (let n = 0; n < e; n++) n === e - 1 ? t.push("  default:{") : t.push(`  case ${n}:{`), t.push(`      outColor = textureSampleGrad(textureSource${n + 1}, textureSampler${n + 1}, vUV, uvDx, uvDy);`), t.push("      break;}");
					t.push("}");
				}
				return t.join("\n");
			}(e)}
            `
		}
	}), X[e];
}
var Z = {};
function et(e) {
	return Z[e] || (Z[e] = {
		name: "texture-batch-bit",
		vertex: {
			header: "\n                in vec2 aTextureIdAndRound;\n                out float vTextureId;\n\n            ",
			main: "\n                vTextureId = aTextureIdAndRound.y;\n            ",
			end: "\n                if(aTextureIdAndRound.x == 1.)\n                {\n                    gl_Position.xy = roundPixels(gl_Position.xy, uResolution);\n                }\n            "
		},
		fragment: {
			header: `
                in float vTextureId;

                uniform sampler2D uTextures[${e}];

            `,
			main: `

                ${function(e) {
				let t = [];
				for (let n = 0; n < e; n++) n > 0 && t.push("else"), n < e - 1 && t.push(`if(vTextureId < ${n}.5)`), t.push("{"), t.push(`	outColor = texture(uTextures[${n}], vUV);`), t.push("}");
				return t.join("\n");
			}(e)}
            `
		}
	}), Z[e];
}
// node_modules/pixi.js/lib/rendering/high-shader/shader-bits/roundPixelsBit.mjs
var tt = {
	name: "round-pixels-bit",
	vertex: { header: "\n            fn roundPixels(position: vec2<f32>, targetSize: vec2<f32>) -> vec2<f32>\n            {\n                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;\n            }\n        " }
}, nt = {
	name: "round-pixels-bit",
	vertex: { header: "\n            vec2 roundPixels(vec2 position, vec2 targetSize)\n            {\n                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;\n            }\n        " }
}, 
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/getBatchSamplersUniformGroup.mjs
rt = {};
function it(e) {
	let t = rt[e];
	if (t) return t;
	let n = new Int32Array(e);
	for (let t = 0; t < e; t++) n[t] = t;
	return t = rt[e] = new f({ uTextures: {
		value: n,
		type: "i32",
		size: e
	} }, { isStatic: !0 });
}
// node_modules/pixi.js/lib/rendering/batcher/shared/DefaultShader.mjs
var Q = class extends s {
	constructor(e) {
		let t = Y({
			name: "batch",
			bits: [
				ue,
				et(e),
				nt
			]
		}), n = J({
			name: "batch",
			bits: [
				le,
				de(e),
				tt
			]
		});
		super({
			glProgram: t,
			gpuProgram: n,
			resources: { batchSamplers: it(e) }
		}), this.maxTextures = e;
	}
}, 
// node_modules/pixi.js/lib/rendering/batcher/shared/DefaultBatcher.mjs
$ = null, at = class e extends O {
	constructor(t) {
		super(t), this.geometry = new k(), this.name = e.extension.name, this.vertexSize = 6, $ ??= new Q(t.maxTextures), this.shader = $;
	}
	packAttributes(e, t, n, r, i) {
		let a = i << 16 | e.roundPixels & 65535, o = e.transform, s = o.a, f = o.b, g = o.c, l = o.d, d = o.tx, c = o.ty, { positions: p, uvs: m } = e, h = e.color, u = e.attributeOffset, _ = u + e.attributeSize;
		for (let e = u; e < _; e++) {
			let i = e * 2, o = p[i], u = p[i + 1];
			t[r++] = s * o + g * u + d, t[r++] = l * u + f * o + c, t[r++] = m[i], t[r++] = m[i + 1], n[r++] = h, n[r++] = a;
		}
	}
	packQuadAttributes(e, t, n, r, i) {
		let a = e.texture, o = e.transform, s = o.a, f = o.b, g = o.c, l = o.d, d = o.tx, c = o.ty, p = e.bounds, m = p.maxX, h = p.minX, u = p.maxY, _ = p.minY, v = a.uvs, y = e.color, b = i << 16 | e.roundPixels & 65535;
		t[r + 0] = s * h + g * _ + d, t[r + 1] = l * _ + f * h + c, t[r + 2] = v.x0, t[r + 3] = v.y0, n[r + 4] = y, n[r + 5] = b, t[r + 6] = s * m + g * _ + d, t[r + 7] = l * _ + f * m + c, t[r + 8] = v.x1, t[r + 9] = v.y1, n[r + 10] = y, n[r + 11] = b, t[r + 12] = s * m + g * u + d, t[r + 13] = l * u + f * m + c, t[r + 14] = v.x2, t[r + 15] = v.y2, n[r + 16] = y, n[r + 17] = b, t[r + 18] = s * h + g * u + d, t[r + 19] = l * u + f * h + c, t[r + 20] = v.x3, t[r + 21] = v.y3, n[r + 22] = y, n[r + 23] = b;
	}
	_updateMaxTextures(e) {
		this.shader.maxTextures !== e && ($ = new Q(e), this.shader = $);
	}
	destroy() {
		this.shader = null, super.destroy();
	}
};
at.extension = {
	type: [t.Batcher],
	name: "default"
};
var ot = at, 
// node_modules/pixi.js/lib/utils/data/GCManagedHash.mjs
st = class {
	constructor(e) {
		this.items = /* @__PURE__ */ Object.create(null);
		let { renderer: t, type: n, onUnload: r, priority: i, name: a } = e;
		this._renderer = t, t.gc.addResourceHash(this, "items", n, i ?? 0), this._onUnload = r, this.name = a;
	}
	add(e) {
		return !this.items[e.uid] && (this.items[e.uid] = e, e.once("unload", this.remove, this), e._gcLastUsed = this._renderer.gc.now, !0);
	}
	remove(e, ...t) {
		if (!this.items[e.uid]) return;
		let n = e._gpuData[this._renderer.uid];
		n && (this._onUnload?.(e, ...t), e.off("unload", this.remove, this), n.destroy(), e._gpuData[this._renderer.uid] = null, this.items[e.uid] = null);
	}
	removeAll(...e) {
		Object.values(this.items).forEach((t) => t && this.remove(t, ...e));
	}
	destroy(...e) {
		this.removeAll(...e), this.items = /* @__PURE__ */ Object.create(null), this._renderer = null, this._onUnload = null;
	}
};
export { ee as A, F as C, k as D, A as E, n as F, m as I, p as L, b as M, _ as N, C as O, h as P, I as S, j as T, G as _, tt as a, z as b, et as c, Y as d, J as f, W as g, ce as h, it as i, S as j, O as k, le as l, q as m, ot as n, nt as o, K as p, Q as r, de as s, st as t, ue as u, U as v, N as w, B as x, se as y };
