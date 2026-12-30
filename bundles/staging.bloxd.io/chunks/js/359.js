export const id = 359;
export const ids = [359];
export const modules = {
  45676: (mm, xm, Qm) => {
    Qm.d(xm, {
      reportOffGameLoss: () => bm
    });
    var am = Qm(2501),
      Xm = Qm(7541),
      Om = Qm(7530),
      nm = Qm(32),
      gm = Qm(1189),
      Ym = Qm(6936),
      cm = Qm(2469),
      Km = Qm(941);
    const ym = 5,
      em = "offGameLosses";
    const Fm = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function bm(mm) {
      var xm;
      const Qm = (0, gm.s)(),
        Om = function() {
          const mm = nm.i.getItem(em);
          return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.visit) && "number" === typeof mm.losses ? {
            visit: mm.visit,
            losses: mm.losses
          } : null
        }(),
        bm = "lost" === mm.what,
        Dm = bm ? Qm : null !== (xm = null === Om || void 0 === Om ? void 0 : Om.visit) && void 0 !== xm ? xm : null;
      if (null === Dm) return;
      const um = ((null === Om || void 0 === Om ? void 0 : Om.visit) === Dm ? Om.losses : 0) + (bm ? 1 : 0);
      if (bm && nm.i.setItem(em, {
          visit: Dm,
          losses: um
        }), um > ym) return;
      const Pm = Dm === Qm ? null : Dm,
        tm = xm => {
          var Qm;
          const am = {
            gpuFamily: null !== (Qm = (0, Km.f)()) && void 0 !== Qm ? Qm : "",
            lossCause: Vm(mm)
          };
          (0, cm.reportClientError)("render_lost", function(mm) {
            const xm = null === mm.backend ? "3D graphics" : Fm[mm.backend],
              Qm = "lost" === mm.what && "hidden" === mm.page ? ", page hidden" : "";
            return `${xm} ${mm.what} ${"home"===mm.place?"at home":"on the loading screen"}${Qm}${!0===mm.idle?", tab idle":""}${(0,Ym.c)()}${(0,Ym.k)()}`
          }(mm), `offgame_${mm.place}_${xm}_n${um}`, !1, 1 / 0, {
            context: am
          }, Pm)
        };
      bm ? tm("lost") : (0, am.e)((() => {
        tm(`restored_${(0,Xm.k)(mm.afterMs)}`)
      }))
    }

    function Vm(mm) {
      return "lost" === mm.what && void 0 !== mm.browserMessage ? (0, Om.u)(!1, mm.browserMessage, "destroyed" === mm.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);