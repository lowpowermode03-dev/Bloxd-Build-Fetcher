export const id = 26;
export const ids = [26];
export const modules = {
  65738: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => iV
    });
    var kV = FV(1422);
    const iV = function(VV, GV, FV) {
      let iV;
      return {
        onCreate: VV => {
          iV = VV
        },
        onPlayerClick: (VV, GV, FV, lV, fV, KV) => {
          GV || "Workbench" !== iV.getMetaInfo(KV).rootName || kV.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);