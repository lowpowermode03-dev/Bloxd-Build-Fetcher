export const id = 11;
export const ids = [11];
export const modules = {
  65350: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => kV
    });
    const kV = function(VV, GV, FV) {
      let kV;
      return {
        onCreate: VV => {
          kV = VV
        },
        onPlayerAltAction: (VV, GV, FV, iV, lV, fV) => {
          fV && "Mesh" === kV.getEntityType(fV) && ("Permanent Upgrades" === kV.getEntityName(fV) ? kV.openShop(VV, !1, "Upgrades") : "Items" === kV.getEntityName(fV) ? kV.openShop(VV, !1, "Items") : "Prestige" === kV.getEntityName(fV) && kV.openShop(VV, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);