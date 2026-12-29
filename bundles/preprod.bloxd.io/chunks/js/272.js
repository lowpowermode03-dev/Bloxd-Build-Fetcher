export const id = 272;
export const ids = [272];
export const modules = {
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