export const id = 111;
export const ids = [111];
export const modules = {
  7666: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      reportCarriedGlLossWait: () => VF
    });
    var EF = yF(6843);

    function VF(FF) {
      try {
        (0, EF.e)(FF.message, FF.code, void 0, {}, {})
      } catch (LF) {
        console.warn("Couldn't report the last page's WebGL context wait", LF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);