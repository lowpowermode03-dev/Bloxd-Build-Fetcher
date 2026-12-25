export const id = 113;
export const ids = [113];
export const modules = {
  7976: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      reportCarriedGlLossWait: () => St
    });
    var kt = Bt(6989);

    function St(tt) {
      try {
        (0, kt.d)(tt.message, tt.code, void 0, {}, {})
      } catch (rt) {
        console.warn("Couldn't report the last page's WebGL context wait", rt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);