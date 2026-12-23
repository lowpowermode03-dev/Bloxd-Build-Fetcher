export const id = 32;
export const ids = [32];
export const modules = {
  65860: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => kV
    });
    const kV = function() {
      let VV;
      return {
        onCreate: GV => {
          VV = GV
        },
        onPlayerAltAction: (GV, FV, kV, iV, lV, fV) => {
          if (!fV || "Mesh" !== VV.getEntityType(fV)) return;
          const KV = VV.getEntityName(fV);
          "Perks" === KV ? VV.openShop(GV, !1, "Perks") : "Returning Bonus" === KV && VV.openShop(GV, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);