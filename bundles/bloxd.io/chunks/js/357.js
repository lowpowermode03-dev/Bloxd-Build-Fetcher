export const id = 357;
export const ids = [357];
export const modules = {
  45781: (KK, wK, iK) => {
    iK.d(wK, {
      reportOffGameLoss: () => jK
    });
    var pK = iK(2541),
      aK = iK(7569),
      AK = iK(7557),
      XK = iK(36),
      VK = iK(1193),
      rK = iK(6901),
      QK = iK(2512),
      WK = iK(905);
    const UK = 5,
      vK = "offGameLosses";
    const sK = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function jK(KK) {
      var wK;
      const iK = (0, VK.v)(),
        AK = function() {
          const KK = XK.g.getItem(vK);
          return "string" === typeof(null === KK || void 0 === KK ? void 0 : KK.visit) && "number" === typeof KK.losses ? {
            visit: KK.visit,
            losses: KK.losses
          } : null
        }(),
        jK = "lost" === KK.what,
        RK = jK ? iK : null !== (wK = null === AK || void 0 === AK ? void 0 : AK.visit) && void 0 !== wK ? wK : null;
      if (null === RK) return;
      const cK = ((null === AK || void 0 === AK ? void 0 : AK.visit) === RK ? AK.losses : 0) + (jK ? 1 : 0);
      if (jK && XK.g.setItem(vK, {
          visit: RK,
          losses: cK
        }), cK > UK) return;
      const PK = RK === iK ? null : RK,
        uK = wK => {
          var iK;
          const pK = {
            gpuFamily: null !== (iK = (0, WK.d)()) && void 0 !== iK ? iK : "",
            lossCause: tK(KK)
          };
          (0, QK.reportClientError)("render_lost", function(KK) {
            const wK = null === KK.backend ? "3D graphics" : sK[KK.backend],
              iK = "lost" === KK.what && "hidden" === KK.page ? ", page hidden" : "";
            return `${wK} ${KK.what} ${"home"===KK.place?"at home":"on the loading screen"}${iK}${!0===KK.idle?", tab idle":""}${(0,rK.d)()}${(0,rK.l)()}`
          }(KK), `offgame_${KK.place}_${wK}_n${cK}`, !1, 1 / 0, {
            context: pK
          }, PK)
        };
      jK ? uK("lost") : (0, pK.d)((() => {
        uK(`restored_${(0,aK.j)(KK.afterMs)}`)
      }))
    }

    function tK(KK) {
      return "lost" === KK.what && void 0 !== KK.browserMessage ? (0, AK.n)(!1, KK.browserMessage, "destroyed" === KK.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);