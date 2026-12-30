export const id = 360;
export const ids = [360];
export const modules = {
  55211: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      checkShaderPackPreset: () => aK,
      parseShaderPack: () => AK
    });
    var pK = iK(6456);

    function aK(KK) {
      if (!KK.has("shaderPackPreset")) return;
      if (null === (0, pK.s)(KK)) throw new Error(`Unknown shaderPackPreset "${KK.get("shaderPackPreset")}" - use ${pK.d.join(", ")}`);
      const wK = (0, pK.l)(KK);
      if (void 0 !== wK) throw new Error(`shaderPackPreset= runs its own pack: drop ${wK}`)
    }

    function AK(KK) {
      var wK;
      const iK = KK.get("shaderPackUrl"),
        aK = null !== (wK = KK.get("shaderPackMode")) && void 0 !== wK ? wK : "strict";
      if (null === iK) {
        if (KK.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== KK.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(KK) {
          return "strict" === KK || "allow" === KK
        }(aK)) throw new Error(`Unknown shaderPackMode "${aK}" - use strict or allow`);
      const AK = (0, pK.p)(KK);
      if (void 0 !== AK) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${AK.trim()}`);
      return {
        url: iK,
        mode: aK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);