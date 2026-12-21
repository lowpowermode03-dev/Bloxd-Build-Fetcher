export const id = 11;
export const ids = [11];
export const modules = {
  64577: (EE, mE, XE) => {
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
          lE && "Mesh" === uE.getEntityType(lE) && ("Permanent Upgrades" === uE.getEntityName(lE) ? uE.openShop(EE, !1, "Upgrades") : "Items" === uE.getEntityName(lE) ? uE.openShop(EE, !1, "Items") : "Prestige" === uE.getEntityName(lE) && uE.openShop(EE, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);