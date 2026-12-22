export const id = 267;
export const ids = [267, 268];
export const modules = {
  38777: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      logProfilePictureLayerFailure: () => ck
    });
    var Qk = Gk(1561),
      hk = Gk(38783);

    function ck(kk, mk, Gk, ck) {
      (0, Qk.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: kk,
        src: mk,
        outcome: Gk,
        failures: String(ck),
        ...(0, hk.deviceLogFields)()
      })
    }
  },
  38783: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      deviceLogFields: () => xk
    });
    var Qk = Gk(3117),
      hk = Gk(948);

    function ck(kk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
    }

    function xk() {
      var kk;
      return {
        gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
        deviceMemory: ck((0, Qk.v)()),
        cores: ck(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);