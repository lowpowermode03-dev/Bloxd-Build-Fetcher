export const id = 11;
export const ids = [11];
export const modules = {
  65935: (mm, xm, Qm) => {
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
          nm && "Mesh" === am.getEntityType(nm) && ("Permanent Upgrades" === am.getEntityName(nm) ? am.openShop(mm, !1, "Upgrades") : "Items" === am.getEntityName(nm) ? am.openShop(mm, !1, "Items") : "Prestige" === am.getEntityName(nm) && am.openShop(mm, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);