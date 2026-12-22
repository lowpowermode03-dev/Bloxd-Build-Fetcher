export const id = 267;
export const ids = [267, 268];
export const modules = {
  38909: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      logProfilePictureLayerFailure: () => UF
    });
    var EF = yF(1616),
      VF = yF(38912);

    function UF(FF, LF, yF, UF) {
      (0, EF.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: FF,
        src: LF,
        outcome: yF,
        failures: String(UF),
        ...(0, VF.deviceLogFields)()
      })
    }
  },
  38912: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      deviceLogFields: () => ZF
    });
    var EF = yF(3127),
      VF = yF(909);

    function UF(FF) {
      return "number" === typeof FF && Number.isFinite(FF) && FF > 0 ? String(FF) : "unknown"
    }

    function ZF() {
      var FF;
      return {
        gpu: null !== (FF = (0, VF.C)()) && void 0 !== FF ? FF : "unknown",
        deviceMemory: UF((0, EF.q)()),
        cores: UF(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);