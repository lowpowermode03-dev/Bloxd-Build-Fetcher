export const id = 267;
export const ids = [267, 268];
export const modules = {
  38905: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      logProfilePictureLayerFailure: () => lV
    });
    var kV = FV(1699),
      iV = FV(38910);

    function lV(VV, GV, FV, lV) {
      (0, kV.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: VV,
        src: GV,
        outcome: FV,
        failures: String(lV),
        ...(0, iV.deviceLogFields)()
      })
    }
  },
  38910: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      deviceLogFields: () => fV
    });
    var kV = FV(3143),
      iV = FV(989);

    function lV(VV) {
      return "number" === typeof VV && Number.isFinite(VV) && VV > 0 ? String(VV) : "unknown"
    }

    function fV() {
      var VV;
      return {
        gpu: null !== (VV = (0, iV.v)()) && void 0 !== VV ? VV : "unknown",
        deviceMemory: lV((0, kV.n)()),
        cores: lV(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);