export const id = 32;
export const ids = [32];
export const modules = {
  65831: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => kt
    });
    const kt = function() {
      let tt;
      return {
        onCreate: rt => {
          tt = rt
        },
        onPlayerAltAction: (rt, Bt, kt, St, Nt, gt) => {
          if (!gt || "Mesh" !== tt.getEntityType(gt)) return;
          const Lt = tt.getEntityName(gt);
          "Perks" === Lt ? tt.openShop(rt, !1, "Perks") : "Returning Bonus" === Lt && tt.openShop(rt, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);