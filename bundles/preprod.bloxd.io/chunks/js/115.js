export const id = 115;
export const ids = [115];
export const modules = {
  8588: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      reportCarriedGlLossWait: () => cU
    });
    var EU = aU(7679);

    function cU(UU) {
      try {
        (0, EU.c)(UU.message, UU.code, void 0, {}, {})
      } catch (pU) {
        console.warn("Couldn't report the last page's WebGL context wait", pU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);