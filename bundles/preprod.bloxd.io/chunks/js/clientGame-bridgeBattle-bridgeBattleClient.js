export const id = 11;
export const ids = [11];
export const modules = {
  66784: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => EU
    });
    const EU = function(UU, pU, aU) {
      let EU;
      return {
        onCreate: UU => {
          EU = UU
        },
        onPlayerAltAction: (UU, pU, aU, cU, XU, dU) => {
          dU && "Mesh" === EU.getEntityType(dU) && ("Permanent Upgrades" === EU.getEntityName(dU) ? EU.openShop(UU, !1, "Upgrades") : "Items" === EU.getEntityName(dU) ? EU.openShop(UU, !1, "Items") : "Prestige" === EU.getEntityName(dU) && EU.openShop(UU, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);