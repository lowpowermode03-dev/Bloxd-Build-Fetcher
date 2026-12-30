export const id = 115;
export const ids = [115];
export const modules = {
  8429: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      reportCarriedGlLossWait: () => Xm
    });
    var am = Qm(7534);

    function Xm(mm) {
      try {
        (0, am.b)(mm.message, mm.code, void 0, {}, {})
      } catch (xm) {
        console.warn("Couldn't report the last page's WebGL context wait", xm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);