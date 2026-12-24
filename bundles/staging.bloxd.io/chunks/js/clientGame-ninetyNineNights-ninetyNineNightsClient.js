export const id = 26;
export const ids = [26];
export const modules = {
  65842: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Ri
    });
    var ei = Ui(1329);
    const Ri = function(ii, ui, Ui) {
      let Ri;
      return {
        onCreate: ii => {
          Ri = ii
        },
        onPlayerClick: (ii, ui, Ui, Wi, mi, li) => {
          ui || "Workbench" !== Ri.getMetaInfo(li).rootName || ei.h.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);