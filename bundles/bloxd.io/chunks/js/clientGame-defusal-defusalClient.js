export const id = 19;
export const ids = [19];
export const modules = {
  65566: (tt, rt, Bt) => {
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
          gt && "Mesh" === kt.getEntityType(gt) && kt.openShop(tt, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);