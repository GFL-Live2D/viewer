import { d as e } from "./CanvasPool-D1jCDNDS.js";
import { p as t } from "./adapter-D7RgPSWs.js";
// node_modules/pixi.js/lib/rendering/batcher/gpu/getTextureBatchBindGroup.mjs
var n = {};
function r(r, i, a) {
	let o = 0x811c9dc5;
	for (let e = 0; e < i; e++) o ^= r[e].uid, o = Math.imul(o, 16777619), o >>>= 0;
	return n[o] || function(r, i, a, o) {
		let s = {}, c = 0;
		for (let e = 0; e < o; e++) {
			let n = e < i ? r[e] : t.EMPTY.source;
			s[c++] = n.source, s[c++] = n.style;
		}
		let l = new e(s);
		return n[a] = l, l;
	}(r, i, o, a);
}
export { r as t };
