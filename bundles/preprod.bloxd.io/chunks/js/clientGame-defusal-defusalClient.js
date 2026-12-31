export const id = 19;
export const ids = [19];
export const modules = {
  67037: (UU, pU, aU) => {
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
          dU && "Mesh" === EU.getEntityType(dU) && EU.openShop(UU, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);