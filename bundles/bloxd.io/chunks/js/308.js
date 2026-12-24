export const id = 308;
export const ids = [308];
export const modules = {
  41618: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      rasterNametag: () => mi
    });
    var ei = Ui(41621),
      Ri = Ui(41629),
      Wi = Ui(41715);
    async function mi(ii) {
      var ui;
      await Wi.g.load();
      const Ui = {
          name: ii.name,
          info: null,
          colour: null !== (ui = ii.nameColour) && void 0 !== ui ? ui : "default",
          ranks: ii.ranks,
          effects: [],
          health: null,
          jv: null,
          hideNameSeed: null,
          player: !ii.isYou && void 0 === ii.relation
        },
        mi = document.createElement("canvas");
      mi.getContext("2d", {
        willReadFrequently: !0
      });
      const [li, Gi] = (0, Ri.e)((0, Ri.i)(ei.b.Nametag, Ui), mi, !0);
      return 0 === li || 0 === Gi ? null : {
        src: mi.toDataURL("image/png"),
        width: li,
        height: Gi
      }
    }
  },
  41638: (ii, ui, Ui) => {
    function ei(ii, ui, Ui) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ii, ui).getContext("2d", Ui);
      const ei = document.createElement("canvas");
      return ei.width = ii, ei.height = ui, ei.getContext("2d", Ui)
    }

    function Ri(ii, ui) {
      return ii.getContext("2d", ui)
    }
    Ui.d(ui, {
      e: () => Ri,
      h: () => ei
    })
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);