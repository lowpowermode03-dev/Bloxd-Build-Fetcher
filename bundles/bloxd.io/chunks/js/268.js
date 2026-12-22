export const id = 268;
export const ids = [268];
export const modules = {
  38831: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      deviceLogFields: () => KI
    });
    var AI = eI(3054),
      XI = eI(936);

    function aI(II) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? String(II) : "unknown"
    }

    function KI() {
      var II;
      return {
        gpu: null !== (II = (0, XI.B)()) && void 0 !== II ? II : "unknown",
        deviceMemory: aI((0, AI.p)()),
        cores: aI(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);