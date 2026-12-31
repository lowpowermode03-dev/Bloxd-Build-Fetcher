export const id = 361;
export const ids = [361];
export const modules = {
  46337: (UU, pU, aU) => {
    aU.d(pU, {
      reportOffGameLoss: () => VU
    });
    var EU = aU(2551),
      cU = aU(7683),
      XU = aU(7674),
      dU = aU(6692),
      HU = aU(43),
      sU = aU(1274),
      hU = aU(7081),
      DU = aU(2526),
      vU = aU(996);
    const AU = 5,
      nU = "offGameLosses";

    function MU() {
      const UU = HU.j.getItem(nU);
      return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.visit) && "number" === typeof UU.losses ? {
        visit: UU.visit,
        losses: UU.losses
      } : null
    }
    const KU = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function VU(UU) {
      var pU;
      const aU = (0, sU.x)(),
        XU = MU(),
        dU = "lost" === UU.what,
        hU = dU ? aU : null !== (pU = null === XU || void 0 === XU ? void 0 : XU.visit) && void 0 !== pU ? pU : null;
      if (null === hU) return;
      const KU = ((null === XU || void 0 === XU ? void 0 : XU.visit) === hU ? XU.losses : 0) + (dU ? 1 : 0);
      if (dU && HU.j.setItem(nU, {
          visit: hU,
          losses: KU
        }), KU > AU) return;
      const VU = hU === aU ? null : hU,
        rU = pU => {
          var aU;
          const EU = {
            gpuFamily: null !== (aU = (0, vU.i)()) && void 0 !== aU ? aU : "",
            lossCause: CU(UU)
          };
          (0, DU.reportClientError)("render_lost", bU(UU), `offgame_${UU.place}_${pU}_n${KU}`, !1, 1 / 0, {
            context: EU
          }, VU)
        };
      dU ? rU("lost") : (0, EU.d)((() => {
        rU(`restored_${(0,cU.k)(UU.afterMs)}`)
      }))
    }

    function bU(UU) {
      const pU = null === UU.backend ? "3D graphics" : KU[UU.backend],
        aU = "lost" === UU.what && "hidden" === UU.page ? ", page hidden" : "";
      return `${pU} ${UU.what} ${"home"===UU.place?"at home":"on the loading screen"}${aU}${!0===UU.idle?", tab idle":""}${(0,hU.b)()}${(0,hU.m)()}${(0,dU.k)()}`
    }

    function CU(UU) {
      return "lost" === UU.what && void 0 !== UU.browserMessage ? (0, XU.k)(!1, UU.browserMessage, "destroyed" === UU.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);