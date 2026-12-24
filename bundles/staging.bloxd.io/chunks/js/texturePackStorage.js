export const id = 79;
export const ids = [79];
export const modules = {
  39534: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      announceStoredTexturePack: () => Ri.d,
      takeOneShotTexturePack: () => ei.g
    });
    var ei = Ui(39539),
      Ri = Ui(39546)
  },
  39546: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => Wi
    });
    var ei = Ui(6574);

    function Ri() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ii = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ui = new BroadcastChannel(ei.h);
        ui.postMessage({
          stored: ii
        }), ui.close()
      } catch {
        return null
      }
      return ii
    }

    function Wi(ii) {
      const ui = "object" === typeof ii && null !== ii ? ii.stored : null;
      return "string" === typeof ui ? ui : null
    }
  },
  39539: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      f: () => Ri,
      g: () => Wi
    });
    var ei = Ui(6574);
    async function Ri(ii, ui, Ui) {
      let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Wi = mi(await ii.getItem(ei.c, ui));
      if (null === Wi || Ri()) return null;
      const li = await ii.getItem(ei.f, ui);
      return Ri() ? null : (await async function(ii) {
        await Promise.all([ii.removeItem(ei.c), ii.removeItem(ei.f)])
      }(ii).catch(Ui), {
        pack: Wi,
        source: "string" === typeof li ? li : null
      })
    }

    function Wi(ii) {
      return (0, ei.l)() ? Promise.resolve(null) : Ri(ii, !1, (ii => {
        console.error("Error removing temporary texture pack: ", ii)
      }), ei.l)
    }

    function mi(ii) {
      if ("object" !== typeof ii || null === ii) return null;
      const ui = ii.metaData;
      return "object" !== typeof ui || null === ui || "string" !== typeof ui.id ? null : ii
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);