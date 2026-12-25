export const id = 357;
export const ids = [357];
export const modules = {
  54539: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      checkShaderPackPreset: () => St,
      parseShaderPack: () => Nt
    });
    var kt = Bt(6008);

    function St(tt) {
      if (!tt.has("shaderPackPreset")) return;
      if (null === (0, kt.q)(tt)) throw new Error(`Unknown shaderPackPreset "${tt.get("shaderPackPreset")}" - use ${kt.c.join(", ")}`);
      const rt = (0, kt.j)(tt);
      if (void 0 !== rt) throw new Error(`shaderPackPreset= runs its own pack: drop ${rt}`)
    }

    function Nt(tt) {
      var rt;
      const Bt = tt.get("shaderPackUrl"),
        St = null !== (rt = tt.get("shaderPackMode")) && void 0 !== rt ? rt : "strict";
      if (null === Bt) {
        if (tt.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== tt.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(tt) {
          return "strict" === tt || "allow" === tt
        }(St)) throw new Error(`Unknown shaderPackMode "${St}" - use strict or allow`);
      const Nt = (0, kt.l)(tt);
      if (void 0 !== Nt) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Nt.trim()}`);
      return {
        url: Bt,
        mode: St
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);