export const id = 359;
export const ids = [359];
export const modules = {
  46150: (DD, ED, aD) => {
    aD.d(ED, {
      reportOffGameLoss: () => CD
    });
    var cD = aD(2566),
      mD = aD(7613),
      kD = aD(7602),
      TD = aD(44),
      vD = aD(1254),
      nD = aD(6959),
      sD = aD(2536),
      ID = aD(925);
    const uD = 5,
      yD = "offGameLosses";
    const SD = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function CD(DD) {
      var ED;
      const aD = (0, vD.v)(),
        kD = function() {
          const DD = TD.j.getItem(yD);
          return "string" === typeof(null === DD || void 0 === DD ? void 0 : DD.visit) && "number" === typeof DD.losses ? {
            visit: DD.visit,
            losses: DD.losses
          } : null
        }(),
        CD = "lost" === DD.what,
        jD = CD ? aD : null !== (ED = null === kD || void 0 === kD ? void 0 : kD.visit) && void 0 !== ED ? ED : null;
      if (null === jD) return;
      const VD = ((null === kD || void 0 === kD ? void 0 : kD.visit) === jD ? kD.losses : 0) + (CD ? 1 : 0);
      if (CD && TD.j.setItem(yD, {
          visit: jD,
          losses: VD
        }), VD > uD) return;
      const eD = jD === aD ? null : jD,
        bD = ED => {
          var aD;
          const cD = {
            gpuFamily: null !== (aD = (0, ID.e)()) && void 0 !== aD ? aD : "",
            lossCause: FD(DD)
          };
          (0, sD.reportClientError)("render_lost", function(DD) {
            const ED = null === DD.backend ? "3D graphics" : SD[DD.backend],
              aD = "lost" === DD.what && "hidden" === DD.page ? ", page hidden" : "";
            return `${ED} ${DD.what} ${"home"===DD.place?"at home":"on the loading screen"}${aD}${!0===DD.idle?", tab idle":""}${(0,nD.c)()}${(0,nD.p)()}`
          }(DD), `offgame_${DD.place}_${ED}_n${VD}`, !1, 1 / 0, {
            context: cD
          }, eD)
        };
      CD ? bD("lost") : (0, cD.c)((() => {
        bD(`restored_${(0,mD.l)(DD.afterMs)}`)
      }))
    }

    function FD(DD) {
      return "lost" === DD.what && void 0 !== DD.browserMessage ? (0, kD.m)(!1, DD.browserMessage, "destroyed" === DD.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);