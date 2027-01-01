export const id = 115;
export const ids = [115];
export const modules = {
  8606: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      reportCarriedGlLossWait: () => wC
    });
    var IC = zC(7727);

    function wC(CC) {
      try {
        (0, IC.e)(CC.message, CC.code, void 0, {}, {})
      } catch (FC) {
        console.warn("Couldn't report the last page's WebGL context wait", FC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);