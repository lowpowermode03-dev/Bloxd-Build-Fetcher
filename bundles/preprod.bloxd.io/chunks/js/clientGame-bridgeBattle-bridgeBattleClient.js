export const id = 11;
export const ids = [11];
export const modules = {
  65491: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Qk
    });
    const Qk = function(kk, mk, Gk) {
      let Qk;
      return {
        onCreate: kk => {
          Qk = kk
        },
        onPlayerAltAction: (kk, mk, Gk, hk, ck, xk) => {
          xk && "Mesh" === Qk.getEntityType(xk) && ("Permanent Upgrades" === Qk.getEntityName(xk) ? Qk.openShop(kk, !1, "Upgrades") : "Items" === Qk.getEntityName(xk) ? Qk.openShop(kk, !1, "Items") : "Prestige" === Qk.getEntityName(xk) && Qk.openShop(kk, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);