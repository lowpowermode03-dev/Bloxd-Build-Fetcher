export const id = 18;
export const ids = [18];
export const modules = {
  65592: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => iV
    });
    const kV = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      iV = function(VV, GV, FV) {
        let iV;
        return {
          onCreate: VV => {
            iV = VV
          },
          onPlayerAltAction: (VV, GV, FV, lV, fV, KV) => {
            kV.some((VV => VV[0] === GV && VV[2] === lV)) && iV.openShop(VV, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);