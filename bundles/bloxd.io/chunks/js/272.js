export const id = 272;
export const ids = [272];
export const modules = {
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