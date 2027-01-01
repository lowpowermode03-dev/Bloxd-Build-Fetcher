export const id = 361;
export const ids = [361];
export const modules = {
  46006: (CC, FC, zC) => {
    zC.d(FC, {
      reportOffGameLoss: () => tC
    });
    var IC = zC(2541),
      wC = zC(7732),
      cC = zC(7725),
      gC = zC(6691),
      yC = zC(53),
      kC = zC(1312),
      GC = zC(7085),
      vC = zC(2511),
      pC = zC(1031);
    const nC = 5,
      MC = "offGameLosses";

    function NC() {
      const CC = yC.m.getItem(MC);
      return "string" === typeof(null === CC || void 0 === CC ? void 0 : CC.visit) && "number" === typeof CC.losses ? {
        visit: CC.visit,
        losses: CC.losses
      } : null
    }
    const iC = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function tC(CC) {
      var FC;
      const zC = (0, kC.t)(),
        cC = NC(),
        gC = "lost" === CC.what,
        GC = gC ? zC : null !== (FC = null === cC || void 0 === cC ? void 0 : cC.visit) && void 0 !== FC ? FC : null;
      if (null === GC) return;
      const iC = ((null === cC || void 0 === cC ? void 0 : cC.visit) === GC ? cC.losses : 0) + (gC ? 1 : 0);
      if (gC && yC.m.setItem(MC, {
          visit: GC,
          losses: iC
        }), iC > nC) return;
      const tC = GC === zC ? null : GC,
        UC = FC => {
          var zC;
          const IC = {
            gpuFamily: null !== (zC = (0, pC.e)()) && void 0 !== zC ? zC : "",
            lossCause: fC(CC)
          };
          (0, vC.reportClientError)("render_lost", JC(CC), `offgame_${CC.place}_${FC}_n${iC}`, !1, 1 / 0, {
            context: IC
          }, tC)
        };
      gC ? UC("lost") : (0, IC.c)((() => {
        UC(`restored_${(0,wC.k)(CC.afterMs)}`)
      }))
    }

    function JC(CC) {
      const FC = null === CC.backend ? "3D graphics" : iC[CC.backend],
        zC = "lost" === CC.what && "hidden" === CC.page ? ", page hidden" : "";
      return `${FC} ${CC.what} ${"home"===CC.place?"at home":"on the loading screen"}${zC}${!0===CC.idle?", tab idle":""}${(0,GC.c)()}${(0,GC.q)()}${(0,gC.f)()}`
    }

    function fC(CC) {
      return "lost" === CC.what && void 0 !== CC.browserMessage ? (0, cC.o)(!1, CC.browserMessage, "destroyed" === CC.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);