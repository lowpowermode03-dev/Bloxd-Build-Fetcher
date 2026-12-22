export const id = 356;
export const ids = [356];
export const modules = {
  54616: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      checkShaderPackPreset: () => XI,
      parseShaderPack: () => aI
    });
    var AI = eI(5700);

    function XI(II) {
      if (!II.has("shaderPackPreset")) return;
      if (null === (0, AI.l)(II)) throw new Error(`Unknown shaderPackPreset "${II.get("shaderPackPreset")}" - use ${AI.b.join(", ")}`);
      const LI = (0, AI.g)(II);
      if (void 0 !== LI) throw new Error(`shaderPackPreset= runs its own pack: drop ${LI}`)
    }

    function aI(II) {
      var LI;
      const eI = II.get("shaderPackUrl"),
        XI = null !== (LI = II.get("shaderPackMode")) && void 0 !== LI ? LI : "strict";
      if (null === eI) {
        if (II.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== II.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(II) {
          return "strict" === II || "allow" === II
        }(XI)) throw new Error(`Unknown shaderPackMode "${XI}" - use strict or allow`);
      const aI = (0, AI.j)(II);
      if (void 0 !== aI) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${aI.trim()}`);
      return {
        url: eI,
        mode: XI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);