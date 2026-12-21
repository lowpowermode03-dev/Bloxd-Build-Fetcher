export const id = 256;
export const ids = [256, 257];
export const modules = {
  38331: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      logProfilePictureLayerFailure: () => pE
    });
    var uE = XE(1663),
      OE = XE(38338);

    function pE(EE, mE, XE, pE) {
      (0, uE.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: EE,
        src: mE,
        outcome: XE,
        failures: String(pE),
        ...(0, OE.deviceLogFields)()
      })
    }
  },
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