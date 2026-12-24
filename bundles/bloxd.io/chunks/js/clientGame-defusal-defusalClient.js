export const id = 19;
export const ids = [19];
export const modules = {
  65704: (ii, ui, Ui) => {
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
          mi && "Mesh" === ei.getEntityType(mi) && ei.openShop(ii, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);