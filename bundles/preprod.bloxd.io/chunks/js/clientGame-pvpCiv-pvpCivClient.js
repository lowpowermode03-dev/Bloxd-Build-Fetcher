export const id = 29;
export const ids = [29];
export const modules = {
  65065: (EE, mE, XE) => {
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
          null !== lE && "Mesh" === uE.getEntityType(lE) && "Weaponmaster" === uE.getEntityName(lE) && uE.openShop(EE, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);