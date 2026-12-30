export const id = 273;
export const ids = [273, 274];
export const modules = {
  39709: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      logProfilePictureLayerFailure: () => kD
    });
    var cD = aD(1665),
      mD = aD(39712);

    function kD(DD, ED, aD, kD) {
      (0, cD.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: DD,
        src: ED,
        outcome: aD,
        failures: String(kD),
        ...(0, mD.deviceLogFields)()
      })
    }
  },
  39712: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      deviceLogFields: () => TD
    });
    var cD = aD(3295),
      mD = aD(925);

    function kD(DD) {
      return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
    }

    function TD() {
      var DD;
      return {
        gpu: null !== (DD = (0, mD.w)()) && void 0 !== DD ? DD : "unknown",
        deviceMemory: kD((0, cD.w)()),
        cores: kD(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);