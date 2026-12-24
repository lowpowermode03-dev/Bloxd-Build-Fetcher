export const id = 16;
export const ids = [16];
export const modules = {
  65544: (ii, ui, Ui) => {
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
          mi && "Mesh" === ei.getEntityType(mi) && "Quartermaster" === ei.getEntityName(mi) && ei.openShop(ii, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);