export const id = 271;
export const ids = [271, 272];
export const modules = {
  39701: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      logProfilePictureLayerFailure: () => Am
    });
    var dm = Um(1607),
      xm = Um(39706);

    function Am(mm, Hm, Um, Am) {
      (0, dm.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: mm,
        src: Hm,
        outcome: Um,
        failures: String(Am),
        ...(0, xm.deviceLogFields)()
      })
    }
  },
  39706: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      deviceLogFields: () => Dm
    });
    var dm = Um(3280),
      xm = Um(936);

    function Am(mm) {
      return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? String(mm) : "unknown"
    }

    function Dm() {
      var mm;
      return {
        gpu: null !== (mm = (0, xm.A)()) && void 0 !== mm ? mm : "unknown",
        deviceMemory: Am((0, dm.t)()),
        cores: Am(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);