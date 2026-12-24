export const id = 11;
export const ids = [11];
export const modules = {
  65449: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => ei
    });
    const ei = function(ii, ui, Ui) {
      let ei;
      return {
        onCreate: ii => {
          ei = ii
        },
        onPlayerAltAction: (ii, ui, Ui, Ri, Wi, mi) => {
          mi && "Mesh" === ei.getEntityType(mi) && ("Permanent Upgrades" === ei.getEntityName(mi) ? ei.openShop(ii, !1, "Upgrades") : "Items" === ei.getEntityName(mi) ? ei.openShop(ii, !1, "Items") : "Prestige" === ei.getEntityName(mi) && ei.openShop(ii, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);