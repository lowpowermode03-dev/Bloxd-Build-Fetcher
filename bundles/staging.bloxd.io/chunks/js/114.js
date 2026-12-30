export const id = 114;
export const ids = [114];
export const modules = {
  8443: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      reportCarriedGlLossWait: () => xm
    });
    var dm = Um(7511);

    function xm(mm) {
      try {
        (0, dm.d)(mm.message, mm.code, void 0, {}, {})
      } catch (Hm) {
        console.warn("Couldn't report the last page's WebGL context wait", Hm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);