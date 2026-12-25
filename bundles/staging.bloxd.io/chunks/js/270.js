export const id = 270;
export const ids = [270];
export const modules = {
  39001: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      deviceLogFields: () => gt
    });
    var kt = Bt(3094),
      St = Bt(969);

    function Nt(tt) {
      return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? String(tt) : "unknown"
    }

    function gt() {
      var tt;
      return {
        gpu: null !== (tt = (0, St.x)()) && void 0 !== tt ? tt : "unknown",
        deviceMemory: Nt((0, kt.r)()),
        cores: Nt(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);