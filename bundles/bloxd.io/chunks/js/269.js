export const id = 269;
export const ids = [269, 270];
export const modules = {
  38993: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      logProfilePictureLayerFailure: () => Nt
    });
    var kt = Bt(1595),
      St = Bt(39001);

    function Nt(tt, rt, Bt, Nt) {
      (0, kt.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: tt,
        src: rt,
        outcome: Bt,
        failures: String(Nt),
        ...(0, St.deviceLogFields)()
      })
    }
  },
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