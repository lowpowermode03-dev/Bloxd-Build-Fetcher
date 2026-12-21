export const id = 257;
export const ids = [257];
export const modules = {
  38338: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      deviceLogFields: () => lE
    });
    var uE = XE(3107),
      OE = XE(981);

    function pE(EE) {
      return "number" === typeof EE && Number.isFinite(EE) && EE > 0 ? String(EE) : "unknown"
    }

    function lE() {
      var EE;
      return {
        gpu: null !== (EE = (0, OE.z)()) && void 0 !== EE ? EE : "unknown",
        deviceMemory: pE((0, uE.q)()),
        cores: pE(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);