export const id = 114;
export const ids = [114];
export const modules = {
  8290: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      reportCarriedGlLossWait: () => Vh
    });
    var xh = Bh(7370);

    function Vh(hh) {
      try {
        (0, xh.b)(hh.message, hh.code, void 0, {}, {})
      } catch (bh) {
        console.warn("Couldn't report the last page's WebGL context wait", bh)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);