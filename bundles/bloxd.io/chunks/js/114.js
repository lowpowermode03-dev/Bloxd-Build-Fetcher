export const id = 114;
export const ids = [114];
export const modules = {
  8403: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      reportCarriedGlLossWait: () => Kw
    });
    var sw = xw(7503);

    function Kw(ww) {
      try {
        (0, sw.e)(ww.message, ww.code, void 0, {}, {})
      } catch (dw) {
        console.warn("Couldn't report the last page's WebGL context wait", dw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);