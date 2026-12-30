export const id = 362;
export const ids = [362];
export const modules = {
  55456: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      checkShaderPackPreset: () => mD,
      parseShaderPack: () => kD
    });
    var cD = aD(6484);

    function mD(DD) {
      if (!DD.has("shaderPackPreset")) return;
      if (null === (0, cD.q)(DD)) throw new Error(`Unknown shaderPackPreset "${DD.get("shaderPackPreset")}" - use ${cD.e.join(", ")}`);
      const ED = (0, cD.l)(DD);
      if (void 0 !== ED) throw new Error(`shaderPackPreset= runs its own pack: drop ${ED}`)
    }

    function kD(DD) {
      var ED;
      const aD = DD.get("shaderPackUrl"),
        mD = null !== (ED = DD.get("shaderPackMode")) && void 0 !== ED ? ED : "strict";
      if (null === aD) {
        if (DD.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== DD.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(DD) {
          return "strict" === DD || "allow" === DD
        }(mD)) throw new Error(`Unknown shaderPackMode "${mD}" - use strict or allow`);
      const kD = (0, cD.m)(DD);
      if (void 0 !== kD) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${kD.trim()}`);
      return {
        url: aD,
        mode: mD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);