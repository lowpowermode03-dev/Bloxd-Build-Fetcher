export const id = 29;
export const ids = [29];
export const modules = {
  65831: (VV, GV, FV) => {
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
          null !== fV && "Mesh" === kV.getEntityType(fV) && "Weaponmaster" === kV.getEntityName(fV) && kV.openShop(VV, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);