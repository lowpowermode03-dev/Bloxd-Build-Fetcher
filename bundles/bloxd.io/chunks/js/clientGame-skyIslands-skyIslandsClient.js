export const id = 32;
export const ids = [32];
export const modules = {
  65080: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => uE
    });
    const uE = function() {
      let EE;
      return {
        onCreate: mE => {
          EE = mE
        },
        onPlayerAltAction: (mE, XE, uE, OE, pE, lE) => {
          if (!lE || "Mesh" !== EE.getEntityType(lE)) return;
          const UE = EE.getEntityName(lE);
          "Perks" === UE ? EE.openShop(mE, !1, "Perks") : "Returning Bonus" === UE && EE.openShop(mE, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);