export const id = 274;
export const ids = [274];
export const modules = {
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