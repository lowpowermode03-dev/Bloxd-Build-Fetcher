export const id = 274;
export const ids = [274, 275];
export const modules = {
  39968: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      logProfilePictureLayerFailure: () => XU
    });
    var EU = aU(1718),
      cU = aU(39972);

    function XU(UU, pU, aU, XU) {
      (0, EU.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: UU,
        src: pU,
        outcome: aU,
        failures: String(XU),
        ...(0, cU.deviceLogFields)()
      })
    }
  },
  39972: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      deviceLogFields: () => dU
    });
    var EU = aU(3344),
      cU = aU(996);

    function XU(UU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? String(UU) : "unknown"
    }

    function dU() {
      var UU;
      return {
        gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
        deviceMemory: XU((0, EU.w)()),
        cores: XU(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);