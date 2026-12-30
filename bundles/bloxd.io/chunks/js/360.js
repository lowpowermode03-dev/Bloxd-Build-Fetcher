export const id = 360;
export const ids = [360];
export const modules = {
  55305: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      checkShaderPackPreset: () => xm,
      parseShaderPack: () => Am
    });
    var dm = Um(6413);

    function xm(mm) {
      if (!mm.has("shaderPackPreset")) return;
      if (null === (0, dm.w)(mm)) throw new Error(`Unknown shaderPackPreset "${mm.get("shaderPackPreset")}" - use ${dm.e.join(", ")}`);
      const Hm = (0, dm.m)(mm);
      if (void 0 !== Hm) throw new Error(`shaderPackPreset= runs its own pack: drop ${Hm}`)
    }

    function Am(mm) {
      var Hm;
      const Um = mm.get("shaderPackUrl"),
        xm = null !== (Hm = mm.get("shaderPackMode")) && void 0 !== Hm ? Hm : "strict";
      if (null === Um) {
        if (mm.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== mm.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(mm) {
          return "strict" === mm || "allow" === mm
        }(xm)) throw new Error(`Unknown shaderPackMode "${xm}" - use strict or allow`);
      const Am = (0, dm.q)(mm);
      if (void 0 !== Am) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Am.trim()}`);
      return {
        url: Um,
        mode: xm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);