export const id = 111;
export const ids = [111];
export const modules = {
  7754: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      reportCarriedGlLossWait: () => iV
    });
    var kV = FV(6897);

    function iV(VV) {
      try {
        (0, kV.b)(VV.message, VV.code, void 0, {}, {})
      } catch (GV) {
        console.warn("Couldn't report the last page's WebGL context wait", GV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);