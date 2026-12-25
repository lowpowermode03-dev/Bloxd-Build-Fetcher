export const id = 16;
export const ids = [16];
export const modules = {
  65414: (tt, rt, Bt) => {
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
          gt && "Mesh" === kt.getEntityType(gt) && "Quartermaster" === kt.getEntityName(gt) && kt.openShop(tt, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);