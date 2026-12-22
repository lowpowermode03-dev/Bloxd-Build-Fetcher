export const id = 356;
export const ids = [356];
export const modules = {
  54535: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      checkShaderPackPreset: () => hk,
      parseShaderPack: () => ck
    });
    var Qk = Gk(5861);

    function hk(kk) {
      if (!kk.has("shaderPackPreset")) return;
      if (null === (0, Qk.w)(kk)) throw new Error(`Unknown shaderPackPreset "${kk.get("shaderPackPreset")}" - use ${Qk.b.join(", ")}`);
      const mk = (0, Qk.k)(kk);
      if (void 0 !== mk) throw new Error(`shaderPackPreset= runs its own pack: drop ${mk}`)
    }

    function ck(kk) {
      var mk;
      const Gk = kk.get("shaderPackUrl"),
        hk = null !== (mk = kk.get("shaderPackMode")) && void 0 !== mk ? mk : "strict";
      if (null === Gk) {
        if (kk.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== kk.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(kk) {
          return "strict" === kk || "allow" === kk
        }(hk)) throw new Error(`Unknown shaderPackMode "${hk}" - use strict or allow`);
      const ck = (0, Qk.o)(kk);
      if (void 0 !== ck) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${ck.trim()}`);
      return {
        url: Gk,
        mode: hk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);