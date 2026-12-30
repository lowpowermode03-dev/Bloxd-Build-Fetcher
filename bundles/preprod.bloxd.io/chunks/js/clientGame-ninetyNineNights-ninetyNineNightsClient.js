export const id = 26;
export const ids = [26];
export const modules = {
  66310: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Xm
    });
    var am = Qm(1351);
    const Xm = function(mm, xm, Qm) {
      let Xm;
      return {
        onCreate: mm => {
          Xm = mm
        },
        onPlayerClick: (mm, xm, Qm, Om, nm, gm) => {
          xm || "Workbench" !== Xm.getMetaInfo(gm).rootName || am.d.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);