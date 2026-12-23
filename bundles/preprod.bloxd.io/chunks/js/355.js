export const id = 355;
export const ids = [355];
export const modules = {
  54406: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      checkShaderPackPreset: () => iV,
      parseShaderPack: () => lV
    });
    var kV = FV(5841);

    function iV(VV) {
      if (!VV.has("shaderPackPreset")) return;
      if (null === (0, kV.s)(VV)) throw new Error(`Unknown shaderPackPreset "${VV.get("shaderPackPreset")}" - use ${kV.b.join(", ")}`);
      const GV = (0, kV.k)(VV);
      if (void 0 !== GV) throw new Error(`shaderPackPreset= runs its own pack: drop ${GV}`)
    }

    function lV(VV) {
      var GV;
      const FV = VV.get("shaderPackUrl"),
        iV = null !== (GV = VV.get("shaderPackMode")) && void 0 !== GV ? GV : "strict";
      if (null === FV) {
        if (VV.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== VV.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(VV) {
          return "strict" === VV || "allow" === VV
        }(iV)) throw new Error(`Unknown shaderPackMode "${iV}" - use strict or allow`);
      const lV = (0, kV.n)(VV);
      if (void 0 !== lV) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${lV.trim()}`);
      return {
        url: FV,
        mode: iV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);