export const id = 111;
export const ids = [111];
export const modules = {
  7580: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      reportCarriedGlLossWait: () => XI
    });
    var AI = eI(6712);

    function XI(II) {
      try {
        (0, AI.c)(II.message, II.code, void 0, {}, {})
      } catch (LI) {
        console.warn("Couldn't report the last page's WebGL context wait", LI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);