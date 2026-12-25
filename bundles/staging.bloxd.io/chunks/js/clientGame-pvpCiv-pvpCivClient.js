export const id = 29;
export const ids = [29];
export const modules = {
  65806: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => kt
    });
    const kt = function(tt, rt, Bt) {
      let kt;
      return {
        onCreate: tt => {
          kt = tt
        },
        onPlayerAltAction: (tt, rt, Bt, St, Nt, gt) => {
          null !== gt && "Mesh" === kt.getEntityType(gt) && "Weaponmaster" === kt.getEntityName(gt) && kt.openShop(tt, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);