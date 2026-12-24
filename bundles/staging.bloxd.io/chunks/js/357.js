export const id = 357;
export const ids = [357];
export const modules = {
  54679: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      checkShaderPackPreset: () => Ri,
      parseShaderPack: () => Wi
    });
    var ei = Ui(6149);

    function Ri(ii) {
      if (!ii.has("shaderPackPreset")) return;
      if (null === (0, ei.u)(ii)) throw new Error(`Unknown shaderPackPreset "${ii.get("shaderPackPreset")}" - use ${ei.e.join(", ")}`);
      const ui = (0, ei.n)(ii);
      if (void 0 !== ui) throw new Error(`shaderPackPreset= runs its own pack: drop ${ui}`)
    }

    function Wi(ii) {
      var ui;
      const Ui = ii.get("shaderPackUrl"),
        Ri = null !== (ui = ii.get("shaderPackMode")) && void 0 !== ui ? ui : "strict";
      if (null === Ui) {
        if (ii.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ii.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(ii) {
          return "strict" === ii || "allow" === ii
        }(Ri)) throw new Error(`Unknown shaderPackMode "${Ri}" - use strict or allow`);
      const Wi = (0, ei.q)(ii);
      if (void 0 !== Wi) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Wi.trim()}`);
      return {
        url: Ui,
        mode: Ri
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);