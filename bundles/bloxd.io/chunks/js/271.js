export const id = 271;
export const ids = [271, 272];
export const modules = {
  39450: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      logProfilePictureLayerFailure: () => AK
    });
    var pK = iK(1625),
      aK = iK(39456);

    function AK(KK, wK, iK, AK) {
      (0, pK.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: KK,
        src: wK,
        outcome: iK,
        failures: String(AK),
        ...(0, aK.deviceLogFields)()
      })
    }
  },
  39456: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      deviceLogFields: () => XK
    });
    var pK = iK(3295),
      aK = iK(905);

    function AK(KK) {
      return "number" === typeof KK && Number.isFinite(KK) && KK > 0 ? String(KK) : "unknown"
    }

    function XK() {
      var KK;
      return {
        gpu: null !== (KK = (0, aK.x)()) && void 0 !== KK ? KK : "unknown",
        deviceMemory: AK((0, pK.m)()),
        cores: AK(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);