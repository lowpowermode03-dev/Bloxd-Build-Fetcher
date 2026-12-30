export const id = 274;
export const ids = [274];
export const modules = {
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