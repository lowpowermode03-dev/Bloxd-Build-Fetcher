export const id = 16;
export const ids = [16];
export const modules = {
  65433: (VV, GV, FV) => {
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
          fV && "Mesh" === kV.getEntityType(fV) && "Quartermaster" === kV.getEntityName(fV) && kV.openShop(VV, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);