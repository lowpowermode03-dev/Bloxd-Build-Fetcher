export const id = 16;
export const ids = [16];
export const modules = {
  66025: (mm, xm, Qm) => {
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
          nm && "Mesh" === am.getEntityType(nm) && "Quartermaster" === am.getEntityName(nm) && am.openShop(mm, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);