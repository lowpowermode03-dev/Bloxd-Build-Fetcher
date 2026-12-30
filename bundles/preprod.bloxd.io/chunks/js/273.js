export const id = 273;
export const ids = [273, 274];
export const modules = {
  39388: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      logProfilePictureLayerFailure: () => Om
    });
    var am = Qm(1595),
      Xm = Qm(39396);

    function Om(mm, xm, Qm, Om) {
      (0, am.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: mm,
        src: xm,
        outcome: Qm,
        failures: String(Om),
        ...(0, Xm.deviceLogFields)()
      })
    }
  },
  39396: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      deviceLogFields: () => nm
    });
    var am = Qm(3256),
      Xm = Qm(941);

    function Om(mm) {
      return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? String(mm) : "unknown"
    }

    function nm() {
      var mm;
      return {
        gpu: null !== (mm = (0, Xm.C)()) && void 0 !== mm ? mm : "unknown",
        deviceMemory: Om((0, am.y)()),
        cores: Om(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);