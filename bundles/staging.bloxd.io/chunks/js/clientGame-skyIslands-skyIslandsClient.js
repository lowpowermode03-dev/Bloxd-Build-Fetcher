export const id = 32;
export const ids = [32];
export const modules = {
  65976: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => ei
    });
    const ei = function() {
      let ii;
      return {
        onCreate: ui => {
          ii = ui
        },
        onPlayerAltAction: (ui, Ui, ei, Ri, Wi, mi) => {
          if (!mi || "Mesh" !== ii.getEntityType(mi)) return;
          const li = ii.getEntityName(mi);
          "Perks" === li ? ii.openShop(ui, !1, "Perks") : "Returning Bonus" === li && ii.openShop(ui, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);