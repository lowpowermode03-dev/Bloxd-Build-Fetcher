export const id = 16;
export const ids = [16];
export const modules = {
  66873: (UU, pU, aU) => {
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
          dU && "Mesh" === EU.getEntityType(dU) && "Quartermaster" === EU.getEntityName(dU) && EU.openShop(UU, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);