export const id = 360;
export const ids = [360];
export const modules = {
  55072: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      checkShaderPackPreset: () => Kw,
      parseShaderPack: () => ow
    });
    var sw = xw(6402);

    function Kw(ww) {
      if (!ww.has("shaderPackPreset")) return;
      if (null === (0, sw.s)(ww)) throw new Error(`Unknown shaderPackPreset "${ww.get("shaderPackPreset")}" - use ${sw.e.join(", ")}`);
      const dw = (0, sw.k)(ww);
      if (void 0 !== dw) throw new Error(`shaderPackPreset= runs its own pack: drop ${dw}`)
    }

    function ow(ww) {
      var dw;
      const xw = ww.get("shaderPackUrl"),
        Kw = null !== (dw = ww.get("shaderPackMode")) && void 0 !== dw ? dw : "strict";
      if (null === xw) {
        if (ww.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ww.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(ww) {
          return "strict" === ww || "allow" === ww
        }(Kw)) throw new Error(`Unknown shaderPackMode "${Kw}" - use strict or allow`);
      const ow = (0, sw.n)(ww);
      if (void 0 !== ow) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${ow.trim()}`);
      return {
        url: xw,
        mode: Kw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);