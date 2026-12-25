export const id = 11;
export const ids = [11];
export const modules = {
  65336: (tt, rt, Bt) => {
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
          gt && "Mesh" === kt.getEntityType(gt) && ("Permanent Upgrades" === kt.getEntityName(gt) ? kt.openShop(tt, !1, "Upgrades") : "Items" === kt.getEntityName(gt) ? kt.openShop(tt, !1, "Items") : "Prestige" === kt.getEntityName(gt) && kt.openShop(tt, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);