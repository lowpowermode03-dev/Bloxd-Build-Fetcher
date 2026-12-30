export const id = 114;
export const ids = [114];
export const modules = {
  8531: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      reportCarriedGlLossWait: () => aK
    });
    var pK = iK(7562);

    function aK(KK) {
      try {
        (0, pK.c)(KK.message, KK.code, void 0, {}, {})
      } catch (wK) {
        console.warn("Couldn't report the last page's WebGL context wait", wK)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);