export const id = 360;
export const ids = [360];
export const modules = {
  55173: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      checkShaderPackPreset: () => Vh,
      parseShaderPack: () => kh
    });
    var xh = Bh(6290);

    function Vh(hh) {
      if (!hh.has("shaderPackPreset")) return;
      if (null === (0, xh.p)(hh)) throw new Error(`Unknown shaderPackPreset "${hh.get("shaderPackPreset")}" - use ${xh.c.join(", ")}`);
      const bh = (0, xh.i)(hh);
      if (void 0 !== bh) throw new Error(`shaderPackPreset= runs its own pack: drop ${bh}`)
    }

    function kh(hh) {
      var bh;
      const Bh = hh.get("shaderPackUrl"),
        Vh = null !== (bh = hh.get("shaderPackMode")) && void 0 !== bh ? bh : "strict";
      if (null === Bh) {
        if (hh.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== hh.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(hh) {
          return "strict" === hh || "allow" === hh
        }(Vh)) throw new Error(`Unknown shaderPackMode "${Vh}" - use strict or allow`);
      const kh = (0, xh.k)(hh);
      if (void 0 !== kh) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${kh.trim()}`);
      return {
        url: Bh,
        mode: Vh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);