export const id = 29;
export const ids = [29];
export const modules = {
  66398: (mm, xm, Qm) => {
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
          null !== nm && "Mesh" === am.getEntityType(nm) && "Weaponmaster" === am.getEntityName(nm) && am.openShop(mm, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);