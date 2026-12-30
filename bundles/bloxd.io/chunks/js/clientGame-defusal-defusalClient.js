export const id = 19;
export const ids = [19];
export const modules = {
  66175: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => am
    });
    const am = function(mm, xm, Qm) {
      let am;
      return {
        onCreate: mm => {
          am = mm
        },
        onPlayerAltAction: (mm, xm, Qm, Xm, Om, nm) => {
          nm && "Mesh" === am.getEntityType(nm) && am.openShop(mm, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);