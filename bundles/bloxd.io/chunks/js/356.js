export const id = 356;
export const ids = [356];
export const modules = {
  54546: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      checkShaderPackPreset: () => VF,
      parseShaderPack: () => UF
    });
    var EF = yF(5826);

    function VF(FF) {
      if (!FF.has("shaderPackPreset")) return;
      if (null === (0, EF.x)(FF)) throw new Error(`Unknown shaderPackPreset "${FF.get("shaderPackPreset")}" - use ${EF.d.join(", ")}`);
      const LF = (0, EF.m)(FF);
      if (void 0 !== LF) throw new Error(`shaderPackPreset= runs its own pack: drop ${LF}`)
    }

    function UF(FF) {
      var LF;
      const yF = FF.get("shaderPackUrl"),
        VF = null !== (LF = FF.get("shaderPackMode")) && void 0 !== LF ? LF : "strict";
      if (null === yF) {
        if (FF.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== FF.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(FF) {
          return "strict" === FF || "allow" === FF
        }(VF)) throw new Error(`Unknown shaderPackMode "${VF}" - use strict or allow`);
      const UF = (0, EF.q)(FF);
      if (void 0 !== UF) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${UF.trim()}`);
      return {
        url: yF,
        mode: VF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);