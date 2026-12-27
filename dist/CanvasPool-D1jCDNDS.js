import { A as i, E, R, f as ae, l as e, r as a, t as o, u, w as c, x, y } from "./adapter-D7RgPSWs.js";
// node_modules/pixi.js/lib/rendering/renderers/shared/utils/createIdFromString.mjs
var d = /* @__PURE__ */ Object.create(null), ee = /* @__PURE__ */ Object.create(null);
function f(e, t) {
	let n = ee[e];
	return n === void 0 && (d[t] === void 0 && (d[t] = 1), ee[e] = n = d[t]++), n;
}
// node_modules/pixi.js/lib/rendering/renderers/shared/shader/utils/stripShaderComments.mjs
function p(e) {
	return e.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/extractFragmentOutputMaskFromGlProgram.mjs
var m = /* @__PURE__ */ RegExp("(?:layout\\s*\\(\\s*location\\s*=\\s*(\\d+)\\s*\\)\\s*)?\\bout\\s+(?:(?:highp|mediump|lowp)\\s+)?\\w+\\s+\\w+\\s*(?:\\[\\s*(\\d+)\\s*\\])?\\s*;", "g");
function h(e) {
	if (!e.includes("#version 300 es")) return e.includes("gl_FragData") ? null : 1;
	let t = p(e), n = 0, r;
	for (; (r = m.exec(t)) !== null;) {
		let e = r[1] === void 0 ? 0 : parseInt(r[1], 10), t = r[2] === void 0 ? 1 : parseInt(r[2], 10);
		n |= (1 << t) - 1 << e;
	}
	return m.lastIndex = 0, n || (/\bout\b/.test(t) ? null : 0);
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/getTestContext.mjs
var g;
function te() {
	return (!g || g?.isContextLost()) && (g = o.get().createCanvas().getContext("webgl", {})), g;
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/getMaxFragmentPrecision.mjs
var _;
function v() {
	if (!_) {
		_ = "mediump";
		let e = te();
		e && e.getShaderPrecisionFormat && (_ = e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision ? "highp" : "mediump");
	}
	return _;
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/preprocessors/addProgramDefines.mjs
function t(e, t, n) {
	return t ? e : n ? (e = e.replace("out vec4 finalColor;", ""), `

        #ifdef GL_ES // This checks if it is WebGL1
        #define in varying
        #define finalColor gl_FragColor
        #define texture texture2D
        #endif
        ${e}
        `) : `

        #ifdef GL_ES // This checks if it is WebGL1
        #define in attribute
        #define out varying
        #endif
        ${e}
        `;
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/preprocessors/ensurePrecision.mjs
var ne = /\buniform\s+([iu]?sampler\w+)/g, re = /\bprecision\s+\w+\s+([iu]?sampler\w+)\s*;/g, ie = {
	sampler2D: "lowp",
	samplerCube: "lowp"
};
function n(e, t, n) {
	let r = n ? t.maxSupportedFragmentPrecision : t.maxSupportedVertexPrecision;
	if (e.substring(0, 9) !== "precision") {
		let i = n ? t.requestedFragmentPrecision : t.requestedVertexPrecision;
		i === "highp" && r !== "highp" && (i = "mediump"), e = `precision ${i} float;
${e}`;
	} else r !== "highp" && e.substring(0, 15) === "precision highp" && (e = e.replace("precision highp", "precision mediump"));
	let i = t.maxSupportedFragmentPrecision === "highp" ? "highp" : "mediump";
	return function(e, t) {
		let n = /* @__PURE__ */ new Set(), r = "";
		for (let [, t] of e.matchAll(re)) n.add(t);
		for (let [, i] of e.matchAll(ne)) n.has(i) || (n.add(i), r += `precision ${ie[i] ?? t} ${i};
`);
		return r + e;
	}(e, i);
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/preprocessors/insertVersion.mjs
function r(e, t) {
	return t ? `#version 300 es
${e}` : e;
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/preprocessors/setProgramName.mjs
var oe = {}, se = {};
function ce(e, { name: t = "pixi-program" }, n = !0) {
	t = t.replace(/\s+/g, "-"), t += n ? "-fragment" : "-vertex";
	let r = n ? oe : se;
	return r[t] ? (r[t]++, t += `-${r[t]}`) : r[t] = 1, e.indexOf("#define SHADER_NAME") === -1 ? `#define SHADER_NAME ${t}
${e}` : e;
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/program/preprocessors/stripVersion.mjs
function le(e, t) {
	return t ? e.replace("#version 300 es", "") : e;
}
// node_modules/pixi.js/lib/rendering/renderers/gl/shader/GlProgram.mjs
var l = {
	stripVersion: le,
	ensurePrecision: n,
	addProgramDefines: t,
	setProgramName: ce,
	insertVersion: r
}, S = /* @__PURE__ */ Object.create(null), C = class e {
	constructor(t) {
		t = {
			...e.defaultOptions,
			...t
		};
		let n = t.fragment.indexOf("#version 300 es") !== -1, r = {
			stripVersion: n,
			ensurePrecision: {
				requestedFragmentPrecision: t.preferredFragmentPrecision,
				requestedVertexPrecision: t.preferredVertexPrecision,
				maxSupportedVertexPrecision: "highp",
				maxSupportedFragmentPrecision: v()
			},
			setProgramName: { name: t.name },
			addProgramDefines: n,
			insertVersion: n
		}, i = t.fragment, a = t.vertex;
		Object.keys(l).forEach((e) => {
			let t = r[e];
			i = l[e](i, t, !0), a = l[e](a, t, !1);
		}), this.fragment = i, this.vertex = a, this.transformFeedbackVaryings = t.transformFeedbackVaryings, this._key = f(`${this.vertex}:${this.fragment}`, "gl-program");
	}
	get fragmentOutputMask() {
		return this._fragmentOutputMask === void 0 && (this._fragmentOutputMask = h(this.fragment)), this._fragmentOutputMask;
	}
	destroy() {
		this.fragment = null, this.vertex = null, this._attributeData = null, this._uniformData = null, this._uniformBlockData = null, this.transformFeedbackVaryings = null, S[this._cacheKey] = null;
	}
	static from(t) {
		let n = `${t.vertex}:${t.fragment}`;
		return S[n] || (S[n] = new e(t), S[n]._cacheKey = n), S[n];
	}
};
C.defaultOptions = {
	preferredVertexPrecision: "highp",
	preferredFragmentPrecision: "mediump"
};
var w = C, 
// node_modules/pixi.js/lib/rendering/renderers/shared/geometry/utils/getAttributeInfoFromFormat.mjs
T = {
	uint8x2: {
		size: 2,
		stride: 2,
		normalised: !1
	},
	uint8x4: {
		size: 4,
		stride: 4,
		normalised: !1
	},
	sint8x2: {
		size: 2,
		stride: 2,
		normalised: !1
	},
	sint8x4: {
		size: 4,
		stride: 4,
		normalised: !1
	},
	unorm8x2: {
		size: 2,
		stride: 2,
		normalised: !0
	},
	unorm8x4: {
		size: 4,
		stride: 4,
		normalised: !0
	},
	snorm8x2: {
		size: 2,
		stride: 2,
		normalised: !0
	},
	snorm8x4: {
		size: 4,
		stride: 4,
		normalised: !0
	},
	uint16x2: {
		size: 2,
		stride: 4,
		normalised: !1
	},
	uint16x4: {
		size: 4,
		stride: 8,
		normalised: !1
	},
	sint16x2: {
		size: 2,
		stride: 4,
		normalised: !1
	},
	sint16x4: {
		size: 4,
		stride: 8,
		normalised: !1
	},
	unorm16x2: {
		size: 2,
		stride: 4,
		normalised: !0
	},
	unorm16x4: {
		size: 4,
		stride: 8,
		normalised: !0
	},
	snorm16x2: {
		size: 2,
		stride: 4,
		normalised: !0
	},
	snorm16x4: {
		size: 4,
		stride: 8,
		normalised: !0
	},
	float16x2: {
		size: 2,
		stride: 4,
		normalised: !1
	},
	float16x4: {
		size: 4,
		stride: 8,
		normalised: !1
	},
	float32: {
		size: 1,
		stride: 4,
		normalised: !1
	},
	float32x2: {
		size: 2,
		stride: 8,
		normalised: !1
	},
	float32x3: {
		size: 3,
		stride: 12,
		normalised: !1
	},
	float32x4: {
		size: 4,
		stride: 16,
		normalised: !1
	},
	uint32: {
		size: 1,
		stride: 4,
		normalised: !1
	},
	uint32x2: {
		size: 2,
		stride: 8,
		normalised: !1
	},
	uint32x3: {
		size: 3,
		stride: 12,
		normalised: !1
	},
	uint32x4: {
		size: 4,
		stride: 16,
		normalised: !1
	},
	sint32: {
		size: 1,
		stride: 4,
		normalised: !1
	},
	sint32x2: {
		size: 2,
		stride: 8,
		normalised: !1
	},
	sint32x3: {
		size: 3,
		stride: 12,
		normalised: !1
	},
	sint32x4: {
		size: 4,
		stride: 16,
		normalised: !1
	}
};
function s(e) {
	return T[e] ?? T.float32;
}
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/utils/extractAttributesFromGpuProgram.mjs
var ue = {
	f32: "float32",
	"vec2<f32>": "float32x2",
	"vec3<f32>": "float32x3",
	"vec4<f32>": "float32x4",
	vec2f: "float32x2",
	vec3f: "float32x3",
	vec4f: "float32x4",
	i32: "sint32",
	"vec2<i32>": "sint32x2",
	"vec3<i32>": "sint32x3",
	"vec4<i32>": "sint32x4",
	vec2i: "sint32x2",
	vec3i: "sint32x3",
	vec4i: "sint32x4",
	u32: "uint32",
	"vec2<u32>": "uint32x2",
	"vec3<u32>": "uint32x3",
	"vec4<u32>": "uint32x4",
	vec2u: "uint32x2",
	vec3u: "uint32x3",
	vec4u: "uint32x4",
	bool: "uint32",
	"vec2<bool>": "uint32x2",
	"vec3<bool>": "uint32x3",
	"vec4<bool>": "uint32x4"
}, D = /@location\((\d+)\)\s+([a-zA-Z0-9_]+)\s*:\s*([a-zA-Z0-9_<>]+)(?:,|\s|\)|$)/g;
function O(e, t) {
	let n;
	for (; (n = D.exec(e)) !== null;) {
		let e = ue[n[3]] ?? "float32";
		t[n[2]] = {
			location: parseInt(n[1], 10),
			format: e,
			stride: s(e).stride,
			offset: 0,
			instance: !1,
			start: 0
		};
	}
	D.lastIndex = 0;
}
function k({ source: e, entryPoint: t }) {
	let n = {}, r = p(e), i = r.indexOf(`fn ${t}(`);
	if (i === -1) return n;
	let a = r.indexOf("->", i);
	if (a === -1) return n;
	let o = r.substring(i, a);
	if (O(o, n), Object.keys(n).length === 0) {
		let e = o.match(/\(\s*\w+\s*:\s*(\w+)/);
		if (e) {
			let t = e[1], i = RegExp(`struct\\s+${t}\\s*\\{([^}]+)\\}`, "s"), a = r.match(i);
			a && O(a[1], n);
		}
	}
	return n;
}
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/utils/extractFragmentOutputMaskFromGpuProgram.mjs
var A = /@location\(\s*(\d+)\s*\)/g;
function j(e) {
	let t = 0, n;
	for (; (n = A.exec(e)) !== null;) t |= 1 << parseInt(n[1], 10);
	return A.lastIndex = 0, t;
}
function M({ source: e, entryPoint: t }) {
	if (!t) return null;
	let n = p(e), r = RegExp(`fn\\s+${t}\\s*\\(`).exec(n);
	if (!r) return null;
	let i = 1, a = r.index + r[0].length;
	for (; a < n.length && i > 0;) {
		let e = n[a++];
		e === "(" ? i++ : e === ")" && i--;
	}
	let o = n.indexOf("{", a);
	if (o === -1) return null;
	let u = n.substring(a, o).trim();
	if (!u.startsWith("->")) return 0;
	let c = u.substring(2).trim();
	if (c.startsWith("@builtin")) return 0;
	if (c.startsWith("@location")) return j(c);
	if (!/^\w+$/.test(c)) return null;
	let x = RegExp(`struct\\s+${c}\\s*\\{([^}]*)\\}`).exec(n);
	return x ? j(x[1]) : null;
}
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/utils/extractStructAndGroups.mjs
function N(e) {
	let t = /(^|[^/])@(group|binding)\(\d+\)[^;]+;/g, n = /@group\((\d+)\)/, r = /@binding\((\d+)\)/, i = /var(<[^>]+>)? (\w+)/, a = /:\s*([\w<>]+)/, o = /struct\s+(\w+)\s*{([^}]+)}/g, u = /(\w+)\s*:\s*([\w\<\>]+)/g, c = /struct\s+(\w+)/, x = e.match(t)?.map((e) => {
		let t = e.match(i), o = t?.[1] ?? "", u;
		return o === "<uniform>" ? u = "uniform" : o.startsWith("<storage") && (u = "storage"), {
			group: parseInt(e.match(n)[1], 10),
			binding: parseInt(e.match(r)[1], 10),
			name: t[2],
			accessMode: u,
			type: e.match(a)[1]
		};
	});
	return x ? {
		groups: x,
		structs: e.match(o)?.map((e) => {
			let t = e.match(c)[1], n = e.match(u).reduce((e, t) => {
				let [n, r] = t.split(":");
				return e[n.trim()] = r.trim(), e;
			}, {});
			return n ? {
				name: t,
				members: n
			} : null;
		}).filter(({ name: e }) => x.some((t) => t.type === e || t.type.includes(`<${e}>`))) ?? []
	} : {
		groups: [],
		structs: []
	};
}
// node_modules/pixi.js/lib/rendering/renderers/shared/shader/const.mjs
var P = /* @__PURE__ */ ((e) => (e[e.VERTEX = 1] = "VERTEX", e[e.FRAGMENT = 2] = "FRAGMENT", e[e.COMPUTE = 4] = "COMPUTE", e))(P || {});
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/utils/generateGpuLayoutGroups.mjs
function F(e) {
	return e.endsWith("<u32>") ? "uint" : e.endsWith("<i32>") ? "sint" : "float";
}
function I({ groups: e }) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		t[r.group] || (t[r.group] = []), r.accessMode === "uniform" ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			buffer: { type: "uniform" }
		}) : r.accessMode === "storage" ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			buffer: { type: "read-only-storage" }
		}) : r.type === "sampler" ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			sampler: { type: "filtering" }
		}) : r.type === "sampler_comparison" ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			sampler: { type: "comparison" }
		}) : r.type === "texture_2d" || r.type.startsWith("texture_2d<") ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			texture: {
				sampleType: F(r.type),
				viewDimension: "2d",
				multisampled: !1
			}
		}) : r.type === "texture_depth_2d" ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			texture: {
				sampleType: "depth",
				viewDimension: "2d",
				multisampled: !1
			}
		}) : r.type === "texture_depth_2d_array" ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			texture: {
				sampleType: "depth",
				viewDimension: "2d-array",
				multisampled: !1
			}
		}) : r.type === "texture_2d_array" || r.type.startsWith("texture_2d_array<") ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			texture: {
				sampleType: F(r.type),
				viewDimension: "2d-array",
				multisampled: !1
			}
		}) : r.type === "texture_3d" || r.type.startsWith("texture_3d<") ? t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			texture: {
				sampleType: F(r.type),
				viewDimension: "3d",
				multisampled: !1
			}
		}) : (r.type === "texture_cube" || r.type.startsWith("texture_cube<")) && t[r.group].push({
			binding: r.binding,
			visibility: P.VERTEX | P.FRAGMENT,
			texture: {
				sampleType: F(r.type),
				viewDimension: "cube",
				multisampled: !1
			}
		});
	}
	for (let e = 0; e < t.length; e++) t[e] || (t[e] = []);
	return t;
}
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/utils/generateLayoutHash.mjs
function L({ groups: e }) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		t[r.group] || (t[r.group] = {}), t[r.group][r.name] = r.binding;
	}
	return t;
}
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/utils/removeStructAndGroupDuplicates.mjs
function de(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
	return {
		structs: [...e.structs, ...t.structs].filter((e) => !n.has(e.name) && (n.add(e.name), !0)),
		groups: [...e.groups, ...t.groups].filter((e) => {
			let t = `${e.name}-${e.binding}`;
			return !r.has(t) && (r.add(t), !0);
		})
	};
}
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/GpuProgram.mjs
var b = /* @__PURE__ */ Object.create(null), z = class e {
	constructor(e) {
		this._layoutKey = 0, this._attributeLocationsKey = 0;
		let { fragment: t, vertex: n, layout: r, gpuLayout: i, name: a } = e;
		if (this.name = a, this.fragment = t, this.vertex = n, t.source === n.source) {
			let e = N(t.source);
			this.structsAndGroups = e;
		} else {
			let e = N(n.source), r = N(t.source);
			this.structsAndGroups = de(e, r);
		}
		this.layout = r ?? L(this.structsAndGroups), this.gpuLayout = i ?? I(this.structsAndGroups), this.autoAssignGlobalUniforms = this.layout[0]?.globalUniforms !== void 0, this.autoAssignLocalUniforms = this.layout[1]?.localUniforms !== void 0, this._generateProgramKey();
	}
	_generateProgramKey() {
		let { vertex: e, fragment: t } = this, n = e.source + t.source + e.entryPoint + t.entryPoint;
		this._layoutKey = f(n, "program");
	}
	get attributeData() {
		return this._attributeData ??= k(this.vertex), this._attributeData;
	}
	get fragmentOutputMask() {
		return this._fragmentOutputMask === void 0 && (this._fragmentOutputMask = M(this.fragment)), this._fragmentOutputMask;
	}
	destroy() {
		this.gpuLayout = null, this.layout = null, this.structsAndGroups = null, this.fragment = null, this.vertex = null, b[this._cacheKey] = null;
	}
	static from(t) {
		let n = `${t.vertex.source}:${t.fragment.source}:${t.fragment.entryPoint}:${t.vertex.entryPoint}`;
		return b[n] || (b[n] = new e(t), b[n]._cacheKey = n), b[n];
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/shared/shader/types.mjs
B = [
	"f32",
	"i32",
	"u32",
	"vec2<f32>",
	"vec3<f32>",
	"vec4<f32>",
	"mat2x2<f32>",
	"mat3x3<f32>",
	"mat4x4<f32>",
	"mat3x2<f32>",
	"mat4x2<f32>",
	"mat2x3<f32>",
	"mat4x3<f32>",
	"mat2x4<f32>",
	"mat3x4<f32>",
	"vec2<i32>",
	"vec3<i32>",
	"vec4<i32>",
	"vec2<u32>",
	"vec3<u32>",
	"vec4<u32>"
], V = B.reduce((e, t) => (e[t] = !0, e), {});
// node_modules/pixi.js/lib/rendering/renderers/shared/shader/utils/getDefaultUniformValue.mjs
function H(e, t) {
	switch (e) {
		case "f32": return 0;
		case "vec2<f32>": return new Float32Array(2 * t);
		case "vec3<f32>": return new Float32Array(3 * t);
		case "vec4<f32>": return new Float32Array(4 * t);
		case "mat2x2<f32>": return new Float32Array([
			1,
			0,
			0,
			1
		]);
		case "mat3x3<f32>": return new Float32Array([
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		]);
		case "mat4x4<f32>": return new Float32Array([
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
	}
	return null;
}
// node_modules/pixi.js/lib/rendering/renderers/shared/shader/UniformGroup.mjs
var U = class e extends R {
	constructor(t, n) {
		super(), this.uid = i("uniform"), this._resourceType = "uniformGroup", this._resourceId = i("resource"), this.isUniformGroup = !0, this._dirtyId = 0, this.destroyed = !1, n = {
			...e.defaultOptions,
			...n
		}, this.uniformStructures = t;
		let r = {};
		for (let e in t) {
			let n = t[e];
			if (n.name = e, n.size = n.size ?? 1, !V[n.type]) {
				let e = n.type.match(/^array<(\w+(?:<\w+>)?),\s*(\d+)>$/);
				if (e) {
					let [, t, r] = e;
					throw Error(`Uniform type ${n.type} is not supported. Use type: '${t}', size: ${r} instead.`);
				}
				throw Error(`Uniform type ${n.type} is not supported. Supported uniform types are: ${B.join(", ")}`);
			}
			n.value ??= H(n.type, n.size), r[e] = n.value;
		}
		this.uniforms = r, this._dirtyId = 1, this.ubo = n.ubo, this.isStatic = n.isStatic, this._signature = f(Object.keys(r).map((e) => `${e}-${t[e].type}`).join("-"), "uniform-group");
	}
	get buffer() {
		return this._buffer;
	}
	set buffer(e) {
		this._buffer !== e && (this._buffer?.off("change", this.onBufferChange, this), this._buffer = e, e?.on("change", this.onBufferChange, this));
	}
	get _gcLastUsed() {
		return this._buffer?._gcLastUsed ?? -1;
	}
	set _gcLastUsed(e) {
		this._buffer && (this._buffer._gcLastUsed = e);
	}
	onBufferChange() {
		this._resourceId = i("resource"), this.emit("change", this);
	}
	update() {
		this._dirtyId++;
	}
};
U.defaultOptions = {
	ubo: !1,
	isStatic: !1
};
var W = U;
// node_modules/pixi.js/lib/rendering/renderers/gpu/shader/BindGroup.mjs
function G(e, t) {
	let n = Math.imul(t + 0x9e3779b9, 0x85ebca6b) ^ Math.imul(e + 1, 0xc2b2ae35);
	return n ^= n >>> 16, n = Math.imul(n, 0x7feb352d), n ^= n >>> 15, (n = Math.imul(n, 0x846ca68b)) ^ n >>> 16;
}
function K(e, t) {
	let n = Math.imul(t + 0x7f4a7c15, 668265263) ^ Math.imul(e + 374761393, 0x9e3779b1);
	return n ^= n >>> 15, n = Math.imul(n, 739982445), n ^= n >>> 12, (n = Math.imul(n, 695872825)) ^ n >>> 15;
}
var q = class {
	constructor(e) {
		this.resources = /* @__PURE__ */ Object.create(null), this._resourceKeysValue = null, this._touchKeysValue = null, this._syncKeysValue = null, this._keyLow = 0, this._keyHigh = 0, this._gpuEntry = null, this._gpuEntryLayoutKey = -1, this._keyedIds = [], this.layout = null;
		let t = 0;
		for (let n in e) {
			t === 0 && !/^\d/.test(n) && (this.layout = {}), this.layout && (this.layout[n] = t);
			let r = e[n];
			r && this.setResource(r, t), t++;
		}
	}
	get _resourceKeys() {
		return this._resourceKeysValue ??= Object.keys(this.resources).map(Number), this._resourceKeysValue;
	}
	setResource(e, t) {
		typeof t == "string" && (t = this._bindingOf(t));
		let n = this.resources[t];
		e !== n && (n && n.off?.("change", this.onResourceChange, this), e.on?.("change", this.onResourceChange, this), this.setResourceUnwatched(e, t));
	}
	setResourceUnwatched(e, t) {
		let n = this.resources[t];
		if (e === n) {
			let n = e._resourceId;
			this._keyedIds[t] !== n && this._rekey(t, n);
			return;
		}
		let r = e._resourceId;
		n?._resourceType !== e._resourceType && (this._touchKeysValue = null, this._syncKeysValue = null), n === void 0 ? (this._resourceKeysValue = null, this._keyLow ^= G(t, r), this._keyHigh ^= K(t, r), this._keyedIds[t] = r, this._gpuEntry = null) : this._keyedIds[t] !== r && this._rekey(t, r), this.resources[t] = e;
	}
	_rekey(e, t) {
		let n = this._keyedIds[e];
		this._keyLow ^= G(e, n) ^ G(e, t), this._keyHigh ^= K(e, n) ^ K(e, t), this._keyedIds[e] = t, this._gpuEntry = null;
	}
	getResource(e) {
		return this.resources[typeof e == "string" ? this._bindingOf(e) : e];
	}
	_bindingOf(e) {
		let t = this.layout?.[e];
		if (t === void 0) throw Error(`[BindGroup] no binding named '${e}' in this group`);
		return t;
	}
	_touch(e) {
		let t = this.resources, n = this._touchKeys;
		for (let r = 0; r < n.length; r++) {
			let i = t[n[r]];
			i && (i._gcLastUsed = e);
		}
	}
	get _touchKeys() {
		return this._touchKeysValue ??= this._resourceKeys.filter((e) => this.resources[e]?._resourceType !== "textureSampler"), this._touchKeysValue;
	}
	get _syncKeys() {
		return this._syncKeysValue ??= this._resourceKeys.filter((e) => this.resources[e]?._resourceType === "uniformGroup"), this._syncKeysValue;
	}
	destroy() {
		let e = this.resources;
		for (let t in e) e[t]?.off?.("change", this.onResourceChange, this);
		this.resources = null, this._resourceKeysValue = null, this._touchKeysValue = null, this._syncKeysValue = null, this._gpuEntry = null;
	}
	onResourceChange(e) {
		let t = this.resources;
		if (!t) return;
		let n = this._resourceKeys, r = e.destroyed;
		for (let i = 0; i < n.length; i++) {
			let a = n[i];
			t[a] === e && (r && (t[a] = null), this._rekey(a, r ? -1 : e._resourceId));
		}
		r && u(`[BindGroup] a '${e._resourceType}' was destroyed while still bound to a shader. Remove it from the shader before destroying it.`);
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/types.mjs
J = /* @__PURE__ */ ((e) => (e[e.WEBGL = 1] = "WEBGL", e[e.WEBGPU = 2] = "WEBGPU", e[e.CANVAS = 4] = "CANVAS", e[e.BOTH = 3] = "BOTH", e))(J || {}), 
// node_modules/pixi.js/lib/rendering/renderers/shared/shader/ShaderOverrides.mjs
et = class e {
	constructor(e) {
		this.data = { ...e };
		let t = Object.keys(e).sort().map((t) => `${t}:${e[t]}`).join("|");
		this.id = f(t, "shader-overrides");
	}
	static from(t) {
		return t instanceof e ? t : new e(t);
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/shared/shader/Shader.mjs
tt = class e extends R {
	constructor(e) {
		super(), this.uid = i("shader"), this._uniformBindMap = /* @__PURE__ */ Object.create(null), this._ownedBindGroups = [], this._destroyed = !1;
		let { gpuProgram: t, glProgram: n, groups: r, resources: a, compatibleRenderers: o, groupMap: c, overrides: x } = e;
		this._overrides = x ? et.from(x) : null, this.gpuProgram = t, this.glProgram = n, o === void 0 && (o = 0, t && (o |= J.WEBGPU), n && (o |= J.WEBGL)), this.compatibleRenderers = o;
		let y = {};
		if (c) for (let e in c) for (let t in c[e]) {
			let n = c[e][t];
			y[n] = {
				group: Number(e),
				binding: Number(t),
				name: n
			};
		}
		if (!a && !r && (a = {}), a && r) throw Error("[Shader] Cannot have both resources and groups");
		if (!t && r && !c) throw Error("[Shader] No group map or WebGPU shader provided - consider using resources instead.");
		if (t && r && !c) {
			let e = t.structsAndGroups.groups;
			c = {}, e.forEach((e) => {
				c[e.group] = c[e.group] || {}, c[e.group][e.binding] = e.name, y[e.name] = e;
			});
		} else if (a) {
			r = {}, c ||= {}, t && t.structsAndGroups.groups.forEach((e) => {
				c[e.group] = c[e.group] || {}, c[e.group][e.binding] = e.name, y[e.name] = e;
			});
			let e = 0;
			for (let i in a) y[i] || (t && !n && u(`[Shader] the resource '${i}' matches no binding in the WGSL source — is the name correct?`), r[99] || (r[99] = new q(), this._ownedBindGroups.push(r[99])), y[i] = {
				group: 99,
				binding: e,
				name: i
			}, c[99] = c[99] || {}, c[99][e] = i, e++);
			for (let e in a) {
				let t = e, n = a[e];
				!n.source && !n._resourceType && (n = new W(n));
				let i = y[t];
				i && (r[i.group] || (r[i.group] = new q(), this._ownedBindGroups.push(r[i.group])), r[i.group].setResource(n, i.binding));
			}
		}
		this.groups = r, this._uniformBindMap = c, this.resources = this._buildResourceAccessor(r, y);
	}
	addResource(e, t, n) {
		var r, i;
		(r = this._uniformBindMap)[t] || (r[t] = {}), (i = this._uniformBindMap[t])[n] || (i[n] = e), this.groups[t] || (this.groups[t] = new q(), this._ownedBindGroups.push(this.groups[t]));
	}
	_buildResourceAccessor(e, t) {
		let n = {};
		for (let r in t) {
			let i = t[r];
			Object.defineProperty(n, i.name, {
				get() {
					let t = e[i.group];
					return t.getResource(t.layout ? t.layout[i.name] : i.binding);
				},
				set(t) {
					let n = e[i.group];
					n.setResource(t, n.layout ? n.layout[i.name] : i.binding);
				}
			});
		}
		return n;
	}
	destroy(e = !1) {
		this._destroyed || (this._destroyed = !0, this.emit("destroy", this), e && (this.gpuProgram?.destroy(), this.glProgram?.destroy()), this.gpuProgram = null, this.glProgram = null, this.removeAllListeners(), this._uniformBindMap = null, this._ownedBindGroups.forEach((e) => {
			e.destroy();
		}), this._ownedBindGroups = null, this.resources = null, this.groups = null, this._overrides = null);
	}
	static from(t) {
		let { gpu: n, gl: r, ...i } = t, a, o;
		return n && (a = z.from(n)), r && (o = w.from(r)), new e({
			gpuProgram: a,
			glProgram: o,
			...i
		});
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/shared/buffer/const.mjs
Y = /* @__PURE__ */ ((e) => (e[e.MAP_READ = 1] = "MAP_READ", e[e.MAP_WRITE = 2] = "MAP_WRITE", e[e.COPY_SRC = 4] = "COPY_SRC", e[e.COPY_DST = 8] = "COPY_DST", e[e.INDEX = 16] = "INDEX", e[e.VERTEX = 32] = "VERTEX", e[e.UNIFORM = 64] = "UNIFORM", e[e.STORAGE = 128] = "STORAGE", e[e.INDIRECT = 256] = "INDIRECT", e[e.QUERY_RESOLVE = 512] = "QUERY_RESOLVE", e[e.STATIC = 1024] = "STATIC", e))(Y || {}), 
// node_modules/pixi.js/lib/rendering/renderers/shared/buffer/Buffer.mjs
X = class extends R {
	constructor(e) {
		let { data: t, size: n } = e, { usage: r, label: a, shrinkToFit: o, indexFormat: u } = e;
		super(), this._gpuData = /* @__PURE__ */ Object.create(null), this._gcLastUsed = -1, this.uid = i("buffer"), this._resourceType = "buffer", this._resourceId = i("resource"), this._updateID = 1, this._updateOffset = 0, this._dataInt32 = null, this._autoGarbageCollect = !0, this.shrinkToFit = !0, this.destroyed = !1, t instanceof Array && (t = new Float32Array(t)), this._data = t, n ??= t?.byteLength;
		let c = !!t;
		this.descriptor = {
			size: n,
			usage: r,
			mappedAtCreation: c,
			label: a
		}, this.shrinkToFit = o ?? !0, this._indexFormat = u ?? "uint32";
	}
	get indexFormat() {
		return this._data ? this._data.BYTES_PER_ELEMENT === 2 ? "uint16" : "uint32" : this._indexFormat;
	}
	get _indexLength() {
		return this._data ? this._data.length : this.descriptor.size / (this._indexFormat === "uint16" ? 2 : 4);
	}
	get data() {
		return this._data;
	}
	set data(e) {
		this.setDataWithSize(e, e.length, !0);
	}
	get dataInt32() {
		return this._dataInt32 ||= new Int32Array(this.data.buffer), this._dataInt32;
	}
	get static() {
		return !!(this.descriptor.usage & Y.STATIC);
	}
	set static(e) {
		e ? this.descriptor.usage |= Y.STATIC : this.descriptor.usage &= ~Y.STATIC;
	}
	get autoGarbageCollect() {
		return this._autoGarbageCollect && !!this._data;
	}
	set autoGarbageCollect(e) {
		this._autoGarbageCollect = e;
	}
	setDataWithSize(e, t, n) {
		if (this._updateID++, this._updateSize = t * e.BYTES_PER_ELEMENT, this._updateOffset = 0, this._data === e) {
			n && this.emit("update", this);
			return;
		}
		let r = this._data;
		this._data = e, this._dataInt32 = null, !r || r.length !== e.length ? !this.shrinkToFit && r && e.byteLength < r.byteLength ? n && this.emit("update", this) : (this.descriptor.size = e.byteLength, this._resourceId = i("resource"), this.emit("change", this)) : n && this.emit("update", this);
	}
	update(e, t) {
		this._updateSize = e, this._updateOffset = t || 0, this._updateID++, this.emit("update", this);
	}
	unload() {
		this.emit("unload", this);
		for (let e in this._gpuData) this._gpuData[e]?.destroy();
		this._gpuData = /* @__PURE__ */ Object.create(null), this.destroyed || (this._resourceId = i("resource"), this.emit("change", this));
	}
	destroy() {
		this.destroyed = !0, this.unload(), this.emit("destroy", this), this.emit("change", this), this._data = null, this.descriptor = null, this.removeAllListeners();
	}
};
// node_modules/pixi.js/lib/rendering/renderers/shared/geometry/utils/ensureIsBuffer.mjs
function Z(e, t) {
	if (!(e instanceof X)) {
		let n = t ? Y.INDEX : Y.VERTEX;
		e instanceof Array && (t ? (e = new Uint32Array(e), n = Y.INDEX | Y.COPY_DST) : (e = new Float32Array(e), n = Y.VERTEX | Y.COPY_DST)), e = new X({
			data: e,
			label: t ? "index-mesh-buffer" : "vertex-mesh-buffer",
			usage: n
		});
	}
	return e;
}
// node_modules/pixi.js/lib/rendering/renderers/shared/geometry/utils/getGeometryBounds.mjs
function nt(e, t, n) {
	let r = e.getAttribute(t);
	if (!r) return n.minX = 0, n.minY = 0, n.maxX = 0, n.maxY = 0, n;
	let i = r.buffer.data, a = 1e400, o = 1e400, u = -1e400, c = -1e400, x = i.BYTES_PER_ELEMENT, y = (r.offset || 0) / x, d = (r.stride || 8) / x;
	for (let e = y; e < i.length; e += d) {
		let t = i[e], n = i[e + 1];
		t > u && (u = t), n > c && (c = n), t < a && (a = t), n < o && (o = n);
	}
	return n.minX = a, n.minY = o, n.maxX = u, n.maxY = c, n;
}
var rt = class extends R {
	constructor(e = {}) {
		super(), this._gpuData = /* @__PURE__ */ Object.create(null), this.autoGarbageCollect = !0, this._gcLastUsed = -1, this.uid = i("geometry"), this._layoutKey = 0, this.instanceCount = 1, this.indexCount = 0, this._bounds = new ae(), this._boundsDirty = !0, this._vertexCount = 0, this._vertexCountDirty = !0;
		let { attributes: t, indexBuffer: n, topology: r } = e;
		if (this.buffers = [], this.attributes = {}, t) for (let e in t) this.addAttribute(e, t[e]);
		this.instanceCount = e.instanceCount ?? 1, this.indexCount = e.indexCount ?? 0, n && this.addIndex(n), this.topology = r || "triangle-list";
	}
	onBufferUpdate() {
		this._boundsDirty = !0, this._vertexCountDirty = !0, this.emit("update", this);
	}
	getAttribute(e) {
		return this.attributes[e];
	}
	getIndex() {
		return this.indexBuffer;
	}
	getBuffer(e) {
		return this.getAttribute(e).buffer;
	}
	get vertexCount() {
		if (!this._vertexCountDirty) return this._vertexCount;
		this._vertexCountDirty = !1;
		let e = this.attributes;
		for (let t in e) {
			let n = e[t];
			if (n.instance) continue;
			let r = n.buffer;
			return this._vertexCount = r.data.length / (n.stride / 4 || n.size), this._vertexCount;
		}
		return this._vertexCount = 0, 0;
	}
	getSize() {
		return c("8.20.0", "Geometry.getSize is deprecated, please use Geometry.vertexCount instead."), this.vertexCount;
	}
	addAttribute(e, t) {
		let n = (
		// node_modules/pixi.js/lib/rendering/renderers/shared/geometry/Geometry.mjs
		function(e) {
			return (e instanceof X || Array.isArray(e) || e.BYTES_PER_ELEMENT) && (e = { buffer: e }), e.buffer = Z(e.buffer, !1), e;
		})(t);
		this.buffers.indexOf(n.buffer) === -1 && (this.buffers.push(n.buffer), n.buffer.on("update", this.onBufferUpdate, this), n.buffer.on("change", this.onBufferUpdate, this)), this.attributes[e] = n, this._vertexCountDirty = !0;
	}
	addIndex(e) {
		this.indexBuffer = Z(e, !0), this.buffers.push(this.indexBuffer);
	}
	get bounds() {
		return this._boundsDirty ? (this._boundsDirty = !1, nt(this, "aPosition", this._bounds)) : this._bounds;
	}
	unload() {
		this.emit("unload", this);
		for (let e in this._gpuData) this._gpuData[e]?.destroy();
		this._gpuData = /* @__PURE__ */ Object.create(null);
	}
	destroy(e = !1) {
		this.emit("destroy", this);
		for (let t of this.buffers) t.off("update", this.onBufferUpdate, this), t.off("change", this.onBufferUpdate, this), e && t.destroy();
		this.unload(), this.removeAllListeners(), this.attributes = null, this.buffers = null, this.indexBuffer = null, this._bounds = null;
	}
}, 
// node_modules/pixi.js/lib/rendering/renderers/shared/texture/CanvasPool.mjs
Q = 32767;
function it(e, t) {
	return (e << 17) + (t << 2);
}
var $ = class {
	constructor(e) {
		this._buckets = /* @__PURE__ */ new Map(), this._screens = new a(), this._enableFullScreen = !1, this.canvasOptions = e || {};
	}
	get enableFullScreen() {
		return c(E, "CanvasPool.enableFullScreen is no longer used, the pool sizes canvases to the screens registered with setScreenSize."), this._enableFullScreen;
	}
	set enableFullScreen(e) {
		c(E, "CanvasPool.enableFullScreen is no longer used, the pool sizes canvases to the screens registered with setScreenSize."), this._enableFullScreen = e;
	}
	_createCanvasAndContext(e, t) {
		let n = o.get().createCanvas();
		return n.width = e, n.height = t, {
			canvas: n,
			context: n.getContext("2d")
		};
	}
	getOptimalCanvasAndContext(e, t, n = 1) {
		let { width: r, height: i } = this.getOptimalSize(e, t, n);
		(r > Q || i > Q) && u(`CanvasPool: ${r}x${i} is larger than the ${Q}px pool key limit, canvases of this size may be pooled together`);
		let a = it(r, i), o = this._buckets.get(a);
		o || (o = [], this._buckets.set(a, o));
		let c = o.pop();
		return c ||= this._createCanvasAndContext(r, i);
	}
	getOptimalSize(e, t, n = 1) {
		let r = Math.ceil(e * n - 1e-6), i = Math.ceil(t * n - 1e-6), a = x(r), o = this._screens.getFittingWidth(r), u = x(i), c = this._screens.getFittingHeight(i);
		return {
			width: o === void 0 ? a : Math.min(o, a),
			height: c === void 0 ? u : Math.min(c, u)
		};
	}
	returnCanvasAndContext(e) {
		let { width: t, height: n } = e.canvas, r = this._buckets.get(it(t, n));
		r && (e.context.resetTransform(), e.context.clearRect(0, 0, t, n), r.push(e));
	}
	setScreenSize(e, t, n) {
		this._screens.set(e, t, n) && this._pruneScreenCanvases();
	}
	removeScreen(e) {
		this._screens.remove(e) && this._pruneScreenCanvases();
	}
	clear() {
		this._buckets.clear();
	}
	_pruneScreenCanvases() {
		for (let [e] of this._buckets) {
			let t = e >>> 17, n = e >>> 2 & 32767;
			(!y(t) && !this._screens.hasWidth(t) || !y(n) && !this._screens.hasHeight(n)) && this._buckets.delete(e);
		}
	}
}, at = new $();
e.register(at);
export { t as A, k as C, ce as D, le as E, f as F, te as M, h as N, r as O, p as P, M as S, w as T, de as _, Z as a, P as b, tt as c, q as d, W as f, z as g, B as h, nt as i, v as j, n as k, et as l, V as m, $ as n, X as o, H as p, rt as r, Y as s, at as t, J as u, L as v, s as w, N as x, I as y };
