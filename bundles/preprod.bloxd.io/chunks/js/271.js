export const id = 271;
export const ids = [271, 272];
export const modules = {
  39421: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      logProfilePictureLayerFailure: () => kh
    });
    var xh = Bh(1600),
      Vh = Bh(39425);

    function kh(hh, bh, Bh, kh) {
      (0, xh.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: hh,
        src: bh,
        outcome: Bh,
        failures: String(kh),
        ...(0, Vh.deviceLogFields)()
      })
    }
  },
  39425: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      deviceLogFields: () => Oh
    });
    var xh = Bh(3166),
      Vh = Bh(933);

    function kh(hh) {
      return "number" === typeof hh && Number.isFinite(hh) && hh > 0 ? String(hh) : "unknown"
    }

    function Oh() {
      var hh;
      return {
        gpu: null !== (hh = (0, Vh.y)()) && void 0 !== hh ? hh : "unknown",
        deviceMemory: kh((0, xh.u)()),
        cores: kh(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);