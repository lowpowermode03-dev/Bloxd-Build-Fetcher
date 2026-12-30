export const id = 362;
export const ids = [362];
export const modules = {
  55009: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      checkShaderPackPreset: () => Xm,
      parseShaderPack: () => Om
    });
    var am = Qm(6485);

    function Xm(mm) {
      if (!mm.has("shaderPackPreset")) return;
      if (null === (0, am.s)(mm)) throw new Error(`Unknown shaderPackPreset "${mm.get("shaderPackPreset")}" - use ${am.c.join(", ")}`);
      const xm = (0, am.k)(mm);
      if (void 0 !== xm) throw new Error(`shaderPackPreset= runs its own pack: drop ${xm}`)
    }

    function Om(mm) {
      var xm;
      const Qm = mm.get("shaderPackUrl"),
        Xm = null !== (xm = mm.get("shaderPackMode")) && void 0 !== xm ? xm : "strict";
      if (null === Qm) {
        if (mm.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== mm.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(mm) {
          return "strict" === mm || "allow" === mm
        }(Xm)) throw new Error(`Unknown shaderPackMode "${Xm}" - use strict or allow`);
      const Om = (0, am.m)(mm);
      if (void 0 !== Om) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Om.trim()}`);
      return {
        url: Qm,
        mode: Xm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);