export const id = 29;
export const ids = [29];
export const modules = {
  65948: (ii, ui, Ui) => {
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
          null !== mi && "Mesh" === ei.getEntityType(mi) && "Weaponmaster" === ei.getEntityName(mi) && ei.openShop(ii, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);