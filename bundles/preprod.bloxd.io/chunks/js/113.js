export const id = 113;
export const ids = [113];
export const modules = {
  8005: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      reportCarriedGlLossWait: () => Ri
    });
    var ei = Ui(7166);

    function Ri(ii) {
      try {
        (0, ei.b)(ii.message, ii.code, void 0, {}, {})
      } catch (ui) {
        console.warn("Couldn't report the last page's WebGL context wait", ui)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);