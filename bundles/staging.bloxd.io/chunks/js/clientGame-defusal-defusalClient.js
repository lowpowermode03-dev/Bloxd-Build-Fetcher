export const id = 19;
export const ids = [19];
export const modules = {
  64836: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => uE
    });
    const uE = function(EE, mE, XE) {
      let uE;
      return {
        onCreate: EE => {
          uE = EE
        },
        onPlayerAltAction: (EE, mE, XE, OE, pE, lE) => {
          lE && "Mesh" === uE.getEntityType(lE) && uE.openShop(EE, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);