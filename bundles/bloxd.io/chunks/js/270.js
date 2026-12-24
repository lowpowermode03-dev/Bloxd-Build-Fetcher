export const id = 270;
export const ids = [270];
export const modules = {
  38940: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      deviceLogFields: () => mi
    });
    var ei = Ui(3137),
      Ri = Ui(966);

    function Wi(ii) {
      return "number" === typeof ii && Number.isFinite(ii) && ii > 0 ? String(ii) : "unknown"
    }

    function mi() {
      var ii;
      return {
        gpu: null !== (ii = (0, Ri.t)()) && void 0 !== ii ? ii : "unknown",
        deviceMemory: Wi((0, ei.r)()),
        cores: Wi(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);