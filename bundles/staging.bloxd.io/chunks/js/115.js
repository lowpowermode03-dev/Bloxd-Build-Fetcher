export const id = 115;
export const ids = [115];
export const modules = {
  8459: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      reportCarriedGlLossWait: () => mD
    });
    var cD = aD(7608);

    function mD(DD) {
      try {
        (0, cD.c)(DD.message, DD.code, void 0, {}, {})
      } catch (ED) {
        console.warn("Couldn't report the last page's WebGL context wait", ED)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);