export const id = 18;
export const ids = [18];
export const modules = {
  67028: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => cU
    });
    const EU = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      cU = function(UU, pU, aU) {
        let cU;
        return {
          onCreate: UU => {
            cU = UU
          },
          onPlayerAltAction: (UU, pU, aU, XU, dU, HU) => {
            EU.some((UU => UU[0] === pU && UU[2] === XU)) && cU.openShop(UU, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);