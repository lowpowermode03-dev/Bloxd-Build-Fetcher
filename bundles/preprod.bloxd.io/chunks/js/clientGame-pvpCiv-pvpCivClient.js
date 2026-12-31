export const id = 29;
export const ids = [29];
export const modules = {
  67286: (UU, pU, aU) => {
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
          null !== dU && "Mesh" === EU.getEntityType(dU) && "Weaponmaster" === EU.getEntityName(dU) && EU.openShop(UU, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);