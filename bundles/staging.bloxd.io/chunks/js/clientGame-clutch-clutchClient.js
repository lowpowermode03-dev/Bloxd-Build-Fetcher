export const id = 16;
export const ids = [16];
export const modules = {
  64666: (EE, mE, XE) => {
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
          lE && "Mesh" === uE.getEntityType(lE) && "Quartermaster" === uE.getEntityName(lE) && uE.openShop(EE, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);