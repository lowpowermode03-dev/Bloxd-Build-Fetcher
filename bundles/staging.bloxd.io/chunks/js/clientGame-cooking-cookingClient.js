export const id = 18;
export const ids = [18];
export const modules = {
  65696: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Ri
    });
    const ei = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Ri = function(ii, ui, Ui) {
        let Ri;
        return {
          onCreate: ii => {
            Ri = ii
          },
          onPlayerAltAction: (ii, ui, Ui, Wi, mi, li) => {
            ei.some((ii => ii[0] === ui && ii[2] === Wi)) && Ri.openShop(ii, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);