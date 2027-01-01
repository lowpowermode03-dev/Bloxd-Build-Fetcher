export const id = 364;
export const ids = [364];
export const modules = {
  55276: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      checkShaderPackPreset: () => wC,
      parseShaderPack: () => cC
    });
    var IC = zC(6603);

    function wC(CC) {
      if (!CC.has("shaderPackPreset")) return;
      if (null === (0, IC.r)(CC)) throw new Error(`Unknown shaderPackPreset "${CC.get("shaderPackPreset")}" - use ${IC.d.join(", ")}`);
      const FC = (0, IC.k)(CC);
      if (void 0 !== FC) throw new Error(`shaderPackPreset= runs its own pack: drop ${FC}`)
    }

    function cC(CC) {
      var FC;
      const zC = CC.get("shaderPackUrl"),
        wC = null !== (FC = CC.get("shaderPackMode")) && void 0 !== FC ? FC : "strict";
      if (null === zC) {
        if (CC.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== CC.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (!gC(wC)) throw new Error(`Unknown shaderPackMode "${wC}" - use strict or allow`);
      const cC = (0, IC.l)(CC);
      if (void 0 !== cC) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${cC.trim()}`);
      return {
        url: zC,
        mode: wC
      }
    }

    function gC(CC) {
      return "strict" === CC || "allow" === CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);