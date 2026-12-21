export const id = 272;
export const ids = [272];
export const modules = {
  38491: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      checkShaderPackPreset: () => OE,
      parseShaderPack: () => pE
    });
    var uE = XE(5735);

    function OE(EE) {
      if (!EE.has("shaderPackPreset")) return;
      if (null === (0, uE.r)(EE)) throw new Error(`Unknown shaderPackPreset "${EE.get("shaderPackPreset")}" - use ${uE.d.join(", ")}`);
      const mE = (0, uE.k)(EE);
      if (void 0 !== mE) throw new Error(`shaderPackPreset= runs its own pack: drop ${mE}`)
    }

    function pE(EE) {
      var mE;
      const XE = EE.get("shaderPackUrl"),
        OE = null !== (mE = EE.get("shaderPackMode")) && void 0 !== mE ? mE : "strict";
      if (null === XE) {
        if (EE.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== EE.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(EE) {
          return "strict" === EE || "allow" === EE
        }(OE)) throw new Error(`Unknown shaderPackMode "${OE}" - use strict or allow`);
      const pE = (0, uE.n)(EE);
      if (void 0 !== pE) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${pE.trim()}`);
      return {
        url: XE,
        mode: OE
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);