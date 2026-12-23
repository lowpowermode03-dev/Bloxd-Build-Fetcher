export const id = 19;
export const ids = [19];
export const modules = {
  65601: (VV, GV, FV) => {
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
          fV && "Mesh" === kV.getEntityType(fV) && kV.openShop(VV, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);