export const id = 364;
export const ids = [364];
export const modules = {
  55635: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      checkShaderPackPreset: () => cU,
      parseShaderPack: () => XU
    });
    var EU = aU(6598);

    function cU(UU) {
      if (!UU.has("shaderPackPreset")) return;
      if (null === (0, EU.r)(UU)) throw new Error(`Unknown shaderPackPreset "${UU.get("shaderPackPreset")}" - use ${EU.c.join(", ")}`);
      const pU = (0, EU.j)(UU);
      if (void 0 !== pU) throw new Error(`shaderPackPreset= runs its own pack: drop ${pU}`)
    }

    function XU(UU) {
      var pU;
      const aU = UU.get("shaderPackUrl"),
        cU = null !== (pU = UU.get("shaderPackMode")) && void 0 !== pU ? pU : "strict";
      if (null === aU) {
        if (UU.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== UU.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (!dU(cU)) throw new Error(`Unknown shaderPackMode "${cU}" - use strict or allow`);
      const XU = (0, EU.m)(UU);
      if (void 0 !== XU) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${XU.trim()}`);
      return {
        url: aU,
        mode: cU
      }
    }

    function dU(UU) {
      return "strict" === UU || "allow" === UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);