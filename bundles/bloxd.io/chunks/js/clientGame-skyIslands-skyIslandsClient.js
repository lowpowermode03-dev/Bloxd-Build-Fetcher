export const id = 32;
export const ids = [32];
export const modules = {
  65991: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Qk
    });
    const Qk = function() {
      let kk;
      return {
        onCreate: mk => {
          kk = mk
        },
        onPlayerAltAction: (mk, Gk, Qk, hk, ck, xk) => {
          if (!xk || "Mesh" !== kk.getEntityType(xk)) return;
          const Hk = kk.getEntityName(xk);
          "Perks" === Hk ? kk.openShop(mk, !1, "Perks") : "Returning Bonus" === Hk && kk.openShop(mk, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);